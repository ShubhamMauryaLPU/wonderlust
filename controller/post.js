const Listings = require("../model/listings");
const Review = require("../model/reviews");

module.exports.create = async (req, res) => {
  const listing = await Listings.findById(req.params.id);
  let newReview = new Review(req.body.reviews);
  // console.log(listing)
  newReview.author = req.user._id;
  listing.reviews.push(newReview);
  // console.log(newReview);
  await newReview.save();
  await listing.save();
  req.flash("success", "Your post is displayed");
  res.redirect(`/listings/${req.params.id}`);
};

module.exports.delete = async (req, res) => {
  const { id, reviewId } = req.params;
  await Review.findByIdAndDelete(reviewId);
  await Listings.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  res.redirect(`/listings/${id}`);
};
