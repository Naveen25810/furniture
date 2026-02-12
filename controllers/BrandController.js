const Brand = require('../models/Brand');

exports.createBrand = async (req,res)=>{
    res.render('admin/brands/create');
}

exports.getAllBrand = async (req,res) => {
    const brands = await Brand.find();
    res.render('admin/brands/list',{
        brands
    })
};
exports.saveBrand = async (req,res)=>{
 const {name} = req.body;
   const brand =  await Brand.create({
       name,
    });
    return res.redirect("/admin/brands");
}

exports.editBrand = async (req,res)=>{
    const brand = await Brand.findById(req.params.id);
    return res.render('admin/brands/edit',{
        brand,
    });
}

exports.updateBrand = async (req,res)=>{
    const {name}  = req.body;
    const brand = await Brand.findById(req.params.id);
    if(!brand){
        return res.redirect('back');
    }
    brand.name = name;
    
    await brand.save();
    
    req.flash('success',{
        message:"Brand updated successfully"
    });
    console.log("success",req.flash('success'));
    return res.redirect('/admin/brands');
}

exports.deleteBrand = async (req,res)=>{
    const deleteBrand = await Brand.findByIdAndDelete(req.params.id);
    return res.redirect('/admin/brands');
}