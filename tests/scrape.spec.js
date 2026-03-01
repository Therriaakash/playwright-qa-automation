const { test } = require('@playwright/test');

test('Sum numbers from all seed pages', async ({ page }) => {

  const seeds = [53,54,55,56,57,58,59,60,61,62];
  let grandTotal = 0;

  for (const seed of seeds) {

    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

    console.log(`Visiting Seed ${seed}`);

    await page.goto(url, { waitUntil: 'networkidle' });

    // VERY IMPORTANT: wait for JS table to load
    await page.waitForSelector("table");

    const numbers = await page.$$eval("table td", cells =>
      cells
        .map(cell => parseFloat(cell.innerText.trim()))
        .filter(n => !isNaN(n))
    );

    const pageSum = numbers.reduce((a,b) => a + b, 0);

    console.log(`Seed ${seed} sum = ${pageSum}`);

    grandTotal += pageSum;
  }

  console.log("================================");
  console.log("FINAL TOTAL =", grandTotal);
  console.log("================================");
});