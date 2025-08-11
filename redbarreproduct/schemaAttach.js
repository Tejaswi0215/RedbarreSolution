import { delay } from './delay.js';
export const schemaAttach = async (page) => {
  try {
    await page.waitForSelector('button');
    const buttons = await page.$$('button');
    for (const button of buttons) {
      const text = await page.evaluate(el => el.textContent.trim(), button);
      if (text.includes('Schema Attach')) {
        await button.click();
        await delay(2000);
        console.log('Clicked "Schema Attach" button');
        break;
      }
    }
     await delay(2000);
        
  } catch (error) {
    console.error('Error clicking "Schema Attach":', error);
  }
};
