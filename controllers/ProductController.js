const Category = require('../models/Category');
const Product = require('../models/Product');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const crypto = require('crypto');


exports.createProduct = async (req,res)=>{
    const category = await Category.find();
    res.render('admin/products/create',{
        category
    })
};

exports.getAllProducts = async (req,res)=>{
    const products = await Product.find();
    res.render('admin/products/list',{
        products
    });
};

const uploadFileStorage = multer.diskStorage({
    destination : (req,file,cb) => {
        cb(null,'public/admin/upload/images/products')
    },
    filename : (req,file,cb) => {
        const mimetype = path.extname(file.originalname);
        const uniqueId = crypto.randomBytes(5).toString('hex');
        const filename = `product-${Date.now()}-${uniqueId}${mimetype}`
        cb(null,filename)
    }
});

const upload = multer({
    storage:uploadFileStorage,
})

exports.uploadProductImage = upload.array('images');

exports.storeProduct = async (req,res)=>{
    const {name,category,status,quantity,sku,price,sale_price,description} = req.body;
    const images = req.files.map(f => f.filename);

    const products = await Product.create({
        name,
        category,
        status,
        quantity,
        sku,
        price,
        sale_price,
        description,
        image : images
    });

    return res.redirect('/admin/products');
}


exports.editProduct = async (req,res)=>{
    const category = await Category.find();
    console.log("req.patams.id",req.params.id);
    const product = await Product.findById(req.params.id);
    console.log("images",product);
    res.render('admin/products/edit',{
        category,
        product
    });
}

exports.updateProduct = async (req,res) => {
    const {name,category,status,quantity,sku,price,sale_price,description,removeImages} = req.body;
    const product = await Product.findById(req.params.id);
    const removeList = removeImages.split(',');
    // delete image from disk
    removeList.forEach(img => {
        const imagePath = path.join(__dirname,'../public/admin/upload/images/products',img);
        console.log(imagePath,fs.existsSync(imagePath));
        if (fs.existsSync(imagePath) && fs.lstatSync(imagePath).isFile()) {
            fs.unlinkSync(imagePath);
        }
    });
    // remove image from db array
    product.image = product.image.filter(img => !removeList.includes(img));
    if(req.files && req.files.length > 0 ){
        const newImages = req.files.map(f => f.filename);
        product.image.push(...newImages)
    }
    product.name = name;
    product.category = category;
    product.status = status;
    product.quantity = quantity;
    product.sku = sku;
    product.price = price;
    product.sale_price = sale_price;
    product.description = description;
    await product.save();

    return res.redirect('/admin/products')
}

exports.deleteproduct = async (req,res)=>{
    const deleteProduct = await Product.findByIdAndDelete(req.params.id);
    return res.redirect('/admin/products');
}