import os
import sys
import subprocess

try:
    from PIL import Image
except ImportError:
    print("Pillow no está instalado. Instalándolo ahora...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image

webp_path = "ezgif-462df25af144caf5.webp"
output_dir = "frames"
os.makedirs(output_dir, exist_ok=True)

print(f"Abriendo {webp_path}...")
im = Image.open(webp_path)

frame = 0
try:
    while True:
        im.seek(frame)
        # Convertimos a RGB para asegurar compatibilidad y optimización WebP
        frame_im = im.convert("RGB")
        frame_im.save(os.path.join(output_dir, f"frame_{frame:04d}.webp"), "webp", quality=80)
        if frame % 10 == 0:
            print(f"Fotograma {frame} extraído...")
        frame += 1
except EOFError:
    pass

print(f"¡Extracción completada! Se extrajeron {frame} fotogramas en la carpeta '{output_dir}'.")
