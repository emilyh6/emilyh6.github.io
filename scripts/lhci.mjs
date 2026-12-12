import { chromium } from '@playwright/test';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const chromePath = process.env.CHROME_PATH ?? chromium.executablePath()

if (!existsSync(chromePath)) {
  console.error(`No Chrome at ${chromePath}. Run: npx playwright install chromium`)
  process.exit(1)
}

const args = process.argv.slice(2);
const result = spawnSync('npx', ['lhci', ...(args.length ? args : ['autorun'])], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, CHROME_PATH: chromePath },
})
process.exit(result.status ?? 1)