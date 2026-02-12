const { body } = require('express-validator');
const User = require('../../models/User');

exports.loginValidation = [
    body('email').notEmpty().withMessage('Email is required').bail()
    .isEmail().withMessage("Please provide valid email address").bail()
    .custom(async (email) => {
        const user = await User.findOne({email});
        if(!user){
            throw new Error('Email is already exists');
        }
        return true;
    }),
    body('password').notEmpty().withMessage("Password is required")
];
