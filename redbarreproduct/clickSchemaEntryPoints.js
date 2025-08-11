import { delay } from './delay.js';

export const clickSchemaEntryPoints = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/schemaEntryPoint"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Scchema Entry Points');
  } catch (err) {
    console.error('Error during Scchema Entry Points click:', err);
  }
};
