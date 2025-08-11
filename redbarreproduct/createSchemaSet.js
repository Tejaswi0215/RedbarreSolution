import { delay } from './delay.js';

export const createSchemaSet = async (page) => {
  try {
    await page.waitForSelector('button');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const target = buttons.find(btn => btn.textContent.includes('Create Schema Set'));
      if (target) target.click();
    });
    console.log('Clicked "Create Schema Set" button');
    await delay(1000);
  } catch (error) {
    console.error('Error clicking "Create Schema Set":', error);
  }
};
