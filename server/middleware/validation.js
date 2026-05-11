import { validationResult } from 'express-validator';

// Security: express-validator middleware — sanitizes and validates input on the server side
// This prevents SQL injection, XSS, and malformed data from reaching the database.
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};
