---
name: jstack-visuals
description: "Use to show a diagram, chart, mockup or interactive explanation, or when a visual comparison would make a decision clearer. Not a request to redesign the product."
---

# Make the decision visible

Start with the question the reader should be able to answer. Choose the
smallest view that answers it. A single important number may need only a
sentence. For a visual:

| Question | Useful view | Check |
| --- | --- | --- |
| Where does the request fail? | Short flow with the broken step marked | Include the failure path, not only the happy path. |
| Which option costs less? | Aligned bars, or a table for exact values | Same time period and workload; show fixed costs. |
| Does the fix help? | Matched captures or a before/after plot | Same inputs, viewport, scale and starting state. |
| When would the answer change? | Adjustable assumptions with a visible break-even point | Test both ends and the switch point independently. |

T3 shows inline visuals before the written reply. Read each one without
the surrounding text. Can the reader tell what it shows, why it matters
and what choice it informs? For example, “Friday orders exceed packing
capacity” explains more than “Weekly totals.” Keep unrelated findings in
separate views or plain text.

Show the main result without a click, hover or adjustment. Add controls
when exploring an assumption or comparing cases teaches the reader more
than a static view. Keep the starting assumptions visible.

Put names, units and time ranges next to the values. Start magnitude bars
at zero. Mark missing observations as missing.
Separate real measurements from forecasts and sample values, and say where
the data came from. Never pass off a mockup as a working product.

In T3 Code, when supported, use a self-contained inline view. Check
`html_preview` before `html_render`; inspect narrow layouts, light and dark
themes, long labels and any interactive controls. Provide keyboard access
and a text or shape cue alongside color. Keep private inputs out of network
requests and hidden page data. An inline view needs no public hosting.

Without rendering tools, use a labeled text diagram or compact table directly
in the reply. For a requested file, open the actual export and check dimensions,
legibility and cropping. Finish with the conclusion and what could change it.
Save a reusable template only on request, replacing real records with examples.
