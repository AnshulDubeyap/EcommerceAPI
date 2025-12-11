const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
    {
        code: { type: String, required: true, unique: true, trim: true },
        discountType: { type: String, required: true, enum: ["percentage", "fixed"] },
        discountValue: { type: Number, required: true, min: 0 },
        minOrderAmount: { type: Number, default: 0, min: 0 },
        expiryDate: { type: Date, required: true },
        isActive: { type: Boolean, default: true },
        usageLimit: { type: Number, default: 0, min: 0 },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        creatorRole: { type: String, required: true, enum: ["Admin", "Seller"] }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Coupon", couponSchema);