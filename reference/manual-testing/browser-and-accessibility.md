# Test a web form as a person would use it

Start in the normal version of Ticket Desk. Use your keyboard, one narrow viewport and one available desktop browser. Document the environment and repeat only the checks you need to compare. If you have a second browser or a real phone, add it as a separate run.

## First look

| Check | How to try it | What to record |
| --- | --- | --- |
| Field name and instructions | Read the label and the number range before filling the field. | Whether you can tell what value to enter. |
| Keyboard order | Start at the top, press Tab through the form and use Shift+Tab to go back. | Where focus goes and whether it stays visible. |
| Keyboard activation | Submit 2 with the keyboard and read the result. | Whether the booking action and result are reachable. |
| Error recovery | Submit 6, then replace it with 2. | Whether the error explains the rule and the corrected result replaces it. |
| Zoom and narrow screens | Zoom to 200% for a text and layout check, and separately try a 320 CSS-pixel-wide viewport. | Clipped text, overlap, horizontal scrolling, and whether you can finish the task. |
| Screen reader | If available, use it to navigate the form and submit valid and invalid quantities. | Whether the name, instructions and status are announced in a useful way. |
| Real phone | Submit valid and invalid counts and rotate the device. | Actual touch and keyboard behavior, device model, OS and browser. |

The applicable accessibility standard depends on the product and target. WCAG 2.2 includes criteria for keyboard use, visible focus, error identification, status messages and reflow. The first-look checks give specific observations for a form. A conformance review also needs an agreed scope, applicable criteria and methods. [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Compare observations carefully

A responsive desktop viewport can show wrapping problems. When the number field opens a keyboard on a phone, record what the real device does. If a screen reader is unavailable, keep that check unrun while recording what passed with keyboard alone.

## Practice writing a finding

Suppose a hypothetical build shows a clear visual error but the screen reader stays silent after submission. Record the assistive technology and browser, how the check was run, which text is shown visually and what you heard. Describe the customer impact. Add a screenshot only if it contributes useful evidence beyond the written observation.

[Cloud device matrix](../cloud-devices/device-matrix.md) · [Manual testing map](README.md)
