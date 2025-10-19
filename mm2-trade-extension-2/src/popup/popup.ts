// This file contains the logic for the popup interface, including event listeners for user inputs and updating the displayed prices.

const minimumPriceInput = document.getElementById('minimum-price') as HTMLInputElement;
const currentPriceInput = document.getElementById('current-price') as HTMLInputElement;
const setPriceButton = document.getElementById('set-price') as HTMLButtonElement;
const alertMessage = document.getElementById('alert-message') as HTMLDivElement;

setPriceButton.addEventListener('click', () => {
    const minimumPrice = parseFloat(minimumPriceInput.value);
    const currentPrice = parseFloat(currentPriceInput.value);

    if (isNaN(minimumPrice) || isNaN(currentPrice)) {
        alertMessage.textContent = 'Please enter valid numbers for prices.';
        return;
    }

    if (currentPrice < minimumPrice) {
        alertMessage.textContent = 'Current price is below the minimum price.';
        return;
    }

    // Logic to set the price and possibly trigger undercutting
    chrome.storage.local.set({ minimumPrice, currentPrice }, () => {
        alertMessage.textContent = 'Prices updated successfully!';
    });
});

// Load saved prices on popup open
chrome.storage.local.get(['minimumPrice', 'currentPrice'], (data) => {
    if (data.minimumPrice !== undefined) {
        minimumPriceInput.value = data.minimumPrice.toString();
    }
    if (data.currentPrice !== undefined) {
        currentPriceInput.value = data.currentPrice.toString();
    }
});