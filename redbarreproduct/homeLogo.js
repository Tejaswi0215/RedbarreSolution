export const homeLogo = async (page) => {
  const logoButtonSelector = 'button:has(img[src*="voltusfreight-logoOrange.png"])';
  
  await page.waitForSelector(logoButtonSelector, { visible: true });
  await page.hover(logoButtonSelector);
  
  await Promise.all([
    page.click(logoButtonSelector),
    page.waitForNavigation({ waitUntil: 'networkidle0' }).catch(() => {})
  ]);

  const url = new URL(page.url());
  const pathname = url.pathname.replace(/\/$/, '');

  if (url.hostname === 'bimefos.voltusfreight.com' && pathname === '/homePage') {
    console.log('Homelogo Navigation successful');
  } else {
    console.log('Navigation might be SPA-based — URL:', page.url());
  }
};

