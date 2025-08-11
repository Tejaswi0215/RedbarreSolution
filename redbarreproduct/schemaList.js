import { delay } from './delay.js';

export const schemaList = async (page) => {
  try {
    const schemaSelector = 'a[href*="/workspaceManagement/schemaList"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Schema List');
  } catch (err) {
    console.error('Error during Schema List click:', err);
  }
};
