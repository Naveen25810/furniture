const express = require('express');
const router = express.Router();
const homeController = require('../../controllers/frontend/HomeController');
const authController = require('../../controllers/frontend/AuthController');
const registerValidation = require('../../validators/frontend/RegisterValidation');
const loginValidation = require('../../validators/frontend/LoginValidation');
const errorHandler = require('../../utils/ErrorHandler');
const cartController = require('../../controllers/frontend/CartController')
const auth = require('../../middleware/frontend/AuthMiddleware');
const checkoutController = require('../../controllers/frontend/CheckoutController');
const wishListController = require('../../controllers/frontend/WishlistController');
router.get('/',homeController.home);
router.get('/product-details/:id',homeController.productDetails)

// register
router.get("/register",authController.register);
router.post("/register",registerValidation.register,errorHandler,authController.registerUser);
router.get('/login',authController.login);
router.post('/login',loginValidation.login,errorHandler,authController.processLogin);
router.get("/profile",authController.profile);

router.use(auth)
router.get('/view-cart',cartController.viewCarts)
router.post('/cart/add',auth,cartController.addToCart);
router.get('/cart/getCart',auth,cartController.getCart);

router.post('/wishlist/add',wishListController.addWishList);


router.get('/checkout',checkoutController.checkout);
router.post('/checkout',checkoutController.storeCheckout);
router.post('/place-order',checkoutController.placeOrder);

module.exports = router;