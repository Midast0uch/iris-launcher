# Windows CT-39, CT-44 and CT-46 · incomplete storage

**2026-12-28 · Windows x64 build 19045 · 7b remains blocked.** All 48
launches held recovery. Each call preserved every file name and SHA-256
digest in its disposable store. A file can exist after an incomplete
write. Exit 186 means the decision file opened. It gives no assurance
that a decision was recovered.

## Reproduction and identity

Used the existing [ct44inspect build](ct44-windows-locked.md#separate-inspection-under-a-restricted-policy).
Both executable hashes matched before and after the batch.

| Artifact | SHA-256 |
| --- | --- |
| worker/kmpjournal.exe | `46C2B7059DE58F5CEC64268D091561E7165292D5DBFAF4724E080A653B75E1C3` |
| proof/launch.exe | `AC0BCC4066653EF98B61192CCDA36D0EF5A1EB26451724177BA0870DDB2D9F5B` |

The lab root is `D:/IRIS/Torus-W0/w312/ct44inspect`. Keep the original
inputs and all twelve `ct46-check-<case>` directories. For each repeat,
start with a fresh `state` directory and the same read-only AppContainer
access as `inspected`. Copy the indicated files, omitting the missing
input or copying only the first N bytes for a partial record. Never
truncate an original. Run `proof/launch.exe` once per mode. Compare
file names and hashes before and after each call. Preserve the copy
separately before the next case. Source hashes stayed unchanged.

A is `inspected`, containing pending, peer, reply and writer lock.
B is `matched`, the same four files plus a decision. C is `fresh`,
a separate pending operation with a different peer and reply.
The echo control used [ct47win/base-input](ct47-windows-hold.md)
with the same four original hashes as A.

## Worker exits in launch order

The launcher returned 0 on worker exit 0 and 59 otherwise. All seven
zero exits were local diagnostics. Every launcher printed a recovery hold.

| Case | Input | Modes | Worker exits |
| --- | --- | --- | --- |
| echo | Copy pending as reply in base-input | jrevoke, jreject | 148, 148 |
| pending-short | A, pending 31 bytes | jinspect, jbefore, jafter, jinspect | 69, 208, 208, 69 |
| pending-half | A, pending 2,883 bytes | jinspect, jafter, jinspect | 70, 208, 70 |
| reply-half | A, reply 1,491 bytes | jinspect, jrevoke, jreply, jafter, jrevoke | 0, 70, 191, 208, 70 |
| decision-half | B, decision 1,739 bytes | jverify, jprior, jbefore, jafter, jverify | 70, 70, 186, 186, 70 |
| decision-short | B, decision 31 bytes | jverify, jprior, jafter, jverify | 69, 69, 186, 69 |
| pending-missing | B without pending | jverify, jafter, jverify | 184, 186, 184 |
| reply-missing | B without reply | jverify, jreply, jafter, jverify | 184, 186, 186, 184 |
| peer-missing | B without peer | jverify, jprior, jafter, jverify | 0, 209, 186, 0 |
| lock-missing | A without writer lock | jinspect, jbefore, jafter | 185, 185, 185 |
| second | C unchanged | jinspect, jrevoke, jreject, jverify, jbefore, jafter, jinspect | 0, 203, 153, 187, 208, 208, 0 |
| complete | B unchanged | jverify, jprior, jafter, jverify | 0, 209, 186, 0 |

## Interpretation

- The parser rejected 31-byte prefixes at its length check (69).
  Half records failed Windows unprotection (70). A partial reply still
  prevented regeneration (191). Exit 208 checked availability only.
- The echo copy had identical pending and reply SHA-256
  `139D2D60E442F17F5F1C90EE61BC6CB1705AB6BEC4FF8130330A5CF6FED632AD`.
  Both diagnostics reached provider verification (148). This build fails
  the [pre-provider echo requirement](../../requirements.md#L1742-L1748).
- Sender verification still succeeded with the peer file absent.
  It cannot establish that the recipient can restart. The second store
  and complete control remained locally readable after the fault cases.
  They ran sequentially through the same fixed path. Concurrent operation
  of independent groups and shared-store quarantine remain unverified.

These tests model partial files on restart. They do not exercise a real
power loss, disk exhaustion, writable recovery, current Vault authorization
or independently verified freshness. No message, package, history entry
or alert was released. Keep [AC32](../../requirements.md#L1668-L1675) and
[AC45–46](../../requirements.md#L1762-L1772) open.
