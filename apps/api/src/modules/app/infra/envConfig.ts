const REQUIRED_ENVS = [
  'NODE_ENV',
  'LOG_REQUESTS',
  'PORT',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASS',
  'DB_DATABASE',
  'SALT_ROUNDS',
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
