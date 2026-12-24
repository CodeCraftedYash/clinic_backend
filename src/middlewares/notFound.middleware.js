import ApiResponse from '../shared/utils/apiResponse.js';

function notFoundMiddleware(req, res) {
  res.status(404).json(ApiResponse.error('NOT_FOUND', 'Route not found'));
}

export default notFoundMiddleware;
