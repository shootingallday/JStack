---
name: jstack-perf
description: "Measure or improve speed, responsiveness, throughput, memory use, scaling or cost. Use for slow builds and expensive model calls as well as running apps."
---

# Measure what gets better for the user

Define the finish line before optimizing. “Download ready” may mean the file can be opened, not that the server sent its first byte. For a cost goal, count successful tasks, including the expense of failed attempts. Keep the original target and a correctness check.

## Design a fair comparison

- Capture a baseline first. Choose representative sizes, data shapes and concurrency. Include the troublesome case. Record revision, hardware, runtime, configuration and input so a second person could repeat it.
- Time equivalent builds on the same machine, one candidate at a time. Separate cold starts from repeat use. Alternate the order when warm caches or background load could favor a candidate. Inspect resource pressure and repeat disturbed measurements, explaining exclusions.
- Repeat enough to see the spread. Use a typical value and a range for small samples. With enough requests, include slower users, not just the average. Count errors, timeouts and abandoned work.

## Locate the limit

Break the full journey into waiting and working. Inspect a trace, query plan or profile, including worker processes. For heavy jobs, check peak memory and disk activity as well as CPU. If a two-second step accounts for only two seconds of a ten-second sequential wait, even deleting it leaves eight seconds. Look elsewhere for a larger gain.

Try removing unnecessary work before speeding it up. Compare alternatives on the same input, including setup and any work moved to a later step. Check invalidation and stale results for caching, and queue growth and resource limits for concurrency. For development loops see [setup](../jstack-setup/SKILL.md).

Recheck output, quality and failure behavior. Do not silently trade accuracy, access control, reliability or operating cost for a better timing. Report before and after with units, sample count, variation, remaining bottleneck and distance from the target. If the change is lost in noise, say so. For requested implementation, finish through [build](../jstack-build/SKILL.md).
