const express = require("express");
const router = express.Router();
const asyncWarp = require("../utils/asyncWarp");
const passport = require("passport");
const { savedUrl } = require("../middleware/isLoggedIn");
const userController = require("../controller/user");
const userValidate = require("../middleware/userValidate");

router
  .route("/login")
  .get(userController.index) //login page
  .post(
    savedUrl,
    passport.authenticate("local", {
      failureRedirect: "/user/login",
      failureFlash: true,
    }),
    userController.create
  ); //submit login
router
  .route("/signup")
  .get(userController.signupPage)
  .post(userValidate, asyncWarp(userController.signup));

router.get("/logout", userController.logout);

module.exports = router;
