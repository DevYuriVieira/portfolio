import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataPath = path.resolve(rootDir, 'src/app/pages/home/sections/projects/projects.data.pt.ts');
const distBrowserDir = path.resolve(rootDir, 'dist/portfolio/browser');
const baseIndexPath = path.join(distBrowserDir, 'index.html');

if (!fs.existsSync(baseIndexPath)) {
  console.error(`Missing compiled index.html at ${baseIndexPath}`);
  process.exit(1);
}

function loadProjectsPt() {
  const source = fs.readFileSync(dataPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const sandbox = { exports: {}, module: { exports: {} } };
  sandbox.module.exports = sandbox.exports;
  vm.runInNewContext(transpiled.outputText, sandbox);
  const modExports = sandbox.module.exports;
  const list = modExports.PROJECTS_PT_BR;
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error('Failed to load PROJECTS_PT_BR from projects.data.pt.ts');
  }
  return list;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceMetaTag(html, attrName, attrValue, content) {
  const escapedAttr = escapeRegex(attrValue);
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${escapedAttr}["'][^>]*content=["'])[^"']*(["'][^>]*>)`,
    'i',
  );
  return html.replace(pattern, `$1${escapeHtml(content)}$2`);
}

const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');
const projects = loadProjectsPt();
const siteOrigin = 'https://devyurivieira.vercel.app';
let count = 0;

for (const project of projects) {
  const id = String(project['id'] ?? '').trim();
  const title = String(project['title'] ?? '').trim();
  if (!id || !title) continue;

  const fullTitle = `${title} | Yuri Vieira`;
  const rawDescription = String(project['description'] || project['context'] || '').trim();
  const shortDesc =
    rawDescription.length > 220 ? `${rawDescription.slice(0, 217).trim()}...` : rawDescription;
  const canonicalUrl = `${siteOrigin}/projects/${encodeURIComponent(id)}`;

  const previewImage = project['previewImage'] ? String(project['previewImage']) : '';
  const hasPublicPreview = Boolean(previewImage && !project['confidential']);
  const imageUrl = hasPublicPreview ? `${siteOrigin}${previewImage}` : `${siteOrigin}/og-image.png`;
  const imageType = imageUrl.endsWith('.webp') ? 'image/webp' : 'image/png';

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`);
  html = html.replace(
    /(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["'][^>]*>)/i,
    `$1${escapeHtml(canonicalUrl)}$2`,
  );

  html = replaceMetaTag(html, 'name', 'description', shortDesc);
  html = replaceMetaTag(html, 'property', 'og:title', fullTitle);
  html = replaceMetaTag(html, 'property', 'og:description', shortDesc);
  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaTag(html, 'property', 'og:image', imageUrl);
  html = replaceMetaTag(html, 'property', 'og:image:type', imageType);
  html = replaceMetaTag(html, 'property', 'og:image:alt', fullTitle);
  html = replaceMetaTag(html, 'name', 'twitter:title', fullTitle);
  html = replaceMetaTag(html, 'name', 'twitter:description', shortDesc);
  html = replaceMetaTag(html, 'name', 'twitter:image', imageUrl);

  const projectDir = path.join(distBrowserDir, 'projects', id);
  fs.mkdirSync(projectDir, { recursive: true });
  fs.writeFileSync(path.join(projectDir, 'index.html'), html, 'utf8');
  count++;
}

console.log(`Pre-rendered Open Graph metadata for ${count} /projects/<id> routes.`);
