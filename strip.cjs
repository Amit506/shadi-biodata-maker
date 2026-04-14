const Jimp = require('jimp');
const fs = require('fs');

async function processImages() {
  const files = fs.readdirSync('./public/designs').filter(f => f.startsWith('god_') && f.endsWith('.png'));
  for (let file of files) {
    const path = './public/designs/' + file;
    try {
      const img = await Jimp.read(path);
      img.scan(0, 0, img.bitmap.width, img.bitmap.height, function(x, y, idx) {
        const r = this.bitmap.data[idx + 0];
        const g = this.bitmap.data[idx + 1];
        const b = this.bitmap.data[idx + 2];
        // Only keep the dark strokes, turn white background transparent
        if (r > 200 && g > 200 && b > 200) {
          this.bitmap.data[idx + 3] = 0; 
        }
      });
      await img.writeAsync(path);
      console.log('Processed', file);
    } catch(e) {
      console.error(e);
    }
  }
}
processImages();
