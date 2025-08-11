import { el } from "@faker-js/faker";
import { delay } from "./delay.js";


export const clickHoweGroup = async (page) => {

  const workspaceName = "Howe Group";
  await page.waitForSelector('span.text-sm.truncate');

  const spans = await page.$$('span.text-sm.truncate');

  for (const span of spans) {
    const name = await page.evaluate(el => el.textContent.trim(), span);
    if (name === workspaceName) {
      console.log(`Hovered on HoweGroup`);

      const workspaceRow = await span.evaluateHandle(el => el.closest("div.flex.items-center.justify-between"));
      await workspaceRow.hover();
      await delay(500); 

      await workspaceRow.click();
      await delay(2000);
        console.log(`clicked on HoweGroup`);
      
    }
  }
}
  




