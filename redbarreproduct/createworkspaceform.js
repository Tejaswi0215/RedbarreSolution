import { faker } from '@faker-js/faker';
import { delay } from './delay.js';

export const createWorkspaceForm = async (page) => {
  const workspaceName = faker.company.name().substring(0, 25);
  const workspaceDescription = faker.company.catchPhrase();
  const workspaceType = faker.helpers.arrayElement(['Testing', 'Production']);

  try {
    await page.waitForSelector('input[name="workspaceName"]', { visible: true });
    await page.click('input[name="workspaceName"]', { clickCount: 3 });
    await page.type('input[name="workspaceName"]', workspaceName, { delay: 50 });

    await page.waitForSelector('textarea[name="workspaceDescription"]', { visible: true });
    await page.click('textarea[name="workspaceDescription"]', { clickCount: 3 });
    await page.type('textarea[name="workspaceDescription"]', workspaceDescription, { delay: 50 });

    await delay(1000);

    await page.evaluate(() => {
      const labels = [...document.querySelectorAll('label[for*="form-item"]')];
      const label = labels.find(l => l.textContent.includes("Workspace Type"));
      const buttonId = label?.getAttribute('for');
      if (buttonId) {
        const button = document.getElementById(buttonId);
        if (button) button.click();
      }
    });

    await page.waitForSelector('[role="option"]', { visible: true });

    const options = await page.$$('[role="option"]');
    let optionClicked = false;

    for (const option of options) {
      const text = await option.evaluate(el => el.textContent.trim().toLowerCase());
      if (text.includes(workspaceType.toLowerCase())) {
        await option.click();
        optionClicked = true;
        break;
      }
    }

    if (!optionClicked) {
      throw new Error(`Workspace type "${workspaceType}" not found`);
    }

    await delay(1000);

    await page.waitForSelector('.grid img', { visible: true });
    const images = await page.$$('.grid img');

    if (images.length === 0) {
      throw new Error('No available images found');
    }

    const randomIndex = Math.floor(Math.random() * images.length);
    await images[randomIndex].click();

    await delay(1000);

    await page.waitForSelector('form button[type="submit"]', { visible: true });
    await Promise.all([
      page.click('form button[type="submit"]'),
      page.waitForNavigation({ waitUntil: 'networkidle0' }).catch(() => {})
    ]);

    try {
      await page.waitForFunction(() => {
        const section = document.querySelector('section[aria-label*="Notifications"]');
        return section && section.textContent.toLowerCase().includes('workspace created successfully');
      }, { timeout: 1000 });
    } catch {
      
    }

    

  } catch (error) {
   throw error;
  }
};
