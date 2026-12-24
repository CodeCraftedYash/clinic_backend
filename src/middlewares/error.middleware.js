import AppError from '../shared/errors/AppError.js';
import ApiResponse from '../shared/utils/apiResponse.js';

function errorMiddleware(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json(
      ApiResponse.error(err.code, err.message)
    );
  }

  console.error(err);
  return res.status(500).json(
    ApiResponse.error('INTERNAL_ERROR', 'Something went wrong')
  );
}

export { errorMiddleware };

export default { errorMiddleware };
