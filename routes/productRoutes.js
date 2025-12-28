const express = require('express');
const router = express.Router();
const { checkAuth, checkRole } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/multer");


router.post("/", checkAuth, checkRole("Admin", "Seller"),upload.array("images", 5), require("../controllers/productController").createProductBySeller);
router.patch("/:id", checkAuth, checkRole("Admin", "Seller"), upload.array("images", 5), require("../controllers/productController").updateProductBySeller);
router.get("/seller/products", checkAuth, checkRole("Admin", "Seller"), require("../controllers/productController").getAllProductsBySeller);
router.delete("/:id", checkAuth, checkRole("Admin", "Seller"), require("../controllers/productController").deleteProductBySeller);

// Public routes
router.get("/", require("../controllers/productController").getAllProducts);
router.get("/featured", require("../controllers/productController").getFeaturedProducts);
router.get("/:id", require("../controllers/productController").getProductById);

module.exports = router;