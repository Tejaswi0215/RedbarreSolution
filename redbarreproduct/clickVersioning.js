import { delay } from './delay.js';

export const clickVersioning = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/versioning"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Versioning');
  } catch (err) {
    console.error('Error during Versioning click:', err);
  }
};