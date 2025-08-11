import { delay } from "./delay.js";

export const createWorkspaceButton = async (page) => {
  try {
    const buttons = await page.$$('button');

    for (const button of buttons) {
      const buttonText = await button.evaluate(el => el.textContent.trim());

      if (buttonText.includes('Create Workspace')) {
        console.log('"Create Workspace" button, clicking...');
        await button.click();
        await delay(2000);
        console.log('Successfully clicked "Create Workspace"');
        return;
      }
    }

    throw new Error('"Create Workspace" not found');

  } catch (err) {
    console.error('Failed to click "Create Workspace":', err);
    throw err;
  }
};
