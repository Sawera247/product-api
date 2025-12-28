const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const DATA_FILE = "./products.json";

// Read products from file
function getProducts() {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

// Save products to file
function saveProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
}

// POST — add product
app.post("/products", (req, res) => {
  const { name, price, image } = req.body;

  if (!name || !price || !image) {
    return res.status(400).json({
      message: "name, price, and image are required"
    });
  }

  const products = getProducts();

  const product = {
    id: products.length + 1,
    name,
    price: parseFloat(price),
    image
  };

  products.push(product);
  saveProducts(products);

  res.status(201).json({
    message: "Product added",
    product
  });
});

// GET — return product data
app.get("/products", (req, res) => {
  const products = getProducts();
  res.json(products);
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
