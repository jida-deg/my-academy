const test = require('node:test');
const assert = require('node:assert/strict');
const {
  MAX_RESOURCE_SIZE,
  validateFileMetadata,
  validateLessonLinks,
  validateStoredResource,
} = require('../src/services/resourceValidation');

const RESOURCE_KEY = 'resources/123e4567-e89b-42d3-a456-426614174000.pdf';

test('accepts supported document and image extension/MIME pairs', () => {
  assert.equal(validateFileMetadata('document.pdf', 'application/pdf', 100), null);
  assert.equal(validateFileMetadata('image.jpeg', 'image/jpeg', 100), null);
  assert.equal(validateFileMetadata('slide.pptx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 100), null);
});

test('rejects mismatched and unsupported extension/MIME pairs', () => {
  assert.match(
    validateFileMetadata('document.pdf', 'image/png', 100),
    /do not match/
  );
  assert.match(
    validateFileMetadata('archive.zip', 'application/zip', 100),
    /not an allowed/
  );
});

test('enforces positive size and the 10 MB limit for declared and uploaded resources', () => {
  assert.match(
    validateFileMetadata('document.pdf', 'application/pdf', 0),
    /positive/
  );
  assert.match(
    validateFileMetadata('document.pdf', 'application/pdf', MAX_RESOURCE_SIZE + 1),
    /10 MB/
  );
  assert.match(
    validateStoredResource(RESOURCE_KEY, 'application/pdf', MAX_RESOURCE_SIZE + 1),
    /10 MB/
  );
});

test('verifies S3 metadata matches the UUID key extension and approved MIME type', () => {
  assert.equal(
    validateStoredResource(RESOURCE_KEY, 'application/pdf', 100),
    null
  );
  assert.match(
    validateStoredResource(RESOURCE_KEY, 'image/png', 100),
    /do not match/
  );
  assert.match(
    validateStoredResource('resources/not-a-uuid.pdf', 'application/pdf', 100),
    /generated resource object key/
  );
});

test('requires video URLs and at least one resource for downloadable lessons', () => {
  assert.equal(validateLessonLinks('video', 'https://youtu.be/example', null), null);
  assert.match(validateLessonLinks('video', null, RESOURCE_KEY), /require a valid external URL/);
  assert.match(validateLessonLinks('download', null, null), /require an external URL or file_key/);
  assert.equal(validateLessonLinks('download', null, RESOURCE_KEY), null);
  assert.equal(validateLessonLinks('download', 'https://example.com/file', RESOURCE_KEY), null);
});
