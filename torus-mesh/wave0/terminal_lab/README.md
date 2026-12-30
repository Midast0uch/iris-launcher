# HEKAU · Which request finished first?

v3.13 · Wave 0 · T0.2.7b · CT-54 Windows control · Recovery held

The current [Windows permission comparison](permission.md) tests
withdrawal while the writer is running. Use the current sources for
that comparison. Earlier results below retain their original scope.

The [paired restore comparison](paired.md) adds two historical read
results to the build below. Use the original revision `cee2159` for
the build 2 hashes. Keep its inputs and measurements separate.

**One action survived when acceptance won. Zero actions occurred when
closure won.** A delayed request could not change either result after
the issuer exited. When a crash left the final signature missing, both
readers held, even though the controller knew which action had won.
This extends the [restart experiment](../restart_lab/README.md).

Think of cancelling an order while the shop is packing it. The shop must
record whether the order went out or whether it stopped the original
shipment. A rejection of a second request cannot settle the first one.

## What ran

One synthetic authority controlled a single fixed claim in a disposable
directory. Windows CNG generated an ephemeral test signing key. Only
the public verification blob left the provider. Two Blood processes
could propose acceptance or permanent refusal of that original claim.
A separate controller captured the number of durable acceptances outside
each simulated restore. The only effect was a local append. No delivery,
Mac run, Vault access or production authorization occurred.

1. The issuer signed the pending claim and flushed it before taking an
   offer. Its fixed record binds the scope, authority, destination, attempt,
   actor, decision, policy, event and output. The complete ordered bytes
   determine the position. Both outcomes use the same pending predecessor.
2. A submitter took an exclusive handle on the durable record. It could
   offer an action through the issuer's temporary file. A second offer
   had to wait for reconciliation. Only the issuer could append a terminal
   outcome. A proposal left the durable record unchanged.
3. The issuer flushed exactly one acceptance or closure. Only then did
   it sign that result. All later reads required the exact order and
   matching signature. A mismatch held the result for further review.
4. A delayed submitter read pending state and paused before its final
   check. The competing action completed and the issuer exited before
   the delayed process resumed. It reopened the evidence and observed
   the winning result. The controller checked every file after each
   subsequent cold read and competing request.

## Observed results

| Case | Actual process observations | Accepted count |
| --- | --- | ---: |
| Acceptance wins, acknowledgment lost | Issuer 88. Delayed closure and both readers 46 | 1 |
| Closure wins, acknowledgment lost | Issuer 88. Delayed original send and both readers 47 | 0 |
| Normal reply | Issuer 16 for acceptance or 17 for closure. Reads 46 or 47 respectively | 1 or 0 |
| Interrupt after acceptance before signing | Issuer 87. Delayed closure, reads and later submissions 41 | 1 |
| Interrupt after closure before signing | Issuer 87. Delayed send, reads and later submissions 41 | 0 |
| Only pending persisted | Issuer 85. Both readers 41 | 0 |
| No proposal or no release signal | Issuer 41 or timeout 35. Later requests held | 0 |

The following restore comparisons used fresh processes for both outcomes.

| Retained evidence | Observed result |
| --- | --- |
| Exact order and proof | Accepted 46 or closed 47, unchanged on either submission |
| Missing proof | 42, unresolved |
| Proof cut back to pending | 41, unresolved |
| Signature from the other test identity | 43, invalid |
| Terminal proof with an earlier or conflicting order | 44, inconsistent |
| Both copies restored to pending after issuer exit | Readers and both proposals 41. Reinitialization 19. No writes |

In build 1 a late submitter could append an offer to the restored pending
record after issuer exit. It did not cause acceptance. Build 2 replaced
that append with a separate temporary slot created by the issuer.
The submitter opens only an existing slot. Windows removed the slot on
process exit in these tests. Neither crash run left an offer file.
Replaying the earlier pending cases preserved the exact directory contents.
A temporary file cannot prove current authority across machines or backups.

## Qualification limits

A signed acceptance describes a historical event. A locally recorded
closure proves refusal only inside this single cooperating implementation
while all writers honor the same order. Extending that conclusion to a
restored or partitioned former writer requires independent continuity
and demonstrated exclusion of every earlier acceptance path. The two
roles share one implementation, fixed client inputs and a Windows host.
The trial cannot prove independent custody, power-loss behavior, genuine
enrollment, revocation during a live session or durable remote ordering.
Pending, missing and conflicting outcomes confer no permission to resend.
No read, label, exit code or signature here authorizes recovery.

## Reproduction

Use Blood 0.0.21 on Windows x64. In a fresh build directory on D: stage
[main.blood](main.blood), [package.blood](package.blood), the unchanged
[CNG adapter](../restart_lab/provider.blood) as provider.blood,
[shared fixture routines](../authorization_lab/main.blood) as local.blood
and [format.blood](../physical_destination/format.blood). Verify every
hash. Run `blood check --all-errors` and `blood build -o lab.exe`.

1. Use a separate physical directory ending in hk-permission per case.
   Start from the six fixed baseline state files and the 179-byte HKO1
   seed used by the restart control. Copy the seed to caller.hk-lab,
   destination.hk-lab and owner-order/order.hk-lab. Preserve all originals.
2. Start `issue` or a documented interruption mode. Wait for READY under
   owner-order. Launch `delayed-send` or `delayed-close` and wait for READY
   under state. Submit the opposite request with `close` or `send`.
   The proposal exits are 13 and 12 respectively. Submit a competing
   request before release and verify it holds with 41.
3. Run `release` and collect the issuer exit. Then run `resume` and
   collect the delayed process exit. Both barrier commands return 11.
   Each wait has a ten-second bound. `stop-pending` ends before READY.
   `stop-accept` stops after either terminal append. `stop-receipt`
   ends after signing but before the normal reply.
4. Run `caller`, `destination`, `send` and `close` in fresh processes.
   Capture exit, both streams and durable event counts. For restore
   comparisons vary only the named evidence on isolated copies.
   Never initialize over an existing fixture or transfer private records.

Build 2 captured 138 process exits across 23 directories. All processes
reported the hold with empty stdout. Each terminal snapshot contained
at most one outcome. The two builds and retained evidence in the private
hekau-terminal-01 directory account for 2,307 verified files.

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `453a7369f7ccb73443d7795b59624c9b4f00750a9303c9ec5e184158c67514bf` |
| package.blood | `008b829309f5a14aa4dad9170d64ac415507224b2fa426c8b1e9a024599e5f27` |
| provider.blood | `cdb66a30206f3236672e9184b7d79db3f2e1e35b38022090779fb7218a005d2a` |
| local.blood | `9b7af663786e3d24297cb753d8d7aaec8bf5676457a26c70c9831df8e45b4e40` |
| format.blood | `c9fbd41d2aee5eb48679a0065b13555962271b5346e5e615daad3cbcbef230a6` |
| lab.exe | `9ab48185e90232dae669c137428dd146dc2c092ea5972ad71bec26a7fc03a985` |
| Private inventory | `f0973180f4fb99fd46ff99f4758b3f7f67f17e053a656e4f56a612cb5bb7b926` |
