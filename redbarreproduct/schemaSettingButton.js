import { delay } from './delay.js';
export const schemaSettingButton = async (page) => {
  const schemaName = "dsfg_dev";

  await page.waitForSelector('p.text-sm.truncate');

  const schemaElements = await page.$$('p.text-sm.truncate');

  for (const schemaElement of schemaElements) {
    const name = await page.evaluate(el => el.textContent.trim(), schemaElement);
    if (name === schemaName) {
      const schemaRow = await schemaElement.evaluateHandle(el =>
        el.closest("div.flex.items-center.justify-between")
      );

      await schemaRow.hover();
      await delay(500);
      console.log("Hovered on schema:", name);

      const settingsButton = await schemaRow.$("button:has(svg.lucide-settings)");
      if (settingsButton) {
        console.log("Clicking settings button...");
        await settingsButton.click();
        await delay(2000);

      } else {
        console.log("Settings button not found");
      }

      return;
    }
  }

  console.log(`Schema "${schemaName}" not found`);
};
