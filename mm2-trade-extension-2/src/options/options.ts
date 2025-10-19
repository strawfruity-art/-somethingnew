// This file contains the logic for the options page, handling saving and retrieving user settings.

const webhookInput = document.getElementById('webhook-url') as HTMLInputElement;
const minPriceInput = document.getElementById('min-price') as HTMLInputElement;
const saveButton = document.getElementById('save-button') as HTMLButtonElement;

// Load saved settings
function loadSettings() {
    chrome.storage.sync.get(['webhookUrl', 'minPrice'], (data) => {
        if (data.webhookUrl) {
            webhookInput.value = data.webhookUrl;
        }
        if (data.minPrice) {
            minPriceInput.value = data.minPrice.toString();
        }
    });
}

// Save settings
function saveSettings() {
    const webhookUrl = webhookInput.value;
    const minPrice = parseFloat(minPriceInput.value);

    chrome.storage.sync.set({ webhookUrl, minPrice }, () => {
        alert('Settings saved!');
    });
}

// Event listeners
saveButton.addEventListener('click', saveSettings);

// Initialize
loadSettings();