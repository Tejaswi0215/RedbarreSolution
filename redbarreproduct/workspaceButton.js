const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const workspaceButton = async (page) => {
  try {
    const elements = await page.$$('a');

    for (const el of elements) {
      const spanText = await el.evaluate(node => {
        const span = node.querySelector('span');
        return span?.textContent?.trim();
      });

      if (spanText === 'Workspaces') {
        console.log('Successfully clicking...');
        await el.click();
        await delay(2000);
        console.log('Successfully clicked "Workspaces"');
        return;
      }
    }

    throw new Error('"Workspaces" not found');
  } catch (err) {
    console.error('Failed to click "Workspaces":', err);
    throw err;
  }
};
