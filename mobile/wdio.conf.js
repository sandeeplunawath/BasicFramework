exports.config = {
  runner: 'local',
  specs: ['./tests/**/*.spec.js'],
  maxInstances: 1,
  capabilities: [
    {
      // Example capability — replace with your device/emulator/Appium settings
      platformName: 'Android',
      // platformVersion: '11',
      // deviceName: 'Android Emulator',
      // automationName: 'UiAutomator2',
      // app: '/path/to/your/app.apk'
    }
  ],
  logLevel: 'info',
  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  }
};
