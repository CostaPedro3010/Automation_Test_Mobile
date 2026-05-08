import { baseConfig, requiredEnv, toAbsolutePath } from './wdio.shared.conf.js';
import fs from 'node:fs';

process.env.TARGET_PLATFORM = 'ios-browserstack';

function getBrowserStackIosApp() {
  if (process.env.BROWSERSTACK_IOS_APP_ID) {
    return { id: process.env.BROWSERSTACK_IOS_APP_ID };
  }

  if (!process.env.BROWSERSTACK_IOS_APP_PATH) {
    throw new Error(
      'Set BROWSERSTACK_IOS_APP_ID or BROWSERSTACK_IOS_APP_PATH with a signed iOS app for real devices.',
    );
  }

  const appPath = toAbsolutePath(process.env.BROWSERSTACK_IOS_APP_PATH);

  if (!fs.existsSync(appPath)) {
    throw new Error(`iOS app not found at ${appPath}`);
  }

  return {
    path: appPath,
    custom_id: process.env.BROWSERSTACK_IOS_CUSTOM_ID || 'native-demo-app-ios',
  };
}

export const config = {
  ...baseConfig,
  user: requiredEnv('BROWSERSTACK_USERNAME'),
  key: requiredEnv('BROWSERSTACK_ACCESS_KEY'),
  services: [
    [
      'browserstack',
      {
        app: getBrowserStackIosApp(),
      },
    ],
  ],
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.BROWSERSTACK_IOS_DEVICE || 'iPhone 15',
      'appium:platformVersion': process.env.BROWSERSTACK_IOS_VERSION || '17',
      'bstack:options': {
        projectName: 'Banco Carrefour Mobile Automation',
        buildName: process.env.BROWSERSTACK_BUILD_NAME || `local-${new Date().toISOString()}`,
        sessionName: 'iOS - native-demo-app',
        debug: true,
        networkLogs: true,
      },
    },
  ],
};
