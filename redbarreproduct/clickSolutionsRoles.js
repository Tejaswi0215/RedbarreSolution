import { delay } from './delay.js';

export const clickSolutionsRoles = async (page) => {
  try {
    const schemaSelector = 'a[href*="/schemaManagment/solutionsRoles"]';
    await page.waitForSelector(schemaSelector, { visible: true });
    await page.hover(schemaSelector);
    await page.click(schemaSelector);
    
    await delay(2000);
    console.log('Successfully navigated to SolutionsRoles');
  } catch (err) {
    console.error('Error during Solutions Roles click:', err);
  }
};
