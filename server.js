import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const publicDir = join(root, 'public');
const port = Number(process.env.PORT || 3000);

const overview = {
  greeting: 'Good morning, Alex',
  summary: 'Everything is running smoothly across your workspace.',
  metrics: [
    { label: 'Uptime', value: '99.98%', detail: '+0.04% from last month', trend: 'up', icon: 'activity' },
    { label: 'Requests', value: '2.4M', detail: '+12.6% from last month', trend: 'up', icon: 'arrow-up-right' },
    { label: 'Avg. latency', value: '184ms', detail: '-18ms from last month', trend: 'down', icon: 'zap' }
  ],
  services: [
    { name: 'Production API', environment: 'production', status: 'Operational', latency: '142ms', uptime: '99.99%', color: 'purple' },
    { name: 'Worker cluster', environment: 'production', status: 'Operational', latency: '86ms', uptime: '99.97%', color: 'blue' },
    { name: 'Notifications', environment: 'staging', status: 'Operational', latency: '201ms', uptime: '99.92%', color: 'orange' }
  ],
  activity: [
    { title: 'Deployment completed', description: 'api-v2.18.0 promoted to production', time: '12 min ago', type: 'deploy' },
    { title: 'New team member', description: 'Maya Chen joined the workspace', time: '1 hr ago', type: 'team' },
    { title: 'Alert resolved', description: 'Latency returned to normal in us-east-1', time: '3 hrs ago', type: 'alert' }
  ],
  usage: { used: 72, total: 100, label: '72 of 100 GB' }
};

const mimeTypes = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };

function sendJson(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
}

async function serveStatic(response, pathname) {
  const requested = pathname === '/' ? '/index.html' : pathname;
  const filePath = normalize(join(publicDir, requested));
  if (!filePath.startsWith(publicDir)) return false;
  try {
    const content = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream' });
    response.end(content);
    return true;
  } catch {
    return false;
  }
}

export function createApp() {
  return createServer(async (request, response) => {
    const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
    if (url.pathname === '/api/health') return sendJson(response, 200, { status: 'ok' });
    if (url.pathname === '/api/overview') return sendJson(response, 200, overview);
    if (url.pathname.startsWith('/api/')) return sendJson(response, 404, { error: 'Not found' });
    if (request.method !== 'GET') return sendJson(response, 405, { error: 'Method not allowed' });
    if (await serveStatic(response, url.pathname)) return;
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createApp().listen(port, '0.0.0.0', () => console.log(`Northstar listening on http://0.0.0.0:${port}`));
}
