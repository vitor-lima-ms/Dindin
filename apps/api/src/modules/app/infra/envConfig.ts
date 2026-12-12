const REQUIRED_ENVS = [
  'NODE_ENV',
  'API_BASE_URL',
  'PORT',
  'LOG_REQUESTS',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASS',
  'DB_DATABASE',
  'CORS_ORIGIN',
  'SALT_ROUNDS',
  'RESEND_API_KEY',
  'FROM_MAIL',
  'TEMPLATE_ID',
  'MAILER_ENDPOINT',
] as const;

export default () => {
  for (const requiredEnv of REQUIRED_ENVS) {
    const envValue = process.env[requiredEnv];
    if (!envValue)
      throw new Error(
        `Variável de ambiente requerida ${requiredEnv} não foi definida`,
      );
  }

  return { nodeEnv: process.env['NODE_ENV'] };
};
