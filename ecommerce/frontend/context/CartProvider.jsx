
'use client';

import React, {
    createContext,
    useState,
    useEffect
} from 'react';

import useAuth from '@/hooks/useAuth';

// Guest Cart Functions
import {
    readCart,
    addToCart as addGuestCart,
    removeFromCart as removeGuestCart,
    updateCartQuantity as updateGuestCart,
    clearCart as clearGuestCart
} from '@/lib/guestCart';

// API Cart Functions
import {
    getCart,
    addToCart as addCartAPI,
    removeFromCart as removeCartAPI,
    updateCart as updateCartAPI,
    clearCart as clearCartAPI,
    mergeCart
} from '@/services/cartService';

const cartContext = createContext(null);

export default function CartProvider({ children }) {

    const { loading, isAuthenticated } = useAuth();

    const [items, setItems] = useState([]);

    // Load Cart
    useEffect(() => {

        if (loading) return;

        const loadCart = async () => {

            try {

                if (isAuthenticated) {

                    // Get guest cart
                    const guestItems = readCart();

                    // Merge guest cart into database
                    if (guestItems.length > 0) {

                        await mergeCart(guestItems);

                        // Clear guest cart after successful merge
                        clearGuestCart();

                    }

                    // Get database cart
                    const response = await getCart();

                    setItems(response.data?.items || []);

                } else {

                    // Get localStorage cart
                    setItems(readCart());

                }

            } catch (error) {

                console.log('Load cart error:', error);

            }

        };

        loadCart();

    }, [loading, isAuthenticated]);


    // Add Product
    const addItem = async (product) => {

        try {

            if (isAuthenticated) {

                await addCartAPI(product._id, 1);

                const response = await getCart();

                setItems(response.data?.items || []);

            } else {

                const updatedCart = addGuestCart(product);

                setItems(updatedCart);

            }

        } catch (error) {

            console.log('Add cart error:', error);

        }

    };


    // Remove Product
    const removeItem = async (id) => {

        try {

            if (isAuthenticated) {

                await removeCartAPI(id);

                const response = await getCart();

                setItems(response.data?.items || []);

            } else {

                const updatedCart = removeGuestCart(id);

                setItems(updatedCart);

            }

        } catch (error) {

            console.log('Remove cart error:', error);

        }

    };


    // Update Quantity
    const updateQuantity = async (id, qty) => {

        try {

            if (isAuthenticated) {

                await updateCartAPI(id, qty);

                const response = await getCart();

                setItems(response.data?.items || []);

            } else {

                const updatedCart = updateGuestCart(id, qty);

                setItems(updatedCart);

            }

        } catch (error) {

            console.log('Update quantity error:', error);

        }

    };


    // Clear Cart
    const emptyCart = async () => {

        try {

            if (isAuthenticated) {

                await clearCartAPI();

                setItems([]);

            } else {

                clearGuestCart();

                setItems([]);

            }

        } catch (error) {

            console.log('Clear cart error:', error);

        }

    };


    // Total Items
    const totalItems = items.reduce(
        (total, item) => {
            return total + (
                isAuthenticated
                    ? item.quantity
                    : item.qty
            );
        },
        0
    );


    // Subtotal
    const subtotal = items.reduce(
        (total, item) => {

            const quantity = isAuthenticated
                ? item.quantity
                : item.qty;

            const price = isAuthenticated
                ? item.product?.finalPrice ?? item.product?.price ?? 0
                : item.price;

            return total + price * quantity;

        },
        0
    );


    return (
        <cartContext.Provider
            value={{
                items,
                addItem,
                removeItem,
                updateQuantity,
                emptyCart,
                totalItems,
                subtotal
            }}
        >
            {children}
        </cartContext.Provider>
    );

}

export { cartContext };
