const express = require("express");
const router = express.Router({ mergeParams: true });
const asyncWarp = require("../utils/asyncWarp");
const { isLoggedIn } = require("../middleware/isLoggedIn");
const { isReviewAuthor } = require("../middleware/isReviewAuthor");
const postController = require("../controller/post");
const validateReviews = require("../middleware/validateReviews");

//reviews
router.post("/", isLoggedIn, validateReviews, asyncWarp(postController.create));

// delete review route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  asyncWarp(postController.delete)
);

module.exports = router;
