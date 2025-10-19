// This file defines TypeScript types and interfaces used throughout the extension, ensuring type safety and better development experience.

interface Item {
    id: string;
    name: string;
    price: number;
    minimumPrice: number;
}

interface UserSettings {
    discordWebhookUrl: string;
    minimumSellPrice: number;
}

interface SoldItemAlert {
    itemId: string;
    itemName: string;
    soldPrice: number;
    timestamp: Date;
}