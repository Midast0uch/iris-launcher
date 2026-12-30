# What can a separate acceptance record protect?

HEKAU v3.13 · Wave 0 · T0.2.7b · Windows · Recovery held

The [earlier comparison](../coverage_lab/restore.md) lost all memory of
a completed action in five of 24 restore combinations. This experiment
moves the simulated action itself to a fourth record. With that record
intact, none of the 24 combinations repeated the action. Rewinding it
allowed all three writers to repeat. **This is one PC and one restore
simulation. Independent protection remains unproved.**

## What was measured

Each invocation of [the Blood acceptor](main.blood) opens the same
pre-existing order exclusively. The only simulated effect is its flushed
acceptance append. There is no downstream service. The three client
files are read-only preconditions for a fresh action. The controller
installed the original 24 sets of client bytes after acceptance and
verified them against the earlier comparison. These are 15 distinct
triples and 16 combinations of bytes and requested operation.

The order binds the historical test signer and decision, transfer,
inventory, store, generation, event, policy, output and destination.
Only the historical test positions have signatures. The new order,
approval and cutoffs are synthetic. The harness fixes the input files
during each request. The client reads do not provide an atomic snapshot
against concurrent changes to those files. No OS isolation prevents
another program from writing to the same directory.

| Control | Observed exits and effects |
| --- | --- |
| Each of 24 restored client sets with the original order | One acceptance (16), historical read (46), exact duplicate (15), competing path refused (45). Order unchanged after acceptance |
| Stop before claiming on each path | 85, then unknown (41). No automatic submission |
| Stop with a durable claim | 86. Read, all three submissions and both transfer steps held (27). Zero acceptances |
| Stop after acceptance before reply | 87. Read 46 and duplicate 15. One acceptance |
| Pause each path under the order lock | Competing submission, freeze and read returned 36. After release one acceptance survived |
| Transfer before any claim | Freeze 53. Missing or incomplete cutoffs held (44). Activation 54. Earlier writers with restored views refused (33). Successor with current views accepted once |
| Missing or partial order, changed predecessor | Missing returned 42 without creation. Partial and changed returned 43 |
| Torn terminal, different store, policy or output | 43. No additional append |
| Replace east acceptance with a complete west acceptance at the same position | East conflicted (45). West read 46 and duplicate 15. The replacement looked valid under its own binding |
| Restore the pre-effect order and matching views | Each path read 41 and could append again (16). A separate comparison also repeated across the transfer from successor to former west |

The last two rows are failed protection controls. The independent
measurement log recorded both appends across rewinds. No writer could
consult that log. The 41 result never authorized a retry. A separate
explicit submission in each negative control demonstrated the limitation.
A receipt alone cannot establish the latest permission or history.

## Reproduction

Use the [coverage staging instructions](../coverage_lab/README.md)
with this main.blood and the same four unchanged support files.
Blood 0.0.21 on Windows x64 checked and built this revision. Work on
new private synthetic copies only. Keep the original signed positions,
transfer approval and client records fixed for each process.

1. Pre-provision custody/order.hk-lab with the exact approval bytes
   followed by `|store1|v1`, ASCII without a newline. Never create this
   record on a failed read. Retain snapshots outside the restore set.
2. For the successor run `freeze`, install the activated client views,
   then run `activate`. Leave the original views for the former writers.
3. Use one of `east`, `west` or `new` as the suffix to `submit-` and
   `read-`. Repeat the [matrix](../coverage_lab/restore.md) with a
   fresh order per row and path. Compare the exact order bytes after
   every operation. Count only the new event's acceptance.
4. Use `before-`, `stop-`, `lost-` or `pause-` instead of `submit-`
   on separate cases. For a pause wait for ready.hk-lab, run competitors
   and release with `go` within ten seconds. For negative comparisons
   use isolated copies and retain every prior position.

50 cases, 256 process exits and 3,335 retained files were checked.
Every process had empty stdout and reported the hold on stderr. The
726 earlier comparison files also passed recheck. CT-47 and CT-53–55
remain open. This model covers one event and one transfer before use.
It cannot retire an independent legacy writer, prove independent
custody, or establish the latest order after a shared restore.

## Physical comparison with the Mac

The [Mac procedure](MAC.md) placed the only simulated acceptance on
the Mac. The first writer stopped after recording it and before replying.
A new process recognized that acceptance. In a separate interrupted case,
the pending claim remained unresolved. All eight reported Phase A exits
matched the procedure.

The Mac append did not change the Windows views. Windows therefore used
a separate later test fixture to exercise a real file restore. Restoring
the three original views removed the coordinator reservation and the east
effect marker. West already had the earlier bytes. All three restored
files matched the original snapshots byte for byte. The later fixture
was a local comparison, never an additional Mac acceptance.

The Mac agent confirmed that the owner relayed the restore confirmation
before Phase B. File timestamps supported that sequence, subject to
unverified clock alignment. The agent rechecked the existing evidence
when contacted directly. No second Phase B run occurred.

| Phase B operation | Mac exit | Observation |
| --- | ---: | --- |
| Read original east | 46 | Prior acceptance recognized |
| Repeat original east | 15 | Duplicate suppressed |
| Read west | 45 | Different destination conflicted |
| Read isolated older copy | 41 | Outcome unknown |
| Read original east again | 46 | Same acceptance retained |

The Mac reported one original acceptance, zero additional acceptances
and zero appended bytes during Phase B. It rechecked 59 Phase A and 32
Phase B evidence files. Windows verified the package manifest, matched
the three reported sizes and hashes against its original records and
rechecked its restored files. Mac file identities and native execution
evidence were verified on the Mac.

The result covers physical separation and duplicate suppression while
the original order survived. The fixed request was manually coordinated.
No Windows client submitted a live network request. The older copy could
not reveal the later decision by itself. Authenticated freshness, writer
exclusion, joint rollback protection and recovery remain open.
