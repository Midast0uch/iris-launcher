# HEKAU · Can a retired writer still act?

v3.13 · Wave 0 · T0.2.7b · Windows controls for CT-51 and CT-55 · Recovery held

**The cutoff worked while all processes used one current record. Restoring
its earlier bytes let the former writer act again.** A shop can cancel
an old register's permission to sell the last ticket. A register using
yesterday's records could still sell that ticket. A correct signature on
yesterday's records does not settle which register has permission today.

## Observations

The [terminal control](../terminal_lab/README.md) supplied two completed
histories. Windows CNG verified the prior pending and terminal signatures
against a public test key checked against the original inventory. The
transfer model used a separate, unconsumed action. The old writer was
eligible for that action before the freeze. Its refusal after cutoff
occurred before the new writer used the action.

| Windows comparison | Actual outcome |
| --- | --- |
| Accepted and closed prior histories | Both remained intact across all four interruptions |
| Process ended after flushing freeze, reconciliation, exclusion or activation | Exits 91, 92, 93, 94. Repeating that step and reading again returned 51, 52, 53, 54 respectively |
| Frozen or reconciled | Old writer 34, new writer 35, zero new effects |
| Excluded before activation | Old writer 33, new writer 35, zero new effects |
| Old request paused after a successful preliminary check | Resuming after exclusion or after activation returned 33. In each case the new writer then recorded one effect with exit 16. Retry returned 15 |
| Old request paused inside the exclusive write | Freeze and new request both returned 36. Old request finished once. Transfer preserved it and the successor returned 15 |
| Exit after effect, before reply | Exit 87 on either writer. Retry returned 15 with one effect |
| Exit after decision, before effect | Exit 86 on either writer. Later requests returned 27 and left the decision unresolved |
| Missing or partial continuing record | 42 or 43. No automatic initialization |
| Incomplete or inconsistent prior signatures | 41. No transfer |
| Absent or outdated simulated approval, skipped phase | 31 or 37 respectively |
| Absent, stale or inconsistent successor evidence | 44 on the affected reconciliation, activation or new write |
| Isolated copy of completed history | Old writer 33, successor 15, one retained effect |
| Isolated exact pre-transfer record with the same old inputs | Old writer 16, one additional effect on that branch. The original branch still contained the successor's effect |

The last two cases are different restores. Counting only the effects in
one branch would miss the repeated action. The separate controller kept
both observations. The negative comparison demonstrates why these results
cannot qualify an independent transfer.

## Reproduce on disposable Windows data

Use Blood 0.0.21 on Windows x64. Stage [main.blood](main.blood),
[receipt.blood](receipt.blood) and [package.blood](package.blood) with
the unchanged [file helpers](../authorization_lab/main.blood) as
local.blood and [shared format](../physical_destination/format.blood)
as format.blood. Check against Home, then run `blood check --all-errors`
and `blood build -o lab.exe`. Use a fresh directory on D: ending in
hk-permission for each case. Keep evidence outside those directories.

1. Copy lab.exe and create prior, successor and continuing directories.
   In prior and successor put identical copies of the verified terminal
   pin, proof and owner order as pin.hk-lab, proof.hk-lab and order.hk-lab.
   Verify each file against the terminal inventory before staging.
2. For continuing/head.hk-lab join HKX1, the lowercase SHA-256 of the pin
   bytes and the original order with vertical bars. Use ASCII without a
   newline. Save the original outside the fixture. For approval.hk-lab
   use the exact anticipated frozen bytes defined in [main.blood](main.blood).
   Include the old decision and effect only for the old-wins control.
   This fixed fixture simulates approval. It conveys no authority.
3. Start a fresh process per command. Run `old-check` and expect 20.
   Run `freeze`, copy the frozen head to successor/snapshot.hk-lab,
   then run `reconcile`, `exclude` and `activate`. Challenge both
   writers with `old` and `new` at each boundary. For lost replies,
   append `-lost` to each phase, retry it and run `read`. A read
   reports the local position only. Use `old-stop` or `new-stop`
   on a fresh eligible branch to leave a decision unresolved.
4. For each race start `delayed` or `old-locked` and wait for
   ready.hk-lab while the process remains alive. Run the competing steps,
   then `go` before the ten-second deadline. Collect both exits.
   Preserve actual outputs and count the durable effect entries after
   release of the exclusive handle. Restore only into distinct copies.

## Evidence and limits

The private Windows inventory covers 1,609 rechecked files in the build
and 26 cases. All 192 process exits matched their expected observations.
All had empty stdout and a 44-byte stderr recovery hold. There were 183
snapshots. Nine calls had no snapshot because the file was absent, locked
or being released by a barrier. Seven complete histories additionally
matched the expected full byte sequence. The executable never signed
a transfer. Its only effects were local file appends.

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `12123aba0ea87de70bbd7d22eb293358fbc89f17db9ea4d549a1df71019fd297` |
| receipt.blood | `341f60c8d12e3cfc6b14454626a3cd537719cf136b3d181c1c74ca552028c07d` |
| package.blood | `24d6b40e0b2e938d4cabc27c2bb6b9c38eb9d6ccc99985ac5ed6b76532738805` |
| lab.exe | `18c1bfce7662fe7b3a901088742ab2605716def781f1323e1f20c7edb9df67dc` |
| Private inventory | `5200346b36d5bc549c271a3d5eba5188f7d89b2efc78acd78615e3fa83b73105` |

One executable models both writers. All cooperating requests share one
exclusive Windows handle. The test does not establish owner authorization,
independent custody, enforcement by a separate destination, power-loss
durability, or continuity across a real partition or upgrade.

## What if a destination misses the cutoff?

The same Blood executable ran against six pairs of separate Windows
directories. Each pair had a coordinator and a destination with identical
initial record bytes and distinct file identities. The coordinator could
reject an old request while the destination still accepted it.

For the first four comparisons, pause `delayed` at the destination after
its preliminary check. Freeze, reconcile and exclude at the coordinator.
Confirm that its old request returns 33. Vary only how far the destination
proceeds before releasing the paused request. Each store makes its own
frozen copy. Use a fresh process for the destination read and retry.

| Destination position | Read | Delayed request | Fresh old request | Effects |
| --- | ---: | ---: | ---: | ---: |
| Missed cutoff | 50 | 16 | 15 | 1 |
| Reconciled, still suspended | 52 | 34 | 34 | 0 |
| Excluded | 53 | 33 | 33 | 0 |
| Excluded, process exited 93 before reply | 53 | 33 | 33 | 0 |

Two further pairs checked the meaning of a missing reply and an earlier
commitment.

- Withhold `go` until the wait expires. Exit 39 recorded no effect.
  The destination still returned 50 and accepted a fresh request once.
- Pause `old-locked` during the destination write. The first local freeze
  returned 36. The writer completed once after release. The destination
  transferred its own completed history, reopened at 53 and rejected the
  old writer. Local activation returned 54 and the new request returned
  15. The same single effect remained in the destination record.

The controller withheld coordinator activation throughout. All six new
requests at the coordinator returned 35. The program has no cross-store
activation check. The coordinator cannot discover these other stores.
The paused process represents a live request, not a durable queue.

Outside the simulated stores, the controller rechecked 85 exits, 79
snapshots, all 12 distinct file identities and exact final records. All
703 retained files verified against the separate inventory with SHA-256
`5071274cfedceabb41e053897e489e491240d6b4798d54a82425c838efceeddc`.

This comparison used one PC. No authenticated delivery of the cutoff,
physical partition, real approval or independent restore protection was
tested. [D97](../../design.md#who-can-confirm-the-latest-decision) and
CT-55 remain open. The next test needs evidence covering every path
that can still commit, including a restored destination. Keep activation
on hold when any path is unaccounted for.
