import express from "express";
import { validationResult } from "express-validator";
import { addProduct, listProducts } from "../controllers/productController.js";
import { productValidator } from "../validators/productValidator.js";
const router = express.Router();
router.post("/", productValidator, (req, res, next) => {
const errors = validationResult(req);
 if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array()
});
 next();
}, addProduct);
router.get("/", listProducts);
export default router;
