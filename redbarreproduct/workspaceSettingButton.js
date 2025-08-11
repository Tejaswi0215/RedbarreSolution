import { delay } from "./delay.js";


export const workspaceSettingButton = async (page) => {

  const workspaceName = "Howe Group";
  await page.waitForSelector('span.text-sm.truncate');

  const spans = await page.$$('span.text-sm.truncate');

  for (const span of spans) {
    const name = await page.evaluate(el => el.textContent.trim(), span);
    if (name === workspaceName) {
      console.log(`Found workspace: ${name}`);

      const workspaceRow = await span.evaluateHandle(el => el.closest("div.flex.items-center.justify-between"));
      await workspaceRow.hover();
      await delay(500); // Let hover effect take place

      const settingsButton = await workspaceRow.$('button');
      if (settingsButton) {
        console.log("Clicking settings button...");
        await settingsButton.click();
      } else {
        console.log("Settings button not found after hover");
      }
      return;
    }
  }

  console.log(`Workspace "${workspaceName}" not found`);
};
