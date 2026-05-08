import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const paths = {
  allureResultsDir: path.join(rootDir, 'allure-results'),
  reportsDir: path.join(rootDir, 'reports'),
  screenshotsDir: path.join(rootDir, 'reports', 'screenshots'),
  specsGlob: path.join(rootDir, 'tests', 'specs', '**', '*.spec.js'),
};

export function toAbsolutePath(value) {
  return path.isAbsolute(value) ? value : path.join(rootDir, value);
}

export function resolveAppPath(defaultPath, envName) {
  const appPath = toAbsolutePath(process.env[envName] || defaultPath);

  if (!fs.existsSync(appPath)) {
    throw new Error(
      `App binary not found at ${appPath}. Run "npm run app:download" or set ${envName}.`,
    );
  }

  return appPath;
}

export function requiredEnv(name) {
  if (!process.env[name]) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return process.env[name];
}

function getDefaultAndroidSdkPath() {
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    return path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk');
  }

  if (process.platform === 'darwin') {
    return path.join(os.homedir(), 'Library', 'Android', 'sdk');
  }

  return path.join(os.homedir(), 'Android', 'Sdk');
}

export function ensureAndroidSdkEnv() {
  const sdkPath = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || getDefaultAndroidSdkPath();

  if (!fs.existsSync(sdkPath)) {
    throw new Error(
      `Android SDK not found. Set ANDROID_HOME or ANDROID_SDK_ROOT, or install it at ${sdkPath}.`,
    );
  }

  process.env.ANDROID_HOME = sdkPath;
  process.env.ANDROID_SDK_ROOT = sdkPath;

  const sdkTools = [path.join(sdkPath, 'platform-tools'), path.join(sdkPath, 'emulator')];
  const pathSeparator = process.platform === 'win32' ? ';' : ':';
  const currentPath = process.env.PATH || '';
  const currentEntries = currentPath.split(pathSeparator).filter(Boolean);

  for (const toolPath of sdkTools) {
    if (fs.existsSync(toolPath) && !currentEntries.includes(toolPath)) {
      currentEntries.unshift(toolPath);
    }
  }

  process.env.PATH = currentEntries.join(pathSeparator);
}

function ensureReportDirectories() {
  fs.mkdirSync(paths.allureResultsDir, { recursive: true });
  fs.mkdirSync(paths.reportsDir, { recursive: true });
  fs.mkdirSync(paths.screenshotsDir, { recursive: true });
}

function safeFileName(value) {
  return value.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
}

function writeAllureEnvironment() {
  ensureReportDirectories();

  const properties = {
    TARGET_PLATFORM: process.env.TARGET_PLATFORM || 'local',
    NODE_VERSION: process.version,
    WDIO_LOG_LEVEL: process.env.WDIO_LOG_LEVEL || 'info',
    APPIUM_HOST: process.env.APPIUM_HOST || '127.0.0.1',
    APPIUM_PORT: process.env.APPIUM_PORT || '4723',
  };

  const content = Object.entries(properties)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  fs.writeFileSync(path.join(paths.allureResultsDir, 'environment.properties'), `${content}\n`);
}

export const localAppiumService = [
  'appium',
  {
    command: 'appium',
    args: {
      address: process.env.APPIUM_HOST || '127.0.0.1',
      port: Number(process.env.APPIUM_PORT || 4723),
      relaxedSecurity: true,
    },
  },
];

export const baseConfig = {
  runner: 'local',
  specs: [paths.specsGlob],
  maxInstances: Number(process.env.WDIO_MAX_INSTANCES || 1),
  logLevel: process.env.WDIO_LOG_LEVEL || 'info',
  bail: 0,
  waitforTimeout: Number(process.env.WDIO_WAITFOR_TIMEOUT || 15000),
  connectionRetryTimeout: 180000,
  connectionRetryCount: 1,
  framework: 'mocha',
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: paths.allureResultsDir,
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
        addConsoleLogs: true,
        reportedEnvironmentVars: {
          NODE_VERSION: process.version,
          TARGET_PLATFORM: process.env.TARGET_PLATFORM || 'local',
          WDIO_LOG_LEVEL: process.env.WDIO_LOG_LEVEL || 'info',
        },
      },
    ],
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: Number(process.env.MOCHA_TIMEOUT_MS || 240000),
  },
  onPrepare() {
    writeAllureEnvironment();
  },
  async afterTest(test, _context, { error }) {
    if (!error) {
      return;
    }

    try {
      ensureReportDirectories();
      const screenshot = await browser.takeScreenshot();
      const fileName = `${Date.now()}-${safeFileName(test.fullTitle || test.title)}.png`;
      const filePath = path.join(paths.screenshotsDir, fileName);
      fs.writeFileSync(filePath, screenshot, 'base64');
      console.log(`Failure screenshot saved: ${filePath}`);
    } catch (screenshotError) {
      console.warn(`Could not capture failure screenshot: ${screenshotError.message}`);
    }
  },
};
