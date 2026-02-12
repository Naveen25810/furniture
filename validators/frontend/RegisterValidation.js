const { body } = require('express-validator');
exports.register = [
    body('first_name').notEmpty().withMessage('The first name is required').bail(),
    body('email').notEmpty().withMessage("The email is required").bail()
    .isEmail().withMessage("The value must be valid email address"),
    body('password').notEmpty().withMessage('The password is required'),
    body('confirm_password').notEmpty().withMessage('The confirm password is required')
    .custom((value,{req})=>{
        if(value !== req.body.password){
            throw new Error('Password and confirm password do not match')
        }
        return true;
    })

]