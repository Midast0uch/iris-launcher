# HEKAU · Does every writer check the same decision?

v3.13 · Wave 0 · T0.2.7b · Windows controls for CT-51 and CT-55 · Recovery held

**The revised writer refused to act when just its own earlier record
was restored.** The [partial restore comparison](restore.md) shows why
restoring two records allowed a former writer to repeat an action.
The successor repeated only after all three records were restored.
These disposable local observations do not qualify recovery.

## Comparison

Each case used one coordinator and two named destinations. The transfer
includes a fixed scope, two writer generations, an inventory revision and
both destination identities. The caller cannot shorten the list. Windows
CNG verified the historical test signatures. Approval, inventory and
cutoff records were synthetic. A lab effect is a flushed file append.

The [previous single-store control](../transfer_lab/README.md) activated
without consulting another destination. Build 1 checked both destinations
at activation and again for a new action. Its old writer could act using
one local record. Restoring that record after a successor action produced
a second effect. Build 2 removed that path. Both writers lock the coordinator,
east and west in that order through the last flush. A destination can
suspend itself locally. It cannot record an effect alone.

| Control | Observed result in build 2 |
| --- | --- |
| Either destination missing | Activation and new request held with exit 42 |
| Swapped, duplicated, earlier, pending or different transfer, revision or incarnation | Both held with 44 |
| Coordinator missing | Both former writers, activation and new request held with 42 |
| Cutoff, activation or action reply lost | Exits 93, 94 and 87. A fresh retry saw one completed action and returned 15 |
| Prior writer paused while holding the records | Competing writer and activation returned 36. The earlier effect survived once and the successor returned 15 |
| Stop after the prior reservation | Exit 86. Both prior paths held with 27. After cutoff the missing outcome blocked activation with 43 |
| Stop after either successor reservation | Exit 91 or 92. Activation and retry held with 27 |
| Restore either destination before the first successor action | New request held with 44. Former writer returned 33. Reinstalling cutoff allowed one new effect |
| Restore west after the successor action | Former writer returned 33 and one effect remained. Build 1 had returned 16 and recorded two |
| Restore the coordinator with a surviving reservation | New request held with 27 |
| Restore all three records to the activated position before the effect | A new request returned 16 again. Separate retained observations establish the repeat |

## Reproduce on Windows

Stage [main.blood](main.blood) alongside the unchanged transfer lab
[manifest](../transfer_lab/package.blood) and [CNG reader](../transfer_lab/receipt.blood).
Use [the file helpers](../authorization_lab/main.blood) as local.blood and
[the shared format](../physical_destination/format.blood) as format.blood.
Verify source bytes before running `blood check --all-errors` and
`blood build -o lab.exe` with Blood 0.0.21 on Windows x64.

1. Use separate fresh hk-permission directories on D: with the prior
   and successor inputs described in the transfer control. Form the
   transaction with `inventory` applied to the verified `prior_result`.
   Write its exact ASCII bytes without newline to approval.hk-lab.
   For continuing/head.hk-lab, east.hk-lab and west.hk-lab append
   `|coordinator`, `|east1` or `|west1` respectively to those bytes.
2. Run `east-cut`, `west-cut`, `activate` and `new` in fresh processes.
   Repeat the new request. Use `east-old` or `west-old` before and after
   cutoff. For competing writes use the corresponding `-locked` operation,
   wait for ready.hk-lab, run the competing commands and release with
   `go` within ten seconds. Capture both outputs, exits and snapshots.
3. For interruption controls use `west-lost`, `activate-lost`, `new-lost`,
   `east-stop`, `west-stop`, `stop-east` or `stop-west` on fresh cases.
   Retain each original. Combine the named snapshots only in distinct
   copies and count actual effects outside those copies.

| Private evidence | Cases | Process results | Record snapshots | Rechecked files |
| --- | ---: | ---: | ---: | ---: |
| Build 1, historical comparison | 31 | 113 | 311 | 1,447 |
| Build 2, current source | 34 | 130 | 344 | 1,603 |

All recorded results matched the expected observations, including the
negative controls. Each process had empty stdout and reported the hold.
Missing, locked and barrier cases can have fewer than three snapshots.

These are cooperating processes on one PC. Fixed names do not prove an
authenticated list of all writers. No physical partition, independent
custody, upgrade of a retired client or irreversible record was tested.
Keep both gates open. The next boundary is a continuing record outside
the restore set and evidence that every writer must consult it.
