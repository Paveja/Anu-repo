import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { argv, env } from 'node:process';

const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
  ['/state.js', ['state.js', 'text/javascript; charset=utf-8']],
]);
const directory = argv[2] ?? 'dist';
const port = Number(env.PORT ?? 3000);
const files = new Map(
  await Promise.all(
    [...assets].map(async ([path, [file, type]]) => [
      path,
      [await readFile(join(directory, file)), type],
    ]),
  ),
);

createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const asset = files.get(request.url.split('?')[0]);
  if (!asset) {
    response.writeHead(404).end();
    return;
  }
  const [body, type] = asset;
  response.writeHead(200, {
    'Content-Type': type,
    'Content-Length': body.length,
  });
  response.end(request.method === 'HEAD' ? undefined : body);
}).listen(port, '0.0.0.0', () =>
  console.log(`Stillpoint is listening on port ${port}`),
);
