# Run automated device tests

A browser suite typically starts from a URL and an environment capability such as browser or OS. A native app suite needs a build plus the test suite or framework configuration the provider expects.

## Choose the run format

| Target | Usual inputs | Evidence |
| --- | --- | --- |
| Browser cloud | URL, browser and OS, approved connection for internal URLs | Test log, screenshots, browser versions and video when available |
| Appium remote session | Approved app reference, device settings and provider endpoint | Runner output, device logs, session ID |
| Android instrumentation | App APK and instrumentation test APK, supported device matrix | Test results, logs and device details |
| iOS XCTest | Packaged app and associated test artifacts in the provider's required format | XCTest results, logs and device details |
| Android automated exploration | Approved Android app and optional supported test configuration | Screens visited, crashes and logs |

Match input formats to the selected provider and runner. An iOS Simulator build and a physical-device build are different artifacts. Check architecture, OS range and signing with the app owner before uploading.

## Configure one small job

1. Pick one stable case and one device combination.
2. Store provider credentials in the CI secret configuration. Keep them out of committed configuration, screenshots and logs.
3. Upload the approved app build or configure the test URL. Use a distinct run name with the short commit ID and test suite.
4. Verify that logs and results link back to the run. Keep artifacts only for the retention period your team agreed.
5. Limit parallelism to the account quota. Expand the matrix as evidence warrants.

## Read the matrix

Treat device unavailability and install errors as setup outcomes. Treat failed assertions as test outcomes that need investigation. Keep a run incomplete when a required environment could not launch. Group repeated failures by symptom and record an example from each affected environment.

[Firebase Test Lab](https://firebase.google.com/docs/test-lab) · [AWS Device Farm](https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html)
