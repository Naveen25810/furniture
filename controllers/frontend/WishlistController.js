const Wishlist = require('../../models/Wishlist');

exports.addWishList = async (req,res)=>{
    const {product_id} = req.body;
    const userId = req.session.user._id;
    const wishlist = await Wishlist.create({
        user_id:userId,
        product_id : product_id
    });
    return res.status(200).json({
        data : wishlist,
        message : "product added to wishlist"
    });
    
}