// This file contains the content script that interacts with the webpage at https://starpets.pw/mm2/.
// It handles the auto undercutting logic and monitors the prices of items listed on the site.

const DISCORD_WEBHOOK_URL = 'YOUR_DISCORD_WEBHOOK_URL'; // Replace with your Discord webhook URL
let minimumPrice = 0;

// Function to send alerts to Discord
function sendDiscordAlert(item) {
    const message = {
        content: `Item sold: ${item.name} for ${item.price}`,
    };

    fetch(DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
    });
}

// Function to monitor prices and perform auto undercutting
function monitorPrices() {
    const items = document.querySelectorAll('.item-class'); // Replace with the actual class for items
    items.forEach(item => {
        const priceElement = item.querySelector('.price-class'); // Replace with the actual class for price
        const itemName = item.querySelector('.name-class').innerText; // Replace with the actual class for item name
        const currentPrice = parseFloat(priceElement.innerText.replace('$', ''));

        if (currentPrice > minimumPrice) {
            const undercutPrice = (currentPrice - 0.01).toFixed(2);
            priceElement.innerText = `$${undercutPrice}`;
            // Logic to sell the item can be added here
        }

        // Check if the item is sold and send alert
        if (item.classList.contains('sold-class')) { // Replace with the actual class for sold items
            sendDiscordAlert({ name: itemName, price: currentPrice });
        }
    });
}

// Function to set the minimum price
function setMinimumPrice(price) {
    minimumPrice = price;
}

// Event listener for messages from the background script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'setMinimumPrice') {
        setMinimumPrice(request.price);
        sendResponse({ status: 'success' });
    }
});

// Start monitoring prices
setInterval(monitorPrices, 5000); // Check prices every 5 seconds