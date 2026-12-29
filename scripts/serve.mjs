// A small local server for dist/
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises';
const port = Number(process.env.PORT) || 3000;
createServer(async (req, res) => {
  if (!['/', '/index.html'].includes(new URL(req.url, 'http://x').pathname)) { res.writeHead(404).end('Not found'); return; }
  try { const page = await readFile(new URL('../dist/index.html', import.meta.url)); res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page); }
  catch { res.writeHead(500).end('Run npm run build first.'); }
}).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
