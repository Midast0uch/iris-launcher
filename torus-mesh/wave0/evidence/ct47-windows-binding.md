# Windows CT-47 · matching a decision to its pending operation

**2026-12-28 · Wave 0, 7b remains blocked.** Two complete copies from
the [earlier duplicate publication](ct47-windows-hold.md) both pass
local verification. Their protected decision files have different hashes.
Matching the contents of a checkpoint cannot establish which decision is
current. The worker still holds publication in both cases.

## What changed

The [Blood worker](../mls-kmp-170/worker/journal.blood) compares the
peer's output with the pending bytes before writing a reply. During
`jverify` it also restores the pending sender in memory, merges that copy,
checks the reply and compares the resulting group with the saved decision.
The [launcher](../proof/isolate.blood) explains the hold even on local
success. No mode in this run granted permission to publish.

## Windows x64 results

Use fresh copies of the disposable records under `D:/IRIS/Torus-W0/w312`.
A is `ct47win/base-published`. B is `ct47win/held-fresh`, a separate
operation. Match the input file hashes before each case. Run each mode in
a new AppContainer worker. The table gives worker exits in execution order.
The launcher returned 0 for worker success and 59 for each refusal.

| Input | Modes | Earlier worker | Current worker |
| --- | --- | --- | --- |
| Pending and peer B, reply and decision A | jverify | 0 | 148 twice, reply failed verification |
| Pending B, peer A, no reply or decision | jreply | 0, wrote reply | 209 twice, no reply created |
| Complete A | jverify twice, jafter | — | 0, 0, 186 |
| Second publication from the same inputs, base-rollback | jverify | — | 0 |
| A without pending, then separately without reply | jverify on each | — | 184, 184 |
| A with only the reply replaced by B | jverify | — | 196 |
| Restored base-input without decision | jinspect, jverify, jafter, jverify | — | 0, 187, 208, 187 |
| held-crash including early.tmp | jbefore, jafter, jverify | — | 208, 208, 187 |
| Fresh writer lock only | jseed, jreply | — | 0, 0 |
| Same fresh records | jreply, jreject, jrevoke, jbefore, jafter, jverify | — | 191, 153, 203, 208, 208, 187 |

All 26 current launches reported a hold. File names and SHA-256 hashes
stayed unchanged across each diagnostic and refusal. Only the fresh seed
and its first reply wrote records in the current run. Direct execution
outside the AppContainer returned 90. The two earlier controls used copies
in `ct47win`. The current runs used separate copies in `ct47bind`.

## Revision evidence

All seven worker and twelve launcher Blood sources matched the Home working
tree by SHA-256. The earlier binaries are the hold build. These hashes
identify the measured revisions independently of later source edits.

| Artifact | SHA-256 |
| --- | --- |
| journal.blood | `B3FBAA0F98073DB94692118973F9080D2F40B7891F7684060F22E8818F01B5AF` |
| isolate.blood | `B12689AAA664201ADD76DE5188FF7FA13CF9F026A865558007C0AD151006B220` |
| Current worker | `5DD3DF0829EC639EFFCE7A4C33753A269647FA3C8B7C0D9A463D948BBAA2270B` |
| Current launcher | `CF8DD87CFE7DC51ED36C3F83A360DD81A1AACC405034BCB2AF3055064FA0A5AF` |
| Earlier worker | `EE21A38354A219883860085A0D2F5781F96A0280DB988DB8FAF1E4477E9AE887` |
| Earlier launcher | `74A5A2590D84DD1768B6B1AFC0787BDB5C26D7866C48BE4DD97BEA75C221707C` |

The mixed verification stopped at reply authentication. It did not
independently exercise a mismatch at the final saved-group comparison.
No independent device, hardware continuity, scoped Vault grant, real
identity, OS reboot or authorized release was tested. Keep
[D85–D87](../../tasks.md#L282-L291) open.
