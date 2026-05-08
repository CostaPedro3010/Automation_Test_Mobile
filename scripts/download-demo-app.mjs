import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const releaseTag = process.env.NATIVE_DEMO_APP_VERSION || 'v1.0.8';
const releaseUrl = `https://api.github.com/repos/webdriverio/native-demo-app/releases/tags/${releaseTag}`;

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'banco-carrefour-mobile-tests',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

async function download(url, destination) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'banco-carrefour-mobile-tests',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
  }

  await fs.mkdir(path.dirname(destination), { recursive: true });
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(destination, buffer);
  console.log(`Downloaded ${path.relative(rootDir, destination)} (${buffer.length} bytes)`);
}

const release = await fetchJson(releaseUrl);
const assets = release.assets || [];
const androidAsset = assets.find((asset) => /\.apk$/i.test(asset.name));
const iosAsset = assets.find((asset) => /\.zip$/i.test(asset.name) && /ios|simulator|app/i.test(asset.name));

if (!androidAsset) {
  throw new Error(`No APK asset found in ${releaseTag}. Assets: ${assets.map((asset) => asset.name).join(', ')}`);
}

if (!iosAsset) {
  throw new Error(`No iOS zip asset found in ${releaseTag}. Assets: ${assets.map((asset) => asset.name).join(', ')}`);
}

await download(androidAsset.browser_download_url, path.join(rootDir, 'apps', 'android', 'native-demo-app.apk'));
await download(iosAsset.browser_download_url, path.join(rootDir, 'apps', 'ios', 'native-demo-app.app.zip'));
