import { delay } from './delay.js';


export const accountManagementButton = async (page) => {
  try {
 
    const links = await page.$$('a');

    for  (const link of links) {
      const spanText = await link.evaluate(el => {
        const span = el.querySelector('span');
        return span?.textContent?.trim();
      });

      if (spanText === 'Account Management') {
        console.log('"Account Management" link, clicking...');
        await link.click();
        await delay(2000);
        console.log(' Success');
        return;
      }
    }


  } catch (err) {
    console.error('Failed', err);
    throw err;
  }
};