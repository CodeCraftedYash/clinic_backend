import 'dotenv/config';

const { DATABASE_URL } = process.env;

if (!DATABASE_URL) {
  throw new Error('Missing required environment variable: DATABASE_URL');
}

export default {
  PORT: process.env.PORT || 3000,
  DATABASE_URL,
};
