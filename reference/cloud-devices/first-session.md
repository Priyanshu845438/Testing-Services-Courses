# Run an interactive device session

## Test a website on a remote browser

1. Sign in to a device provider and open its live browser product.
2. Choose one combination from your matrix, such as Safari on an iPhone. Record the device, OS and browser versions shown in the session.
3. Open the approved test URL. If the site runs on your laptop, start the provider's local connection first. The remote phone's `127.0.0.1` is the remote phone itself.
4. Perform one normal task and one recovery task. For Ticket Desk, book 2, try 6, then correct the count to 1.
5. Save redacted evidence, close the session, and stop the local connection if you used one.

For the Ticket Desk lab, run `npm start` from the `practice` folder and follow your provider's local testing instructions for reaching an HTTP endpoint on your computer. Use the provider's specified address and check that the run is accessible only to the intended session. Keep the server on loopback for local exercises. [BrowserStack Local documentation](https://www.browserstack.com/docs/live/local-testing)

## Test an installed app

1. Ask the build owner for a test build and confirm app version, environment and supported devices.
2. Open the provider's mobile app product. Upload a supported build or choose an approved distribution source. BrowserStack App Live documents Android APK/AAB and iOS IPA uploads. [BrowserStack app upload formats](https://www.browserstack.com/docs/app-live/app-source/upload-apps)
3. Pick a device and OS from your test matrix and launch the app. Confirm the build version before collecting results.
4. Use fictional accounts to test the happy path, permission prompts and a return from the background. Check rotation, a touch keyboard or camera input if the provider supports the controls you need.
5. Record the build and session identifier with the result. Remove test artifacts according to the workspace policy.

## Practice

Run the same booking task in a narrow browser window and on a real device. Compare keyboard behavior, touch targets and the result's position after submission. Write what you observed on each environment in separate rows.
