import api from "@/lib/api";

// ADD TO CART
export const addToCart = async (productId, quantity = 1) => {
    const response = await api.post(
        `/cart/add`,
        { productId, quantity }
    );

    return response.data;
};


// GET CART
export const getCart = async () => {
    const response = await api.get(
        "/cart"
    );

    return response.data;
};


// UPDATE CART QUANTITY
export const updateCart = async (productId, quantity) => {
    const response = await api.put(
        `/cart/update/${productId}`,
        { quantity }
    );

    return response.data;
};


// REMOVE FROM CART
export const removeFromCart = async (productId) => {
    const response = await api.delete(
        `/cart/remove/${productId}`,
    );

    return response.data;
};


// CLEAR CART
export const clearCart = async () => {
    const response = await api.delete(
        `/cart/clear`,
    );

    return response.data;
};


// MERGE GUEST CART
export const mergeCart = async (items) => {
    const itemsUpdate = items.map(item => ({
        productId: item.id,
        quantity: item.qty
    }))
    const response = await api.post(
        `/cart/merge`,
        {
            items: itemsUpdate
        }
    );

    return response.data;
};
