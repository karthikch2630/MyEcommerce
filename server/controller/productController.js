import Product from "../models/productSchema.js";
import HandleError from "../utils/handleError.js";
import handleAsyncError from "../middleware/handleAsyncError.js";
import APIFunctionality from "../utils/apiFunctionality.js";
import mongoose from "mongoose";


// Create Product
export const createProduct = handleAsyncError(async (req, res, next) => {
  req.body.user = req.user.id; // Attach user ID to product
  const product = await Product.create(req.body);
  res.status(201).json({
    success: true,
    message: "Product created successfully",
    product,
  });
});

// Get All Products
export const getAllProducts = handleAsyncError(async (req, res, next) => {
  const resultsPerPage = Number(req.query.limit) || 10;

  // Base query with filters
  const apiFeature = new APIFunctionality(Product.find(), req.query)
    .search()
    .filter()
    .sort();

  // Step 1: Get filtered count (before pagination)
  const filteredQuery = apiFeature.query.clone();
  const productCount = await filteredQuery.countDocuments();

  // Step 2: Apply pagination only if needed
  if (productCount > resultsPerPage) {
    apiFeature.paginate(resultsPerPage);
  }

  // Step 3: Execute final query
  const products = await apiFeature.query;
  const totalPages = Math.ceil(productCount / resultsPerPage);
  const page = Number(req.query.page) || 1;

  // Step 4: Page validity check
  if (page > totalPages && productCount > 0) {
    return next(new HandleError("Page not found", 404));
  }

  // Step 5: Handle no results
  if (!products || products.length === 0) {
    return next(new HandleError("No products found", 404));
  }

  res.status(200).json({
    success: true,
    message: "Products fetched successfully",
    products,
    productCount,
    totalPages,
    currentPage: page,
    resultsPerPage,
    paginationApplied: productCount > resultsPerPage,
  });
});



// Get Single Product
export const getSingleProduct = handleAsyncError(async (req, res, next) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new HandleError(`Invalid Product ID: ${id}`, 400));
  }

  const product = await Product.findById(id);
  if (!product) return next(new HandleError("Product not found", 404));

  res.status(200).json({
    success: true,
    message: "Product fetched successfully",
    product,
  });
});

// Update Product
export const updateProduct = handleAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new HandleError(`Invalid Product ID: ${id}`, 400));
  }

  const product = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) return next(new HandleError("Product not found", 404));

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    product,
  });
});

// Delete Product
export const deleteProduct = handleAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new HandleError(`Invalid Product ID: ${id}`, 400));
  }

  const product = await Product.findByIdAndDelete(id);

  if (!product) return next(new HandleError("Product not found", 404));

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
    product,
  });
});


// Admin - Get all products (with user details)
export const adminGetAllProducts = handleAsyncError(async (req, res, next) => {
  const products = await Product.find().populate("user", "name email");
  res.status(200).json({
    success: true,
    message: "Admin Products fetched successfully",
    products,
  });
});

//update stock
export const updateStock = async (id, quantity) => {
  const product = await Product.findById(id);
  if(!product) return next(new HandleError("Product not found", 404));
  product.stock -= quantity;
  await product.save({ validateBeforeSave: false });
};