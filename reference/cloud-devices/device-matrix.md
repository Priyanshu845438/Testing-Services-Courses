# Build a device coverage matrix

Select devices from supported OS versions, actual usage, product risks and recent defects. Add a device when it covers a distinct condition. Starting with one representative from each important group usually gives more information than making a very long list with nearly identical phones.

| Environment | Why cover it | What to run |
| --- | --- | --- |
| Popular iPhone and Safari | Typical iOS user journey | Booking, touch keyboard and error visibility |
| Oldest supported iOS device | Compatibility boundary | Launch, sign-in if applicable, and main workflow |
| Mid-range Android and Chrome | Representative Android experience | Booking, performance observation, orientation |
| Small supported handset | Layout boundary | Focus, zoom, buttons and horizontal overflow |
| Tablet | Different layout and rotation | Navigation and confirmation layout in both orientations |
| Desktop browser | Keyboard and browser compatibility | Keyboard-only flow and form interaction |

Record versions and device models when you run the check. If a specific phone is unavailable, choose a comparable OS and screen size and record the original combination as pending. Your fallback test adds evidence but leaves the original combination unverified.

## Cover mobile behavior

| Area | Question |
| --- | --- |
| Permissions | Can the user deny permission and still understand what to do next? |
| Interruption | What does the app show after backgrounding, a call or a lock screen? |
| Network | Does the app explain a disconnection and recover when the connection returns? |
| Input | Do tap targets, keyboard type and focus fit the task? |
| Localization | Do translated strings fit and do dates display as intended? |
| Upgrade | Do approved user settings and fictional records survive the update? |
| Accessibility | Can a user reach important actions with supported assistive technology? |

## Example scope

You have one hour to test a form change. Cover one current iPhone and one current Android phone for the booking and error recovery flows. Use a small viewport for layout and record one older supported device as pending if the queue is full. Add the pending case to the release note.
