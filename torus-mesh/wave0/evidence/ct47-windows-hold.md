# Windows recovery hold for CT-47

**2026-12-28 · Wave 0 · 7b still blocked.** A restored pending operation
and a crash before publication can both lack a final decision. The Windows
[worker](../mls-kmp-170/worker/journal.blood) now holds both cases before
merging the sender copy. It cannot publish a new decision. This also
holds a legitimate first attempt. Resumption needs an independently current
decision, scoped authority and the exact protected candidate.

## Original failure and guarded replay

Windows x64, Blood 0.0.21 revision 8cbab21a. The existing AppContainer
[launcher](../proof/isolate.blood) ran a fresh worker for each operation
under the synthetic kmpstage role. The four JARs and JVM matched the
[provider pins](../../requirements.md#t027b-v39-windows-blood-jni-results-and-stop).
No Mac, Vault, persona key, live group, user message or network service
participated. This experiment covers the worker boundary only.

Preserve the [v3.10 trial](recovery-v3.10.md). This run used a separate
lab at `D:/IRIS/Torus-W0/w312/ct47win`. Compare worker exits below.
The launcher maps every nonzero worker exit to 59. Check both values.

1. The pre-change worker ran jseed, jinspect and jreply. Preserve
   pending.bin, peer.bin, reply.bin and writer.lock as base-input.
2. On a fresh copy, jbefore exited 211 after the temporary write.
   jverify returned 187 and jinspect returned 0. Then jafter exited 212
   after publication. Two jverify runs returned 0. Preserve base-published.
3. **Baseline failure.** Restore base-input alone. jinspect returned 0,
   jverify returned 187, jafter published a second time with 212 and
   jverify returned 0. Preserve base-rollback. Both publications and
   successful reopens establish the failure. The four original files
   matched by SHA-256 in both copies.
4. Rebuild the seven hash-matched worker sources in a fresh worker folder.
   Blood check and build passed. Direct execution outside the AppContainer
   returned 90. Repeat through the launcher using the same checkpoint
   bytes and existing lab roles. Give only the existing worker profile
   read/execute access to its binary and modify access to its test state.
   Use a fresh state folder for each case. Never reuse an evidence folder.

| Guarded input | Observed worker results |
| --- | --- |
| held-rollback, exact base-input | jinspect 0, jverify 187, jafter 208, jverify 187, jafter 208, jinspect 0 |
| held-crash, base-input plus original early.tmp | jinspect 0, jverify 187, jafter 208, jbefore 208, jverify 187 |
| held-published, complete base-published | jverify 0 twice, jafter / jreply / jseed 186 each, jverify 0 |
| held-fresh, new writer lock | jinspect 184, jseed 0, jinspect 0, contended jreply 185, jafter without reply 184, jreply 0 |
| held-fresh after reply | duplicate jreply 191, jreject 153, jrevoke 203, jinspect 0, jbefore 208, jverify 187, jinspect 0, jafter 208, jverify 187 |

All 32 guarded launcher runs matched the listed exits. The six holds
took 460, 513, 507, 483, 470 and 484 ms in order. File names and
SHA-256 values matched before and after each case, measured from the
saved reply onward for held-fresh. No new temporary file or decision
appeared. Read success checks local consistency only. Only the original
worker exercised the two forced exits. The guarded worker no longer
imports MoveFileExW or TerminateProcess.

## Separate public observer

The [Windows observer](../mac_observer/main.blood) is a separate lab
process. The local bounded build differs from the original Mac handoff
observer. Both source files matched the bounded build directory.
Use the hashes below to distinguish versions. A disposable Windows
P-256 provider supplied synthetic answers, with no private key export.
Eight fresh processes reported a hold on stderr, including both matches.

| Input | Exit | Time after reading the challenge in ms |
| --- | --- | --- |
| Partial line, pipe held open | 53 | 59828 |
| Matching generations 1 and 2 | 0 each | 1779, 10 |
| Unknown expectation, valid generation 2 | 58 | 6 |
| Expected 2, valid generation 1 | 59 | 9 |
| Previous signature on a fresh challenge | 57 | 4 |
| Closed pipe and oversized input | 54 each | 3, 4 |

The 60-second input timer starts before the challenge is printed. It
does not bound final output. One request ends at the first complete
reply. Trailing input in a later read is outside this check. The expected
generation still comes from the operator. Never use exit 0 to authorize
publication. This observer is not connected to the worker.

## Artifact SHA-256

| Artifact | Digest |
| --- | --- |
| proof/launch.exe | `74A5A2590D84DD1768B6B1AFC0787BDB5C26D7866C48BE4DD97BEA75C221707C` |
| base-executable/kmpjournal.exe | `7E5B4E4BDBC49D80C4B26D7224AB39D7436B1AD46C2CD2CF1DD75A179E08B455` |
| worker/kmpjournal.exe | `EE21A38354A219883860085A0D2F5781F96A0280DB988DB8FAF1E4477E9AE887` |
| worker/journal.blood | `75D43A5F1C046BB28968952BF3A3B834EC2589E7C23E0D745F65B2F91A4AEC5C` |
| bounded/observer.exe | `67B71125194B72C6D848043C9522EB131D1FA4102309093939C98F9246F5C907` |
| bounded/main.blood | `89110CAE4B2B0B60833F0D699BD72EF00F0FEB5BF6D2D5B1FDA82A12973D99CF` |

## Remaining evidence

Keep CT-46 and CT-47 open. Require independent enrollment, a trusted
current reference outside the restored files, real scoped approval of
the exact predecessor and candidate, and reconciliation before release.
Repeat both orderings of competing requests, lost replies and missing
candidate cases. Demonstrate authorized progress and measure each effect
at its destination. No history, alert, package consumption, power loss,
cross-device result or live IRIS behavior was verified here.
