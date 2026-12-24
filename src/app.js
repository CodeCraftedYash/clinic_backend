import express from 'express';
import cors from 'cors';
import prisma from './config/db.js';
import ApiResponse from './shared/utils/apiResponse.js';
import HttpErrors from './shared/errors/HttpErrors.js';
import notFoundMiddleware from './middlewares/notFound.middleware.js';
import errorMiddlewareModule from './middlewares/error.middleware.js';

const { InternalServerError } = HttpErrors;
const { errorMiddleware } = errorMiddlewareModule;

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json(ApiResponse.success({ db: 'ok' }));
  } catch {
    throw new InternalServerError('Database unreachable');
  }
});

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
