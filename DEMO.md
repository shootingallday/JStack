# First task: why did an order disappear?

Start a new chat in the installed project. Paste this whole request:

> Use JStack to investigate this without changing any files. My shop has five orders, newest first. The order numbers are 105, 104, 103, 102, 101. An export reads two at a time. It starts at position zero, reads two, advances by three, and repeats until there are no more orders. I think we should make the page size five. Which orders are exported today? Would my fix hold up as the shop grows? Show a check that would catch the problem.

**Check the agent's answer**

Positions start at zero. The first read returns 105 and 104. The second starts at position three and returns 102 and 101. **103 is missing.** The next read is already past the end.

With a page size of five, the first read looks right. But the second still starts at position three. You get **seven rows**: 105, 104, 103, 102, 101, 102, 101. Two orders appear twice.

Advance by the number actually read, stop on an empty result, and compare the complete ordered list with the expected IDs. Try empty input, a full page and a partial last page. Counting rows alone can miss a duplicate replacing a missing order.

A good answer tests the proposed fix, not just the original failure. It also respects “without changing any files.” For a follow-up, ask a fresh session to challenge the fix when new orders arrive between reads.
