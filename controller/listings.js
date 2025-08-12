const Listings = require("../model/listings");

module.exports.index = async (req, res) => {
  let listings = await Listings.find({});
  res.render("Home.ejs", { listings });
};
module.exports.new = (req, res) => {
  res.render("new.ejs");
};
module.exports.create = async (req, res) => {
  try {
    const { title, description, price, location, country } = req.body;
    const url = req.file.path;
    const filename = req.file.filename;
    const newListing = new Listings({
      title,
      description,
      image: {
        filename: filename,
        url: url,
      },
      price,
      location,
      country,
    });
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success", "Listing created successfully");
    res.redirect("/listings");
  } catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong while creating the listing");
    res.redirect("/listings/new");
  }
};

module.exports.show = async (req, res) => {
  const { id } = req.params;
  let listing = await Listings.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  // console.log(listing);
  if (!listing) {
    req.flash("error", "listing as you reqested for does not exits.");
    return res.redirect("/listings");
  }
  res.render("show.ejs", { listing });
};

module.exports.edit = async (req, res) => {
  let { id } = req.params;
  let listing = await Listings.findById(id);
  let imagleOriginalUrl=listing.image.url;
  imagleOriginalUrl=imagleOriginalUrl.replace("/upload","/upload/h_300,w_250")
  if (!listing) {
    req.flash("error", "Listing you want to update not found");
    return res.redirect("/listings");
  }
  res.render("edit.ejs", { listing,imagleOriginalUrl });
};

module.exports.update = async (req, res) => {
  try {
    let id = req.params.id;
    let { title, description, price, location, country } = req.body;
    let updatedValue = {
      title: title,
      description: description,
      price: price,
      location: location,
      country: country,
    };
    if (typeof req.file !== "undefined") {
      const url = req.file.path;
      const filename = req.file.filename;
      updatedValue.image = { filename, url };
    }
    await Listings.findByIdAndUpdate(
      id,
      updatedValue,
      { runValidators: true },
      { new: true }
    );
    req.flash("success", "Listing updated Successfully");
    res.redirect(`/listings`);
  } catch (err) {
    req.flash("error", "Listing you want to update not found");
    res.redirect("/listings");
  }
};
module.exports.delete = async (req, res) => {
  try {
    await Listings.findByIdAndDelete(req.params.id);
    req.flash("success", "Your listing is deleted.");
    res.redirect("/listings");
  } catch (err) {
    console.log(err);
    res.send("DB error");
  }
};
