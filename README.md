# Ignar

Runner de plataformas para Android, sin conexión y sin mando en pantalla. Ignar corre solo y tú decides cuándo salta, rebota y golpea.

**[Descargar la APK](../../raw/main/Ignar.apk)**

Ábrela en el móvil y acepta instalar apps de esa fuente. Las versiones nuevas se instalan encima sin perder el progreso. No pide permiso de internet.

## Controles

- **Tocar:** saltar. Si mantienes el dedo, el salto es más largo.
- **Tocar contra una pared:** rebotar.
- **Deslizar hacia abajo:** golpear en picado en el aire, o deslizarse por el suelo.

Tiene 12 niveles y un modo sin fin.

## Código

- `www/`: el juego. `core.js` tiene la física y las piezas, `levels.js` los niveles, `game.js` el dibujo, los controles y los menús, y `sound.js` el sonido.
- `android/`: la app que lo envuelve. `bash android/build.sh` genera la APK con el SDK de Android, sin Gradle.
- `test/`: un programa que resuelve los niveles, por ejemplo `node test/levels.js 0` o `node test/endless.js 1`.
- `process_art.py`: recorta las láminas originales, que no están en el repositorio. Las imágenes ya procesadas están en `www/img`.

Para jugar en el ordenador: `python -m http.server --directory www`.

La firma de la APK usa una clave privada que no está aquí. Una APK compilada por tu cuenta llevará otra firma y no se podrá instalar encima de esta.
