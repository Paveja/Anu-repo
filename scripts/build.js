import { cp } from 'node:fs/promises';
import { argv } from 'node:process';

await cp('public', argv[2] ?? 'dist', { recursive: true });
