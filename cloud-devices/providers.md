# Where to access browsers and devices

Start with what you need to open. A website needs a reachable URL. An installed mobile app needs an approved build or a distribution source your provider supports. Check the hardware and controls for your plan before reserving a session.

| Provider | Use it for | How to get started |
| --- | --- | --- |
| BrowserStack Live | Manual websites in remote desktop or mobile browsers | Sign in, open Live, select an environment and enter the URL. [Live docs](https://www.browserstack.com/docs/live) |
| BrowserStack App Live | Interactive native apps on Android and iOS | Open App Live, select an app source, then choose a real device. [App Live docs](https://www.browserstack.com/docs/app-live/getting-started) |
| Sauce Labs Live | Interactive mobile and browser sessions | Open the relevant Live product. For native apps, upload to App Storage and choose a device. [Mobile Live docs](https://docs.saucelabs.com/mobile-apps/live-testing/live-mobile-app-testing/) |
| Firebase Test Lab | Automated app tests across a device matrix | Open the Firebase project, choose Test Lab, and select the Android or iOS test workflow. [Firebase Test Lab docs](https://firebase.google.com/docs/test-lab) |
| AWS Device Farm | Remote interactive access to phones and tablets and managed mobile test execution | Open Device Farm in the supported AWS region and choose a remote session or managed run. [AWS Device Farm docs](https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html) |
| TestMu AI | Browser and device sessions and automation | Open the testing product for your website or app and check the current device list. [TestMu AI documentation](https://www.testmuai.com/support/docs/) |

Plans, queues, supported models, browser versions, region choices and session features change. Confirm the exact model and OS you need in the device catalog. Check credits, billing and upload retention when selecting a provider.

## Start without a cloud account

| Option | Good for | Setup |
| --- | --- | --- |
| Browser responsive mode | Viewport size and fast layout checks | Open developer tools and turn on device emulation |
| Android Emulator | Android virtual devices and API levels | Open Android Studio Device Manager and create a virtual device. [Android Emulator guide](https://developer.android.com/studio/run/emulator) |
| Xcode Simulator | iOS layouts and supported simulator behavior | On macOS, open your app project in Xcode and pick a simulator destination. [Apple simulated and physical device guide](https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices) |
| Phone you have permission to use | Touch, keyboard, battery, camera and device-specific behavior | Open the approved test URL or install the approved test build |

A virtual device gives fast feedback for many screen sizes and OS versions. Verify device-specific behavior such as sensors and the native keyboard on representative real hardware.
