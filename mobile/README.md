# Mobile Automation Extension

This directory contains a scaffold for adding a mobile automation extension to the BasicFramework repository.

Purpose
- Provide a starting point for Appium / WebdriverIO mobile tests
- Keep the mobile automation code separate from the existing basic framework

Quick start
1. Install prerequisites: Node.js (16+), npm or yarn, Java (for Android), Xcode (for iOS), and Appium (or use Appium Desktop).
2. From the mobile directory:
   - npm install
   - npm run test

Suggested structure
- mobile/
  - README.md
  - package.json
  - wdio.conf.js
  - tests/sample.spec.js
  - .gitignore

Notes
- This is a scaffold meant to be extended. Update `wdio.conf.js` capabilities for your devices/emulators and Appium server.
- The sample test uses the WebdriverIO testrunner (Mocha). Install the devDependencies listed in package.json before running tests.
