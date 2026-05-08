import {
  baseConfig,
  ensureAndroidSdkEnv,
  localAppiumService,
  resolveAppPath,
} from './wdio.shared.conf.js';

process.env.TARGET_PLATFORM = 'android-local';
ensureAndroidSdkEnv();

export const config = {
  ...baseConfig,
  hostname: process.env.APPIUM_HOST || '127.0.0.1',
  port: Number(process.env.APPIUM_PORT || 4723),
  path: process.env.APPIUM_PATH || '/',
  services: [localAppiumService],
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
      ...(process.env.ANDROID_AVD && {
        'appium:avd': process.env.ANDROID_AVD,
        'appium:avdLaunchTimeout': Number(process.env.ANDROID_AVD_LAUNCH_TIMEOUT || 180000),
        'appium:avdReadyTimeout': Number(process.env.ANDROID_AVD_READY_TIMEOUT || 180000),
      }),
      ...(process.env.ANDROID_PLATFORM_VERSION && {
        'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION,
      }),
      'appium:app': resolveAppPath('apps/android/native-demo-app.apk', 'ANDROID_APP'),
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    },
  ],
};
