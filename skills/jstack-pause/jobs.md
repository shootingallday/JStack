# Is this process ours?

Start from the task that launched the job. Look for the terminal or task ID,
launch time, project directory, child processes and port allocated to the job.
Use local read-only checks to connect those facts. Replace example numbers
with the IDs you observed. Inspect command lines privately: they can contain
credentials.

On Windows, use PowerShell to find the listener's OwningProcess, then inspect that ID:

1. `Get-NetTCPConnection -State Listen -LocalPort 4100`
2. `Get-CimInstance Win32_Process -Filter 'ProcessId = 1234' | Select-Object ProcessId, ParentProcessId, CreationDate, CommandLine`

On macOS or Linux, where available:

1. `lsof -nP -iTCP:4100 -sTCP:LISTEN`
2. `ps -p 1234 -o pid,ppid,lstart,args`

Trace the parent back to the launcher and check for children that might outlive
it. A port can be reused; a process ID can refer to a later run. Match several
facts and recheck identity just before stopping anything. A familiar executable
name is not enough.

Prefer the job's own stop control. If a watcher starts another copy, stop the
watcher you own first. Check both process and port again afterward. No output
from an unavailable tool or a permission error doesn't prove the job stopped.
Leave uncertain matches alone and explain the remaining impact.
