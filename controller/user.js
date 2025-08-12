const User = require("../model/user");

module.exports.index = (req, res) => {
  res.render("login.ejs");
};
module.exports.create = async (req, res) => {
  req.flash("success", "you are logged in");
  res.redirect(res.locals.redirectUrl || "/listings");
};

module.exports.signupPage = (req, res) => {
  res.render("register.ejs");
};

module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body.user;
    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to wonderlust.");
      res.redirect("/listings");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/user/signup");
  }
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      console.log(err);
      return next(err);
    }
    req.flash("success", "You are logged out");
    res.redirect("/listings");
  });
};
