export interface CompressedImageResult {
  dataUrl: string;
  width: number;
  height: number;
  sizeKB: number;
}

const MAX_WIDTH = 1200;
const JPEG_QUALITY = 0.75;

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Gagal membaca file gambar. Pastikan format foto valid.'));
    };
    img.src = objectUrl;
  });
}

function estimateBase64SizeKB(dataUrl: string): number {
  const base64Part = dataUrl.split(',')[1] || '';
  const bytes = Math.ceil((base64Part.length * 3) / 4);
  return Math.max(1, Math.round(bytes / 1024));
}

/**
 * Compress an uploaded image client-side using HTML5 Canvas.
 * Resizes proportionally to a max width of 1200px and encodes as JPEG (~75% quality).
 */
export async function compressImageFile(file: File): Promise<CompressedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File yang dipilih bukan gambar.');
  }

  let source: ImageBitmap | HTMLImageElement;
  let origWidth = 0;
  let origHeight = 0;
  let isBitmap = false;

  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      source = bitmap;
      origWidth = bitmap.width;
      origHeight = bitmap.height;
      isBitmap = true;
    } catch {
      const img = await loadImageElement(file);
      source = img;
      origWidth = img.naturalWidth;
      origHeight = img.naturalHeight;
    }
  } else {
    const img = await loadImageElement(file);
    source = img;
    origWidth = img.naturalWidth;
    origHeight = img.naturalHeight;
  }

  try {
    const scale = origWidth > MAX_WIDTH ? MAX_WIDTH / origWidth : 1;
    const targetWidth = Math.max(1, Math.round(origWidth * scale));
    const targetHeight = Math.max(1, Math.round(origHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser tidak mendukung pemrosesan gambar Canvas.');
    }

    // Fill white background so PNGs with transparency don't get black backgrounds in JPEG
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

    const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
    return {
      dataUrl,
      width: targetWidth,
      height: targetHeight,
      sizeKB: estimateBase64SizeKB(dataUrl),
    };
  } finally {
    if (isBitmap && 'close' in source) {
      source.close();
    }
  }
}
