
const CART_KEY = "kurti-cove-cart";

// READ CART
export function readCart() {
    if (typeof window === "undefined") return [];

    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
        return Array.isArray(cart) ? cart : [];
    } catch {
        return [];
    }
}

// SAVE CART
function saveCart(cart) {
    if (typeof window === "undefined") return;

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ADD TO CART
export function addToCart(product) {
    const cart = readCart();

    const id = String(product.id || product.slug);

    const existing = cart.find(
        (item) => item.id === id
    );

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id,
            ...product,
            qty: 1
        });
    }

    saveCart(cart);
    return cart;
}

// UPDATE QUANTITY
export function updateCartQuantity(id, qty) {
    const cart = readCart()
        .map((item) =>
            item.id === id
                ? { ...item, qty: Number(qty) }
                : item
        )
        .filter((item) => item.qty > 0);

    saveCart(cart);
    return cart;
}

// REMOVE FROM CART
export function removeFromCart(id) {
    const cart = readCart().filter(
        (item) => item.id !== id
    );

    saveCart(cart);
    return cart;
}

// CLEAR CART
export function clearCart() {
    saveCart([]);
    return [];
}
