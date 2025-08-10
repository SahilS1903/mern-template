// Database helper functions
const handleCastError = (err) => {
  const message = `Resource not found with id of ${err.value}`;
  return { message, statusCode: 404 };
};

const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const message = `${field} already exists`;
  return { message, statusCode: 400 };
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map(error => error.message);
  const message = errors.join(', ');
  return { message, statusCode: 400 };
};

module.exports = {
  handleCastError,
  handleDuplicateKeyError,
  handleValidationError
};
