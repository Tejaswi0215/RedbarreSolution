import { delay } from './delay.js';

export const clickSchemaAdminApps = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/tools?data"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Schema Admin Apps');
  } catch (err) {
    console.error('Error during Schema admin Apps click:', err);
  }
};
