const express = require("express");
const router = express.Router();
const { verifyuser } = require("../middlewares/verifyuser");
const Product = require("../models/product");
const Category = require("../models/category");

router.get("/", verifyuser, (req, res) => {
  res.render("home");
});
router.get("/register", (req, res) => {
  if (req.cookies.jwt) {
    return res.redirect("/home");
  }
  res.render("register");
});
router.get("/login", (req, res) => {
  if (req.cookies.jwt) {
    return res.redirect("/home");
  }
  res.render("login");
});
router.get("/home", verifyuser, (req, res) => {
  res.render("home");
});
router.get("/inventory/categories", verifyuser, (req, res) => {
  res.render("category");
});
router.get("/inventory/products", verifyuser, async (req, res) => {
  const products = await Product.find().populate("category");
  const categories = await Category.find();
  res.render("product", { products, categories });
});

module.exports = router;
