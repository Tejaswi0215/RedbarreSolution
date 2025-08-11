import { delay } from './delay.js';

export const clickControlUnitLevel = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/controlUnitLevel"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Control unit level');
  } catch (err) {
    console.error('Error during Control unit level click:', err);
  }
};