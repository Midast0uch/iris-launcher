# Two outcomes after restoring the Windows reader

HEKAU v3.13 · Wave 0 · T0.2.7b · CT-54 · Recovery held

Windows showed the same pending status for two different histories.
The Mac retained the evidence that one request had been accepted and
the other permanently closed in the trial. The revised Windows reader
could distinguish the two when given a matching historical copy.
It issued no permission and wrote no outcome.

## What changed on each computer

1. Windows checked all 2,307 entries in the original [Windows trial](README.md)
   and 64 entries in the [Mac package](../mac_terminal/README.md).
   For each outcome the package's verification blob, proof and order
   matched the corresponding Windows original. The two signers differ.
2. On its own branch the Mac agent verified the retained executable
   and package. Fresh Apple Silicon processes read copies of the accepted
   and closed cases. Both copies stayed on the Mac throughout the trial.
3. Windows read both complete histories and then selected isolated
   working copies with the same original verification blob, its exact
   signed pending prefix and the earlier order. All previous processes
   had exited. The two original readers and both proposals returned 41
   in each restored case. Nothing was appended.
4. After the Windows restore report the Mac agent read the same two
   terminal copies again. It verified identities, hashes, permissions and
   modification times. The earlier-order case shares the accepted proof.
   The restored-pending case shares the closed proof's first signature.

| Mac case | Before | After |
| --- | ---: | ---: |
| Accepted | 46 | 46 |
| Closed | 47 | 47 |
| Earlier order with accepted proof | — | 44 |
| Pending prefix of closed proof | — | 41 |

The Mac agent reported the hold on all six launches and empty stdout.
It rechecked 46 previous evidence entries, 26 working inputs and the
17 before and 34 after evidence entries. Windows did not inspect the
Mac filesystem. Direct agent messages established the order of work.
The Windows comparison used its pre-existing package-matched bytes.
There was no live query, receipt transfer or runtime reliance on Git.

## How to reproduce the Windows reads

Follow the [existing build](README.md#reproduction) in a new directory.
The four supporting source files were unchanged. Keep each case in
its own disposable folder. Preserve the local pin independently.
For each restored pending input, put copies of the corresponding
`order.hk-lab` and `proof.hk-lab` under `reference` next to
`owner-order`. Any verification blob in the reference is ignored.
Run `caller`, `destination`, `send` and `close` in separate processes.
Verify the inputs after each call.

The [reader](main.blood#L280) requires a verified local pending signature
and the exact pending order. It compares the original signature bytes
and verifies the terminal signature and order with the original key.
Neither reader substitutes a key from the reference. Both roles use
the same implementation. On identical pending inputs with the full
reference the preceding build returned 41 for every call.

| Reference with restored pending input | Both revised readers | Both proposals after issuer exit |
| --- | ---: | ---: |
| Exact signed acceptance | 56 | 41 |
| Exact signed closure | 57 | 41 |
| Absent reference or pending only | 41 | 41 |
| Order present, proof missing | 42 | 41 |
| Different signer, wrong proof or original pending plus another signer's terminal signature | 43 | 41 |
| Signed result with earlier or opposite order | 44 | 41 |

When only the local proof went back to pending and the local order
remained terminal, both readers held at 41 even with a matching reference.
An unavailable reference order also returns 41. This code leaves the
outcome unresolved. It cannot prove that the operation never happened.
Complete local histories kept 46 and 47. Conflicts, missing proof and
wrong signatures retained the previous refusal codes.

## Checks and limits

The final comparison covered 30 directories and 120 process exits.
All 120 preserved the exact input files. Seven separate writer runs
covered another 65 exits using the original timing bound. Stops before
the effect and after the effect but before signing left both readers
and proposals at 41. Stops after receipt and normal completion yielded
46 for acceptance or 47 for closure. Each order contained exactly its
expected prefix and zero or one acceptance. No temporary offer survived.

An initial build returned 41 because its directory separator was escaped
incorrectly. The revised build passed Blood check and build. A separate
controller read encountered a busy READY marker. Two process exits
were unavailable. The controller then waited for the marker to close
within the original deadline and repeated the entire writer sequence
in new folders. These preliminary attempts are excluded from the final
counts. All 1,384 indexed files including preliminary evidence rehashed.

| Final item | SHA-256 |
| --- | --- |
| main.blood | `F79769D22AF4C45A97EA02E2A0ECF3CD1358D3881B7A714307CA9E158AF0A1E0` |
| Windows executable | `810A4C37008365E48F62FFD5A16CA35C50511585B9F954EA1132FECEAE18C2A0` |

The reference is a historical comparison only. It does not enforce
exclusion at the final writer. The missing issuer slot prevented
proposals after exit. No trial qualified enrollment, remote freshness,
revocation, continuous custody, a live former writer or joint device
restore. The identical pending records cannot resolve an interrupted
acceptance without surviving evidence. Keep dependent operations held.
