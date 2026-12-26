# Mazmorra de cinco (online)

Juego cooperativo de mazmorras para hasta 5 jugadores por sala.

## 1. Subirlo a GitHub
1. Crea una cuenta en https://github.com si no la tienes.
2. Pulsa **+** (arriba a la derecha) > **New repository**. Nombre: `mazmorra-de-cinco`. Pulsa **Create repository**.
3. En la página del repositorio vacío, pulsa **uploading an existing file**.
4. Descomprime el zip y arrastra **los archivos** (no la carpeta): `index.html`, `server.js`, `package.json`, `render.yaml` y `README.md`.
5. Pulsa **Commit changes**.

## 2. Publicarlo en Render
1. Entra en https://render.com y regístrate con tu cuenta de GitHub.
2. Pulsa **New** > **Web Service** y elige el repositorio `mazmorra-de-cinco`.
3. Comprueba: Language **Node**, Build Command `npm install`, Start Command `npm start`, Instance Type **Free**.
4. Pulsa **Deploy Web Service** y espera a que ponga **Live**.
5. Tu juego estará en la dirección `https://….onrender.com` que aparece arriba.

## 3. Jugar
- Al pulsar **Jugar online** entras en la sala de espera. Cuando todos marcan **Estoy listo**, entráis en la cueva y empieza la partida.
- Envía la dirección a tus amigos y pulsad **Jugar online**.
- Para una sala privada añade `?sala=nombre` al final de la dirección, por ejemplo `…onrender.com/?sala=amigos`.
- El primero que entra en la partida es el anfitrión y su navegador mueve el mundo: debe dejar la pestaña visible.
- El plan gratuito se duerme tras 15 minutos sin uso; al volver a entrar tarda cerca de un minuto en despertar.

## Probarlo en tu ordenador
    npm install
    npm start
Abre http://localhost:3000 en dos ventanas.

## Fondo del menú
El juego trae su propio fondo. Para usar otra imagen de la que tengas licencia, súbela al repositorio con el nombre `fondo.jpg` (mejor cuadrada, con la entrada en el centro).

## Actualizar
Sube los archivos nuevos al repositorio; Render vuelve a desplegar solo.
