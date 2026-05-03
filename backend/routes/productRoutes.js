const router = require("express").Router();
const {
  getProducts,
  createProduct,
  deleteProduct
} = require("../controllers/productController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public
router.get("/", getProducts);

// Admin
router.post("/", protect, adminOnly, createProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
