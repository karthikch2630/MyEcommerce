import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getSingleProduct, updateProduct } from '../controller/productController.js';
import { verifyUser, roleBasedAccess } from '../middleware/userAuth.js';

const router = express.Router();
const adminMiddleware = [verifyUser, roleBasedAccess("admin")];

// Public / User routes
router.route('/products').get(verifyUser, getAllProducts);
router.route('/products/:id').get(verifyUser, getSingleProduct);

// Admin routes
router.route('/products').post(...adminMiddleware, createProduct);
router.route('/products/:id').put(...adminMiddleware, updateProduct);
router.route('/products/:id').delete(...adminMiddleware, deleteProduct);

export default router;
