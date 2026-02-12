const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
    order_id : String,
    user_id : {
        type : mongoose.Schema.ObjectId,
        ref : "User",
    },
    ordered_products : [
        {
            product_id :{
                type : mongoose.Schema.ObjectId,
                ref : "Product",
            },
            name : {
                type : String,
            },
            price : Number,
            quantity : Number,
            description : String,
            
        }
    ],
       
    address : {
        name : String,
        phone : String,
        address : String,
        city : String,
        state : String,
        country : String,
        pincode : Number,
    },
    payment_method : {
        type : String,
        enum : ["COD","ONLINE"],
        default : "COD",
    },
    total_amount : {
        type : Number,
    },

    payment_status : {
        type : String,
        enum : ["PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"],
        default : "PLACED"
    },
    order_status :{
        type : String,
        enum : ["PENDING", "PAID", "FAILED"],
        default : 'PENDING',
    },
    
},{timestamps:true});

const Order = mongoose.model('Order',orderSchema);
module.exports = Order;