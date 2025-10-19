// This file contains the background script for the Chrome extension that manages background tasks, listens for events, and handles communication between the content script and the popup or options pages.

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

// Listener for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'setMinimumPrice') {
        minimumPrice = request.price;
        sendResponse({ status: 'success' });
    } else if (request.action === 'itemSold') {
        sendDiscordAlert(request.item);
        sendResponse({ status: 'alert sent' });
    }
});

// Listener for extension installation
chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.sync.set({ minimumPrice: 0 }, () => {
        console.log('Minimum price set to 0');
    });
});

// Listener for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync' && changes.minimumPrice) {
        minimumPrice = changes.minimumPrice.newValue;
    }
});