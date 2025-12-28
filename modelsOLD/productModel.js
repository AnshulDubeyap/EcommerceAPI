const mongoose = require("mongoose");

const productSchema  = mongoose.Schema({
    name:{type:String, required:true},
    description:{type:String, required:true},
    price:{type:Number, required:true},
    category:{type:String, required:true},
    brand:{type:String, required:true},
    tags:{type:[String], default:[]},
    isFeatured:{type:Boolean, default:false},
    stock:{type:Number, default:0},
    image:{type:[String], default:[]},
    sellerId:{type:mongoose.Schema.ObjectId, ref:"User", required:true},
    ratings: {type: Number, default: 0},
},{ timestamps: true })

module.exports = mongoose.model("Product", productSchema);