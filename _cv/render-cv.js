// Builds ../Elif_Yilmazoglu_Kirtisoglu_CV.pdf from cv.html.
// Run from the repository root:  node _cv/render-cv.js
// Needs Node.js and Playwright (npm i -D playwright && npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const dir = __dirname;
  const out = path.join(dir, '..', 'Elif_Yilmazoglu_Kirtisoglu_CV.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(dir, 'cv.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const month = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  await page.pdf({
    path: out, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font-family:Arial,sans-serif;font-size:7px;color:#8A93A6;padding:0 17mm;display:flex;justify-content:space-between;"><span>Elif Yılmazoğlu Kırtışoğlu · Curriculum Vitae · ' + month + '</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
  });
  await browser.close();
  console.log('Wrote', out);
})();
