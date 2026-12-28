# Ignar

Runner de plataformas para Android, sin conexión y sin mando en pantalla. Ignar corre solo y tú decides cuándo salta, rebota y golpea.

**[Descargar la APK](../../raw/main/Ignar.apk)**

Ábrela en el móvil y acepta instalar apps de esa fuente. Las versiones nuevas se instalan encima sin perder el progreso. No pide permiso de internet.

## Controles

- **Tocar:** saltar. Si mantienes el dedo, el salto es más largo.
- **Tocar contra una pared:** rebotar.
- **Deslizar hacia abajo:** golpear en picado en el aire, o deslizarse por el suelo.

## Modos

- **Reto:** 12 niveles de dificultad creciente, de una sola vez y sin puntos de control. Cuenta los intentos y guarda tu mejor porcentaje. Se pueden practicar con puntos de control.
- **Paseo:** 12 niveles tranquilos, con puntos de control y un rastro que marca el camino.
- **Sin fin:** empieza suave y se acelera cada 120 m. Un dragón te persigue: cada error lo acerca y, si encadenas un buen tramo, le ganas terreno. Guarda tu récord y tus cinco mejores carreras.

## Código

- `www/`: el juego. `core.js` tiene la física y las piezas, `levels.js` los niveles de Paseo, `hard.js` los de Reto y los tramos del modo sin fin, `hero.js` la animación del personaje (sus láminas se recortan con `process_hero.py`), `game.js` el resto del dibujo, los controles y los menús, y `sound.js` el sonido.
- `android/`: la app que lo envuelve. `bash android/build.sh` genera la APK con el SDK de Android, sin Gradle.
- `test/`: un programa que resuelve los niveles y mide su dificultad, por ejemplo `node test/reto.js 0`, `node test/levels.js 0` o `node test/endless.js 1`. Los niveles de Reto se componen con `gen.js`, `evolve.js`, `compose.js` y `junta.js`, a partir de `pools.txt`.
- `process_art.py`: recorta las láminas originales, que no están en el repositorio. Las imágenes ya procesadas están en `www/img`.

Para jugar en el ordenador: `python -m http.server --directory www`.

La firma de la APK usa una clave privada que no está aquí. Una APK compilada por tu cuenta llevará otra firma y no se podrá instalar encima de esta.
