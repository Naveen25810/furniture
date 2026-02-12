const {validationResult} = require('express-validator');


module.exports = (req,res,next) => {
    console.log("error handler");
    const result = validationResult(req);
    console.log(result);
    if(!result.isEmpty()){
        const errors = {};
        result.array().forEach(err => {
            errors[err.path] = err.msg;
        });
        req.flash('errors', errors);
        req.flash('old', req.body);

        console.log("errors",errors,'Referer',req.get('Referer'))
        return res.redirect(req.get('Referer'));
    }
    next();
}