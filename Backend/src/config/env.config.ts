export interface EnvironmentVariables {
  PORT: number;
  MONGO_URI: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
}

export const envConfig = (): EnvironmentVariables => ({
  PORT: parseInt(process.env.PORT ?? '4000', 10),
  MONGO_URI: process.env.MONGO_URI ?? 'mongodb://localhost:27017/url-shortener',
  JWT_SECRET: process.env.JWT_SECRET ?? 'default_jwt_secret_key_antigravity',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '1d',
});
