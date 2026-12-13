# Troubleshoot a device session

| Symptom | Check first |
| --- | --- |
| URL works on your computer but not on the device | Approved local connection status, the session's URL, and which environment the cloud device can reach |
| An app does not install | Build type, architecture, signing, minimum OS and provider-supported format |
| Device is queued or missing | Pool capacity, plan entitlement, region and active sessions |
| Accounts show unexpected data | Build's backend environment and fictional test account identity |
| Test passes locally but fails remotely | Device and browser versions, latency, system dialogs and screen orientation |
| Session ends midway | Idle timeout, duration limit and connectivity |
| Recordings or logs are missing | Plan features, recording settings and retention |
| Camera, biometrics or notifications behave differently | Provider support for the selected device, configuration and simulation features |

## Write a useful support request

Record the provider session ID, time zone, build version, device model, OS, expected behavior and observed error. Share only the redacted log or screenshot that shows the problem. State whether another supported device can reproduce it.

## Protect shared test environments

Use fictional accounts with permissions appropriate to the case. Check the provider's upload, recording and retention settings before using a private build. End a session when finished. Stop local connections and remove temporary builds or evidence under the team's policy.
