# CT-46 investigation · 27 December 2026

This is a lab note under the unchanged Torus v3.10 specification. The
[original rollback failure](../evidence/recovery-v3.10.md) remains open.
The trial is a separate Blood program. It cannot send a message, call the
Vault, decrypt a group, promote an MLS candidate or grant access.

## Finding

A missing entry in a restored notebook could mean the program crashed
before writing it. The entry might also exist in a newer notebook.
A second record helps only when we can establish that it is current.

The sender's evidence did not distinguish those two cases. The encrypted
pending checkpoint, peer checkpoint and receipt in the original and rolled
back directories were byte-identical. The two sealed decision files had
different bytes. Different encryption output alone does not establish
different logical results. The earlier test observed a second write.

## What ran

[main.blood](main.blood) and [package.blood](package.blood) build with
Blood 0.0.21 on Windows x64. The build used only Windows file APIs and CNG
for SHA-256. The inputs were isolated copies of the sealed files in
`D:/IRIS/Torus-W0/w310/{state,rollback-evidence}`. No original store was
modified. The experiment used a new owner-and-SYSTEM-only directory
`D:/IRIS/Torus-W0/freshness/`. No account, system setting or network was used.

This is one operation in a fixed synthetic context. The witness emulator
reads ciphertext files to calculate fingerprints. It never opens their
plaintext. In a deployment, send opaque operation commitments to a
separately authenticated witness. Do not send the peer's provider snapshot,
Vault material, message contents or raw identity to that service.

A clean enrollment reserves an ordered set of fingerprints for the
sender checkpoint, receiver checkpoint, response and a separately selected
candidate. The approved candidate for this retrospective test was a copy
of the original decision, selected using the existing case log. This
does **not** demonstrate how a live authority approves that candidate.
A real authorization must bind the exact inspected candidate before
publication and must not be supplied by a recovering client.

One process at a time opens the record with exclusive access. Enrollment
uses [create-only access](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilew).
[FlushFileBuffers](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers)
is called after writing. In the final trial, a reservation is 136 bytes
including a format tag. A full record is 168 bytes with an appended
digest. The digest is a consistency check. It provides no authentication
against someone who can rewrite both files. Missing, partial, conflicting
or unavailable evidence never allows a read to write a new result.
The explicit finalize command models a trusted request, with no actual
caller authentication. The test is unsuitable for production.

## Results

The first design serialized writers but left the candidate unbound.
The alternate candidate won the first race. The second design fixed
the candidate at reservation. A format check then identified that the
first completed record and the second reservation shared the same byte
layout. The final version adds an explicit format and rejects older data.
The earlier executables remain lab evidence only.

| Final trial | Observation |
| --- | --- |
| No witness, locked witness or attempted reenrollment | 30, hold |
| Old record format or substituted prior receipt | 34 or 35, hold |
| Conflicting candidate before finalization | 41, refused |
| Explicit finalization of the approved candidate | 10, recorded once |
| Same request after completion | 42, already recorded |
| Local decision missing, intact final witness | 40, recover the recorded outcome only |
| Conflicting local decision, intact final witness | 41, quarantine |
| Genuine incomplete reservation or both copies rewound to that reservation | 43 in both cases, hold |
| Eight concurrent requests, alternate submitted first | One 10, three 42 and four 41. Final record matched the sequential run. |

Each invocation was a fresh process. The final race was a single batch.
The stale-witness control used a copy made before finalization. The read
path held because it could not distinguish a rollback from an unfinished
operation. No new grant or finalize request was made against the stale
copy. An old but internally consistent **complete** witness can still
appear current if the witness itself is rolled back. A fresh challenge
proves the responder is present, not that it retained its latest state.

## Recommendation for a future design review

1. Blood Core owns an encrypted journal, one writer and an immutable
   operation ID. Bind device incarnation, group, predecessor checkpoint,
   policy revision, exact destination, intended change and output. Persist
   possible handoff before releasing any transport bytes.
2. The isolated Vault verifies current approvals and issues only scoped
   authorization through its private interface. Keep both persona keys
   inside it. Give the witness a distinct device credential and tightly
   scoped capabilities. Do not turn it into a general signing service.
3. Before a local effect, an enrolled independent witness checks the
   expected prior generation and records exactly one successor. Bind its
   authenticated response to the current challenge, operation, candidate
   digest and generation. Persist or retain a recoverable exact candidate.
   A hash can identify a missing candidate but cannot reconstruct it.
4. A matching final decision permits reconciliation of that outcome only.
   A newer decision, unknown freshness, conflicting bytes or loss of the
   original candidate suspends dependent effects. Never create a replacement
   witness on timeout. Verify grants again before release. Keep separately
   verified chats usable.
5. Distinguish delivery, membership, history and notification claims.
   A recipient acknowledging storage cannot establish whether the sender
   already displayed an alert. Use stable effect IDs and suppress ambiguous
   repeat notifications. Prove the interrupted claim and actual sink together.
6. For whole-PC restores, use an independently continuing owner device
   or another previously enrolled witness outside the restored backup.
   A second folder or a Vault process on the same disk only covers some
   failures. Keep hardware anchoring optional until its permissions,
   replacement and reset behavior are tested. Test witness rollback,
   partitions, lost replies, competing writers and authorized recovery
   before qualification. Do not allow two disconnected writers to each
   select a successor for the same generation.

## Reproduction pins

The final executable is `worker/verified.exe` under the D: investigation
directory. Build in a clean disposable directory from the two files above.
Do not reset evidence to rerun a case. Prepare separate disposable copies
and retain the original negative controls.

| Item | SHA-256 |
| --- | --- |
| main.blood | `4E62DCD12886F41FB3067E266C6EEF1A9493B2A5F7E8203B241C799E73AACED7` |
| package.blood | `C1BB91C4EE1725C982980460605335F04051E5BA11DEAA83551414F918959C74` |
| First writer-only control | `E30971CA7E5BA8E96FC5E494B88FCE493587C04B7BD197C283571F9367CB43A5` |
| Candidate-bound control | `DE8774115856ECAD729515D4921DF8C4C28CA90EEFBE5921A4E8B34AE01E9EB2` |
| Final versioned control | `8B2E078C8FCE9E55865FB96CC785D46CD6647A4D87AF731A354E0ED4F17F205B` |
| Earlier reservation | `1F2B65A789A5375DD05187DCA414651A8179ED87A583E850595BE16D13E5318F` |
| Both completed records | `D3C152B0F865528CD1DAC3B5611F59AF663178786665897165917D5B449C65F4` |
