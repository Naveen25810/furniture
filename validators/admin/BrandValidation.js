const {body} = require('express-validator');
const Brand = require('../../models/Brand');

exports.brandValidation = [
    body('name').notEmpty().withMessage('Name is required').bail()
    .custom(async (name,{req})=>{
        const id = req.params.id;
        const brand = await Brand.findOne({name,_id:{$ne:id}});
        if(brand){
            throw new Error('Name is already exists')
        }
        return true;
    }),

];