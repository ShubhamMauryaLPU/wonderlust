const { userSchema } = require("../schema");
const ExpressError = require("../utils/ExpressError");
const userValidate = (req, res, next) => {
  let { error } = userSchema.validate(req.body);
  if (error) {
    throw new ExpressError(400, error);
  } else {
    next();
  }
};
module.exports = userValidate;
