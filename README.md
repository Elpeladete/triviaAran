# Trivia Cena de Fin de Año · Arán Tecnologías

Juego de trivia para 40–45 personas. Cada uno entra desde el celular **solo con su nombre** (sin cuentas), responde en 30 segundos, tiene un único **Comodín Duplicador de Puntos** ×2 y ve la tabla.

## Pantallas

| Dirección | Para qué |
|---|---|
| `/` | Jugadores (lo abre el QR) |
| `/pantalla.html` | Proyector: QR, pregunta, cuenta regresiva, respuesta y top 10 |
| `/conductor.html` | Control del conductor, con PIN (lanzar, cerrar, puntuar, tabla, final, reiniciar) |

## Publicar en Vercel (una sola vez)

1. En Vercel: **Add New → Project** e importá este repositorio. Framework: *Other*. Sin build. Deploy.
2. En el proyecto: **Storage → Create Database → Upstash for Redis** (plan gratis) y conectala al proyecto. Eso crea solas las variables `KV_REST_API_URL` y `KV_REST_API_TOKEN`.
3. (Opcional) En **Settings → Environment Variables** agregá `HOST_PIN` si querés proteger el panel del conductor con PIN. Sin esa variable, `/conductor.html` abre directo.
4. **Deployments → Redeploy** para que tome las variables.

## Cómo se juega

1. Proyectá `/pantalla.html`. Muestra el QR; la gente entra con su nombre.
2. En el celular o notebook del conductor abrí `/conductor.html` e ingresá el PIN.
3. Elegí la pregunta y tocá **Lanzar pregunta**. Corre el tiempo (30 s por defecto).
4. Tocá **Cerrar y mostrar respuesta**.
   - Opción múltiple, V/F y el desempate numérico (4 a 6) se puntúan solos.
   - Preguntas abiertas: aparecen las respuestas agrupadas; marcá las correctas y tocá **Puntuar esta pregunta**.
5. **Tabla** muestra el top 10 en la pantalla y en los celulares. **Final** muestra el resultado final.

Puntos: 100 por pregunta 1, 200 por pregunta 2, 300 por pregunta 3, y así sucesivamente, más hasta 50 puntos por rapidez. El Comodín Duplicador de Puntos duplica solo los puntos base de una pregunta, una sola vez por jugador.

Antes de la cena: probá con 3 o 4 celulares y después tocá **Reiniciar todo**.

Las preguntas están en `lib/questions.js`.
