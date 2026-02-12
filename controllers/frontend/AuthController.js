const User = require('../../models/User');
const Order = require('../../models/Order');

exports.register = (req,res)=>{
    return res.render('frontend/register');
}

exports.registerUser = async (req,res) => {
    const {first_name,last_name,email,password} = req.body;
    
    const user = await User.create({
        first_name,
        last_name,
        email,
        password,
        role:1
    });
    req.session.user = user;
    return res.redirect('/');
}

exports.login = async (req,res)=>{
    return res.render('frontend/login');
}

exports.processLogin = async (req,res)=>{
    const {email,password} = req.body;
    
    const user = await User.findOne({email});
    const isMatch = await user.comparePassword(password);
    console.log("ismatch",isMatch,password);
    if(!isMatch){
        return res.render('frontend/login', {
            errors: {
              password: 'Incorrect password' 
            },
            old: req.body
          });
    }
    req.session.user = user;
    return res.redirect('/')
}


exports.profile = async (req,res) => {
    const userId = req.session.user._id;
    const orders = await Order.find({user_id:userId});
    console.log("orders",orders);
    return res.render('frontend/profile',{
        orders,
    });
};