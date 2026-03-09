/**
 * Safely formats a price value to a fixed number of decimal places.
 * Handles strings, nulls, and undefined by converting them to numbers first.
 */
export const formatPrice = (price) => {
    const num = Number(price);
    return isNaN(num) ? '0.00' : num.toFixed(2);
};
