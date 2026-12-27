const MAX_RESOURCE_SIZE = 10 * 1024 * 1024;

const MIME_TO_EXTENSIONS = {
  'application/pdf': ['pdf'],
  'application/msword': ['doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['docx'],
  'application/vnd.ms-excel': ['xls'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['xlsx'],
  'application/vnd.ms-powerpoint': ['ppt'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['pptx'],
  'text/plain': ['txt'],
  'image/jpeg': ['jpg', 'jpeg'],
  'image/png': ['png'],
  'image/webp': ['webp'],
};

function getFileExtension(fileName) {
  if (typeof fileName !== 'string') return '';
  const match = fileName.trim().toLowerCase().match(/\.([a-z0-9]{1,10})$/);
  return match ? match[1] : '';
}

function normalizeContentType(contentType) {
  if (typeof contentType !== 'string') return '';
  return contentType.split(';', 1)[0].trim().toLowerCase();
}

function validateFileMetadata(fileName, contentType, size) {
  const extension = getFileExtension(fileName);
  const normalizedContentType = normalizeContentType(contentType);
  if (!extension) {
    return 'File name must include a supported file extension.';
  }

  if (
    !Object.prototype.hasOwnProperty.call(
      MIME_TO_EXTENSIONS,
      normalizedContentType
    )
  ) {
    return 'Content type is not an allowed document or image type.';
  }

  if (!MIME_TO_EXTENSIONS[normalizedContentType].includes(extension)) {
    return 'File name extension and content type do not match.';
  }

  if (!Number.isFinite(size) || size <= 0) {
    return 'Size must be a positive number.';
  }

  if (size > MAX_RESOURCE_SIZE) {
    return 'File size must not exceed 10 MB.';
  }

  return null;
}

function validateStoredResource(objectKey, contentType, contentLength) {
  if (
    typeof objectKey !== 'string' ||
    !/^resources\/[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.[a-z0-9]{1,10}$/i.test(
      objectKey
    )
  ) {
    return 'file_key must be a generated resource object key.';
  }

  const extension = getFileExtension(objectKey);
  const normalizedContentType = normalizeContentType(contentType);
  if (
    !Object.prototype.hasOwnProperty.call(
      MIME_TO_EXTENSIONS,
      normalizedContentType
    ) ||
    !MIME_TO_EXTENSIONS[normalizedContentType].includes(extension)
  ) {
    return 'Uploaded resource extension and content type do not match an allowed type.';
  }

  if (!Number.isFinite(contentLength) || contentLength <= 0) {
    return 'Uploaded resource is empty or has invalid size.';
  }

  if (contentLength > MAX_RESOURCE_SIZE) {
    return 'Uploaded resource exceeds the 10 MB limit.';
  }

  return null;
}

function isValidExternalUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return false;

  try {
    const candidateUrl = /^[a-z][a-z0-9+.-]*:\/\//i.test(value)
      ? value
      : `https://${value}`;
    const parsedUrl = new URL(candidateUrl);
    return (
      ['http:', 'https:'].includes(parsedUrl.protocol) &&
      parsedUrl.hostname.length > 0
    );
  } catch {
    return false;
  }
}

function validateLessonLinks(type, url, fileKey) {
  if (type === 'video' && !isValidExternalUrl(url)) {
    return 'Video lessons require a valid external URL.';
  }

  if (type === 'download' && !url && !fileKey) {
    return 'Download lessons require an external URL or file_key.';
  }

  if (url && !isValidExternalUrl(url)) {
    return 'A valid external URL is required.';
  }

  if (fileKey && typeof fileKey !== 'string') {
    return 'file_key must be text.';
  }

  return null;
}

module.exports = {
  MAX_RESOURCE_SIZE,
  getFileExtension,
  normalizeContentType,
  validateFileMetadata,
  validateStoredResource,
  validateLessonLinks,
};
