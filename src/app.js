const express = require('express');
const cors = require('cors');
const prisma = require('./config/db');
const ApiResponse = require('./shared/utils/apiResponse');
const { InternalServerError } = require('./shared/errors/HttpErrors');
const notFoundMiddleware = require('./middlewares/notFound.middleware');
const { errorMiddleware } = require('./middlewares/error.middleware');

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

module.exports = app;
