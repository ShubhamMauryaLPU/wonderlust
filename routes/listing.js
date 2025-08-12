const express = require("express");
const router = express.Router({ mergeParams: true });
const asyncWarp = require("../utils/asyncWarp");
const { isLoggedIn } = require("../middleware/isLoggedIn");
const { isOnwer } = require("../middleware/isOwner");
const validateListings = require("../middleware/validateListings");
const listingsController = require("../controller/listings");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });
//all listings
router.get("/", asyncWarp(listingsController.index));
//new route

router
  .route("/new")
  .get(isLoggedIn, listingsController.new)
  //create route
  .post(
    isLoggedIn,
    upload.single("image"),
    validateListings,
    asyncWarp(listingsController.create)
  );

//show route
router
  .route("/:id")
  .get(asyncWarp(listingsController.show)) //show route
  .put(
    isLoggedIn,
    isOnwer,
    upload.single("image"),
    validateListings,
    asyncWarp(listingsController.update)
  ) //update route
  .delete(isLoggedIn, isOnwer, asyncWarp(listingsController.delete)); //delete route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOnwer,
  
  validateListings,
  asyncWarp(listingsController.edit)
);

module.exports = router;
