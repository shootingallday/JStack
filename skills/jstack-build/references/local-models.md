# Local models

Compare privacy, offline use, time to first token, throughput, memory
pressure and total cost on the actual workload. Check the model's
license and supported input formats.

- Check the context the server allocated, not only the model's maximum.
  For Ollama, inspect `ollama ps` after loading a representative request.
  Concurrent contexts multiply memory used by the key/value cache.
- With llama.cpp, record the build, quantization, context and offload
  settings. Compare warm and cold runs separately. On Apple silicon,
  include MLX when the model is supported.
- Share model files rather than duplicating weights per worktree. Use
  a shared server only when isolation and available capacity allow it.
  Check for other clients before attributing machine load to one test.
