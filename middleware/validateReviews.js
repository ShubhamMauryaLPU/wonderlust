const { reviewSchema } = require("../schema");
const ExpressError = require("../utils/ExpressError");
let validateReviews = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    throw new ExpressError(400, error);
  } else {
    next();
  }
};
module.exports=validateReviews;