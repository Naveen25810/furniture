const {body} = require('express-validator');
const Category = require('../../models/Category');

exports.categoryValidation = [
    body('name').notEmpty().withMessage('Name is required').bail()
    .custom(async (name,{req})=>{
        const id = req.params.id;
        const category = await Category.findOne({name,_id:{$ne:id}});
        if(category){
            throw new Error('Name is already exists')
        }
        return true;
    }),

];