const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    user_id:{
        type : mongoose.Schema.ObjectId,
        ref: "User",
    },
    items : [
        {
            products :{
                type : mongoose.Schema.ObjectId,
                ref : "Product",
            },
            quantity : {
                type : Number,
            }
        }
    ]

});

const Cart = mongoose.model('Cart',cartSchema);
module.exports = Cart;