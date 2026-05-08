import { baseConfig, localAppiumService, resolveAppPath } from './wdio.shared.conf.js';

process.env.TARGET_PLATFORM = 'ios-local';

export const config = {
  ...baseConfig,
  hostname: process.env.APPIUM_HOST || '127.0.0.1',
  port: Number(process.env.APPIUM_PORT || 4723),
  path: process.env.APPIUM_PATH || '/',
  services: [localAppiumService],
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 15',
      ...(process.env.IOS_PLATFORM_VERSION && {
        'appium:platformVersion': process.env.IOS_PLATFORM_VERSION,
      }),
      'appium:app': resolveAppPath('apps/ios/native-demo-app.app.zip', 'IOS_APP'),
      'appium:additionalWebviewBundleIds': ['*'],
      'appium:newCommandTimeout': 240,
    },
  ],
};
