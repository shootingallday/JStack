# Model APIs

Check the provider's current model list, endpoint, accepted parameters,
data retention, pricing and SDK behavior. An API-compatible proxy may
implement only part of a provider's interface. Verify the path the app
actually uses, including which attachments reach the model.

- Structured output: use the SDK's schema support. Handle a refusal,
  incomplete response or missing tool result before parsing a value.
- Caching: put stable instructions and tool definitions before variable
  data. Keep ordering deterministic. Preserve required response blocks
  across turns. Check usage counters on repeated requests rather than
  assuming a cache hit.
- Retries: check the SDK's defaults before adding another layer. Respect
  retry delays and distinguish a rejected request from a lost response
  after an action may have run.
- Cost and latency: measure input, cached input, output, retries and time
  per completed task. Check shared limits before running concurrent tests.
  Compare batching with live requests only when the work can wait.
