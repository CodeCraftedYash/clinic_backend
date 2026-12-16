const ApiResponse = require('../shared/utils/apiResponse');

function notFoundMiddleware(req, res) {
  res.status(404).json(ApiResponse.error('NOT_FOUND', 'Route not found'));
}

module.exports = notFoundMiddleware;
