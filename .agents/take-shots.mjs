import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const round = process.argv[2] || 'round1';
const root = path.resolve(import.meta.dirname, '..');
const distDir = path.join(root, 'dist');
const outDir = path.join(root, '.agents', 'screenshots', round);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        const cleanUrl = (req.url || '/').split('?')[0];
        const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
        let filePath = path.join(distDir, rel);
        try {
          const stat = await fs.stat(filePath);
          if (stat.isDirectory()) filePath = path.join(filePath, 'index.html');
        } catch {
          filePath = path.join(distDir, 'index.html');
        }
        const ext = path.extname(filePath);
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function captureScreen(browser, baseUrl, spec) {
  const context = await browser.newContext({ viewport: spec.viewport });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });

  await page.goto(`${baseUrl}${spec.route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);

  if (spec.clickButton) {
    const btn = page.getByRole('button', { name: spec.clickButton }).first();
    if (await btn.count()) {
      await btn.click();
      await page.waitForTimeout(350);
    }
  }

  // Wait for fonts to load
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(150);

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
    h1Text: document.querySelector('h1')?.textContent?.trim() || '',
  }));

  await page.screenshot({
    path: path.join(outDir, spec.file),
    fullPage: Boolean(spec.fullPage),
  });

  await context.close();
  return {
    file: spec.file,
    route: spec.route,
    viewport: `${spec.viewport.width}x${spec.viewport.height}`,
    ...metrics,
    consoleErrors,
    pageErrors,
  };
}

async function main() {
  await fs.mkdir(outDir, { recursive: true });
  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox'],
  });

  const desktop = { width: 1440, height: 900 };
  const mobile = { width: 375, height: 812 };

  const specs = [
    { file: 'home-desktop.png', route: '/#/', viewport: desktop, fullPage: true },
    { file: 'learn-desktop.png', route: '/#/ogren', viewport: desktop, fullPage: true },
    { file: 'quiz-desktop.png', route: '/#/ogren/baslangic?test=1', viewport: desktop, fullPage: true },
    { file: 'article-desktop.png', route: '/#/kutuphane/temel-kavramlar', viewport: desktop, fullPage: false },
    { file: 'competency-desktop.png', route: '/#/yetkinlikler/analitik-dusunme', viewport: desktop, fullPage: true },
    {
      file: 'matrix-desktop.png',
      route: '/#/araclar/matris',
      viewport: desktop,
      clickButton: /Genel yönetici/i,
      fullPage: true,
    },
    {
      file: 'orce-desktop.png',
      route: '/#/pratik/orce',
      viewport: desktop,
      clickButton: /Oturumu başlat/i,
      fullPage: true,
    },
    {
      file: 'bars-desktop.png',
      route: '/#/pratik/bars',
      viewport: desktop,
      clickButton: /Başla/i,
      fullPage: true,
    },
    {
      file: 'feedback-desktop.png',
      route: '/#/pratik/geri-bildirim',
      viewport: desktop,
      clickButton: /Görüşmeyi başlat/i,
      fullPage: true,
    },
    { file: 'home-mobile.png', route: '/#/', viewport: mobile, fullPage: true },
    { file: 'article-mobile.png', route: '/#/kutuphane/temel-kavramlar', viewport: mobile, fullPage: false },
    {
      file: 'matrix-mobile.png',
      route: '/#/araclar/matris',
      viewport: mobile,
      clickButton: /Genel yönetici/i,
      fullPage: true,
    },
    {
      file: 'bars-mobile.png',
      route: '/#/pratik/bars',
      viewport: mobile,
      clickButton: /Başla/i,
      fullPage: true,
    },
  ];

  const report = [];
  try {
    for (const s of specs) {
      report.push(await captureScreen(browser, baseUrl, s));
    }
    await fs.writeFile(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2), 'utf-8');
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
