export const createSchemaAttach = async (page) => {
 
  await page.waitForSelector('input[type="search"]');


  const searchBar = await page.$('input[type="search"]');

  const checkboxAfterSearch = await page.evaluateHandle((searchInput) => {
    const searchBoxParent = searchInput.closest('div');
    let next = searchBoxParent?.nextElementSibling;

   
    while (next) {
      const checkbox = next.querySelector('button[role="checkbox"]');
      if (checkbox) return checkbox;
      next = next.nextElementSibling;
    }

    return null;
  }, searchBar);

  if (checkboxAfterSearch) {
    await checkboxAfterSearch.click();

    const plusButton = await page.evaluateHandle((checkbox) => {
      const row = checkbox.closest('div[class*="hover:bg-accent"]');
      return row?.querySelector('button svg.lucide-plus')?.closest('button');
    }, checkboxAfterSearch);

    if (plusButton) {
      await plusButton.click();
    }
  }

  await page.waitForSelector('button');
  const buttons = await page.$$('button');
  for (const btn of buttons) {
    const text = await page.evaluate(el => el.textContent?.trim(), btn);
    if (text === 'Assign') {
      await btn.click();
      break;
    }
  }
};
