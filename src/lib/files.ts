const MAX_DATA_URL = 900_000;

const readAsDataURL = (file: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("This file could not be read."));
    reader.readAsDataURL(file);
  });

/** Shrinks a photo to a JPEG no larger than `maxSize` pixels on its long side. */
async function shrinkImage(file: File, maxSize: number, quality: number): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => {
      throw new Error("This image type isn't supported. Use a JPG or PNG.");
    });
    const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const prepareAvatar = (file: File) => shrinkImage(file, 256, 0.85);

export async function prepareReceipt(file: File): Promise<string> {
  if (file.type === "application/pdf") {
    const data = await readAsDataURL(file);
    if (data.length > MAX_DATA_URL) throw new Error("This PDF is too large. The limit is about 650 KB.");
    return data;
  }
  if (!file.type.startsWith("image/")) throw new Error("Choose a photo or a PDF.");
  for (const [size, quality] of [[1600, 0.8], [1200, 0.7], [900, 0.6]]) {
    const data = await shrinkImage(file, size, quality);
    if (data.length <= MAX_DATA_URL) return data;
  }
  throw new Error("This image is too large.");
}

export function downloadFile(content: BlobPart, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Receipts are stored as data URLs, which browsers refuse to open directly in a tab. */
export async function dataURLToObjectURL(dataURL: string) {
  return URL.createObjectURL(await (await fetch(dataURL)).blob());
}
