const test = require('node:test');
const assert = require('node:assert/strict');
const models = require('../src/models');
const { deleteCourse } = require('../src/controllers/courseController');

test('returns conflict when enrollments prevent course deletion', async (t) => {
  t.mock.method(models.User, 'findByPk', async () => ({ role: 'super_admin' }));
  t.mock.method(models.Course, 'findByPk', async () => ({
    category_id: 'category-id',
    destroy: async () => {
      const error = new Error('foreign key violation');
      error.name = 'SequelizeForeignKeyConstraintError';
      error.parent = { constraint: 'Enrollments_course_id_fkey' };
      throw error;
    },
  }));

  let statusCode;
  let body;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(responseBody) {
      body = responseBody;
      return this;
    },
  };

  await deleteCourse(
    { params: { id: 'course-id' }, user: { id: 'admin-id' } },
    res
  );

  assert.equal(statusCode, 409);
  assert.deepEqual(body, {
    error: 'Course cannot be deleted while student enrollments exist.',
  });
});
