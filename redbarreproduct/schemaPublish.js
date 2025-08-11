import { delay } from './delay.js';

export const schemaPublish = async (page) => {
  try {
    const schemaSelector = 'a[href*="/workspaceManagement/schemaPublish"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Schema Publish');
  } catch (err) {
    console.error('Error during Schema Publish click:', err);
  }
};