# Windows CT-44 and CT-49 · hold before provider startup

**2026-12-28 · Wave 0, 7b remains blocked.** Neither publication request
has independent confirmation or a scoped Vault grant. The Blood worker
now stops both before loading the JVM or reading any record contents.
An unavailable dependency cannot cause either request to proceed.

## What changed

After checking AppContainer isolation and the command, the [worker](../mls-kmp-170/worker/main.blood)
enters the [journal](../mls-kmp-170/worker/journal.blood) under one writer
lock. It checks whether a decision file is already present or inaccessible.
For `jbefore` and `jafter` it checks only whether the pending and reply
files open for reading. It closes the handles without reading their bytes.
Exit 208 means the operation remains unresolved. It says nothing about
the validity of the records. Other diagnostics retain the writer lock
through provider shutdown.

The [synthetic grant check](../mls-kmp-170/worker/control.blood) now
separates permission from knowledge of a prior handoff. The `jrevoke`
diagnostic checks the same fixture grant before private staging and after
receipt verification, with revocation between checks. Its first check
also runs the existing policy controls for lock, expiry, revision,
device, uncertain handoff, unavailable authority, removal, demotion and
revocation. No synthetic grant establishes real authorization.

## Dependency and incomplete record controls

On Windows x64, use copies of [base-input](ct47-windows-hold.md) in a
fresh state folder. Deny sharing temporarily by opening the pinned
`mls-jvm.jar` read-only with an exclusive handle. Close it in a finally
block. SHA-256 before and after was
`D67853E9140FC7C85AADF7EFBAA496770525B5F9215E771603DCBD43006A4B79`.
No library was edited. Separately, start with only the lock, genuine
reply and a new zero-length pending file.

| Inputs and mode | Earlier ct47bind | ct44locked |
| --- | ---: | ---: |
| Unavailable JAR, jbefore and jafter | 101 each | 208 each |
| Unavailable JAR, jinspect and jrevoke | 101 each | 101 each |
| Available again, jinspect | 0 | 0 |
| Empty pending, jbefore and jafter | 69 each | 208 each |
| Empty pending, jinspect | 69 | 69 |

The earlier [binding build](ct47-windows-binding.md) started the provider
and reached the record parser on incomplete input. Module sampling
returned zero usable samples. The evidence for the change is the
dependency refusal, incomplete record control and source path.

## Repeated checkpoints

Blood 0.0.21 revision 8cbab21a. Follow the [candidate build
procedure](ct47-windows-candidate.md#reproduction) in a separate lab at
`D:/IRIS/Torus-W0/w312/ct44locked`. Both packages passed check and build.
The seven worker and twelve launcher sources matched Home at build time.
Use the existing kmpstage identity. Only the new seed and reply trial
needed a writable state folder. Direct worker execution returned 90.
For each launcher call, worker exit 0 maps to launcher 0, otherwise 59.
Every call reported a hold.

| Case | Commands in order | Worker exits |
| --- | --- | --- |
| Restored base-input | jinspect, jverify, jafter, jverify, jafter, jinspect | 0, 187, 208, 187, 208, 0 |
| held-crash with early.tmp | jinspect, jverify, jafter, jbefore, jverify, jreject, jrevoke, jinspect | 0, 187, 208, 208, 187, 153, 203, 0 |
| Complete base-published | jverify twice, jafter, jreply, jseed, jverify, jprior, jbefore | 0, 0, 186, 186, 186, 0, 209, 186 |
| Writer unavailable | jbefore, jafter, jinspect | 185 each |
| Pending unavailable, then reply unavailable | jbefore and jafter in each case | 184 each |
| Access restored | jbefore, jafter, jrevoke | 208, 208, 203 |
| Fresh lock | jinspect, jseed, jinspect, contended jreply, jafter, jreply | 184, 0, 0, 185, 184, 0 |
| Fresh reply present | jreply, jreject, jrevoke, jinspect, jbefore, jverify, jinspect, jafter, jverify | 191, 153, 203, 0, 208, 187, 0, 208, 187 |

File names and hashes stayed unchanged across diagnostics and refusals.
No decision appeared on restored or interrupted input. Keep the separate
[overlapping process trial](ct47-windows-contention.md) tied to its own
binary revision.

| ct44locked artifact | SHA-256 |
| --- | --- |
| worker/main.blood | `9FF27761D54DF85CF59FBA860DAE1102193AF703E92C563BF8A7B3B2C9D1B932` |
| worker/control.blood | `6D77F9093C0864E883BD9C35E55CC7E845E455F1692ADBAA01153429B2A64013` |
| worker/journal.blood | `A1A142CFF2356B030D411DB32A8660D6B76525E1B98BFFE55EAE0962034B677A` |
| proof/isolate.blood | `2305AE3CD35D0FD7D70D1D500C5577A4FB2DCD9EAB8A89A8C55559A65F42A349` |
| worker/kmpjournal.exe | `10D85EA062C9920F76463DDBDAFA82F924C35F5D5714495AA2847CAE8F1A472C` |
| proof/launch.exe | `8D640845F631B60D18F73676E0A7EBB6DD5C12397B750DB0C62A3D27AD2010CD` |

## Separate inspection under a restricted policy

The follow-up lab at `D:/IRIS/Torus-W0/w312/ct44inspect` changed
`jinspect`, the explicit read-only diagnostic. It shares the existing
[quarantine policy builder](../mls-kmp-170/worker/quarantine.blood)
with the earlier provider control. That policy permits only the two
ratchet settings needed for restore. Before decoding a checkpoint,
`jinspect` calls the public `getKnownExtensionTypes` getter outside
that list. It requires a Java SecurityException before continuing.
It never passes a message or attempts a merge to check the policy.

First build the check with the previous permissive policy. Keep this
worker and its staged source in `permissive-control`. It refused twice
with 195. Rebuild the worker with the restricted policy and retain the
same launcher. Both inspections returned 0 after verifying the staged
frame, epoch and pending flag. The following `jafter` returned 208 on
both builds. File hashes in `old-policy` and `inspected` matched.
The final seven worker and twelve launcher sources matched Home.

| ct44inspect artifact | SHA-256 |
| --- | --- |
| Permissive comparison worker | `2E2AD698E71781851C1162FBEFA029044D8870B36968A78F54BFA103BA8B84E5` |
| Permissive comparison journal.blood | `C466C4CE2E4B04A1A5AA320806EFE8D2BC65347A3DDE1EAB010D3E17B3DEF048` |
| Permissive comparison quarantine.blood | `97520447DC8D09E9548BE50479968E73FD40CC983979F483DE4B72F88F09F16E` |
| Final journal.blood | `6A5672EAA1A8857A9B6480B5E35E6E692281BD56BD5D9EF3E1A7D4F303712149` |
| Final quarantine.blood | `A2C66F6EF8D7C7B39C96AA90B0D9305547A4C96BB7D2A548D3160AD46DC9928A` |
| Final isolate.blood | `AA29BE72B52C0627420B437942BBF897589D00198B655BA00F6BA794EB8453C4` |
| Final worker | `46C2B7059DE58F5CEC64268D091561E7165292D5DBFAF4724E080A653B75E1C3` |
| Launcher for both builds | `AC0BCC4066653EF98B61192CCDA36D0EF5A1EB26451724177BA0870DDB2D9F5B` |

## Final worker regression results

All 55 final launcher calls held recovery. Direct execution separately
returned 90. The count includes the two restricted inspections and
one hold above. File names and SHA-256
values stayed unchanged on each refusal, diagnostic and competing pair.
Only initial seed and reply creation wrote fixture records.

| Additional case | Worker results |
| --- | --- |
| JAR unavailable, then released | jinspect 101, jbefore 208, jafter 208, jrevoke 101, jinspect 0 |
| Writer held | jafter and jinspect 185 |
| Pending held, then reply held | jinspect 184, jbefore 184 |
| Access restored | jinspect 0, jrevoke 203, jreject 153, jinspect 0 |
| Crash with early.tmp | jinspect 0, jverify 187, jafter 208, jbefore 208, jverify 187, jinspect 0 |
| Complete decision | jverify 0, jprior 209, jverify 0, jafter 186 |
| Mixed operation, then unrelated peer | jverify and jprior 148, jreply 209 |
| Zero-length pending | jbefore and jafter 208, jinspect 69 |
| Fresh lock through reply and restart | All 15 exits matched the two fresh rows above |
| jverify and jprior launched together | 185 and 209, 212 ms overlap |
| jprior and jverify launched together | 185 and 0, 181 ms overlap |
| Decision held, then released | jverify and jafter 187, then jverify 0 and jafter 186 |

In both overlapping trials the second launcher acquired the writer
lock first. This differs from the earlier run. Both orders produced
one refusal and one local result.

The explicit inspection checks one denied callback and a successful
restore. This does not qualify every provider entry point. The older
`kmppolicy` self-echo trial was not rerun with this worker. The other
disposable receipt controls still restore under the permissive policy.
They have no route to authorize live work.

The publication paths always refuse. No authorized release, independent
freshness, real account approval, OS reboot or offline chat was tested.
The private receipt experiments still use disposable provider state.
Keep [AC41 and AC42](../../requirements.md#L1736-L1748) open.
