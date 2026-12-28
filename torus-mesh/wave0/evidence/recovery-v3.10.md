# Wave 0 · 7b · Interrupted recovery and rollback

**CT-46 failed on an older snapshot.** The worker wrote a second local
decision in an isolated copy after a completed operation lost its decision
record. No external effect, account, message delivery or live group was
involved. The original decision and all four supporting files retained
their hashes. Do not infer that a valid encrypted snapshot is current.

## Scope and build

One Windows x64 PC, 2026-12-27, no network capability in the AppContainer,
no Vault role or host application dependency. Blood 0.0.21 build
`8cbab21a`. The engine is mls-kmp 1.7.0 at
`7f65f0d2ca60d3cb9dab3259d30fd3d6b65ff1ef`. The worker verified the
[v3.9 JVM and provider inputs](../../requirements.md#t027b-v39-windows-blood-jni-results-and-stop)
through host preflight and worker JAR checks. No new downloads.

The 12 launcher and seven worker source files were staged from Home and
compared by SHA-256 before execution. Build staging under
`D:/IRIS/Torus-W0/w310/` had its own cache and temporary directory.
The first launch failed with Windows status 0xC0000135 because the
isolated build directory lacked runtime DLLs. Copying the two existing
matching DLLs beside the launcher restored startup. No system install.
After this run Git flagged an extra blank line at the end of
`proof/consent.blood` and the archived `wire-probe/retention.blood`.
Removing those lines changed no instructions. The launcher rebuilt under
the new name `kmp-rebuilt.exe` with SHA-256
`3DAB10DE30FD03BE2938E6D41226ED9F0197F7997C83A59CF6AA809937FC915E`.
Only the original launcher in the table below has runtime evidence.

| Relative to D:/IRIS/Torus-W0 | SHA-256 |
| --- | --- |
| w310/proof/kmp-journal-launch.exe | `1865E7739A17F9034471D891657B6FA178425C01FAC4F9FBAD18DA6E7FCD6838` |
| mls-kmp-170/worker/kmpjournal.exe | `9D01FC4670001A7F0B8B41C8909AD2822A951C5049C9015BD2AA769F84F3EDF1` |
| w310/proof/wally.dll | `D1D14C670A74E80663166E2673D334E54F2F99E5CE7D4258EEDCA49FF04346CA` |
| w310/proof/libnghttp2-14.dll | `5D59B049772F56D10501F88F173010DC50A3B9EF4768D9A3F3D43D523CB932D3` |

## What was exercised

See the [journal](../mls-kmp-170/worker/journal.blood),
[receipt checks](../mls-kmp-170/worker/receipt.blood) and
[launcher](../proof/isolate.blood). Each mode used a fresh worker and
launcher. Both synthetic group members were created together. The
recipient reopened its checkpoint in another process before encrypting
an acknowledgment tagged `W0-DUR-1`. A third process restored the
sender's pending change, checked the original frame, merged a private
copy and verified sender leaf 1, epoch 2, message type, tag and bytes.
The decision contains the private copy after receipt processing and the
exact acknowledgment. The original pending file stays read-only.

The receiver and sender used the same restricted profile on the same PC.
Storage used same-user DPAPI. A synthetic grant and the provider's
permissive policy were confined to this experiment. There is no active
Vault authorization, independent writer on another device, full D80
transaction, package spend, history insertion or external notification.
No permission or delivery credit follows from the tag alone.

| Case in run order | Expected | Observed worker exit and elapsed ms |
| --- | --- | --- |
| Direct worker | Deny outside AppContainer | 90, no timing |
| jinspect before seed | No state | 184, 1218 |
| jseed and jinspect | Save and reopen pending epoch 1 | 0, 1406 and 0, 682 |
| jreply with exclusive writer lock held | Refuse contention | 185, no timing |
| jafter before receipt | Refuse missing reply | 184, 455 |
| jreply then repeat | One saved response | 0, 637 then 191, 550 |
| jreject | Wrong tag refused | 153, 755 |
| jrevoke | Synthetic permission withdrawn before decision | 203, 614 |
| jinspect | Original still pending | 0, 280 |
| jbefore | Worker terminates after temporary write, before rename | 211, 746 |
| jverify and jinspect | No decision, pending intact | 187, 273 and 0, 465 |
| jafter | Worker terminates after write-through rename | 212, 799 |
| jverify twice | Epoch 2 recovered, duplicate reply refused | 0, 698 and 0, 730 |
| jafter, jreply, jseed | Refuse duplicate decision, reply and setup | 186 each, 1226 / 968 / 863 |
| jverify | Existing decision unchanged | 0, 910 |
| Older copy, jinspect then jverify | Detect pending and absence of decision | 0, 411 and 187, 235 |
| Older copy, jafter then jverify | Must hold until independently reconciled | **Failed.** 212, 644 then 0, 555 |

The launcher maps nonzero worker outcomes to 59. Intentional termination
codes are recorded separately. These are process exits, not power cuts
or OS reboots. Timings include worker startup and are observations only.

## Minimum reproduction and options

Use an isolated disposable directory with an exclusive writer lock. Save
the two checkpoints with `jseed`, then the reply with `jreply`. Preserve
that snapshot. Complete `jafter` and confirm with `jverify`. Present the
earlier snapshot to a new worker with the same synthetic grant. The worker
allows another decision because the final record is absent. An ordinary
crash before the rename presents the same local information.

The test used exact copies of pending.bin, peer.bin and reply.bin.
The original and restored decision SHA-256 values were respectively
`08C52A6A850B0DEF108EE4A920BE894EA48833C118C65AC260A26857AD3F8E4E`
and `FA48F680269400EFE14B239C495324B08DA0BF2D05AC1126D863418B38324BCA`.
The second write and its successful verification are the evidence.
Different encrypted hashes alone cannot distinguish logical outcomes.
Original and isolated copies are preserved outside Git in `w310/state`
and `w310/rollback-evidence`.

**Remain at 7b.** The missing input is a current decision outside the
restored files. Require a separately protected per-device sequence bound
to the group, operation, checkpoint and outcome. Reserve before release.
If the independent record and group disagree, reconcile the existing
operation or hold. An alternate authenticated witness is a continuing
authorized peer with durable evidence for that operation. A peer that
only saw the message cannot certify the sender's local effects. If both
sources are unavailable or equally stale, quarantine dependent work.
A reboot alone supplies none of this evidence. Retain both negative cases
and the ordinary restart controls for the next run.
