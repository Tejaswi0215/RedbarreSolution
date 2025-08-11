import puppeteer from 'puppeteer';

export const loginPage = async (page) => {
  await page.goto('https://bimefos.voltusfreight.com/login?entryPoint=75285e30-b47e-11ef-b3e4-069a269eab55', {
    waitUntil: 'networkidle0'
   
  });

  await page.waitForSelector('#loginEmail');
  await page.type('#loginEmail', 'bimefos445@efpaper.com', { delay: 100 });

  await page.waitForSelector('#loginPassword');
  await page.type('#loginPassword', 'Apple#123', { delay: 100 });

  await Promise.all([
    page.click('button[type="submit"]', { delay: 100 }),
    page.waitForNavigation({ waitUntil: 'networkidle0' })
  ]);

  console.log("Login successful. Current URL:", page.url());
};
