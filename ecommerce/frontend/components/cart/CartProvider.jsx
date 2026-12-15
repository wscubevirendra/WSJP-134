
'use client';

import React, {
    createContext,
    useState,
    useEffect
} from 'react';

import {
    readCart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
} from '@/lib/guestCart';

const cartContext = createContext(null);

export default function CartProvider({ children }) {

    const [items, setItems] = useState([]);

    // Load guest cart
    useEffect(() => {
        setItems(readCart());
    }, []);

    // Add product
    const addItem = (product) => {
        const updatedCart = addToCart(product);
        setItems(updatedCart);
    };

    // Remove product
    const removeItem = (id) => {
        const updatedCart = removeFromCart(id);
        setItems(updatedCart);
    };

    // Update quantity
    const updateQuantity = (id, qty) => {
        const updatedCart = updateCartQuantity(id, qty);
        setItems(updatedCart);
    };

    // Clear cart
    const emptyCart = () => {
        const updatedCart = clearCart();
        setItems(updatedCart);
    };

    // Total items
    const totalItems = items.reduce(
        (total, item) => total + item.qty,
        0
    );

    // Subtotal
    const subtotal = items.reduce(
        (total, item) => total + item.price * item.qty,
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
