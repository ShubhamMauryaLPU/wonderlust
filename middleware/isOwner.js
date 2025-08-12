const Listings = require("../model/listings");

module.exports.isOnwer = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listings.findById(id);
  if (!listing.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to edit or delete");
    return res.redirect(`/listings/${id}`);
  }
  next();
};
