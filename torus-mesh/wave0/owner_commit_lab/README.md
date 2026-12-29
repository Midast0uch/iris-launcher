# HEKAU · Disposable Windows checkpoint trial

v3.12 · Wave 0 · T0.2.7b · Recovery held · CT-47 open

**A correct final decision can still be missing its later action history.**
Restoring all four files to a point immediately after finalization let the
lab repeat a synthetic action. Keeping the completed owner record prevented
the same action with identical remaining inputs. No chat or real recovery
operation ran. Preserve this failure as a control.

## Independent HKCO1 comparison

Windows retained its receipts before reading the Mac report. Both Mac
files matched their Git blobs at Home commit
`3a695ac5ef3b303a8cba0603996ce11a51c7a4bc`. Binary comparison with
`fc.exe /b` found zero differing bytes in each pair. SHA-256 was computed
over each complete file, without text conversion.

| Generation | Bytes per file | SHA-256 on both machines |
| --- | ---: | --- |
| 1 | 230 | `4ff696c90d0e22142f7357e1080fa0e0ccbd00d9f34e86982d2c81d3f5f0e195` |
| 2 | 230 | `2cbcb4ed8b8f782e822266f5bb55a25dc67cbf552fc6969e65a2d043067beac3` |

The [Mac report](../evidence/owner-checkpoint-v3.12/README.md) records
74 selected checks. Windows did not independently run those checks. The
[Windows reconstruction](../owner_checkpoint/README.md) and Mac receipts
agree about history. Neither monitor participates in this separate trial.

## Scope and controls

The Blood executable uses only Windows file and process calls. It has one
fixed public test vector. It takes no paths, arbitrary payloads or keys.
The four distinct files represent the owner, a synthetic approval, a
local result and a destination. The headers identify the test vector
including the proposed successor. An empty suffix marks the baseline.
The approval is a literal, with no real authentication or revocation.
The only allowed request is `writer1/1A/2B/op2/policy1/sink1`.

The owner file records four ordered steps. Each append requires the expected
byte count and a successful FlushFileBuffers call. The process holds exclusive
handles across validation and writes. Inspect opens read-only and never
finishes a reservation. Reads must reach EOF within the bound and match
the full header and a legal suffix.

| Owner suffix | Meaning | Inspect exit |
| --- | --- | ---: |
| Empty | Generation 1 | 40 |
| R | Generation 2 reserved | 41 |
| RF | Final decision, action unclaimed | 42 |
| RFC | Action claimed, reconciliation required | 43 |
| RFCD | Destination and local result confirmed | 44 |

The destination and local files each accept only one appended B. A restart
with a claim but no confirmed destination holds, even if the action may never
have started. A stored destination result allows reconciliation without a
second append. An actual system needs independent evidence from each
destination. A local file cannot prove network delivery.

## Reproduction

Use Blood 0.0.21 on Windows x64. Build in a separate directory on D: with
copies of these two Blood files. Run `blood check --all-errors` then
`blood build -o lab.exe`. Use a fresh private physical directory ending in
`hk-disposable` per case on D:. Use no links, junctions or shared fixtures.
Put lab.exe there. Keep the originals outside it. Capture both output streams,
the real process exit and all four post-step files outside the store. Each
line below launches a new process. The numeric exits describe observations,
never recovery authorization.

| Normal command | Exit |
| --- | ---: |
| `lab.exe seed` | 10 |
| `lab.exe reserve writer1/1A/2B/op2/policy1/sink1` | 12 |
| `lab.exe final writer1/1A/2B/op2/policy1/sink1` | 14 |
| `lab.exe apply writer1/1A/2B/op2/policy1/sink1` | 16 |
| `lab.exe inspect` | 44 |
| Repeat identical apply | 15 |

Use stop-before-final or stop-final instead of final. Use the remaining
stop commands instead of apply. Keep the same argument. Each stop
terminates only the running disposable process. Reopen with inspect.

| Stop | Actual exit | Observation after restart |
| --- | ---: | --- |
| stop-before-final | 84 | Reservation held. Only explicit final can advance |
| stop-final | 85 | RF persisted. Repeating final returned 13 without a second write |
| stop-claim | 86 | RFC with empty destination. Two attempts held with 33 |
| stop-sink | 87 | RFC and B at destination. Local reconciliation returned 16 |
| stop-local | 88 | Both B records survived. Completing D returned 16 |
| stop-done | 89 | Completed. Repeating apply returned 15 |

Never reuse a directory after an unexpected I/O, flush or close error.
Quarantine its files, including exits 28 and 29. A successful read after
an unsuccessful flush cannot prove durable storage.

## Observed results and counterexample

Build 2 had 126 launches. All 101 deterministic observations matched their
specified exits. A separately locked owner file produced exit 20 and no
change. The remaining 24 launches were three bursts of eight processes.
All 126 stderr captures contained the recovery hold.

| Concurrent request | New transition | Existing outcome | Busy |
| --- | ---: | ---: | ---: |
| Reserve | 1 | 2 | 5 |
| Final | 1 | 5 | 2 |
| Apply | 1 | 6 | 1 |

Each burst ended with the same bytes as its serialized control. All
requests in each burst were identical. Competing valid grants, distributed
exclusion and authority transfer remain untested. Other controls covered
missing files, incorrect request fields, changed approval, altered decision,
wrong phase, invalid length, partial records and unavailable storage.

The continuous run stopped before finalization and after finalization,
destination write, local write and completion. Its four final files matched
the uninterrupted run byte for byte. The comparison below used fresh
copies of captured files after that run completed.

| Evidence case | Owner | Local and destination suffixes at start | Apply exit |
| --- | --- | --- | ---: |
| oldpair | RFCD | Both empty | 27, held |
| restore-05 | RF | Both empty | 16, repeated the simulated action |
| restore-08 | RFC | Empty and B | 16, reconciled without another destination write |
| restore-11 | RFCD | Both B | 15, already done |

The grant, local and destination inputs of oldpair and restore-05 were
byte-identical. Their generation 2 owner records differed only by the
two bytes CD. The destination grew from 51 to 52 bytes again in restore-05.
A final file comparison alone would miss this repetition. The earlier
completed run and the restored run ended with the same destination bytes.
The trial also accepted an all-old baseline as generation 1 in inspect.
No external record indicated its age.

**Implication for review.** Test that the surviving authority remembers
each action claim and outcome, even after a restore within one generation.
A decision fingerprint alone cannot distinguish these two histories.
No independent restore boundary, protected hardware, live Vault, Mac
witness, new cryptography, actual power cut or physical restore was used.
No gate advanced. See [D82](../../design.md#L754-L764) and
[D85–D87](../../design.md#L894-L944).

## Cross-device review · proposed control only

The [Mac review](https://github.com/Midast0uch/iris-launcher/issues/1#issuecomment-8191652570)
identified a gap between the last read of a valid decision and the moment
the destination accepts it. [D78–79](../../design.md#L773-L786) cover
local approval and exclusion. [D94](../../design.md#L1011-L1021) orders
successors. The local file handles in this trial cannot demonstrate
ordering across two devices. A newer conflicting reservation can change
what is allowed even while the last final generation remains identical.

Proposed next comparison with an identical delayed read and stable action ID:

- Keep authority unchanged. Confirm one acceptance across restart.
- Reserve a conflicting successor before acceptance. Expect zero acceptances
  and retain the reservation. Also pause after the last approval check.
- Accept first, then reserve. Verify the exact durable destination outcome
  remains recoverable without a second action.

These schedules were not run here. A protected claim can prevent a repeated
attempt. It cannot prove that a destination accepted the original one.
An authenticated receipt must describe the specific durable event under
[D81](../../design.md#L738-L752). A remote peer cannot confirm a local alert.

## Artifact identities

Home base `99f62558df6e320efa49f62a9af8552a6a99b79e`. Local evidence set
`hekau-commit-01` retains both builds, trial1 and trial2. The manifest
covers 1,388 files including the failed partial initialization control.
Windows rechecked each listed digest. Build 1 could create an empty
destination sibling in a partial directory. Build 2 claims a brand-new
store directory before creating files. Existing full and partial stores
both returned 19 without adding a file. Only build 2 counts above.

| Build 2 artifact | SHA-256 |
| --- | --- |
| main.blood | `095dcc2f789feaabadf1074e3ca19deba169898afb292841bd42b89e74be1629` |
| package.blood | `13518ccdc1f89be4da00e781be25b4fa328b535cc1018490af8925f496ce2962` |
| lab.exe | `901d75cd2353349d717a8e5a683133621103a4c75e70011c081bf59d40908e1b` |
| Local manifest.csv | `839b56894bb3574864f6e70cd94512c5b444f506dc5055242f4527e90eae0903` |
