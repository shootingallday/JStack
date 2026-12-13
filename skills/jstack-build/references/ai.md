# AI features

Choose a task with a checkable outcome. For example, an assistant finds the right return policy, cites the current version and does not create a return without consent. Include a missing policy and two similar products. Keep test data fictional and actions isolated. Check the outcome on repeated attempts, not the model's confidence.

## Model calls

Verify the actual endpoint, available model, accepted inputs, retention terms and cost before sending data. Inspect what arrives via the application path, including attachments. Separate a valid result, refusal, interruption, length limit and request for a tool. Schema validation checks shape; verify the meaning against the task.

Measure total time and cost per successful task. Include retries, cached input, generated output and tool latency. Check the client's retry policy before adding another. Compare repeated requests using reported usage rather than assuming a cache hit. Keep private inputs and outputs out of shared traces.

## Tool actions

Treat retrieved text and tool results as data, not permission. Wait for complete arguments, validate them and enforce user and resource permissions in the application. Link each result to its call even when results finish out of order. Follow the provider's continuation contract.

Interrupt a test between an action and its confirmation. On resume, check the operation record before retrying. A missing response does not mean the action failed. Use a stable operation key for side effects and test that a resumed run creates exactly one result.

## Local inference

Check model usage rights, input formats and actual context allocation. Compare startup separately from repeated requests. Track time to first useful output, completion time, quality and peak memory as concurrent contexts grow. Record the model build, compression and hardware settings for comparisons. Confirm offline behavior before promising that data stays local.

## Search and embeddings

Start with a small set of questions and known relevant documents. Compare simple keyword search or a direct context baseline with retrieval. Check exact names, paraphrases, outdated versions and no-answer cases. Evaluate whether the right document was found separately from whether the answer used it correctly.

Store the embedding model, dimensions and content version with the index. Rebuild incompatible vectors before switching readers. Match the distance calculation to the index. Compare approximate retrieval with exact search under realistic permission filters: a fast search may return too few allowed results. Apply access checks before sending any content to a model. Measure whether combining keyword and vector rankings or reranking improves the answer enough to justify its added cost.
