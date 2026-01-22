import express, { urlencoded } from "express";
import mongoose from "mongoose";
import { create } from "express-handlebars";

const PORT = process.env.PORT || 8080;

// handlebar helpers
const hbs = create({
  helpers: {
    if_eq(a, b) {
      return a == b ? "active" : "";
    },
  },
});

// init app w/ handlebars
const app = express();
app.engine("handlebars", hbs.engine);
app.set("view engine", "handlebars");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // parse html

// connect to mongoDB
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/user_management";

mongoose
  .connect(MONGODB_URI, {})
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.error("mongoDB connection error: ", err));

// define user schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dob: { type: String, required: true },
  address: { type: String, required: true },
  country: { type: String, required: true },
  city: { type: String, required: true },
  postal: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  user_notes: { type: String },
});

// create user model
const User = mongoose.model("User", userSchema);

// api routes
app.get("/", async (req, res) => {
  const users = await User.find().lean();
  res.render("index", { pageTitle: "CRUD - Home Page", users }); // pass page title into view
});

app.get("/add", async (req, res) => {
  res.render("add", { pageTitle: "CRUD - Add User" });
});

app.post("/add", async (req, res) => {
  const new_user = new User({
    name: req.body.name,
    dob: req.body.dob,
    address: req.body.address,
    country: req.body.country,
    city: req.body.city,
    postal: req.body.postal,
    email: req.body.email,
    phone: req.body.phone,
    user_notes: req.body.user_notes,
  });
  await new_user.save();
  res.redirect("/");
});

app.get("/update/:id", async (req, res) => {
  const user = await User.findById(req.params.id).lean();
  res.render("update", { pageTitle: "CRUD - Update User", user });
});

app.post("/update/:id", async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
  } catch (e) {
    console.error(e);
    res.status(500).send("Error Updating User!");
  }
});

app.post("/delete/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (e) {
    console.error(e);
    res.status(500).send("Error Deleting User: ", e);
  }
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
