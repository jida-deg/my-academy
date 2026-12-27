const crypto = require('crypto');
const {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const {
  getS3Config,
  browserS3Client,
  internalS3Client,
} = require('../config/s3');

const RESOURCE_PREFIX = 'resources/';

function createResourceKey(fileName) {
  const id = crypto.randomUUID();
  if (typeof fileName !== 'string') {
    return `${RESOURCE_PREFIX}${id}`;
  }

  const extensionMatch = fileName.trim().toLowerCase().match(/\.([a-z0-9]{1,10})$/);
  const extension = extensionMatch ? `.${extensionMatch[1]}` : '';
  return `${RESOURCE_PREFIX}${id}${extension}`;
}

function validateObjectKey(objectKey) {
  if (typeof objectKey !== 'string' || objectKey.trim() === '') {
    throw new Error('A valid S3 object key is required.');
  }

  const normalizedKey = objectKey.trim();
  if (!normalizedKey.startsWith(RESOURCE_PREFIX) || normalizedKey.includes('..')) {
    throw new Error('S3 object keys must be under resources/.');
  }

  return normalizedKey;
}

function normalizeExpiresIn(expiresIn) {
  const value =
    typeof expiresIn === 'number' ? expiresIn : Number(expiresIn);

  if (!Number.isInteger(value) || value < 1 || value > 604800) {
    throw new Error('Presigned URL expiration must be between 1 and 604800 seconds.');
  }

  return value;
}

async function generatePresignedPutUrl(options = {}) {
  const config = getS3Config();
  const normalizedOptions =
    options && typeof options === 'object' ? options : {};
  const objectKey = normalizedOptions.objectKey
    ? validateObjectKey(normalizedOptions.objectKey)
    : createResourceKey(normalizedOptions.fileName);
  const expiresIn = normalizeExpiresIn(normalizedOptions.expiresIn || 900);

  try {
    const commandOptions = {
      Bucket: config.bucket,
      Key: objectKey,
    };

    if (
      typeof normalizedOptions.contentType === 'string' &&
      normalizedOptions.contentType.trim()
    ) {
      commandOptions.ContentType = normalizedOptions.contentType.trim();
    }

    const url = await getSignedUrl(
      browserS3Client,
      new PutObjectCommand(commandOptions),
      { expiresIn }
    );

    return { key: objectKey, url };
  } catch (error) {
    const operationError = new Error('Failed to generate a presigned S3 PUT URL.');
    operationError.cause = error;
    operationError.statusCode = 500;
    throw operationError;
  }
}

async function generatePresignedGetUrl(options = {}, expiresInOption) {
  const config = getS3Config();
  const requestedKey =
    typeof options === 'string' ? options : options.objectKey;
  const objectKey = validateObjectKey(requestedKey);
  const expiresIn = normalizeExpiresIn(
    typeof options === 'object'
      ? (options.expiresIn || 900)
      : (expiresInOption || 900)
  );

  try {
    const url = await getSignedUrl(
      browserS3Client,
      new GetObjectCommand({
        Bucket: config.bucket,
        Key: objectKey,
      }),
      { expiresIn }
    );

    return { key: objectKey, url };
  } catch (error) {
    const operationError = new Error('Failed to generate a presigned S3 GET URL.');
    operationError.cause = error;
    operationError.statusCode = 500;
    throw operationError;
  }
}

async function deleteObject(options = {}) {
  const config = getS3Config();
  const objectKey =
    typeof options === 'string' ? options : options.objectKey;

  const key = validateObjectKey(objectKey);

  try {
    await internalS3Client.send(
      new DeleteObjectCommand({
        Bucket: config.bucket,
        Key: key,
      })
    );
  } catch (error) {
    const operationError = new Error('Failed to delete the S3 object.');
    operationError.cause = error;
    operationError.statusCode = 500;
    throw operationError;
  }
}

async function getObjectMetadata(options = {}) {
  const config = getS3Config();
  const objectKey =
    typeof options === 'string' ? options : options.objectKey;
  const key = validateObjectKey(objectKey);

  try {
    const response = await internalS3Client.send(
      new HeadObjectCommand({
        Bucket: config.bucket,
        Key: key,
      })
    );

    return {
      contentType: response.ContentType,
      contentLength: response.ContentLength,
    };
  } catch (error) {
    const statusCode =
      error.$metadata?.httpStatusCode === 404 ||
      error.name === 'NotFound' ||
      error.name === 'NoSuchKey'
        ? 400
        : 500;
    const operationError = new Error(
      statusCode === 400
        ? 'Uploaded S3 resource was not found.'
        : 'Failed to verify the S3 resource.'
    );
    operationError.cause = error;
    operationError.statusCode = statusCode;
    throw operationError;
  }
}

module.exports = {
  createResourceKey,
  generatePresignedPutUrl,
  generatePresignedGetUrl,
  deleteObject,
  getObjectMetadata,
  generatePutUrl: generatePresignedPutUrl,
  generateGetUrl: generatePresignedGetUrl,
};
