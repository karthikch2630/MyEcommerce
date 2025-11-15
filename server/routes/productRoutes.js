import express from 'express';
import { 
  adminGetAllProducts, 
  createProduct, 
  deleteProduct, 
  getAllProducts, 
  getSingleProduct, 
  updateProduct 
} from '../controller/productController.js';

import { verifyUser, roleBasedAccess } from '../middleware/userAuth.js';
import { adminGetAllUsers } from '../controller/userController.js';

const router = express.Router();
const adminMiddleware = [verifyUser, roleBasedAccess("admin")];

// User Routes (NO '/products' here)
router.route('/').get(verifyUser, getAllProducts);
router.route('/:id').get(verifyUser, getSingleProduct);

// Admin Routes
router.route('/admin/create').post(...adminMiddleware, createProduct);
router.route('/admin/update/:id').put(...adminMiddleware, updateProduct);
router.route('/admin/delete/:id').delete(...adminMiddleware, deleteProduct);
router.route('/admin/all').get(...adminMiddleware, adminGetAllProducts);
router.route('/admin/users').get(...adminMiddleware, adminGetAllUsers);

export default router;
