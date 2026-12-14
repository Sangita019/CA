import { DOCUMENT_UPLOAD_LIMITS } from '../../components/document-upload-workflow/models/document-upload.models';

export type FileValidationError = 'EMPTY' | 'TYPE' | 'SIZE' | 'COUNT' | 'DUPLICATE' | 'SIGNATURE' | 'READ_FAILED';

export async function validateDocumentFiles(files: readonly File[]): Promise<FileValidationError | null> {
  if (!files.length || files.some(file => file.size === 0)) return 'EMPTY';
  if (files.some(file => file.size > DOCUMENT_UPLOAD_LIMITS.maxFileSizeBytes)) return 'SIZE';

  const keys = new Set<string>();
  let pdfCount = 0;
  for (const file of files) {
    const key = JSON.stringify([file.name, file.size, file.lastModified]);
    if (keys.has(key)) return 'DUPLICATE';
    keys.add(key);
    const pdf = /\.pdf$/i.test(file.name);
    const png = /\.png$/i.test(file.name);
    const jpeg = /\.(jpe?g|jfif)$/i.test(file.name);
    const mime = pdf ? 'application/pdf' : png ? 'image/png' : 'image/jpeg';
    if ((!pdf && !png && !jpeg) || (file.type && file.type !== mime)) return 'TYPE';
    if (pdf) pdfCount++;
  }
  if (pdfCount > DOCUMENT_UPLOAD_LIMITS.maxPdfFiles ||
      files.length - pdfCount > DOCUMENT_UPLOAD_LIMITS.maxImages ||
      (pdfCount > 0 && pdfCount !== files.length)) return 'COUNT';

  try {
    for (const file of files) {
      const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
      const signature = /\.pdf$/i.test(file.name) ? [37, 80, 68, 70, 45]
        : /\.png$/i.test(file.name) ? [137, 80, 78, 71, 13, 10, 26, 10]
        : [255, 216, 255];
      if (!signature.every((byte, index) => bytes[index] === byte)) return 'SIGNATURE';
    }
  } catch {
    return 'READ_FAILED';
  }
  return null;
}
