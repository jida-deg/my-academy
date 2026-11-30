'use strict';

// sequelize-cli configuration.
//
// Loaded by sequelize-cli via `.sequelizerc`. Load the server or project-root
// .env so the CLI and application use the same DATABASE_URL.
//
//   - use_env_variable tells sequelize-cli to pull the connection string from
//     the named environment variable (set below by dotenv).
//   - env values (development/test/production) all share the connection URI.
//
const path = require('path');
require('dotenv').config({
  path: [
    path.resolve(__dirname, '../.env'),
    path.resolve(__dirname, '../../.env'),
  ],
});

const dialectOptions =
  process.env.DATABASE_SSL === 'true'
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : undefined;

const base = {
  use_env_variable: 'DATABASE_URL',
  dialect: 'postgres',
  logging: false,
  ...(dialectOptions && { dialectOptions }),
};

module.exports = {
  development: { ...base },
  test: { ...base },
  production: { ...base },
};
