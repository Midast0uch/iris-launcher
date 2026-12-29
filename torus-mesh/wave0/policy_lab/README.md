# HEKAU · A revocation that survives a client restore

v3.13 · Wave 0 · T0.2.7b · CT-54 local comparison · Recovery held

**A separately retained denial blocked the restored permission.** The
[previous Windows trial](../authorization_lab/README.md) let an older
approval through after a local policy restore. The new comparison held
all ten client files byte-identical to that earlier pre-action snapshot.
A different file outside the simulated client restore kept the revocation.
A new process read it and refused the action. This was one PC. There was
no new Mac run, system restore, signing, network, provider or Vault use.

## What the result means

The fixture distinguishes two questions. Is the actor allowed to act
now? Has the particular action already happened? Keeping permission
current alone left a second failure visible. After one acceptance, a
separate branch with only the local decision and destination rewound
accepted the same event again. The reference policy stayed identical.
Each branch contained one event. A comparison of final destination bytes
alone would miss the repeat. Neither branch represents a real delivery.

The [contracts](../../design.md#policy-comparison) still require independent
custody of the current decision, policy and claim, and a common ordering
with the actual destination. A shared desktop lock establishes no such
distributed guarantee. The same operator controls all these files.
Permissions, a fixed clock and a historical unsigned observation are
synthetic inputs. Rewinding every relevant copy remains indistinguishable
from a valid earlier state. CT-46, CT-47 and CT-53–55 remain open.

## Reproduce the comparison

Use Blood 0.0.21 for Windows x64 on D:. In a new build directory stage
these exact four files and compare their hashes against Home.

| Staged file | Source | SHA-256 |
| --- | --- | --- |
| main.blood | [Reference and entry](main.blood) | `5fe21dd45e96ba358802737c5f7ff1b4eaeab5eb5433730931d7681f6ac7620c` |
| package.blood | [Manifest](package.blood) | `9663ad8587591f1b7cad970320f604b76f1977278c10149b8fa19b0b1ffb28b7` |
| local.blood | [Shared evaluator](../authorization_lab/main.blood) | `9b7af663786e3d24297cb753d8d7aaec8bf5676457a26c70c9831df8e45b4e40` |
| format.blood | [Original format](../physical_destination/format.blood) | `c9fbd41d2aee5eb48679a0065b13555962271b5346e5e615daad3cbcbef230a6` |

Omit the earlier entry.blood. Run `blood check --all-errors` then
`blood build -o lab.exe`. The initial layout with two program roots
failed Blood's service check. Splitting out the old entry made each
package a standalone program. Rejoining the shared body and the old
entry reproduced the prior source byte for byte. The old executable
and its separate rebuild both reproduced the stale grant failure.

Use a fresh physical directory ending in `hk-permission` per case.
Keep verified copies of the previous ten client files under `state`.
For the primary comparison use the inputs from before the failed action.
Place exactly one independent copy of the selected policy fixture at
`retained/policy.hk-lab` unless testing absence. No initialization occurs
at read time. Keep private inputs and captures outside Git. Recheck
all input bytes and the executable before use.

The [reference check](main.blood#L6) holds its handle while the shared
evaluator locks the client policy and completes the local claim and
destination write. Only exact complete fixture encodings have a revision.
The reference operations `revoke` and `regrant` change only the retained
copy. For the revision 3 positive case, stage the matching local policy
from the previous regrant fixture before `approve3` and `send3`.
No synchronization or live authority transfer is implemented.

## Observations

The 34 disposable directories produced 89 captured exits including
controls and synchronization. Each process reported the recovery hold
and wrote zero stdout bytes. The 105-byte starting destination became
179 bytes only for the exact accepted event. Compare each readable
destination to both previously retained byte sequences. The client-free
case has no destination. During contention read the destination only
after the exclusive handle closes. These exits describe observations.

| Control | Observed exits and durable effects |
| --- | --- |
| Original and rebuilt earlier lab with surviving external denial | Each ignored the separate record and returned 16 then 15. One event per branch |
| Matching initial grant | 16 then 15. Revoke 12, later send 33. Internal audit 41 |
| Surviving revocation | Audit 41, both sends 33. Zero new events. A cold process with the advanced reference also returned 33 |
| Missing reference or client policy | 42 or 25. No initialization. Reference revocation still worked with no client at all |
| Truncated reference or changed device at the same revision | 43. No action or update |
| Revoked client and positive reference, expired grant, locked client | 33, 33, 38 respectively. No event |
| Regrant while local permission is old | Sends 34, premature approval 37. No event |
| Matching later policies | Both sends 34 before renewed approval. Approval 14. Old send 34. Fresh send 16 then 15. Later revocation blocked it with 33 |
| Only approval or only decision renewed | 27 or 34. No event |
| Process stop after claim or destination flush | 86 or 87. Retry 27. Zero or one event respectively. Revocation blocked further action |
| Restore claim or destination alone | Both 27. No additional event |
| Rewind both permission records | Old approval usable again, 16 then 15. Joint rollback remains unresolved |
| Rewind both claim and destination with unchanged allowed policy | 16 on each side of the simulated restore. Repeat within the restored branch 15 |

For each timing case start one reader, observe its READY file in state
and verify that it is still running. Use a second process for the named
updates and `go` (17). Omit GO in the timeout case. Collect the actual
exit from both processes. Retry a busy update explicitly after release.

| Order | Reader | Other process and follow-up |
| --- | --- | --- |
| Preliminary check, no change | 16 | Next send 15 |
| Preliminary check, revoke | 33 | Revoke 12. Next send 33 |
| Preliminary check, revoke and regrant | 34 | Updates 12 and 13. Old approval still refused |
| Final lock before revocation | 16 | Busy 36. Retry revoke 12. Later send 33 |
| Final lock without GO | 35 | Busy 36. Retry revoke 12. No event |

The local evidence set `hekau-policy-01` includes both build layouts,
the original comparison rebuild and the run captures. All 984 indexed
files were rehashed. The executable SHA-256 was
`9c84c4df9c6ea34fd29651d925ec56ab3433980ee60f7ff42bccf24c18f8dca5`.
The private inventory SHA-256 was
`56198b9c8638630e497bfd4e1b47d0815bdbb3d26b0297e370b654b599087df9`.
