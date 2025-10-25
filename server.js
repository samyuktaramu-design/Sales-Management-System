const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
dotenv.config();

const app = express();

// Routers
const authroute = require("./routes/authroute");
const pagesroute = require("./routes/pagesroute");
const categoryroute = require("./routes/inventory/categoryroute");
const productroute = require("./routes/inventory/productroute");

// Middleware
app.use(express.json());
app.use(cookieParser());
app.set("view engine", "ejs");
app.use(express.static("public"));

// Router usage
app.use("/auth", authroute);
app.use("/", pagesroute);
app.use("/category", categoryroute);
app.use("/product", productroute);

// Database Connection (Fix connection string formatting)
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Successfully Connected to database");
  })
  .catch((err) => {
    console.error("Database connection error:", err.message);
  });

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
