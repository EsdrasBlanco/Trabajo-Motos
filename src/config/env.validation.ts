import Joi from 'joi';

export type NodeEnv = 'development' | 'production' | 'test';
export type Currency = 'BOB' | 'USD';

export interface EnvVars {
  NODE_ENV: NodeEnv;
  PORT: number;
  API_PREFIX: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  BCRYPT_SALT_ROUNDS: number;
  SHOP_NAME: string;
  CURRENCY: Currency;
  MAX_DISCOUNT_PERCENT: number;
}

export const envValidationSchema = Joi.object<EnvVars, true>({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().integer().min(1).max(65535).default(3000),
  API_PREFIX: Joi.string().pattern(/^\S+$/).required(),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql'] })
    .required(),
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRES_IN: Joi.string()
    .pattern(/^\d+[smhd]$/)
    .required(),
  BCRYPT_SALT_ROUNDS: Joi.number().integer().min(8).max(14).default(10),
  SHOP_NAME: Joi.string().min(3).max(50).required(),
  CURRENCY: Joi.string().valid('BOB', 'USD').required(),
  MAX_DISCOUNT_PERCENT: Joi.number().integer().min(0).max(50).default(0),
});

export const envValidationOptions = {
  libraryOptions: {
    abortEarly: false,
    allowUnknown: true,
    convert: true,
  } satisfies Joi.ValidationOptions,
};
