import { baseConfig, requiredEnv, resolveAppPath } from './wdio.shared.conf.js';

process.env.TARGET_PLATFORM = 'android-browserstack';

const browserStackApp = process.env.BROWSERSTACK_APP_ID
  ? { id: process.env.BROWSERSTACK_APP_ID }
  : {
      path: resolveAppPath('apps/android/native-demo-app.apk', 'ANDROID_APP'),
      custom_id: process.env.BROWSERSTACK_ANDROID_CUSTOM_ID || 'native-demo-app-android',
    };

export const config = {
  ...baseConfig,
  user: requiredEnv('BROWSERSTACK_USERNAME'),
  key: requiredEnv('BROWSERSTACK_ACCESS_KEY'),
  services: [
    [
      'browserstack',
      {
        app: browserStackApp,
      },
    ],
  ],
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.BROWSERSTACK_ANDROID_DEVICE || 'Samsung Galaxy S23',
      'appium:platformVersion': process.env.BROWSERSTACK_ANDROID_VERSION || '13.0',
      'bstack:options': {
        projectName: 'Banco Carrefour Mobile Automation',
        buildName: process.env.BROWSERSTACK_BUILD_NAME || `local-${new Date().toISOString()}`,
        sessionName: 'Android - native-demo-app',
        debug: true,
        networkLogs: true,
      },
    },
  ],
};
