const Brand = require('../../models/Brand');
const Category = require('../../models/Category');
const Product = require('../../models/Product');
const Cart = require('../../models/Cart');
exports.home = async (req,res)=>{
    const parentCategory = await Category.find({is_parent:null}).populate('is_parent');
    const subCategory = await Category.find({is_parent:{$ne:null}}).populate('is_parent');
    const userId = req.session.user ? req.session.user._id:"";
    let carts = {};
    console.log("userId",userId);
    if(userId){
         carts = await Cart.findOne({user_id:userId}).populate('items.products');
    }
    console.log("carts",carts);
    
    // sorting
    let sortBy = {name : 1};
    if(req.query.sort == 'name_z-a'){
        sortBy = {name : -1}
   }
    if(req.query.sort == 'pice_low_to_high'){
         sortBy = {price : 1}
    }
    if(req.query.sort == 'pice_high_to_low'){
        sortBy = {price : -1}
   }
    console.log("req.params",sortBy);

    const filter = {};
    // filter by category 
    if(req.query.category){
        const getCategoryBySlug = await Category.findOne({slug:req.query.category});
        filter.category = getCategoryBySlug._id;
    }
    console.log("filter",filter);
    const products = await Product.find(filter).collation({ locale: 'en', strength: 2 }).sort(sortBy);
    const brands = await Brand.find();
    console.log("fronend",carts);
    return res.render('frontend/home',{
        parentCategory,
        subCategory,
        products,
        brands,
        query: req.query,
        carts
    });
}

exports.productDetails = async (req,res)=>{
    const product = await Product.findOne({slug:req.params.id});
    console.log("product",product);
    return res.render('frontend/product-details',{
        product
    });
}

