export const ALLOWED_DOC_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/jpg",
];

export const MAX_DOC_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateDocumentFile(file: File): string | null {
  if (!ALLOWED_DOC_MIME_TYPES.includes(file.type)) {
    return "Invalid file type. Only PDF, JPG, JPEG, and PNG files are accepted.";
  }
  if (file.size > MAX_DOC_FILE_SIZE_BYTES) {
    return "File exceeds the 5 MB maximum size limit.";
  }
  return null;
}

export function formatFileSize(bytes: number): string {
  const sizeKb = Math.max(1, Math.round(bytes / 1024));
  return sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
}
