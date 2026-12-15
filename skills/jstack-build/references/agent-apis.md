# Building applications that call tools

- Make tools easy to distinguish. Defer large, rarely used schemas when
  supported. Tell the caller how to retrieve truncated results.
- Validate complete tool arguments and permissions before executing.
  A streamed fragment can parse as JSON before all arguments arrive.
- Match each result to its call ID. Respect provider rules for grouping
  results and preserving message order, even for concurrent calls.
- Distinguish continuation, a tool request, truncation, refusal and
  completion. Preserve required state during compaction. Test interruption
  and resume with a side effect that must happen only once.
- Evaluate realistic tasks in isolation. Check outcomes, not the exact
  call sequence. Test repeated success when reliability matters.
