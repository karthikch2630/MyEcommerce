import express from 'express';
import { roleBasedAccess, verifyUser } from '../middleware/userAuth.js';
import { createNewOrder, deleteOrder, getAllOrders, getSingleOrder, myOrders, updateOrderStatus } from '../controller/orderController.js';

const router = express.Router();

router.route('/new/order').post(verifyUser, createNewOrder)
router.route("/admin/order/:id").get(verifyUser, roleBasedAccess("admin"), getSingleOrder);
router.route("/myorders").get(verifyUser, myOrders);
router.route("/admin/orders").get(verifyUser, roleBasedAccess("admin"), getAllOrders);
router.route("/admin/order/:id").put(verifyUser, roleBasedAccess("admin"), updateOrderStatus);
router.route("/admin/order/:id").delete(verifyUser, roleBasedAccess("admin"), deleteOrder);





export default router;