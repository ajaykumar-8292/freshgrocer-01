
const Order = require("../models/orders");

const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      phone,
      address,
      payment,
      items
    } = req.body;

    if (
      !customerName?.trim() ||
      !phone?.trim() ||
      !address?.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Customer details and products are required."
      });
    }

    const validPayments = [
      "Cash on Delivery",
      "UPI",
      "Credit/Debit Card"
    ];

    if (payment && !validPayments.includes(payment)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method."
      });
    }

    const orderItems = items.map((item) => ({
      name: String(item.name || "").trim(),
      price: Number(item.price),
      quantity: Number(item.quantity)
    }));

    const invalidItem = orderItems.some((item) =>
      !item.name ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    );

    if (invalidItem) {
      return res.status(400).json({
        success: false,
        message: "Invalid product details."
      });
    }

    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      payment: payment || "Cash on Delivery",
      items: orderItems,
      totalAmount
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    console.error("Order save error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save order."
    });
  }
};

module.exports = { createOrder };
