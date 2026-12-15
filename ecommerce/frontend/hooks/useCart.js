
'use client';

import { useContext } from 'react';
import { cartContext } from '@/components/cart/CartProvider';

export default function useCart() {
    const context = useContext(cartContext);

    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }

    return context;
}
