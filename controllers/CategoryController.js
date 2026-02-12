const Category = require('../models/Category');

exports.createCategory = async (req,res)=>{
    const category = await Category.find();
    res.render('admin/category/create',{
        category,
    });
}

exports.getAllCategory = async (req,res) => {
    const category = await Category.find().populate('is_parent');
    res.render('admin/category/list',{
        category
    })
};
exports.saveCategory = async (req,res)=>{
 const {name,description} = req.body;
 let is_parent = req.body.is_parent || null;
   const category =  await Category.create({
       name,
       description,
       is_parent
    });
    return res.redirect("/admin/category");
}

exports.editCategory = async (req,res)=>{
    const categories = await Category.find();
    const category = await Category.findById(req.params.id);
    console.log("edit category",category);
    return res.render('admin/category/edit',{
        category,
        categories
    });
}

exports.updateCategory = async (req,res)=>{
    const {name,description}  = req.body;
    console.log(req.params.id);
    const category = await Category.findById(req.params.id);
    console.log("category updaet",category);
    let is_parent = req.body.is_parent || null;
    if(!category){
        return res.redirect('back');
    }
    category.name = name;
    category.description = description;
    category.is_parent = is_parent;
    await category.save();
    
    req.flash('success',{
        message:"Category updated successfully"
    });
    console.log("success",req.flash('success'));
    return res.redirect('/admin/category');
}

exports.deleteCategory = async (req,res)=>{
    const deleteCategory = await Category.findByIdAndDelete(req.params.id);
    return res.redirect('/admin/category');
}