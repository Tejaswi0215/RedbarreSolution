import { delay } from './delay.js';

export const clickControlUnits = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/controlUnit"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Control Units');
  } catch (err) {
    console.error('Error during Control Units click:', err);
  }
};