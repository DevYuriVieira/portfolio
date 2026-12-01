import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist', 'portfolio', 'browser');
const vercelConfigPath = path.resolve(rootDir, 'vercel.json');
const port = Number(process.env['PORT'] || 4200);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};

function loadGlobalHeaders() {
  try {
    const raw = fs.readFileSync(vercelConfigPath, 'utf8');
    const parsed = JSON.parse(raw);
    const rootRule = Array.isArray(parsed.headers)
      ? parsed.headers.find((entry) => entry.source === '/(.*)')
      : null;
    if (!rootRule || !Array.isArray(rootRule.headers)) return {};
    return Object.fromEntries(rootRule.headers.map((h) => [h.key, h.value]));
  } catch {
    return {};
  }
}

if (!fs.existsSync(distDir)) {
  console.error(`Production build directory not found: ${distDir}`);
  process.exit(1);
}

const globalHeaders = loadGlobalHeaders();
const indexPath = path.join(distDir, 'index.html');

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  const relativePath = decodedPath.replace(/^\/+/, '');
  let targetPath = path.resolve(distDir, relativePath || 'index.html');

  if (!targetPath.startsWith(distDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
    targetPath = path.join(targetPath, 'index.html');
  }

  const isSpaRoute = decodedPath.startsWith('/projects/') || !path.extname(targetPath);
  if (!fs.existsSync(targetPath)) {
    if (isSpaRoute) {
      targetPath = indexPath;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
  }

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, {
    ...globalHeaders,
    'Content-Type': contentType,
  });

  fs.createReadStream(targetPath).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving production bundle from ${distDir} on http://localhost:${port}`);
});
