// Creates the public CV from cv/cv.html and stops if it is not exactly two pages.
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const PAGES = 2;
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.goto(new URL('../cv/cv.html', import.meta.url).href);
await page.evaluate(() => document.fonts.ready);
const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();

const count = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
if (count !== PAGES) throw new Error(`The CV has ${count} pages, expected ${PAGES}`);
await writeFile(
  fileURLToPath(new URL('../public/documents/prince-patel-cv.pdf', import.meta.url)),
  pdf,
);
console.log(`CV written: ${count} pages`);
