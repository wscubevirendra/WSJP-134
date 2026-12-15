
'use client';

import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import useCart from '@/hooks/useCart';

export default function CartButton({ product }) {
    console.log(product)

    const { addItem } = useCart();

    const handleAddToCart = () => {
        addItem(product);
    };

    return (
        <button
            onClick={handleAddToCart}
            className="flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-white transition hover:bg-orange-500"
        >
            <FiShoppingCart size={18} />
            Add To Cart
        </button>
    );
}
