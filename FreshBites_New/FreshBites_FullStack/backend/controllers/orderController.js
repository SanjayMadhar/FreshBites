const Order = require("../models/Order");

const getEstimatedDelivery = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() + 45);
  return d;
};

const initialTracking = (status, message) => ({
  status,
  message,
  timestamp: new Date(),
});

// @desc    Place a new order
// @route   POST /api/orders
// @access  Private
const placeOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: "No items in order" });

    const requiredFields = ["name", "email", "phone", "country", "city", "postalCode"];
    for (const field of requiredFields) {
      if (!shippingAddress?.[field])
        return res.status(400).json({ success: false, message: `Shipping field '${field}' is required` });
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = 30;
    const total = subtotal + shippingFee;

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      subtotal,
      shippingFee,
      total,
      paymentStatus: "paid",
      estimatedDelivery: getEstimatedDelivery(),
      trackingHistory: [
        initialTracking("pending", "Order placed successfully! We have received your order."),
      ],
    });

    // Auto-confirm after creation
    setTimeout(async () => {
      try {
        const o = await Order.findById(order._id);
        if (o && o.status === "pending") {
          o.status = "confirmed";
          o.trackingHistory.push({ status: "confirmed", message: "Your order has been confirmed by the restaurant." });
          await o.save();
        }
      } catch (_) {}
    }, 10000); // 10 seconds for demo

    res.status(201).json({ success: true, message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged-in user's orders
// @route   GET /api/orders/my
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single order (with tracking)
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "fullName email");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    if (order.user._id.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "Not authorized" });
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update order status (simulate tracking progression)
// @route   PUT /api/orders/:id/status
// @access  Private
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    if (order.user.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "Not authorized" });

    const flow = ["pending", "confirmed", "preparing", "out_for_delivery", "delivered"];
    const currentIdx = flow.indexOf(order.status);
    if (currentIdx === -1 || order.status === "cancelled" || order.status === "delivered")
      return res.status(400).json({ success: false, message: "Cannot update status further" });

    const messages = {
      confirmed: "Your order has been confirmed by the restaurant.",
      preparing: "Our chefs are preparing your delicious food! 🍳",
      out_for_delivery: "Your order is out for delivery! 🛵",
      delivered: "Order delivered! Enjoy your meal! 🎉",
    };
    

    const nextStatus = flow[currentIdx + 1];
    order.status = nextStatus;
    order.trackingHistory.push({ status: nextStatus, message: messages[nextStatus] });
    await order.save();

    res.json({ success: true, message: `Status updated to ${nextStatus}`, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    if (order.user.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "Not authorized" });
    if (!["pending", "confirmed"].includes(order.status))
      return res.status(400).json({ success: false, message: "Order cannot be cancelled at this stage" });

    order.status = "cancelled";
    order.trackingHistory.push({ status: "cancelled", message: "Order has been cancelled." });
    await order.save();

    res.json({ success: true, message: "Order cancelled", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { placeOrder, getMyOrders, getOrderById, updateOrderStatus, cancelOrder };
