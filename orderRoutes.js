import express from "express";
import { validationResult } from "express-validator";
import { listOrders, placeOrder } from "../controllers/orderController.js";
import { orderValidator } from "../validators/orderValidator.js";
const router = express.Router();
router.post("/", orderValidator, (req, res, next) => {
 const errors = validationResult(req);
 if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array()
});
 next();
}, placeOrder);
router.get("/", listOrders);
export default router;