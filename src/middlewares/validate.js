function validate(schema, property = 'body') {
  return (req, res, next) => {
    try {
      const parsed = schema.parse(req[property]);

      if (property === 'body') {
        req.body = parsed;
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = validate;