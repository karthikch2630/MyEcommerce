import Order from "../models/orderSchema.js";
import User from "../models/userSchema.js";
import Product from "../models/productSchema.js";
import HandleError from "../utils/handleError.js";
import handleAsyncError from "../middleware/handleAsyncError.js";
import { updateStock } from "./productController.js";


//Create a New Order
export const createNewOrder = handleAsyncError(async (req, res, next) => {
    const {
        shippingInfo,
        orderItems,
        paymentInfo,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    const order = await Order.create({
        shippingInfo,
        orderItems,
        paymentInfo,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        paidAt: Date.now(),
        user: req.user._id,
    });

    res.status(200).json({
        success: true,
        message: "Order created successfully",
        order,
    });
});

//Getting Single order For Admin 
export const getSingleOrder = handleAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id).populate(
        "user",
        "name email"
    );

    if (!order) return next(new HandleError("Order not found with this Id", 404));

    res.status(200).json({
        success: true,
        message: "Order fetched successfully",
        order,
    });
});

//Getting All the order for the user
export const myOrders = handleAsyncError(async (req, res, next) => {
    const orders = await Order.find({ user: req.user._id });

    if (!orders) return next(new HandleError("No orders found for this user", 404));

    res.status(200).json({
        success: true,
        message: "Orders fetched successfully",
        orders,
    });
});

//Get All Orders -- Admin
export const getAllOrders = handleAsyncError(async (req, res, next) => {
    const orders = await Order.find();

    let totalAmount = 0;

    orders.forEach((order) => {
        totalAmount += order.totalPrice;
    });

    res.status(200).json({
        success: true,
        totalAmount,
        orders,
    });
});

//update order status
export const updateOrderStatus = handleAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id);

    if (!order) return next(new HandleError("Order not found with this Id", 404));

    if (order.orderStatus === "Delivered")
        return next(new HandleError("You have already delivered this order", 400));

    await Promise.all(
        order.orderItems.map(async (o) => {
            await updateStock(o.product, o.quantity);
        })
    );

    if (req.body.status === "Shipped") {
        order.orderItems.forEach(async (o) => {
            await updateStock(o.product, o.quantity);
        });
    }
    order.orderStatus = req.body.status;

    if (req.body.status === "Delivered") {
        order.deliveredAt = Date.now();
    }

    await order.save({ validateBeforeSave: false });
    res.status(200).json({
        success: true,
        order
    });
});

//Delete Order
export const deleteOrder = handleAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id);

    if (!order) return next(new HandleError("Order not found with this Id", 404));

    if(order.orderStatus !== "Delivered") return next(new HandleError("Order is not delivered yet can't be deleted", 400));

    await order.deleteOne({ _id: req.params.id});

    res.status(200).json({
        success: true,
        message: "Order deleted successfully",
    });
});