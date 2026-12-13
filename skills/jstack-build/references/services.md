# Services and runtimes

Match the lockfile, runtime and production command before applying a technique. A development server may transform code, load environment files or restart workers in ways the shipped command does not. Check features against the versions that actually run.

## Follow a slow or interrupted request

Measure arrival, time waiting for a worker or database connection, work, first byte and completion. Include a second request while the first is slow. Bound accepted input, concurrent work and total waiting time. An idle timeout alone does not stop an upload that keeps trickling in. Pass cancellation to downstream work and verify capacity returns when a client disconnects. Test both ordinary and streamed bodies through the real route.

## TypeScript, Node and Bun

- Check types using the project configuration. Running a TypeScript file successfully does not establish type safety. When relying on native type stripping, check that runtime imports resolve without editor aliases and syntax does not require code generation. Try the built entry point from a clean directory.
- Treat parsed JSON as unknown. Distinguish an omitted field from an explicit null or zero. Test an invalid payload against the real handler; declaring the intended interface does not validate input. Check promises that outlive the response: what happens if a save rejects after a success was sent?
- In Node, inspect event-loop delay while processing a large input. Awaiting a promise does not move expensive parsing off the main thread. Bound outgoing requests with a deadline; include response consumption, not just connection setup.
- For Bun and Hono, test missing and incorrect content types. Ensure required fields cannot turn into an accepted empty update. Check middleware coverage on mounted routers. For long streams, compare heartbeat spacing with server and proxy timeouts. Verify disconnect cleanup after hot reload and a cold restart.

## Python and FastAPI

Identify the interpreter inside the project environment, including the version that runs tests. Use the repository's dependency lock. For async routes, profile blocking library calls and slow serialization. Move blocking I/O to an appropriate bounded worker or use an async client. Offloading work can simply move the queue into a thread pool.

Add up database connections across worker processes. Check when dependencies release a session, especially during long downloads. Test cancellation with a small pool and a second client. Validate both response shape and what sensitive fields are excluded. For data processing, sort explicitly when the result promises a stable order.

## Go

Trace request cancellation through database and HTTP clients. Test an early return: do readers, response bodies and waiting goroutines finish? Inspect a goroutine profile before and after repeated cancellations. Use the race detector on supported targets for shared state, not for timing. When tests depend on an external service, `go test -count=1` avoids mistaking cached results for a fresh check.

## Rust, Axum and Tokio

Use `cargo check` for quick feedback; exercise the feature selection and build profile that ship. If simultaneous builds block on locks, isolate the target directories. Profile before trading compilation time for runtime gains.

Construct the actual router in tests. Confirm route syntax and middleware ordering for the installed Axum version, including routes added after a layer. Check whether limits apply per route or across the service. Keep blocking calls off async workers and avoid holding locks across waits. Test shutdown with requests in flight. For concurrent local tests, bind a system-assigned port and pass the bound address to the client.
