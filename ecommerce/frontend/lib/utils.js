export const discountPercent = (p) => {
    const price = Number(p.price);
    const discountPrice = Number(p.discountPrice);

    if (!price || !discountPrice || discountPrice >= price) {
        return 0;
    }

    return Math.round(((price - discountPrice) / price) * 100);
};