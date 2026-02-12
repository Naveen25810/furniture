const Cart = require('../../models/Cart');

exports.addToCart = async (req,res)=>{
    const {items} = req.body;
console.log("items",items);
const userId = req.session.user._id;
  
//    const cartItems = items.items.map(item=>({
//     products : item.products,
//     quantity : item.qty
//    }));
   let cart = await Cart.findOne({user_id:userId});
   console.log("ext",cart);
   if(cart){
    cart.items = items.items;
    await cart.save();
   }
   else{
    console.log("items",items);
     cart =  await Cart.create({
        user_id:userId,
        items:items.items
     });
   }
   cart = await cart.populate('items.products');
   console.log("ssssss",cart);
   return res.status(200).json({
    success : true,
    data : cart,
    message : "Item added to cart successfully",
   })

  
    

}

exports.viewCarts = async (req,res)=>{
    const carts = await Cart.findOne({user_id:req.session.user._id}).populate({path:"items.products"});
    console.log("carts",carts.items);

    return res.render('frontend/product-carts',{
        carts,
    });
};


exports.getCart = async (req,res)=>{
    const userId = req.session.user._id;
    const cart = await Cart.findOne({user_id:userId}).populate('items.products');
    res.status(200).json({
        data : cart,
        message : "Cart data retrieved"
    })
}