import { delay } from './delay.js';

export const clickWorkspaceRoles = async (page) => {
  try {
    const schemaSelector = 'a[href*="/accountManagement/accountWorkspaceRoles"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to Workspace Roles');
  } catch (err) {
    console.error('Error during Workspace Roles click:', err);
  }
};