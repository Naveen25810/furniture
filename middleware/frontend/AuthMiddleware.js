module.exports = (req, res, next) => {
    if (req.session.user) {
        console.log("req.session.user",req.session.user);
      return next();
    }
  
    const isAjax =
      req.xhr ||
      req.headers.accept?.includes('application/json') ||
      req.headers['x-requested-with'] === 'XMLHttpRequest';
  
      console.log("ajax",isAjax);
    if (isAjax) {
      return res.status(401).json({
        success: false,
        message: 'Please login',
        redirect: '/login'
      });
    }
  
    // Normal browser request
    return res.redirect('/login');
  };
  