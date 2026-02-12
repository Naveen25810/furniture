exports.dashboard = (req,res)=>{
    console.log(req.session.user);
    res.render('admin/admin');
}