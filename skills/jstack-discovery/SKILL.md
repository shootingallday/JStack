---
name: jstack-discovery
description: "Turn an ambition into a first experiment, decide how to grow a project, interpret real results, challenge an idea or plan a feature. Use for creative work, games and businesses as well as software."
---

# Find the outcome before choosing the design

For a new goal, a request to scale or “here are the results, now what?”,
use [the outcome guide](references/outcomes.md). It covers research,
the first pilot, project-specific skills and the next decision. For a
concrete starting point see [worked examples](references/pilots.md).

Start with a concrete moment. Who is trying to do what, what happens today,
and what would be noticeably better? If the request is already clear, skip
the interview. A request for a plan does not authorize implementation.

## Learn what matters

Look for the answer in the product, existing decisions and relevant evidence
before asking. Ask about experiences, trade-offs or constraints only the
user can settle. Pick the question that would change the most downstream
work. Explain the consequence, offer a recommendation and adjust the next
question to the answer. Keep unresolved decisions visible.

For example, “Add email reminders” could mean people forget a deadline or
that organizers cannot tell who has responded. Ask about the last missed
deadline. A list of pending responses may solve the second problem without
collecting addresses or sending messages.

## Challenge the promising option

Compare realistic alternatives, including improving the current path or
removing a step. Consider who pays the cost, who maintains it and who could
be left out. When asked to stress-test an idea, make the strongest case
against it and identify the evidence that could reverse your view.

Test the most consequential assumption cheaply. Walk through sample data,
draw two screens with [visuals](../jstack-visuals/SKILL.md), check a service
limit in its current documentation or try an isolated experiment. Distinguish
what you observed from what still depends on user feedback.

## Make the decision usable

Describe the proposed experience in everyday language. Include the problem,
agreed boundaries, costs that matter and a demonstration that would count
as success. Include a failure case where it changes the design. For a large
idea, show the smallest useful milestone and how it leads to the larger goal.

In the reminder example, a useful demonstration is that the organizer can
identify every person still pending, and a reply removes the right person
without a manual refresh. That is more informative than “build a dashboard.”

Keep exploration in the conversation unless the user wants a durable record.
For authorized tracking, reuse the existing issue or project notes. When
implementation is requested, carry the decisions into [build](../jstack-build/SKILL.md)
without making the user explain them again.
