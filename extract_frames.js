const WebP = require('node-webpmux');
const fs = require('fs');
const path = require('path');

async function main() {
    const webpPath = path.join(__dirname, 'ezgif-462df25af144caf5.webp');
    const outputDir = path.join(__dirname, 'frames');
    
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    
    console.log("Cargando el archivo WebP animado...");
    const img = new WebP.Image();
    await img.load(webpPath);
    
    console.log("Descomprimiendo fotogramas...");
    const frames = await img.demux({ buffers: true });
    console.log(`Se encontraron ${frames.length} fotogramas.`);
    
    for (let i = 0; i < frames.length; i++) {
        const frameBuffer = Buffer.from(frames[i].buffer);
        const frameName = `frame_${String(i).padStart(4, '0')}.webp`;
        const outputPath = path.join(outputDir, frameName);
        fs.writeFileSync(outputPath, frameBuffer);
        if (i % 20 === 0) {
            console.log(`Fotograma ${i} guardado...`);
        }
    }
    console.log(`¡Extracción completada con éxito! ${frames.length} fotogramas guardados en '${outputDir}'.`);
}

main().catch(err => {
    console.error("Error al extraer fotogramas del WebP:", err);
    process.exit(1);
});
