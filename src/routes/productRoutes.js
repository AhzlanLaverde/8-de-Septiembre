// routes/productRoutes.js

import express from "express";
import * as productControllers from "../controllers/productControllers.js";

const router = express.Router();

router.get("/products", productControllers.getAllProducts);
router.get("/product/:id", productControllers.getProductById);
router.post("/newproduct", productControllers.createNewProduct);
router.put("/updateproduct/:id", productControllers.updateProduct);
router.delete("/delproduct/:id", productControllers.deleteProduct);

export default router;