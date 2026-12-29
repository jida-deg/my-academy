'use strict';

const courseContentForeignKeys = [
  ['Modules', 'Modules_course_id_fkey', 'course_id', 'Courses'],
  ['Lessons', 'Lessons_module_id_fkey', 'module_id', 'Modules'],
  [
    'LessonProgresses',
    'LessonProgresses_enrollment_id_fkey',
    'enrollment_id',
    'Enrollments',
  ],
  [
    'LessonProgresses',
    'LessonProgresses_lesson_id_fkey',
    'lesson_id',
    'Lessons',
  ],
];

async function setDeleteRule(queryInterface, onDelete, transaction) {
  for (const [table, constraint, column, parent] of courseContentForeignKeys) {
    await queryInterface.sequelize.query(
      `ALTER TABLE "${table}" DROP CONSTRAINT "${constraint}"`,
      { transaction }
    );
    await queryInterface.sequelize.query(
      `ALTER TABLE "${table}" ADD CONSTRAINT "${constraint}" FOREIGN KEY ("${column}") REFERENCES "${parent}" ("id")${onDelete ? ` ON DELETE ${onDelete}` : ''}`,
      { transaction }
    );
  }
}

module.exports = {
  async up(queryInterface) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      await setDeleteRule(queryInterface, 'CASCADE', transaction);
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },

  async down(queryInterface) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      await setDeleteRule(queryInterface, null, transaction);
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};
