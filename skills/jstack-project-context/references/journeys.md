# Design a check that can fail for the right reason

Start from the promise the product makes. Use the project's existing runner
and data helpers where possible. A manual pass in [the browser](../../jstack-browser/SKILL.md)
can establish the path before automating it. No model service is necessary.

## Worked example: an order export

The promise: the downloaded file contains only the signed-in shop's orders
for the selected day, with amounts in the right columns.

1. In a disposable environment, create two shops. Give the first orders
   just before and after local midnight. Give the second a distinct order
   inside the selected day. Use synthetic customer data.
2. Work out the exact included IDs, dates and amounts by hand from the
   sample. Do not call the product's date filter to build the expected list.
3. Sign in as the first shop, choose the day and download through the
   normal control. Check the actual file from this run. Match each amount to
   its order and column, and check for extras, missing rows and duplicates.
4. Test the check itself: feed it a copy with a swapped amount or an extra
   order. Confirm it fails on that difference, then passes on the correct
   file. A failure to start the app does not count.

## Apply it elsewhere

- For edits, reload in a new session and read the saved value. A success
  message does not show that storage changed.
- For permissions, pair an allowed action with a denied one against the same
  resource. Confirm denial leaves the stored result unchanged.
- For external effects, use a test mailbox, simulator or service sandbox.
  Verify the request at the boundary; do not claim delivery to a real account.
- For an agent-driven step, check the result independently of what the agent
  reports. Prefer exact checks for amounts, ownership and record counts.

Keep each run's data, target process and evidence distinguishable. Check
the build identity before testing. On failure, separate a changed product
contract from a regression, stale fixture or unavailable service. Save a
sanitized reproduction and remove only the test data you created.
