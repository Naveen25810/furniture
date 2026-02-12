const mongoose = require('mongoose');
const slugify = require('slugify');

const brandSchema = new mongoose.Schema({
    name:{
        type : String,
        unique : true,
    },
    slug :{
        type : String,
    },
    
});


// before save into collection add slug to the request
brandSchema.pre('save',function(){
    this.slug = slugify(this.name,{lower:true});
});

const Brand = mongoose.model('Brand',brandSchema);
module.exports = Brand;