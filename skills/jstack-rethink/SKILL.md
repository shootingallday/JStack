---
name: jstack-rethink
description: "Reconsider the direction or architecture of an existing product, question whether a feature is necessary, or assess what could be simplified or removed."
---

# Decide what still deserves to exist

Treat this as an assessment, not permission to rewrite. The cost of the
next change matters more than the effort already spent. A sound conclusion
may be to keep the design.

## Recover the requirement

Use available project decisions, recent user corrections, issues, Git history
and relevant T3 conversations. Separate the original need from a suggested
implementation and any temporary workaround. Cite the evidence for important
choices. If the rationale is missing, label your interpretation as a guess.

Walk a representative task from the user's first action to the result they
rely on. Include the work that happens outside the app. Check for a way
the current success metric could improve while the user's experience gets
worse. A faster queue, for example, may simply reject more valid requests.

## Compare from the same starting point

Identify outcomes that must survive, including uncommon ones such as
recovery after interruption. Locate duplicated decisions, competing sources
of truth and manual steps caused by earlier design choices. Ask what would
happen if each disappeared.

Compare leaving things alone, a targeted repair and a genuinely different
design. Include removal when useful. Apply the same tests to all candidates:
user effort, correctness, operational cost, migration risk and what becomes
harder later. Avoid calling a design simpler when it just transfers work to
support staff or users.

If the decision turns on an uncertain fact, test it on a disposable copy or
sample. Keep the working project, live records and issue tracker unchanged.

## Recommend a direction

Lead with the observation most likely to change the decision. Explain what
to retain, replace or retire, the strongest objection to your recommendation
and what evidence could change it. Name the smallest reversible trial that
would settle the open question, including a reason to stop. Report the
assessment in chat. Use [build](../jstack-build/SKILL.md) only for requested changes.
