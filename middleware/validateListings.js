const { listingSchema } = require("../schema");
const ExpressError = require("../utils/ExpressError");

let validateListings = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    throw new ExpressError(400, error);
  } else {
    next();
  }
};
module.exports=validateListings;