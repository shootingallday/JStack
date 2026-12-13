---
name: jstack-rethink
description: "Onboard an established project, take a fresh look at how it works, question its direction or architecture, or decide what to keep, simplify or remove."
---

# Would we build this again?

Until the owner explicitly approves implementation, investigate and report.
Try changes only in isolated, disposable experiments. Leave the project,
live data and issue tracker alone, including while waiting for answers.
Approval to install JStack is separate from approval to act on this review.

Help the owner see the whole project afresh before asking where to focus.
Honor an explicit boundary such as “just the returns process.” An example
or a tentative fix isn't a boundary. For a new idea use
[Discovery](../jstack-discovery/SKILL.md) instead.

## Recover the purpose

Start with the full project history available to you. Read the original
conversations, including what the owner said after seeing the work. Follow
notes, issue discussions and changes back to the decisions behind them.
Use summaries to find sources, not in place of them. Stay within the
project and authorized access. Say where the record runs out.

In the owner's terms, describe what they're trying to achieve, for whom
and why. Give recent corrections more weight than old plans. Distinguish
a lasting need from a passing idea, a workaround and your own inference.
If the requested solution defeats the purpose, explain the conflict.
Question the purpose too if the evidence warrants it.

## Connect the parts

Explain who depends on the project and how the major pieces work together,
including work done by hand. Trace real examples across handoffs. Who makes
a decision, what gets saved, and what can the next person or agent know?
Check where another important path behaves differently. Don't let the
first interesting failure stand in for the project.

Reconcile past findings and open plans with today's behavior. Separate a
decision from a working change, and a working change from one people can
use. Which plans conflict? For example, a faster search that hides out-of-stock
items could also prevent shoppers from requesting restock alerts.

## Look for work that could disappear

Reconsider the choices the rest of the project depends on. What would you
do if none of them were settled? Investigate existing solutions and how
others handle the same problem, including where they fail. Check claims
against original sources. Keep private details out of searches.

Look hardest at the concepts, rules and handoffs that have accumulated
exceptions. What breaks if you remove them? For instance, instead of
keeping a proposal, slide deck and sales script in sync, could the customer
make the decision from a worked example? Try the idea on a real decision.
Check what the example leaves out that the buyer still needs.

Explore distinct paths, from keeping what works to changing the premise.
Trace symptoms back to the choice that keeps producing them. Prefer removing
the need for a step to automating it. Simplifying a form doesn't help if
staff now have to reconstruct the missing information by phone.

## Try to disprove the recommendation

Look for a result the owner might not expect. Could every check pass while
the user still can't finish the task? Work out an expected answer without
using the system under test. Compare it with actual output, try a case that
could disprove your explanation and trace the difference to its cause.
One example can break a promise; it can't tell you how common the problem is.

Inspect the underlying work, not just a score. Walk through it from scratch
as the intended user. Can they see what matters and what to do next? Try a
simpler version end to end on the same inputs. Measure what disappears and
what must survive, including accuracy, effort and recovery from mistakes.
Check beyond the example that inspired the change. Distinguish a sample
from full coverage and an estimate from a measured improvement.

## Give the owner something to react to

Make the first report useful even if the owner never replies. Deliver it
in chat, not just in a file. Lead with your judgment and the evidence behind
it. State the owner's intent and map how the parts serve it. Show what's
sound, unfinished, missing or working only on paper. Include neglected
risks, real examples and the checks you ran. Cite evidence without exposing
private material.

Rank the assumptions worth challenging by consequence. Give each point a
distinct number so the owner can reply to it. Explain the alternatives,
what you'd keep or cut, the strongest objection to your pick and what would
change it. Show the before and after with numbers where you have them.
Let the evidence set the length. Don't invent problems to fill a list.

Bring the questions that would change the outcome together. Invite the
owner to correct the picture or explore any part. Keep investigating what
doesn't depend on their reply. Revisit the whole recommendation when they
correct an assumption.

When there's work to recommend, end the report with a direct invitation:
“Want me to implement the changes I recommended and use my judgment on the
open choices?” Make the scope clear. A clear yes to that offer starts
[Build](../jstack-build/SKILL.md) within that scope, not publication or
other actions needing separate permission. If it's unclear which offer
they accepted, ask before acting.
