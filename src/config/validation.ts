import Joi from 'joi';

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'uat', 'production', 'test')
    .default('development'),
  APP_PORT: Joi.number().port().default(3000),
  GLOBAL_PREFIX: Joi.string().allow('', null).default(''),
  SQL_DIALECT: Joi.string()
    .valid('mysql', 'postgres', 'mariadb', 'sqlite', 'mssql')
    .default('postgres'),
  SQL_HOST: Joi.string().hostname().default('localhost'),
  SQL_PORT: Joi.number().port().default(5432),
  SQL_USERNAME: Joi.string().default('postgres'),
  SQL_PASSWORD: Joi.string().allow('', null).default(''),
  SQL_DATABASE: Joi.string().default('app'),
  SQL_LOGGING: Joi.boolean().truthy('true').falsy('false').default(false),
  SEVALLA_PROJECT_ID: Joi.string().default(''),
  SEVALLA_API_KEY: Joi.string().allow('', null).default('')
});
