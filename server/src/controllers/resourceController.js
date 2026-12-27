const { User, Course, Module } = require('../models');
const { generatePresignedPutUrl } = require('../services/s3Service');
const {
  MAX_RESOURCE_SIZE,
  validateFileMetadata,
} = require('../services/resourceValidation');
const PRESIGNED_PUT_EXPIRATION_SECONDS = 900;


exports.generateResourceUploadUrl = async (req, res, next) => {
  const { courseId, moduleId } = req.params;
  const { fileName, contentType, size } = req.body;

  try {
    const currentUser = await User.findByPk(req.user.id);
    if (!currentUser) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found.' });
    }

    if (
      currentUser.role === 'category_admin' &&
      currentUser.category_id !== course.category_id
    ) {
      return res.status(403).json({
        error:
          'Category admin can only manage lessons for courses in their own category.',
      });
    }

    const module = await Module.findByPk(moduleId);
    if (!module || module.course_id !== courseId) {
      return res
        .status(404)
        .json({ error: 'Module not found for this course.' });
    }

    const normalizedContentType =
      typeof contentType === 'string' ? contentType.trim().toLowerCase() : '';
    const parsedSize = typeof size === 'string' ? Number(size) : size;
    const validationError = validateFileMetadata(
      fileName,
      normalizedContentType,
      parsedSize
    );

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const result = await generatePresignedPutUrl({
      fileName,
      contentType: normalizedContentType,
      expiresIn: PRESIGNED_PUT_EXPIRATION_SECONDS,
    });

    const expiresAt = new Date(
      Date.now() + PRESIGNED_PUT_EXPIRATION_SECONDS * 1000
    ).toISOString();

    return res.status(200).json({
      objectKey: result.key,
      uploadUrl: result.url,
      expiresIn: PRESIGNED_PUT_EXPIRATION_SECONDS,
      expiresAt,
    });
  } catch (error) {
    next(error);
  }
};
