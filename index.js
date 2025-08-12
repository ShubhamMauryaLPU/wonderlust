if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const ejsMate = require("ejs-mate");
const listings = require("./routes/listing");
const reviews = require("./routes/post");
const user = require("./routes/user");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./model/user");
const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(cookieParser());
app.engine("ejs", ejsMate);
const mogoUrl = process.env.MONGO_DB_URL;

const store = MongoStore.create({
  mongoUrl: mogoUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});
let sessionOptions = {
  store: store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() * 1 * 24 * 60 * 60 * 1000,
    maxAge: 1 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};
app.use(session(sessionOptions));
app.use(flash());

//passport authentication
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});
store.on("error", () => {
  console.log("Error in mongo session ", err);
});
app.get("/", (req, res) => {
  res.render("index.ejs");
});

//routes
app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);
app.use("/user", user);

// app.get("/getCookie", (req, res) => {
//   let { myname = "anonymous" } = req.cookies;
//   res.cookie("name", "shubham");
//   res.send(`hi ${myname}`);
// });

// app.all("*",(req,res,next)=>{
//   next(new ExpressError(404,"Page not found"));
// })
app.use((err, req, res, next) => {
  let { status = 500, message = "Some error occured" } = err;
  res.status(status).render("error.ejs", { err });
});

main()
  .then(() => {
    console.log("Database conneced");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(mogoUrl);
}

app.listen(8080, (req, res) => {
  console.log("listening at port no: 8080");
});
