const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema({
    user_id : {
        type : mongoose.Schema.ObjectId,
        ref : "User",
    },
    product_id : {
        type : mongoose.Schema.ObjectId,
        ref : "Product"
    }
},{timestamps:true});

const Wishlist = mongoose.model('Wishlist',wishlistSchema);
module.exports = Wishlist;