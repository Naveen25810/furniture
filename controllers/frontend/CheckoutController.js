const User = require('../../models/User');
const Product = require('../../models/Product');
const Cart = require('../../models/Cart');
const Order = require('../../models/Order');

exports.checkout = async (req,res)=>{
    const userId = req.session.user._id;
   const carts = await Cart.findOne({user_id:userId}).populate('items.products');
    return res.render('frontend/checkout',{
        carts
    });
}

exports.storeCheckout = async (req,res)=>{
    const {info,phone} = req.body;
    const userId = req.session.user._id;
    if(info == 'profile-info'){
        const user = await User.findByIdAndUpdate(userId,{
            phone
        });
        req.session.user = user;
        return res.status(200).json({
            message:"profile updated successfully",
            data:user,
        })
    }
    
    else if(info == "address"){
        const {country,state,city,address,pincode} = req.body;
        let finalAddress = [
            {
                country : country,
                state:state,
                city:city,
                address:address,
                pincode : pincode
            }
        ];        
        const user = await User.findByIdAndUpdate(userId,{
            address:finalAddress
        });
        req.session.user = user;
        console.log("ssss",req.session);
        return res.status(200).json({
            message:"Address updated successfully",
            data:user,
        })
    }

    
}


exports.placeOrder = async (req,res)=>{
    try{
        const {payment_method} = req.body;
        const userId = req.session.user._id;
        const user = await User.findById(userId);
        const carts = await Cart.findOne({user_id:userId}).populate('items.products');
        const cartProducts = carts.items.map(cart=>({
            product_id : cart.products._id,
            name : cart.products.name,
            description : cart.products.description,
            price : cart.products.price,
            quantity : cart.quantity,
        }));
        const productsIds = cartProducts.map(item=> item.product_id);
        const totalAmount = cartProducts.reduce((sum,item) => sum + item.price * item.quantity,0);
        console.log("cartProducts",cartProducts,'productsIds',productsIds);
        const products = await Product.find({id : {$in:productsIds}});
        const orderId = `ORD-${Date.now()}`;

        const orderData = {
            order_id : orderId,
            user_id : user._id,
            ordered_products :cartProducts,
            address : user.address[0],
            payment_method : "COD",
            total_amount : totalAmount,
            payment_status : "PLACED",
            order_status : "PENDING"
        }


        const order = await Order.create(orderData);
        return res.redirect('/');
    }catch(error){
        console.log(error);
    }
    
    
    
}