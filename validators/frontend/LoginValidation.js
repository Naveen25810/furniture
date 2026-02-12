const { body } = require('express-validator');
const User = require('../../models/User');
exports.login = [
    body('email').notEmpty().withMessage("The email is required")
    .bail()
    .isEmail()
    .withMessage("The value must be valid email address")
    .custom(async (value)=>{
         const user = await User.findOne({email:value});
         if(!user){
             throw new Error('User not found please register');
         }
         return true;
    }),
    body('password').notEmpty().withMessage('The password is required')


]