const {data} = require("./data");
const mongoose = require("mongoose");
const Listings = require("../model/listings");
main()
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.log(err);
  });

let insertListings = async () => {
  await Listings.deleteMany({});
  try {
    let newData = data.map((item) => ({
      ...item,
      owner: "6894f7a3065ae43268c2650f",
    }));
    console.log(newData)
    await Listings.insertMany(newData);
    console.log("data saved");
  } catch (err) {
    console.log(err);
  }
};
insertListings()
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust");
}
