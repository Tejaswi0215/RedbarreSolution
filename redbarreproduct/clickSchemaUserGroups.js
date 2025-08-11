import { delay } from './delay.js';

export const clickSchemaUserGroups = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/schemaUserGroups"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Schema User Groups');
  } catch (err) {
    console.error('Error during Schema User Groups:', err);
  }
};
