const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders, getOrderById, updateOrderStatus, cancelOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/auth");

router.post("/", protect, placeOrder);
router.get("/my", protect, getMyOrders);
router.get("/:id", protect, getOrderById);
router.put("/:id/status", protect, updateOrderStatus);
router.put("/:id/cancel", protect, cancelOrder);

module.exports = router;
