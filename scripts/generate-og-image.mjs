import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const portraitPath = path.resolve(rootDir, 'src/assets/profile/yuri-vieira.webp');
const outPngPath = path.resolve(rootDir, 'public/og-image.png');

const portraitDataUrl = `data:image/webp;base64,${fs.readFileSync(portraitPath).toString('base64')}`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #060911;
    color: #f8fafc;
    font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    position: relative;
  }
  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(56, 189, 248, 0.045) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56, 189, 248, 0.045) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .glow-cyan {
    position: absolute;
    top: -120px;
    left: -80px;
    width: 620px;
    height: 620px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37, 99, 235, 0.24), transparent 70%);
  }
  .glow-right {
    position: absolute;
    bottom: -140px;
    right: -60px;
    width: 580px;
    height: 580px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.22), transparent 68%);
  }
  .frame {
    position: relative;
    z-index: 2;
    margin: 32px;
    width: 1136px;
    height: 566px;
    border-radius: 24px;
    border: 1px solid rgba(56, 189, 248, 0.22);
    background: linear-gradient(145deg, rgba(11, 17, 32, 0.9), rgba(6, 9, 17, 0.96));
    padding: 46px 52px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 44px;
    box-shadow: 0 32px 80px rgba(0, 0, 0, 0.8);
  }
  .left {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 0;
  }
  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    align-self: flex-start;
    padding: 7px 14px;
    border-radius: 999px;
    border: 1px solid rgba(34, 197, 94, 0.35);
    background: rgba(34, 197, 94, 0.08);
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #4ade80;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 10px #22c55e;
  }
  h1 {
    font-size: 56px;
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.05;
    color: #f8fafc;
  }
  .subtitle {
    font-size: 25px;
    font-weight: 600;
    color: #38bdf8;
    letter-spacing: -0.015em;
  }
  .stack-row {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
  }
  .stack-pill {
    padding: 6px 13px;
    border-radius: 8px;
    border: 1px solid rgba(148, 163, 184, 0.22);
    background: rgba(15, 23, 42, 0.85);
    color: #e2e8f0;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 13px;
    font-weight: 600;
  }
  .metrics {
    display: flex;
    gap: 14px;
    margin-top: 4px;
  }
  .metric-card {
    flex: 1;
    padding: 13px 16px;
    border-radius: 14px;
    border: 1px solid rgba(56, 189, 248, 0.22);
    background: rgba(56, 189, 248, 0.06);
  }
  .metric-val {
    font-size: 25px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
  }
  .metric-lbl {
    margin-top: 2px;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #94a3b8;
  }
  .footer-url {
    margin-top: 4px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 15px;
    font-weight: 600;
    color: #cbd5e1;
  }
  .right {
    width: 344px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .portrait-frame {
    width: 344px;
    height: 416px;
    border-radius: 22px;
    padding: 8px;
    background: linear-gradient(155deg, rgba(56, 189, 248, 0.42), rgba(37, 99, 235, 0.22));
    box-shadow:
      0 24px 60px rgba(0, 0, 0, 0.85),
      0 0 42px rgba(56, 189, 248, 0.22);
  }
  .portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 14%;
    border-radius: 16px;
    display: block;
  }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="glow-cyan"></div>
  <div class="glow-right"></div>

  <main class="frame">
    <section class="left">
      <div class="status-pill">
        <span class="dot"></span>
        <span>100% REMOTE · HYBRID · ON-SITE</span>
      </div>

      <div>
        <h1>Yuri Vieira Teixeira</h1>
        <p class="subtitle">Full-Stack Software Engineer · Java · .NET · TypeScript</p>
      </div>

      <div class="stack-row">
        <span class="stack-pill">Java 21 · Spring Boot</span>
        <span class="stack-pill">C# 14 · .NET 10</span>
        <span class="stack-pill">React 19 · Angular 22</span>
        <span class="stack-pill">AWS · Terraform · PostgreSQL · Redis</span>
      </div>

      <div class="metrics">
        <div class="metric-card">
          <div class="metric-val">2,100+</div>
          <div class="metric-lbl">Automated Tests</div>
        </div>
        <div class="metric-card">
          <div class="metric-val">910h+</div>
          <div class="metric-lbl">Tech Residency</div>
        </div>
        <div class="metric-card">
          <div class="metric-val">100/100</div>
          <div class="metric-lbl">Lighthouse</div>
        </div>
      </div>

      <div class="footer-url">devyurivieira.vercel.app</div>
    </section>

    <aside class="right">
      <div class="portrait-frame">
        <img src="${portraitDataUrl}" alt="Yuri Vieira Teixeira" />
      </div>
    </aside>
  </main>
</body>
</html>`;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: outPngPath, type: 'png' });
await browser.close();

console.log(`Generated ${outPngPath} (${fs.statSync(outPngPath).size} bytes)`);
