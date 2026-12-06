# Testing the toolkit

Run `node checker.test.js` with Node.js installed to test the text-checking logic.

## Manual browser checks

- Open index.html and verify the document title and main heading.
- Tab through the text area and both buttons. Confirm visible focus and logical order.
- Enter `Click here.` and activate Check text. Confirm that the status announces one flagged category and the results list is readable.
- Clear text and verify focus returns to the text area.
- Activate Check text with empty input and verify the guidance is announced.
- Zoom to 200% and check content remains usable; repeat at a narrow viewport.
- Repeat with VoiceOver/Safari and JAWS with a supported browser. Record actual versions and results.

Automated checks do not establish accessibility conformance. See https://www.w3.org/WAI/test-evaluate/ for evaluation guidance.
