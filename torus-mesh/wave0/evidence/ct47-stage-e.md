# CT-47 · Windows and Mac recovery evidence

**29 December 2026 · Torus v3.12 · Wave 0 · T0.2.7b · Recovery held**

Windows authenticated generation 2. It later authenticated generation 1
from the same witness identity on a different challenge. When Windows
also expected 1, it reported a match. **The observer can detect disagreement.
It cannot tell that two agreeing records are both old.** No recovery action
followed either match. CT-46 through CT-52 remain open. Step 7c stays blocked.

## Reconciliation

The [Mac follow-up](mac-wave0-7b.md#stage-d-and-e-follow-up--29-december-2026-utc)
at Home commit `4e67b3de32c52449521435abe696916e70a58c8f` changed only
the Mac report. The Windows runs used `feb5118324a6e62c3ed6e7582452c3f684a9e5b7`.
The two revisions have identical Blood sources. Both trials used TRS50M01
with the same pinned public identity and fixed lab authority.

**Mac evidence, as reported.** The 324-byte generation 1 ledger grew to
397 bytes on reservation (exit 12). Repeating the request (11) and reading
while pending (63, no signature) preserved it. After a synchronized append
the process deliberately exited 85 at 470 bytes. A fresh process returned
42 without appending again. This shows duplicate prevention after that
interruption. It leaves physical power loss and retrieval of an identical
authorized receipt untested. The Mac verified five stored signatures and
two local generation 2 replies.

The [Mac integrity check](mac-wave0-7b.md#mac-integrity-check-after-the-comparisons)
reports 7 baseline, 15 evidence and 27 private checks, 49 in total. The
three 324-byte records matched each other. The active and retained 470-byte
records matched each other. Both earlier prefixes, including the 397-byte
reservation, survived. The files were distinct on the same Mac. Windows
reviewed the committed report and did not access the private Mac manifests.

**Windows evidence, rechecked locally.** Stage D authenticated 1 with exit
0 in 46.994 s. The same signature on a different challenge returned 57
in 0.117 s. The following five completed comparisons each used a distinct
challenge and a new [observer process](../mac_observer/main.blood#L99-L161).
Every process printed a recovery hold. Times include the operator relay.

| Windows record | Mac ledger | Expected | Authenticated | Exit | Seconds | Meaning |
|---|---|---:|---:|---:|---:|---|
| `live-02` | Current | 2 | 2 | 0 | 56.150 | Lab match |
| `stale-win-01` | Current | 1 | 2 | 59 | 52.548 | Older Windows expectation detected |
| `unknown-02` | Current | Unknown | 2 | 58 | 58.922 | No trusted expectation |
| `old-copy-01` | Isolated older copy | 2 | 1 | 59 | 51.793 | Older Mac answer detected |
| `both-old-02` | Isolated older copy | 1 | 1 | 0 | 55.925 | Old records agree despite earlier proof of 2 |

Three additional attempts stayed in the evidence. `live-01` and
`both-old-01` timed out with exit 53 before Windows submitted a reply.
The operator requested a retry during `unknown-01`. An empty line closed
that attempt with exit 55. The Mac's three isolated reads are consistent
with two completed comparisons and one timed-out relay. The Mac report
does not contain per-read challenge identifiers for an independent join.
The observer authenticated the signed generation. The Mac report identifies
the directory used and confirms the active ledger stayed at 2.

Windows rechecked all 34 entries in the local Stage E manifest, the four
original Stage D files and the prior-reply control. The control is also
in the Stage E manifest. Preserve the original reports as dated observations.
The later Mac report supplies the previously outstanding integrity check.

| Evidence retained outside Git | SHA-256 |
|---|---|
| [Bounded observer](ct47-windows-hold.md#artifact-sha-256) | `67B71125194B72C6D848043C9522EB131D1FA4102309093939C98F9246F5C907` |
| `retry-04/result.json` | `505AB221CC4CC4EAA0EEDB96CB4774CF4BFFD6FB1E353AB5705F0CB7E06D3E88` |
| `generation-2/Stage-E.sha256` | `33459978EF6B19D32DBBC3DA6215AF923F95C5D944A151E31D6F01A37D16117A` |
| `generation-2/both-old-02/result.json` | `AB04CF51A7FA11DFEEF028B549298C9317C7564687F714E42F28CC10BED83129` |

Windows retained the files privately with the Stage D and E evidence.
The hashes identify observations. They carry no authority to resume work.

## Where CT-47 still fails

The [Mac read](../mac_witness/main.blood#L71-L102) checks a signed history
and answers from the opened ledger. A fresh challenge rules out reuse of
a recorded answer. It still permits a fresh answer about an older history.
The observer takes its expected sequence from the operator. The simulation
changed that input and used a separate Mac copy. Neither machine underwent
a physical restore. The lab held the authority at `authority1` while the
synthetic decision sequence advanced.

| Open requirement | Evidence still needed |
|---|---|
| [D85 · AC47](../../design.md#L894-L908) | An enrolled reference that survives everything the tested restore can rewind. The Windows expectation, local journal, provider, Vault copies and Mac ledger can all be old. A protected signing key can still answer from an older ledger. |
| [D86 · AC48](../../design.md#L910-L925) | Scoped Vault approval for the exact predecessor and candidate. Prove a single successor under conflicting requests, partitions and lost replies. A fixed lab candidate cannot demonstrate this. |
| [D87 · AC49](../../design.md#L927-L944) | Recover the exact protected bytes, recheck grants and reconcile each claim with the actual destination. The observer cannot establish whether an earlier publication, history write or alert took effect. |

In the [original CT-46 failure](recovery-v3.10.md), the worker wrote a second
local decision after restoration. No external effect occurred in that trial.
The [Windows hold](ct47-windows-hold.md) also blocks a legitimate first
attempt. Either history can leave the same pending files and no final record.

## Smallest change to evaluate · recommendation only

Keep the existing witness as the single writer for its scope. Give it one
**independently protected current checkpoint** per scope. It must survive
restoration of both sets of files. If it still records decision 2, a
restored pair reporting 1 must stop even when the Mac signature verifies.
Core keeps the protected candidate bytes.
The original network-denied Windows Vault retains both persona keys.

1. **Record the exact decision.** Bind the enrolled scope, witness identity
   and authority incarnation, sequence, phase and predecessor to an opaque
   commitment covering the D86 operation, policy, destination, output and
   candidate. A bare counter cannot distinguish two decisions at the same
   sequence. Keep the enrollment binding and reset history outside the
   rollback boundary too.
2. **Advance once.** Under scoped Vault approval, conditionally change the
   protected record from the exact predecessor to its reservation and then
   to the matching final decision. A durable final checkpoint must precede
   acknowledgment or effects. A lost reply calls for a read. An interrupted
   update or a pending reservation holds dependent work. Reads never finalize.
3. **Check independently.** On recovery, verify a fresh authenticated read
   bound to that protected record through the enrolled provider. A restored
   file must never choose the value the provider attests. Compare the full
   decision with Core and the witness. A verified match permits D87 checks
   only. Protect each effect claim against the same rollback and verify the
   outcome at its destination before considering a retry. On mismatch,
   absence, reset, unknown continuity or partition, hold.
   Never initialize a replacement from the restored copies.

First evaluate a supported rollback-resistant store on an existing device
under [D88 and D89](../../design.md#L946-L964). No such interface has been
qualified here. If neither device can retain and attest this record, the
alternative is a separately enrolled, independently continuing owner device
outside both backups, serving the same single authority role. It also needs
a demonstrated continuity boundary. Never switch automatically or allow
two writers. No central service, new cryptography or persona key export is
needed by this proposal. Any later Torus integration stays in Blood using
established providers. [Memoir](https://www.microsoft.com/en-us/research/publication/memoir-practical-state-continuity-for-protected-modules/)
provides precedent for keeping a compact protected history summary across
crashes. It does not qualify either platform.

**Decisive future test.** Record final decision 2 independently, then restore
both disposable histories to 1. Require a hold despite fresh agreement on 1.
Repeat with an alternate decision at 2, a reset or missing reference, and
interruptions around each update. Also prove progress with the genuine
decision 2, the exact candidate and valid grants, with no duplicate effects.
A system that always holds cannot pass [CT-47](../../tasks.md#L283-L292).
No design change, provisioning, recovery or test beyond reconciliation
was performed in this review.
