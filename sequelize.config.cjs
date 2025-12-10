const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envFiles = [];
if (process.env.NODE_ENV) {
  envFiles.push(`.env.${process.env.NODE_ENV.toLowerCase()}`);
}
envFiles.push('.env');

for (const file of envFiles) {
  const resolved = path.resolve(file);
  if (fs.existsSync(resolved)) {
    dotenv.config({ path: resolved, override: true });
  }
}

function buildConfig() {
  return {
    username: process.env.SQL_USERNAME || 'postgres',
    password: process.env.SQL_PASSWORD || 'postgres',
    database: process.env.SQL_DATABASE || 'app_dev',
    host: process.env.SQL_HOST || '127.0.0.1',
    port: Number(process.env.SQL_PORT || 5432),
    dialect: process.env.SQL_DIALECT || 'postgres',
    logging: process.env.SQL_LOGGING === 'true',
    migrationStorage: 'sequelize',
    migrationStorageTableName: 'sequelize_migrations',
    seederStorage: 'sequelize',
    seederStorageTableName: 'sequelize_seeders'
  };
}

module.exports = {
  development: buildConfig(),
  uat: buildConfig(),
  production: buildConfig(),
  test: buildConfig()
};
