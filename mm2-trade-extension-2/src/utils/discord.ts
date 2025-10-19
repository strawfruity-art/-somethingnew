import axios from 'axios';

const DISCORD_WEBHOOK_URL = 'YOUR_DISCORD_WEBHOOK_URL';

export const sendSoldItemAlert = async (itemName: string, salePrice: number) => {
    const message = {
        content: `Item Sold: **${itemName}** for **${salePrice}**!`
    };

    try {
        await axios.post(DISCORD_WEBHOOK_URL, message);
        console.log('Alert sent to Discord successfully.');
    } catch (error) {
        console.error('Error sending alert to Discord:', error);
    }
};