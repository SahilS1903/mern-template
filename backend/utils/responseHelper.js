// Response helper functions
const sendResponse = (res, statusCode, success, message, data = null) => {
  const response = {
    success,
    message
  };

  if (data) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

const sendError = (res, statusCode = 500, message = 'Internal Server Error') => {
  return sendResponse(res, statusCode, false, message);
};

const sendSuccess = (res, statusCode = 200, message = 'Success', data = null) => {
  return sendResponse(res, statusCode, true, message, data);
};

module.exports = {
  sendResponse,
  sendError,
  sendSuccess
};
