class ApiResponse {
  static success(data, message = 'OK') {
    return { success: true, message, data };
  }

  static error(code, message) {
    return { success: false, error: { code, message } };
  }
}

module.exports = ApiResponse;
