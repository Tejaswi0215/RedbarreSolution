
import { faker } from '@faker-js/faker';
import { delay } from './delay.js';

export const createSchemaSetForm = async (page) => {
  try {
    await page.waitForSelector('input#schemaSetName');

    const fakeName = faker.word.words(3);
    const fakeDescription = faker.lorem.sentence();

    const schemaSetName = faker.company.name().substring(0, 25);
    await page.type('input#schemaSetName', fakeName,{ delay: 50 });
    await delay(2000);
    await page.type('textarea#schemaSetDescription', fakeDescription,{ delay: 50 });
    await delay(2000);

    await page.click('button#env-0');
    await delay(2000);
    await page.click('button#env-1');
    await delay(2000);
    await page.click('button#env-2');
    await delay(2000);

    await delay(1000);

    await page.click('button[type="submit"]');
    await delay(2000);

    console.log(`Submitted schema set with name: "${fakeName}"`);
  } catch (error) {
    console.error('Error filling Schema Set form:', error);
  }
  await delay(2000);
};
