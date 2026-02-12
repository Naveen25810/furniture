const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema({
    name:{
        type:String,
    },
    sku : {
        type : String,
    },
    slug : {
        type : String,
    },
    category : {
        type : mongoose.Schema.ObjectId,
        ref : "Category",
    },
    description : {
        type : String,
    },
    image : [
        {
            type : String,
        },
    ],
    quantity : {
        type : Number,
    },
    price : {
        type : String,
    },
    sale_price : {
        type : Number,
    },
    status : {
        type : Number,
    },
    created_at : {
        type : Date,
    },
    updated_at : {
        type : Date
    }
});

productSchema.pre('save',function(doc){
    this.slug = slugify(this.name,{lower:true});
})

const Product = mongoose.model('Product',productSchema);
module.exports = Product;