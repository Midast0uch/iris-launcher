# CT-42 ordered restore comparison

Local 7b experiment. Recovery held. The earlier set observation loses
duplicates and order. Windows independently identified recursive restore
at pinned mls-kmp 7f65f0d, MlsGroup.kt 4179–4181 and reported matching
bytecode. At 3261 and 4151 each tree requests max forward distance then
out-of-order tolerance. A single staged commit also restores its after
state under the same policy.

Use the caller's expected role before inspecting the returned group.
The quarantine and journal sender require two pairs each. Peer, final,
intended and responding groups and four restart reads require one each.
Keep existing state and stage checks. Neither returned bytes nor callback
count select the expected role. Any other depth is outside this fixture.

The synchronous proxy records each method before dispatch, including
denials. Clear after the four probes, check exact queue length, compare
each reflected method in order and require empty remainder. Capacity 64
is a diagnostic limit. A full queue cannot pass the length check and
additional add calls can throw. The proxy remains attached between
observations, so unrelated later calls can fill it before the next
clear. No concurrency, overflow exception handling or later operation
safety has been demonstrated. Keep this out of deployed workers.

## Reproduction outside Git

Use the eight worker Blood files from torus-mesh/wave0/mls-kmp-170/worker
at Windows 4cde52cbc669668aa2a76a193b521d642e9fba81. In a fresh private
directory verify windows.sha256 with shasum -a 256 -c, apply ordered.diff
using git apply --unidiff-zero and verify ordered.sha256. For the combined
check add the five helpers listed in ../combined/README.md, apply that
directory's combined.diff the same way and verify combined.sha256.
The old combined manifest predates the three changed Windows files.
All ten other assembled hashes still match.

Blood 0.0.21 checked the eight-file patch and emitted 40 Windows IR
shards. On the thirteen-file combination both 0.0.21 and isolated 0.0.28
passed check --all-errors and lint with three existing advisories and
emitted 41 shards each using build --emit ir --target x86_64-pc-windows-msvc.
Each emitted eight false and one true trial_restore arguments plus the
direct pending quarantine comparison. No worker was launched.

In another empty folder copy native/main.blood and native/package.blood.
Extract the exact comparator and record from the patched worker as follows.

    sed -n '1p;/^struct RestorePolicy {/,/^}/p;/^fn observed_restore(/,/^}/p' "$worker/quarantine.blood" > observation.blood

Verify native.sha256. Run check --all-errors, lint and build --release
-o compare offline, then run ./compare. Both Apple Silicon builds exited
0 with one inherited RestorePolicy lint advisory. Four synthetic symbols
(null, forward, tolerance, unexpected) at lengths zero through six give
5,461 sequences per role. Of 10,922 checks per compiler only the two
exact role-specific sequences should match. The independent base-four
oracle expects 9 at length two and 153 at length four respectively.
Reversing only the comparator getter list in separate copies and rebuilding
gave exit 1 on each compiler.

The harness substitutes Blood stubs for JNI and the queue. It tests the
comparison only. Direct restores in main (two), receipt and welcome are
outside the observation. No provider execution, proof of policy retention,
authorization, key custody or recovery follows. Windows still needs an
independent instrumented comparison and approved runtime route. Keep
0.0.21 pinned.
