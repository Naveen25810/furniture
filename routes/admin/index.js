const express = require('express');
const productController = require('../../controllers/ProductController');
const dashboardController = require('../../controllers/DashboardController');
const loginController = require('../../controllers/LoginController');
const router = express.Router();
const {loginValidation} = require('../../validators/admin/LoginValidation');
const errorHandler = require('../../utils/ErrorHandler');
const auth = require('../../middleware/AuthMiddleware');
const categotyController = require('../../controllers/CategoryController');
const {categoryValidation} = require('../../validators/admin/CategoryValidation');
const brandController = require('../../controllers/BrandController');
const {brandValidation} = require('../../validators/admin/BrandValidation');

router.get('/',loginController.login);
router.post('/login',loginValidation,errorHandler,loginController.processLogin)
// apply auth middleware to protected routes for only logged users
router.use(auth);
router.get('/logout',loginController.logout)
router.get('/dashboard',dashboardController.dashboard);
//Category routes
router.get('/category',categotyController.getAllCategory).get('/category/edit/:id',categotyController.editCategory)
.post('/category/update/:id',categoryValidation,errorHandler,categotyController.updateCategory)
.get('/category/delete/:id',categotyController.deleteCategory)
.post('/category/store',categoryValidation,errorHandler,categotyController.saveCategory).get('/category/create',categotyController.createCategory);

// brands
router.get('/brands',brandController.getAllBrand).get('/brands/edit/:id',brandController.editBrand)
.post('/brands/update/:id',brandValidation,errorHandler,brandController.updateBrand)
.get('/brands/delete/:id',brandController.deleteBrand)
.post('/brands/store',brandValidation,errorHandler,brandController.saveBrand).get('/brands/create',brandController.createBrand);


// product routes
router.get('/products',productController.getAllProducts);
router.get('/products/create',productController.createProduct);
router.post('/products/store',productController.uploadProductImage,productController.storeProduct);
router.get('/products/edit/:id',productController.editProduct);
router.post('/products/update/:id',productController.uploadProductImage,productController.updateProduct);
router.get('/products/delete/:id',productController.deleteproduct);


module.exports = router