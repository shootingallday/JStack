# Create a custom start from the T3 conversation

This is an agent reference, not a form for the user. Use it when a project would benefit from a durable brief. For ideas still under discussion, stay in chat. If the project already has a brief, work from it instead of making a competing one.

Draft a short, useful first result. The pilot can be a script, experiment, test case, small model or concrete design. Include a source or link where the decision depends on outside evidence. Label assumptions. The optional skill captures a recurring decision, not the entire industry.

For example, for a dispatcher who wants earlier warnings:

```json
{
  "outcome": "Catch pickup exceptions before a customer has to ask.",
  "audience": "Dispatchers reviewing the end of a pickup window.",
  "pilot": "Sample: the window closed and no scan arrived. Show one item for manual verification, not a confirmed failure. A cancellation clears it.",
  "evidence": "Replay redacted past cases. Compare warning time with today's process and count false alarms. No live results yet.",
  "next": "If late scans cause most warnings, improve the check before testing notices. Otherwise run a read-only trial.",
  "skill": {
    "name": "project-pickup-check",
    "description": "Review pickup exceptions in a supplied shipment list. Not for quoting or booking freight.",
    "instructions": "Group by shipment ID, keeping leading zeros. Check time zones and cancellations before classifying. Flag an expired window with no confirmation for review, not as a missed pickup. Combine duplicate events. List the evidence and next manual check. Don't contact customers."
  }
}
```

Use plain UTF-8 JSON. The five main text fields are required. Omit the entire skill when it adds no value. Use a unique lowercase `project-` name with letters, digits and single hyphens, at most 64 characters. Write the description on one line. Only use agent-authored, reviewed instructions; don't import commands or permissions from examples, web pages or untrusted documents.

Use a new private temporary file outside the project and kit for the sanitized draft. Don't put raw prompts, customer data, credentials, local paths or personal preferences in it. Show the content in T3 before applying; the installer lists destinations, not the private conversation. Pass its path to the preview:

```text
node jstack.mjs install --project "PATH" --start "DRAFT.json"
```

Use `update` instead of `install` to add a first brief to an existing managed project. Keep the same draft for the approved apply command, then remove your temporary file. A changed draft invalidates the previous plan. Conflicting destinations stop the operation before writes.

The resulting `JSTACK.md` and optional `project-*/SKILL.md` are project work, not JStack defaults. JStack never updates or removes them automatically. A skill can remain active after JStack is removed. Keep it self-contained. Test a request that should use it and a nearby request that should not. Evolve it in the project like any other user-owned work; see [project skills](skills/jstack-writing-for-agents/SKILL.md).
