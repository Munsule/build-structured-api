module.exports = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, allowUnknown: false });

    if (error) {
      error.status = 422;
      return next(error);
    }

    req.body = value;
    next();
  };
};
