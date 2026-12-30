# HEKAU CT-44 independent comparison

Wave 0 T0.2.7b. Recovery held. Review snapshot on Windows base
4cde52cbc669668aa2a76a193b521d642e9fba81. All additions are under
mac_ct44_review. No existing worker, launcher or evidence file changes.
The three packages are separate. Never build from their common parent.

## Scope and limits

The worker is a build-only comparison for disposable Windows fixtures.
Do not replace either installed image or run it as the cold worker. No
current authority source or launcher is provided here. The existing
launcher selects different images for historical kmppolicy and jreply.
Neither command selects this comparison. No Windows execution, provider
behavior, credential access or permission follows from a Mac test.

The ten worker source blobs match the Mac diagnostic assembled at
1e8c58a. This branch contains every source needed for independent review.
Keep it separate from the Windows development branch. During reconciliation
review the code corresponding to main.blood startup and role checks,
quarantine.blood ordered callbacks, journal.blood trial_restore and
stage_matches, receipt.blood membership checks, and restart.blood participant
checks. The Windows journal and restart changes after the base are not
included here. Do not overwrite them.

The entry accepts the exact identity handshake after the role check.
It requires an existing exclusive writer lock and evidence that neither
a decision nor a reply file exists before starting the comparison. The
separate lab path and the public provider pins are fixed in source.
Both diagnostics use the restrictive inspection profile and require the
expected pending state, epoch, sender leaf, no queued proposals and exact
staged frame.

- inspect-echo stops at 217 before feeding any frame into message processing.
- inspect-peer checks the peer frame before the second restore and verifies
  settled state, leaf, proposal queue, group, ordered member identities and
  signing keys. A match returns 229. This means structural agreement in
  this fixed two-member fixture only. No reply is created.

There is no union of restored permissions. No approval, authorization,
dispatch, merge, encryption or membership change is performed by these
comparison routines. No assumption about legitimate key changes outside
the fixed trial is justified.

## Reproduce from a clean export

Use LF and three fresh private directories. Verify every file using
SHA-256 on raw bytes before building. Use the approved pinned Blood 0.0.21
offline. The isolated 0.0.28 observations are compatibility evidence only.

1. Copy worker/*.blood together. Verify all ten against worker.sha256.
   Run check --all-errors and lint. On Windows a build may be compared
   without launching the worker. On Mac emit IR with build --emit ir
   --target x86_64-pc-windows-msvc. No provider binaries are supplied.
2. Copy comparison/*.blood with exactly worker/direct.blood,
   worker/leaf.blood and worker/receipt.blood. Check all six against
   native.sha256. Build --dev and --release. Run these simulation
   executables without arguments. Each should exit 0 after 44 checks.
   The harness simulates JNI and storage. It checks ordered loads and
   restore calls, compares both indexed members and refuses mismatched,
   empty or duplicated identities and keys. It cannot prove loaded
   provider behavior or a real grant.
3. Copy entry/*.blood and entry/commands.txt. Check all four files
   against entry.sha256. The two function bodies in probe.blood are
   copied from worker/entry.blood. This harness replaces role, file and
   provider operations with fixed observations and sentinel statuses.
   No Windows API, file opening or JVM startup occurs in the test logic.
   Build --release for scenario 0. For 1 through 7 use fresh copies and
   change only the integer returned by scenario() in entry/main.blood.
   Recheck the other files. Never change the worker for these cases.

### Dispatch checks per scenario

Run each of the 25 names in commands.txt followed by a separate 0
argument. Also run with no arguments, unknown 0, inspect-peer 1,
inspect-echo alone, inspect-peer 0 extra and identity-only 0 extra.
These 31 cases return 208 except when the role check fails first.
The three remaining cases below each take a separate 0 argument.

| Scenario | Simulation | identity-only | inspect-echo | inspect-peer |
| --- | --- | ---: | ---: | ---: |
| 0 | Both files absent | 0 | 241 | 242 |
| 1 | Wrong role, every case | 90 | 90 | 90 |
| 2 | No writer lock | 0 | 185 | 185 |
| 3 | Decision present | 0 | 187 | 187 |
| 4 | Reply present | 0 | 191 | 191 |
| 5 | Access denied on absence check | 0 | 187 | 187 |
| 6 | Path missing on absence check | 0 | 187 | 187 |
| 7 | Both present, decision checked first | 0 | 187 | 187 |

The sentinels 241 and 242 indicate dispatch to a test stub. No grant
or successful provider comparison is represented. The simulated errors
do not prove actual Windows handle lifetime, last-error capture or
serialization against a noncooperating writer.

## Mac results

From a clean Git export both compilers passed check and lint. The worker
and comparison retain a RestorePolicy copy advisory. All four native
comparison builds returned 0. Each compiler matched all 272 release
dispatch cases with empty streams. Apple clang emitted Windows COFF
objects for all three packages. Counts for the worker, comparison and
entry were 32, 31 and 31 on the pin and 35, 32 and 31 on the candidate.
All seven mock exports had definitions in the corresponding object sets.
Windows linking and execution of the two simulations need independent
confirmation. The actual worker remains outside the runtime test scope.
