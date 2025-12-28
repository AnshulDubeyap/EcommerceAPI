const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
});

const orderSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        items: { type: [orderItemSchema], required: true },
        totalAmount: { type: Number, required: true, min: 0 },
        discount: { type: Number, default: 0, min: 0 },
        couponCode: { type: String, trim: true },
        finalAmount: { type: Number, required: true, min: 0 },
        paymentMethod: { type: String, required: true, enum: ["credit_card", "paypal", "cash_on_delivery"] },
        paymentStatus: { type: String, default: "pending", enum: ["pending", "paid", "failed"] },
        orderStatus: { type: String, default: "processing", enum: ["processing", "shipped", "delivered", "cancelled"] },
        shippingAddress: { type: String, required: true }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);