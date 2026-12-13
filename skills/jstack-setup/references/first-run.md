# Test a first run, then the next edit

Use an isolated checkout of the revision under test. Include the intended
patch if it is not committed. Do not borrow ignored files, existing build
outputs, running services or secrets from the original checkout.

| Stage | What to establish | Common false success |
| --- | --- | --- |
| Install | The pinned runtime and lockfile produce a working install without rewriting dependencies. | A globally installed tool supplies a missing dependency. |
| Prepare | The documented steps create generated files, local tables and sample data. | A migration runs against the developer's normal database. |
| Start | The new process is ready and the target belongs to this run. | A previous server still answers on the expected port. |
| Change | A temporary, recognizable edit appears after the normal rebuild. | The page loads but serves a cached bundle. |
| Verify | A representative check exercises the changed behavior. | The test command finds no matching tests. |
| Restart | The app starts again with the same setup and expected saved state. | The setup only works with an empty database. |

For a command-line tool, use a small input file and check output and exit
status. For a library, import it from a tiny consumer outside its source
tree. For a web app, verify a visible interaction as well as server health.

On Windows, try the documented command in the shell the user will use,
including a checkout path with a space. If PowerShell blocks a package
manager's script, check whether the same installation provides a trusted
command launcher such as `npm.cmd`. Avoid changing system execution policy
to make a single project run.

Give simultaneous checkouts separate writable build directories, ports
and test data. Reuse download caches only where the package manager supports
it. If development feels slow, separate cold installation, startup, rebuild
and one focused test. Use [performance measurement](../../jstack-perf/SKILL.md)
on the stage that actually delays the next edit.

Remove the temporary change and stop just the services started for the test.
Confirm the original checkout and its running app are undisturbed.
