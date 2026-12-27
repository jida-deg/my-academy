'use strict';

const { DataTypes } = require('sequelize');

module.exports = {
  async up(queryInterface) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      await queryInterface.changeColumn(
        'Lessons',
        'url',
        {
          type: DataTypes.STRING,
          allowNull: true,
        },
        { transaction }
      );

      await queryInterface.addColumn(
        'Lessons',
        'file_key',
        {
          type: DataTypes.STRING,
          allowNull: true,
        },
        { transaction }
      );

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },

  async down(queryInterface) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      const [rows] = await queryInterface.sequelize.query(
        'SELECT COUNT(*)::int AS null_url_count FROM "Lessons" WHERE "url" IS NULL',
        { transaction }
      );

      if (Number(rows[0].null_url_count) > 0) {
        throw new Error(
          'Cannot reverse file_key migration while Lessons contain null url values.'
        );
      }

      await queryInterface.removeColumn('Lessons', 'file_key', { transaction });
      await queryInterface.changeColumn(
        'Lessons',
        'url',
        {
          type: DataTypes.STRING,
          allowNull: false,
        },
        { transaction }
      );

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};
