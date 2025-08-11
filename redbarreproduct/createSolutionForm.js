import { faker } from '@faker-js/faker';
import { delay } from './delay.js';

export const createSolutionForm = async (page) => {
  const name = faker.commerce.productName().slice(0, 30);
  const description = faker.lorem.sentence();
  const type = faker.helpers.arrayElement(['testing', 'production']); // lowercase to match HTML value

  console.log('Waiting for solution form...');
  await page.waitForSelector('input[placeholder="Enter Solution Name"]', { visible: true });

  console.log('Filling solution form...');
  await page.type('input[placeholder="Enter Solution Name"]', name, { delay: 50 });
  await page.type('textarea[placeholder="Enter Solution Description"]', description, { delay: 50 });

  console.log(`Selecting solution type: ${type}`);

 
  await page.select('button[role="combobox"] + select', type);
 await delay(3000);
  console.log('Submitting form...');
  await page.click('button[type="submit"]');
  await delay(2000);
  console.log('Form submitted.');
};
