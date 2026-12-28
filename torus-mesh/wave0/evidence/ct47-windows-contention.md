# Windows CT-39, CT-46 and CT-47 · journal contention

**2026-12-28 · Wave 0, 7b remains blocked.** Two overlapping diagnostics
contended for the same journal. In both measured orders one worker refused
the busy lock. All 27 calls reported here kept recovery on hold.

## Setup

The [candidate trial](ct47-windows-candidate.md) supplies the exact
synthetic inputs, source revisions and binary hashes. Under
`D:/IRIS/Torus-W0/w312`, each group of checks used a fresh copy of either
`ct47bind/check-matched` or `ct47bind/check-restore` at
`ct47candidate/state`. The AppContainer had read and execute access.
The standard `ct47candidate/proof/launch.exe` started every worker.
The launcher and worker SHA-256 values matched the candidate trial.
The staged Blood sources matched Home before these batches. A final
recheck found subsequent Home changes in control.blood, journal.blood,
main.blood and isolate.blood. The binary hashes still matched. These
results apply only to the pinned candidate build.

## Overlapping diagnostics

Start both launchers on the matched copy before waiting for either.
Times measure launcher lifetimes and their overlap in milliseconds.

| Start order | Worker exits in start order | Launcher exits | Lifetimes | Overlap |
|---|---|---|---|---|
| jverify, jprior | 0, 185 | 0, 59 | 505, 315 | 315 |
| jprior, jverify | 209, 185 | 59, 59 | 555, 369 | 369 |

Exit 185 identified the unavailable writer lock in each losing worker.
The successful local comparison returned 0. The earlier sender state
returned 209. These samples establish contention in both directions.
Scheduling can change which worker acquires the lock.

## Exclusive file handles

Open the named existing file for read with Windows sharing disabled
(`FileShare.None`). Hold the handle until the launcher exits. Release
it and repeat the same mode immediately. Each pair below lists the
locked result first. The launcher returned 59 for every refusal and
0 for local success.

| Copy | File | Mode | Worker exits | Launcher times in ms |
|---|---|---|---|---|
| matched | writer.lock | jverify | 185, 0 | 272, 547 |
| matched | writer.lock | jprior | 185, 209 | 592, 591 |
| matched | decision.bin | jverify | 187, 0 | 269, 619 |
| matched | decision.bin | jafter | 187, 186 | 263, 330 |
| matched | pending.bin | jverify | 184, 0 | 332, 511 |
| matched | reply.bin | jverify | 184, 0 | 416, 536 |
| matched | reply.bin | jprior | 184, 209 | 341, 865 |
| matched | peer.bin | jverify | 0, 0 | 749, 596 |
| restore | writer.lock | jafter | 185, 208 | 609, 584 |
| restore | pending.bin | jafter | 184, 208 | 241, 282 |
| restore | reply.bin | jbefore | 184, 208 | 333, 362 |

The inaccessible decision stopped jafter at 187. After release it saw
the existing decision and stopped at 186. Required input failures
returned 184. The local sender comparison does not require peer.bin.
On the restore copy, releasing the handle still left the operation
unresolved at 208. A final unlocked jverify returned 187 in 310 ms
with launcher exit 59. No decision appeared.

File names and SHA-256 values matched before and after each pair of
overlapping launches and each individual serial invocation. The retained
`ct47candidate/done-contention-matched` and `done-contention-restore`
directories matched their respective input files after the runs.

These checks cover local lock refusal and return of read access.
They leave competing publication, crash durability, duplicate effects,
independent freshness and current authorization unverified. No worker
obtained recovery authority. CT-39, CT-46 and CT-47 remain open.
