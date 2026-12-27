const { S3Client } = require('@aws-sdk/client-s3');

const DEFAULT_REGION = 'us-east-1';
const DEFAULT_BUCKET = 'academy-resources';
const DEFAULT_BROWSER_ENDPOINT = 'http://localhost:4566';

function getS3Config() {
  const region = process.env.AWS_REGION || DEFAULT_REGION;
  const bucket = process.env.AWS_S3_BUCKET || DEFAULT_BUCKET;
  const internalEndpoint = process.env.AWS_S3_ENDPOINT || undefined;
  const browserEndpoint =
    process.env.AWS_S3_BROWSER_ENDPOINT ||
    (internalEndpoint ? DEFAULT_BROWSER_ENDPOINT : undefined);
  const forcePathStyle =
    process.env.AWS_S3_FORCE_PATH_STYLE !== undefined
      ? process.env.AWS_S3_FORCE_PATH_STYLE === 'true'
      : Boolean(internalEndpoint);

  if (!region.trim()) {
    throw new Error('AWS_REGION is invalid or empty.');
  }

  if (!bucket.trim()) {
    throw new Error('AWS_S3_BUCKET is invalid or empty.');
  }

  for (const [name, endpoint] of [
    ['AWS_S3_ENDPOINT', internalEndpoint],
    ['AWS_S3_BROWSER_ENDPOINT', browserEndpoint],
  ]) {
    if (
      endpoint &&
      !/^https?:\/\//i.test(endpoint)
    ) {
      throw new Error(`${name} must be an HTTP or HTTPS URL.`);
    }
  }

  return {
    region,
    bucket,
    internalEndpoint,
    browserEndpoint,
    forcePathStyle,
  };
}

function createS3Client(browserFacing = false) {
  const config = getS3Config();
  const endpoint = browserFacing
    ? config.browserEndpoint
    : config.internalEndpoint;

  const clientConfig = {
    region: config.region,
    forcePathStyle: config.forcePathStyle,
  };

  if (endpoint) {
    clientConfig.endpoint = endpoint;
  }

  return new S3Client(clientConfig);
}

const internalS3Client = createS3Client(false);
const browserS3Client = createS3Client(true);

module.exports = {
  getS3Config,
  createS3Client,
  internalS3Client,
  browserS3Client,
};
