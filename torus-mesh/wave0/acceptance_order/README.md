# HEKAU · Acceptance and history access

v3.13 · Wave 0 · T0.2.7b · CT-54 local controls · Recovery held

**An accepted action can survive revocation while the right to see it ends.**
An observer with permission could tell whether this synthetic action had
occurred. After a separate withdrawal of history access, the same observer
received an identical denial for a present and an absent record. The order
of send revocation and acceptance also mattered.

This Windows trial extends the [separate policy comparison](../policy_lab/README.md)
and exercises part of [D104](../../design.md#policy-comparison). It ran in
20 disposable directories with 95 captured process exits. All 782 indexed
files were rehashed. These counts include setup, synchronization and
deliberate failures. No actual delivery, hardware operation, key use,
Mac run, account enrollment or change to the Vault occurred.

## What was measured

The destination is a bounded synthetic record. Its fixed initial bytes
identify one scope, authority, event, actor, output, policy and decision.
[Legal prefixes](main.blood#L21) define the positions of revocation, claim
and acceptance. Revision 3 uses a fixed successor of the original decision.
The sole local effect is appending the acceptance marker and flushing it.
The same exclusive handle orders all cooperating writers. The private
controller counts completed markers in captured copies outside the restored
set. It provides no input to the program's decision.

| Case | Actual observation |
| --- | --- |
| Initial permission | Send 16, retry 15. Exactly one acceptance |
| Revoked first | Revoke 12. Send 33. Zero acceptances under the old grant |
| Acceptance in progress | Competing revoke 36 (busy). Send 16. Retried revoke 12. Later send 33. One acceptance remains |
| No release signal | Competing revoke 36. Writer 35. Retried revoke 12. Zero acceptances |
| Lost reply after acceptance | Process exit 87. Read 0 returned recorded. Retry 15. All three snapshots were byte-identical |
| Stop after claim | Exit 86. Read 33. Send and revoke 27. No acceptance. No confirmation of revocation |
| Missing order | Read 33. Send 42. No new directory |
| Incomplete last entry | Send 27. Read 33. No repair |
| Restore caller alone after lost reply | Retry 15. Read 0 returned recorded. No extra acceptance |
| Restore caller and destination order | **Failure**. The earlier complete order accepted the event again with exit 16. Its next retry returned 15 |
| Regrant after an existing event | Updated approval and decision still returned 15. No repeat |
| Regrant for an unconsumed event | Old pair and both mixed pairs returned 34. Matching renewed pair returned 16 then 15. Later revocation blocked another attempt |

The restored and surviving branches ended with identical destination bytes.
Only the retained observations across branches distinguish the additional
acceptance. The [earlier policy lab](../policy_lab/README.md) also reproduced
a repeat with current permission when both the claim and sink rewound.
A current permission alone cannot resolve that failure.

## History release

The [read path](main.blood#L88) separates history permission from sending.
An authorized caller may still see an earlier acceptance after send rights
end. A paused lookup discards its preliminary result, checks again and
emits any permitted response under the final lock. The history right is a
separate disposable file. Its own rollback resistance remains unproved.

| Access at final release | Recorded event | Absent event |
| --- | --- | --- |
| Allowed, including paused controls | Exit 0, recorded | Exit 0, absent |
| History revoked while paused | Exit 33, empty output | Exit 33, empty output |
| Subsequent read with access revoked | Exit 33, empty output | Exit 33, empty output |

The two paused denials had identical exit codes, zero stdout bytes and
byte-identical 37-byte stderr streams. Missing visibility also blocked
a read and prevented disclosure of a duplicate result. Measurements cover
these process outputs only. No claim about timing, UI, logs visible to
other users, network metadata or notifications follows from the lab.

## Reproduction

Use Blood 0.0.21 on Windows x64. Stage [main.blood](main.blood),
[entry.blood](entry.blood) and
[package.blood](package.blood) with the unchanged
[local evaluator](../authorization_lab/main.blood) as local.blood and
[format.blood](../physical_destination/format.blood). Omit the authorization
lab's entry. The original main source in the hash table below combined
the order functions and the historical entry in one file.
Verify source hashes against Home. Run `blood check --all-errors` and
`blood build -o lab.exe` on D:. The first layout used an unsupported
output method. Build 2 uses the checked byte writer.

1. Use a fresh directory ending in hk-permission on D: for each case.
   Put the executable there. Copy only access, candidate, clock, policy,
   approval and decision from the pinned synthetic authorization fixtures
   into state, retaining the .hk-lab suffix. Verify all six before and after.
   Use the original grant for baseline and the approved pre-send revision 3
   snapshot for renewed inputs. Test both mixed revisions independently.
2. Call `seed` once to create owner-order in an empty fixture. Repeating
   initialization with that directory present returns 19. Never seed a
   restore or a missing-order case. Capture exit, both output streams
   and the exact order after each invocation when the lock permits.
3. Use `send`, `read`, `revoke`, `regrant` and `hide` as indicated above.
   Compare `stop-claim` and `stop-accept` on separate disposable fixtures.
   Restore the complete original or accepted order into separate copies.
   The controller keeps prior snapshots out of the restore set.
4. For `paused` or `locked`, wait for a fresh READY marker in state
   and a live reader. Run the competing operation in another process.
   Use `go` to resume. Omit it for the ten-second timeout. Compare both
   history branches with and without the intervening hide operation.

The test roles rely on convention. The lab enforces no OS boundary between them.
The order has fixed literal bindings and no authentication. A file flush
and one Windows lock cannot demonstrate remote ordering, independent
custody, resistance to power loss or a complete system restore. Require
the full CT-53–55 evidence before qualifying any path.

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `b021def6c86a0d362f8afc65dbfd6773b1061093ffb202b193bedc7c83645154` |
| package.blood | `abc8bda05afe4ed5d3e7f857b99f39112ffec4441173446f297a1e97a6671f07` |
| local.blood | `9b7af663786e3d24297cb753d8d7aaec8bf5676457a26c70c9831df8e45b4e40` |
| format.blood | `c9fbd41d2aee5eb48679a0065b13555962271b5346e5e615daad3cbcbef230a6` |
| lab.exe | `241768c5245a6c3cfbdc6dc8a489fecebb57c5ab357b7ce68e49a351278517e5` |
| Private inventory | `f865f903a4be4f61c6858ed7f33057862008559bc50ee6aef32677ece779849c` |
