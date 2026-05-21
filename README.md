# ARQVIS - Cinematic Architecture Experience

Este proyecto contiene la web del estudio de arquitectura de lujo, integrando un diseño ultra-minimalista y un hero interactivamente controlado por el *scroll* (Scroll-Driven).

## 🚀 Cómo abrir el proyecto

1. Abre la carpeta `Carpeta Local Web Antigravity-01`.
2. Haz doble clic en el archivo `index.html`. Se abrirá automáticamente en tu navegador predeterminado.
3. *Opcional:* Para una mejor experiencia (y evitar bloqueos de CORS en algunos navegadores al cargar videos locales), puedes usar una extensión como "Live Server" en VS Code.

## 🎥 Sobre el Hero "Scroll-Driven" (IMPORTANTE)

El diseño exige que la animación avance según haces scroll. Los navegadores web **no pueden hacer "scrub" (avanzar/retroceder cuadros) nativamente sobre imágenes animadas `.webp`**. 

La mejor práctica de la industria para lograr la máxima fluidez que busca este proyecto es usar un video `.mp4` optimizado.

El código ya está programado para funcionar de esta manera, buscando el archivo `hero-animation.mp4`. Actualmente muestra tu `ezgif-462df25af144caf5.webp` a modo de "poster" (fallback temporal).

### Cómo generar el video `hero-animation.mp4`

Ya que FFmpeg no estaba disponible en la terminal de tu entorno para que yo lo ejecutara automáticamente, debes generar el video tú mismo. Tienes dos opciones:

**Opción A (Recomendada): Usar FFmpeg**
Si instalas FFmpeg en Windows, abre una terminal en esta misma carpeta y ejecuta este comando exacto:
```bash
ffmpeg -i ezgif-462df25af144caf5.webp -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -vcodec libx264 -g 10 -pix_fmt yuv420p hero-animation.mp4
```
*(Nota: El parámetro `-g 10` es el secreto aquí; fuerza un keyframe cada 10 fotogramas, lo que hace que el video responda increíblemente rápido al scroll).*

**Opción B: Conversor Online**
1. Entra a una página como CloudConvert o Ezgif.
2. Convierte tu archivo `ezgif-462df25af144caf5.webp` a `MP4`.
3. Renombra el archivo descargado a `hero-animation.mp4` y colócalo en esta carpeta.
*(El rendimiento podría ser un poco menor que usando el comando de arriba, pero funcionará).*

## ✏️ Dónde cambiar los assets

Si en el futuro deseas cambiar los recursos visuales, busca estas líneas en `index.html`:

- **Logo del menú superior:** 
  Busca la etiqueta `<img src="ARQVIS-Imagen Portada-4K.png"...>` en la línea ~92.
- **Video del Hero:** 
  Busca la etiqueta `<source src="hero-animation.mp4"...>` en la línea ~108.
- **Manifiesto:** 
  Modifica el texto "La materialización de lo extraordinario" dentro de la etiqueta `<section id="manifesto">`.
- **Proyectos:**
  Las rutas de las imágenes están en las etiquetas `<img src="...">` dentro de la sección con `id="proyectos"`.

---
*Diseño generado y optimizado para una experiencia premium, sin distracciones visuales y foco total en la arquitectura.*
