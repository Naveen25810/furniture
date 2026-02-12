const mongoose = require('mongoose');
const slugify = require('slugify');

const categorySchema = new mongoose.Schema({
    name:{
        type : String,
        unique : true,
    },
    slug :{
        type : String,
    },
    is_parent : {
        type : mongoose.Schema.ObjectId,
        ref : "Category",
        default : null,
    },
    description : {
        type : String,
    }
});


// before save into collection add slug to the request
categorySchema.pre('save',function(){
    this.slug = slugify(this.name,{lower:true});
});

const Category = mongoose.model('Category',categorySchema);
module.exports = Category;