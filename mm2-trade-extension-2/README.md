# mm2-trade-extension

## Overview
The mm2-trade-extension is a Chrome extension designed to automate trading features on the website [starpets.pw/mm2](https://starpets.pw/mm2/). It includes functionalities such as auto undercutting, a control panel for pricing, setting minimum prices for selling items, and sending alerts to a Discord webhook when items are sold.

## Features
- **Auto Undercutting**: Automatically adjusts your item prices to undercut competitors.
- **Pricing Control Panel**: A user-friendly interface to set and manage item prices and minimum sell prices.
- **Discord Alerts**: Sends notifications to a specified Discord webhook when items are sold.

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/mm2-trade-extension.git
   ```
2. Navigate to the project directory:
   ```
   cd mm2-trade-extension
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Load the extension in Chrome:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `mm2-trade-extension` directory.

## Usage
- Click on the extension icon in the Chrome toolbar to open the popup interface.
- Set your desired prices and minimum sell prices.
- Configure the Discord webhook URL in the options page to receive alerts.

## Development
- The project is built using TypeScript. Ensure you have TypeScript installed globally:
  ```
  npm install -g typescript
  ```
- To compile the TypeScript files, run:
  ```
  npm run build
  ```
- For development, you can use:
  ```
  npm run watch
  ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.