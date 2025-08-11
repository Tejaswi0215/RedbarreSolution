
import { delay } from './delay.js';

export const schemaSet = async (page) => {
  try {
    await page.waitForSelector('a[href*="/workspaceManagement/SchemaSet"]', { visible: true });
    await page.hover('a[href*="/workspaceManagement/SchemaSet"]');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('a[href*="/workspaceManagement/SchemaSet"]'),
    ]);
    await delay(2000);

console.log('Successfully navigated to Schema Set');
  } catch (err) {
    console.error('Error during Schema Set click:', err);
  }
};
