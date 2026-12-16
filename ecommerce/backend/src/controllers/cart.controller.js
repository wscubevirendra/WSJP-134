import CartModel from "../models/cart.model.js";
import ProductModel from "../models/product.model.js";
import mongoose from "mongoose";
// ADD TO CART
export const add = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (!productId) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        const product = await ProductModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        let cart = await CartModel.findOne({ user: req.user._id });

        if (!cart) {
            cart = await CartModel.create({
                user: req.user._id,
                items: [{ product: productId, quantity }]
            });
        } else {
            const item = cart.items.find(
                item => item.product.toString() === productId
            );

            if (item) {
                item.quantity += Number(quantity);
            } else {
                cart.items.push({
                    product: productId,
                    quantity
                });
            }

            await cart.save();
        }

        return res.status(200).json({
            success: true,
            message: "Product added to cart",
            data: cart
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET CART
export const read = async (req, res) => {
    try {
        const cart = await CartModel.findOne({
            user: req.user._id
        }).populate("items.product");

        return res.status(200).json({
            success: true,
            data: cart
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE QUANTITY
export const update = async (req, res) => {
    try {
        const { quantity } = req.body;
        const { productId } = req.params;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            });
        }

        const cart = await CartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Product not found in cart"
            });
        }

        item.quantity = quantity;

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart quantity updated",
            data: cart
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// REMOVE PRODUCT
export const remove = async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await CartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Product removed from cart",
            data: cart
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// CLEAR CART
export const clear = async (req, res) => {
    try {
        const cart = await CartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        cart.items = [];

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart cleared successfully",
            data: cart
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const merge = async (req, res) => {
    try {
        const { items } = req.body;
        console.log(items)

        if (!Array.isArray(items)) {
            return res.status(400).json({
                success: false,
                message: "Invalid cart items"
            });
        }

        let cart = await CartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            cart = await CartModel.create({
                user: req.user._id,
                items: []
            });
        }

        for (const guestItem of items) {

            const { productId, quantity } = guestItem;

            if (
                !mongoose.isValidObjectId(productId) ||
                !Number.isInteger(quantity) ||
                quantity < 1
            ) {
                continue;
            }

            const product = await ProductModel.findById(productId);

            if (!product) continue;

            const existingItem = cart.items.find(
                item => item.product.toString() === productId
            );

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.items.push({
                    product: productId,
                    quantity
                });
            }
        }

        await cart.save();

        cart = await CartModel.findById(cart._id)
            .populate("items.product");

        return res.status(200).json({
            success: true,
            message: "Cart merged successfully",
            data: cart
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

