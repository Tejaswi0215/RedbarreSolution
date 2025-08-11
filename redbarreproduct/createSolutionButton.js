import { delay } from "./delay.js";

export const createSolutionButton = async (page) => {
  try {
    await page.waitForSelector('button');
    const buttons = await page.$$('button');

    for (const button of buttons) {
      const buttonText = await button.evaluate(el => el.textContent.trim());
      if (buttonText === 'Create Solution') {
        console.log('"Create Solution" button found, clicking...');
        await button.click();
        await delay(2000);
        console.log('Successfully clicked "Create Solution"');
        return;
      }
    }

    throw new Error('"Create Solution" button not found on page');
  } catch (err) {
    console.error('Failed to click "Create Solution":', err);
    throw err;
  }
};
