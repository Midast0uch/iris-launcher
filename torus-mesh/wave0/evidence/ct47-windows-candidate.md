# Windows CT-47 · exact candidate comparison

**2026-12-28 · Wave 0, 7b remains blocked.** The [previous binding
trial](ct47-windows-binding.md) stopped a mixed operation at receipt
authentication. This control reached the final comparison with a valid
receipt and two actual serialized states of the same synthetic sender.

## What the comparison checks

The [worker](../mls-kmp-170/worker/journal.blood) restores the pending
sender privately and merges its staged commit. Only `jprior` captures the
result at this point, before the sender processes the receipt. The bytes
stay in the JVM. Both modes verify the original peer response, including
its sender, epoch, type, exact content, tag and duplicate rejection.

`jverify` compares the post-receipt serialization directly with the saved
decision. It never selects an alternate input. `jprior` first requires
that same comparison to succeed, then compares the earlier serialization
with the same protected decision. The comparison uses the public JVM
`MessageDigest.isEqual` byte-array method. A failed prerequisite in
`jprior` returns 207. Missing serialization or a JNI error in the final
comparison returns 210. Only a byte mismatch at that comparison returns
209 in `jprior`. The separate `jreply` peer-frame refusal also uses 209.

## Reproduction

Windows x64 build 19045, Blood 0.0.21 revision 8cbab21a. The fresh lab was
`D:/IRIS/Torus-W0/w312/ct47candidate`. Preserve that directory. Use a
separate disposable environment with the same layout for a repeat.
Start with owner and SYSTEM access only. Stage the seven worker and twelve
launcher Blood files from Home. Verify SHA-256 against source. Use the
prior verified `ct47bind/proof` import libraries and runtime DLLs, matching
their hashes after copying. Keep temporary and cache files inside the lab.
In each package run `blood check --all-errors`, then `blood build -o
kmpjournal.exe` in worker or `blood build -o launch.exe` in proof.
Both checks and builds passed.

Use the [isolated launcher](../proof/isolate.blood) with the mode as its
single argument. Grant the existing kmpstage AppContainer role read and
execute access to the worker executable and the copied state only. Start
each case with a new `state` directory containing a hash-verified copy of
the [binding trial](ct47-windows-binding.md) directory named below. Retain
the completed copy separately as `done-<case>`. Each call starts a fresh
worker. Check launcher status, worker status and the recovery hold message.
Compare file names and SHA-256 before and after each call.

| Artifact | SHA-256 |
|---|---|
| worker/journal.blood | `0FBD12DF3FEDBAA986A89E8AF69C08B625C69F152E45E0156D097D9BE4C8A51C` |
| proof/isolate.blood | `59A86322D1BC4BF447B482CFF7C0FFCA6A7DD6AC3B8812CAD0D35B1CE2C0122B` |
| worker/kmpjournal.exe | `00E0731D19677881ECB4D79FF1A446539B082E80A2437DFD9BBB897B8DF871C7` |
| proof/launch.exe | `BB15A1C3FBD4BEC1DDEBCD51919593E90A2045C559FBBBC413C4F8C06BDF9F16` |

## Observations

| Input under ct47bind | Modes in order | Worker exits | Launcher wall time in ms |
|---|---|---|---|
| check-matched | jverify, jprior, jverify, jprior, jafter | 0, 209, 0, 209, 186 | 690, 462, 435, 471, 272 |
| check-rollback | jprior, jverify | 209, 0 | 472, 476 |
| check-mixed | jverify, jprior | 148, 148 | 453, 399 |
| check-peer | jreply | 209 | 314 |
| check-reply | jverify, jprior | 196, 196 | 300, 267 |
| check-no-reply | jverify, jprior | 184, 184 | 322, 382 |
| check-no-candidate | jverify, jprior | 184, 184 | 258, 433 |

For each remaining input run jinspect, jverify, jprior, jbefore, jafter,
jreject, jrevoke and jverify in that order. Each returned worker exits
0, 187, 187, 208, 208, 153, 203 and 187.

| Input | Launcher wall time in ms |
|---|---|
| check-restore | 263, 222, 223, 381, 304, 418, 437, 262 |
| check-crash | 286, 235, 255, 393, 314, 468, 446, 287 |
| check-fresh | 414, 358, 345, 511, 414, 469, 535, 219 |

All 40 calls reported recovery held. Launcher exits were 0 for worker
success and 59 for each refusal. All ten directories remained identical
to their input copies by file name and SHA-256. Neither verification mode
publishes, writes a candidate or changes the peer's saved state.

Both publications from the earlier rollback case still match locally.
This proves comparison behavior for the pinned fixture only. It does
not establish general serialization stability, independent freshness,
current Vault approval or recovery at a real effect destination.
CT-46 and CT-47 remain open.
