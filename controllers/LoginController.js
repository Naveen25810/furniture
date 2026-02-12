const User = require('../models/User');
exports.login = (req,res) => {
    // after logged in restrict user to see login page
    if (req.session.user) {
        return res.redirect('/admin/dashboard');
      }
    res.render('admin/login')

};

exports.processLogin = async (req,res) => {
    console.log("login page");
    console.log(req.body);
    const {email,password} = req.body;
    const user = await User.findOne({email}).select('+password');
    console.log(user);
    req.flash('old',req.body);
    if(!user){
        console.log("no user");
        req.flash('errors',{
            email:"Email not found"
        });
        return res.redirect('/admin');
    }

    // verify password
    const isMatch = await user.comparePassword(password);
    console.log('ismatch',isMatch,password);
    if(!isMatch){
        req.flash('errors',{
            password:"Password is incorrect"
        });
        return res.redirect('/admin');
    }
    req.session.user = user;
    req.flash('success',{
        message:"Logged in successfully"
    });
    res.redirect('/admin/dashboard');
};

exports.logout = (req,res)=>{
    req.session.destroy(()=>{
        res.redirect("/admin");
    });
}

