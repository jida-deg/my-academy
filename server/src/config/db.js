const path = require('path');
require('dotenv').config({
  path: [
    path.resolve(__dirname, '../../.env'),
    path.resolve(__dirname, '../../../.env'),
  ],
});
const { Sequelize } = require('sequelize');

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    'DATABASE_URL is required. Set it in server/.env, the project-root .env, or the environment.'
  );
}

const dialectOptions =
  process.env.DATABASE_SSL === 'true'
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : undefined;

const sequelize = new Sequelize(databaseUrl, {
  dialect: 'postgres',
  dialectModule: require('pg'), // helps bundling on Vercel
  ...(dialectOptions && { dialectOptions }),
  pool: { max: 5, min: 0, idle: 10000 }, // keep small for serverless
});

module.exports = sequelize;
