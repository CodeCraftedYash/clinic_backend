const { BadRequestError } = require('../shared/errors/HttpErrors');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(rules) {
  return (req, res, next) => {
    const body = req.body || {};

    for (const [field, rule] of Object.entries(rules)) {
      const value = body[field];
      const missing = value === undefined || value === null;

      if (rule.required && (missing || value === '')) {
        return next(new BadRequestError(`${field} is required`));
      }

      if (missing) {
        continue;
      }

      if (rule.type === 'string' && typeof value !== 'string') {
        return next(new BadRequestError(`${field} must be a string`));
      }

      if (rule.type === 'email' && (
        typeof value !== 'string' || !emailPattern.test(value)
      )) {
        return next(new BadRequestError(`${field} must be a valid email`));
      }

      if (rule.min !== undefined) {
        if (typeof value !== 'string') {
          return next(new BadRequestError(`${field} must be a string`));
        }

        if (value.length < rule.min) {
          return next(new BadRequestError(`${field} must be at least ${rule.min} characters`));
        }
      }
    }

    return next();
  };
}

module.exports = validate;
