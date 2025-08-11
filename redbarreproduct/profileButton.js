import puppeteer from "puppeteer";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const profileButton = async (page) => {
  try {
    const candidateButtons = await page.$$('button[type="button"]');

    for (const  button of candidateButtons) {
      const letter = await button.evaluate((btn) => {
        const innerSpan = btn.querySelector('span.bg-muted');
        if (!innerSpan) return null;
        const text = innerSpan.textContent.trim();
        return text.length > 0 ? text : null;
      });

      if (letter) {
        console.log(`Found button with letter "${letter}", clicking...`);
        await button.click();
        await delay(2000);
        console.log("Successfully clicked on letter button");
        return;
      }
    }

    console.log("No matching button found.");
  } catch (error) {
    console.error("Error in profileButton:", error);
  }
};

if (import.meta.url === `file://${process.argv[1]}`) {
  const run = async () => {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();
    await page.goto("https://example.com"); // Replace with your target page

    await profileButton(page);
    await browser.close();
  };

  run();
}
