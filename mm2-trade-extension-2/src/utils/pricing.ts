export function calculateUndercutPrice(currentPrice: number, undercutAmount: number): number {
    return currentPrice - undercutAmount;
}

export function isValidPrice(price: number, minPrice: number): boolean {
    return price >= minPrice;
}

export function formatPrice(price: number): string {
    return price.toFixed(2);
}