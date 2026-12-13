# Run an exploratory session

Exploratory testing combines learning, test design and execution. Start with a purpose and adapt to what you observe. A short session gives you something to report even if you find no defect.

## Copy a charter

> Explore error recovery on Ticket Desk using invalid quantities and keyboard navigation. Look for cases where someone cannot correct the input or understand the resulting message. Spend 20 minutes and record exactly where you tested.

| Time | Approach |
| --- | --- |
| First 5 min | Learn the normal booking path in one browser. |
| Next 10 min | Try 6, blank and 2.5. After each rejection, correct the quantity. Vary click and keyboard submission. |
| Last 5 min | Repeat the most useful observation, write a finding or question, and note what you would explore next. |

If one issue appears, investigate enough to describe the trigger and impact. Leave a deeper investigation for a separate session if it would overwhelm the main charter.

## Keep notes while testing

| Observation | Interpretation | Follow-up |
| --- | --- | --- |
| Practice bug mode accepted 6 after clicking the button. | Observed rule failure in this mode. | Repeat with keyboard and record the mode in the defect report. |
| Normal mode showed an error for 2.5 and success after entering 2. | Recovery worked for this input and browser. | Repeat at a narrow viewport. |
| A mobile phone was unavailable. | Native keyboard behavior remains unknown. | Schedule an approved device session. |

Separate observations from explanations. “The result showed ‘Booked 6 tickets’” is observable. “The server forgot to validate” is a hypothesis and is particularly misleading here because the offline page runs the rule locally.

## Debrief

Share the charter, environment and time spent. Explain what you covered, what surprised you and which question deserves the next session. Turn repeatable defects into cases when they warrant future regression coverage.

[ISTQB Foundation Level syllabus, section 4.4](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) · [Manual testing map](README.md)
