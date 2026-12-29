import { Redis } from "@upstash/redis";
import { QUESTIONS, publicQuestion } from "../lib/questions.js";

// Vercel + Upstash (Marketplace) crea KV_REST_API_URL / KV_REST_API_TOKEN; también aceptamos los nombres de Upstash.
const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN,
});

const K = {
  game: "t:game",
  players: "t:players",
  ans: (q) => `t:ans:${q}`,
};

const DEFAULT_GAME = { phase: "lobby", q: -1, startedAt: 0, duration: 30, top: [], graded: [], v: 0 };

const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const parse = (v) => (v == null ? null : typeof v === "string" ? JSON.parse(v) : v);

async function getGame() {
  return parse(await redis.get(K.game)) || { ...DEFAULT_GAME };
}
async function saveGame(g) {
  g.v = (g.v || 0) + 1;
  await redis.set(K.game, JSON.stringify(g));
  return g;
}

function viewOf(g, { screen = false } = {}) {
  const out = { phase: g.phase, v: g.v, duration: g.duration, startedAt: g.startedAt, now: Date.now() };
  if (g.q >= 0) out.question = publicQuestion(g.q);
  if (g.phase === "reveal" || g.phase === "board" || g.phase === "end") {
    const q = QUESTIONS[g.q];
    if (q) out.answerText = q.answer;
    if (q && q.type === "mc") out.correctOption = q.correct;
    out.gradedCurrent = g.graded.includes(g.q);
  }
  if (g.phase === "board" || g.phase === "end" || screen) out.top = g.top;
  return out;
}

async function recomputeTop(g, limit = 10) {
  const all = (await redis.hgetall(K.players)) || {};
  const list = Object.values(all).map(parse).map((p) => ({ name: p.name, score: p.score || 0 }));
  list.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  g.top = list.slice(0, limit);
  return g;
}

function points(ms, duration, dbl, questionIndex) {
  const questionBase = (questionIndex + 1) * 100;
  const speedBonus = Math.round(50 * Math.max(0, 1 - ms / (duration * 1000)));
  return (dbl ? questionBase * 2 : questionBase) + speedBonus;
}

// Puntúa la pregunta actual con una función que dice si cada respuesta es correcta. Se aplica una sola vez.
async function gradeWith(g, isCorrect) {
  if (g.graded.includes(g.q)) return g;
  const answers = (await redis.hgetall(K.ans(g.q))) || {};
  const ids = Object.keys(answers);
  if (ids.length) {
    const players = (await redis.hmget(K.players, ...ids)) || {};
    const updates = {};
    for (const id of ids) {
      const a = parse(answers[id]);
      const p = parse(players[id]);
      if (!p || !a) continue;
      if (isCorrect(a.a)) {
        p.score = (p.score || 0) + points(a.ms, g.duration, a.dbl, g.q);
        updates[id] = JSON.stringify(p);
      }
    }
    if (Object.keys(updates).length) await redis.hset(K.players, updates);
  }
  g.graded.push(g.q);
  await recomputeTop(g);
  return g;
}

function body(req) {
  if (!req.body) return {};
  return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const a = req.query.a;
  try {
    // ---------- Público ----------
    if (a === "state") {
      const screen = req.query.screen === "1";
      const pid = req.query.pid;
      const g = await getGame();
      const out = viewOf(g, { screen });
      if (pid) {
        const p = parse(await redis.hget(K.players, pid));
        out.me = p ? { name: p.name, score: p.score || 0, comodin: !!p.comodin, answered: false } : null;
        if (p && g.phase === "question" && g.q >= 0) out.me.answered = !!(await redis.hexists(K.ans(g.q), pid));
      }
      if (screen) {
        out.players = await redis.hlen(K.players);
        out.answers = g.q >= 0 ? await redis.hlen(K.ans(g.q)) : 0;
        if (g.q >= 0 && ["reveal", "board", "end"].includes(g.phase)) {
          const raw = (await redis.hgetall(K.ans(g.q))) || {};
          const values = Object.values(raw).map(parse).filter(Boolean);
          const totalAnswers = values.length;
          const q = QUESTIONS[g.q];
          if (q.type === "mc") {
            out.answerPercentages = (q.options || []).map((_, i) => {
              const count = values.filter((answer) => Number(answer.a) === i).length;
              return totalAnswers ? Math.round(count * 100 / totalAnswers) : 0;
            });
          } else {
            const groups = {};
            for (const answer of values) {
              const key = norm(answer.a);
              if (!groups[key]) groups[key] = { label: answer.a, count: 0 };
              groups[key].count++;
            }
            out.answerPercentages = Object.values(groups)
              .map((group) => ({ label: group.label, percentage: totalAnswers ? Math.round(group.count * 100 / totalAnswers) : 0 }))
              .sort((a, b) => b.percentage - a.percentage);
          }
        }
      }
      return res.status(200).json(out);
    }

    if (a === "join" && req.method === "POST") {
      const { pid, name } = body(req);
      const clean = String(name || "").trim().slice(0, 30);
      if (!pid || !clean) return res.status(400).json({ error: "Falta el nombre." });
      const existing = parse(await redis.hget(K.players, pid));
      const p = existing ? { ...existing, name: clean } : { name: clean, score: 0, comodin: false, lastQ: -1 };
      await redis.hset(K.players, { [pid]: JSON.stringify(p) });
      return res.status(200).json({ ok: true });
    }

    if (a === "answer" && req.method === "POST") {
      const { pid, q, answer, double } = body(req);
      const g = await getGame();
      if (g.phase !== "question" || g.q !== q) return res.status(409).json({ error: "La pregunta ya cerró." });
      const ms = Math.max(0, Date.now() - g.startedAt);
      if (ms > g.duration * 1000 + 1500) return res.status(409).json({ error: "Se terminó el tiempo." });
      const p = parse(await redis.hget(K.players, pid));
      if (!p) return res.status(404).json({ error: "Primero entrá con tu nombre." });
      const dbl = !!double && !p.comodin;
      const value = String(answer ?? "").slice(0, 200);
      if (!value.trim()) return res.status(400).json({ error: "Escribí una respuesta." });
      const ok = await redis.hsetnx(K.ans(q), pid, JSON.stringify({ a: value, ms, dbl, n: p.name }));
      if (!ok) return res.status(409).json({ error: "Ya respondiste esta pregunta." });
      p.lastQ = q;
      if (dbl) p.comodin = true;
      await redis.hset(K.players, { [pid]: JSON.stringify(p) });
      return res.status(200).json({ ok: true, double: dbl });
    }

    // ---------- Conductor (requiere PIN) ----------
    const pin = req.headers["x-pin"];
    // Sin HOST_PIN configurado, el panel del conductor queda abierto (sin PIN).
    if (process.env.HOST_PIN && pin !== process.env.HOST_PIN) return res.status(401).json({ error: "PIN incorrecto." });

    if (a === "check") return res.status(200).json({ ok: true, total: QUESTIONS.length, pinRequired: !!process.env.HOST_PIN });

    if (a === "hoststate") {
      const g = await getGame();
      const out = viewOf(g, { screen: true });
      out.q = g.q;
      out.players = await redis.hlen(K.players);
      out.answers = g.q >= 0 ? await redis.hlen(K.ans(g.q)) : 0;
      if (g.q >= 0) {
        const q = QUESTIONS[g.q];
        out.key = q.answer;
        out.type = q.type;
        if (g.phase !== "question") {
          const raw = (await redis.hgetall(K.ans(g.q))) || {};
          const groups = {};
          for (const v of Object.values(raw)) {
            const x = parse(v);
            const k = q.type === "mc" ? String(x.a) : norm(x.a);
            if (!groups[k]) groups[k] = { key: k, sample: q.type === "mc" ? q.options[Number(x.a)] : x.a, count: 0, names: [] };
            groups[k].count++;
            if (groups[k].names.length < 8) groups[k].names.push(x.n);
          }
          out.groups = Object.values(groups).sort((a, b) => b.count - a.count);
        }
      }
      return res.status(200).json(out);
    }

    if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido." });
    const b = body(req);
    let g = await getGame();

    if (a === "next") {
      // El servidor decide cuál es la siguiente: cierra la actual si sigue abierta y lanza la próxima.
      if (g.phase === "question") {
        const cq = QUESTIONS[g.q];
        g.phase = "reveal";
        if (cq.type === "mc") g = await gradeWith(g, (ans) => Number(ans) === cq.correct);
        if (cq.type === "number") g = await gradeWith(g, (ans) => { const n = parseFloat(String(ans).replace(",", ".")); return !isNaN(n) && n >= cq.min && n <= cq.max; });
      }
      const nq = g.q + 1;
      if (!QUESTIONS[nq]) { g = await recomputeTop(g); g.phase = "end"; await saveGame(g); return res.status(200).json({ ok: true, end: true }); }
      await redis.del(K.ans(nq));
      g.phase = "question"; g.q = nq;
      g.duration = Math.min(120, Math.max(10, Number(b.duration) || 30));
      g.startedAt = Date.now() + 1500;
      await saveGame(g);
      return res.status(200).json({ ok: true, q: nq });
    }

    if (a === "start") {
      const q = Number(b.q);
      if (!QUESTIONS[q]) return res.status(400).json({ error: "Pregunta inexistente." });
      if (g.graded.includes(q)) return res.status(409).json({ error: "Esa pregunta ya se puntuó; pasá a la siguiente." });
      await redis.del(K.ans(q));
      g.phase = "question";
      g.q = q;
      g.duration = Math.min(120, Math.max(10, Number(b.duration) || 30));
      g.startedAt = Date.now() + 1500; // un respiro para que todos vean la pregunta
      await saveGame(g);
      return res.status(200).json({ ok: true });
    }

    if (a === "reveal") {
      if (g.q < 0) return res.status(400).json({ error: "No hay pregunta activa." });
      if (g.phase !== "question" || (b.q !== undefined && Number(b.q) !== g.q)) return res.status(200).json({ ok: true, already: true });
      const q = QUESTIONS[g.q];
      g.phase = "reveal";
      if (q.type === "mc") g = await gradeWith(g, (ans) => Number(ans) === q.correct);
      if (q.type === "number")
        g = await gradeWith(g, (ans) => {
          const n = parseFloat(String(ans).replace(",", "."));
          return !isNaN(n) && n >= q.min && n <= q.max;
        });
      await saveGame(g);
      return res.status(200).json({ ok: true });
    }

    if (a === "grade") {
      const accepted = new Set((b.accepted || []).map(String));
      g = await gradeWith(g, (ans) => accepted.has(norm(ans)));
      await saveGame(g);
      return res.status(200).json({ ok: true });
    }

    if (a === "board" || a === "end" || a === "lobby") {
      g = await recomputeTop(g, a === "end" ? 25 : 10);
      g.phase = a;
      await saveGame(g);
      return res.status(200).json({ ok: true });
    }

    if (a === "reset") {
      const keys = [K.game, K.players, ...QUESTIONS.map((_, i) => K.ans(i))];
      await redis.del(...keys);
      await saveGame({ ...DEFAULT_GAME });
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: "Acción desconocida." });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Error del servidor: " + e.message });
  }
}
