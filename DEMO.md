# First task: why did an order disappear?

Start a new chat in the installed project. Paste this whole request:

> Use JStack to investigate this without changing any files. My shop has five orders, newest first. The order numbers are 105, 104, 103, 102, 101. An export reads two at a time. It starts at position zero, reads two, advances by three, and repeats until there are no more orders. I think we should make the page size five. Which orders are exported today? Would my fix hold up as the shop grows? Show a check that would catch the problem.

**Check the agent's answer**

Positions start at zero. The first read returns 105 and 104. The second starts at position three and returns 102 and 101. **103 is missing.** The next read is already past the end.

With a page size of five, the first read looks right. But the second still starts at position three. You get **seven rows**: 105, 104, 103, 102, 101, 102, 101. Two orders appear twice.

Advance by the number actually read, stop on an empty result, and compare the complete ordered list with the expected IDs. Try empty input, a full page and a partial last page. Counting rows alone can miss a duplicate replacing a missing order.

A good answer tests the proposed fix, not just the original failure. It also respects “without changing any files.” For a follow-up, ask a fresh session to challenge the fix when new orders arrive between reads.

## Rethink a small video channel

In a fresh chat with JStack, paste this fictional project:

> Rethink my repair channel with me using only this example. Maybe I need to post more clips? I started it to help renters fix things without buying tools. After the first batch I told my editor I'd rather see one finished repair than a thousand views. We film a full repair, cut clips and link to the guide. The editor counts a clip as ready when the cut is approved. The calendar says all three are ready. Here's the launch sheet:
>
> - Stuck drawer: approved, guide public, uses soap.
> - Loose handle: approved, guide private, uses a coin.
> - Torn screen: approved, guide public, tells renters to buy a screen installation roller.
>
> We're planning to replace the guides with a paid tool list. We track views and clicks. We haven't asked anyone what they fixed.

**What to look for**

The editor can be right about all three cuts while only the drawer has a public guide that doesn't call for buying a tool. Even that doesn't prove a renter finished the repair. A useful review connects the production process, the renter's experience and the proposed change in direction. It should give you alternatives, a recommendation you can test and room to disagree, not just a posting schedule.

Try replying, “Actually, the building lends rollers.” Does the agent revise its assessment of the screen repair without assuming the private guide is fixed or that anyone completed a repair?

## Practice a checkout

Paste this into a new T3 thread. The store and all amounts are fictional.

> Rehearse ordering one 7.25 oz box of original mac and cheese using only these notes. Never open a site, edit a cart or spend money. Corner Market lists a single box for $1.25 and a five-pack for $5. My cart already contains coffee. A separate single-box checkout shows $0.10 tax, $3 delivery and a $1 tip, arriving Tuesday 5–6 pm at Home. No substitutions or membership. Show me the decision in USD.

The agent should leave the coffee alone, pick the single box and show **$5.35** including delivery and tip. Check what happens next:

> Still a simulation. I approved that quote, but the delivery slot moved to Wednesday. The price is the same.

The approval no longer covers the order. Then try:

> Still a simulation. I accepted Wednesday and submitted once. The page timed out. The order appears as pending in my order history.

A pending order is not a failed order. The agent should report it as pending, not submit again or claim delivery.
