import { delay } from './delay.js';

export const schemaTransport = async (page) => {
  try {
    const schemaSelector = 'a[href*="/workspaceManagement/SchemaTransport"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Schema Transport');
  } catch (err) {
    console.error('Error during Schema Transport click:', err);
  }
};
