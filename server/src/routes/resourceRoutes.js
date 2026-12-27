const express = require('express');
const { body, param } = require('express-validator');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  generateResourceUploadUrl,
} = require('../controllers/resourceController');

const router = express.Router();

router.post(
  '/courses/:courseId/modules/:moduleId/resources/upload-url',
  [
    param('courseId')
      .isUUID()
      .withMessage('A valid courseId is required.'),
    param('moduleId')
      .isUUID()
      .withMessage('A valid moduleId is required.'),
    body('fileName')
      .trim()
      .notEmpty()
      .withMessage('fileName is required.')
      .bail()
      .isLength({ max: 255 })
      .withMessage('fileName must not exceed 255 characters.'),
    body('contentType')
      .trim()
      .notEmpty()
      .withMessage('contentType is required.')
      .bail()
      .isString()
      .withMessage('contentType must be text.')
      .toLowerCase(),
    body('size')
      .notEmpty()
      .withMessage('size is required.')
      .bail()
      .custom((value) => {
        const parsed = typeof value === 'string' ? Number(value) : value;
        return Number.isFinite(parsed) && parsed > 0;
      })
      .withMessage('size must be a positive number.')
      .bail()
      .custom((value) => {
        const parsed = typeof value === 'string' ? Number(value) : value;
        return parsed <= 10 * 1024 * 1024;
      })
      .withMessage('File size must not exceed 10 MB.'),
  ],
  validate,
  authenticate,
  authorize('super_admin', 'category_admin'),
  generateResourceUploadUrl
);

module.exports = router;
