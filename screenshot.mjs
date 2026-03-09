import puppeteer from 'puppeteer';
import { mkdirSync, readdirSync } from 'fs';
import { join } from 'path';

const SCREENSHOT_DIR = join(process.cwd(), 'temporary_screenshots');
mkdirSync(SCREENSHOT_DIR, { recursive: true });

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

// Auto-increment screenshot number
const existing = readdirSync(SCREENSHOT_DIR).filter(f => f.startsWith('screenshot-'));
const nextNum = existing.length + 1;
const filename = label
  ? `screenshot-${nextNum}-${label}.png`
  : `screenshot-${nextNum}.png`;
const filepath = join(SCREENSHOT_DIR, filename);

async function takeScreenshot() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Check if this is a mobile screenshot (label contains 'mobile')
  if (label.toLowerCase().includes('mobile')) {
    await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  } else {
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  }

  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait a moment for any animations to settle
  await new Promise(r => setTimeout(r, 1000));

  // Full page screenshot by default, viewport only if label contains 'hero'
  const fullPage = !label.toLowerCase().includes('hero');

  await page.screenshot({ path: filepath, fullPage });

  console.log(`Screenshot saved: ${filepath}`);

  await browser.close();
}

takeScreenshot().catch(err => {
  console.error('Screenshot failed:', err.message);
  process.exit(1);
});
