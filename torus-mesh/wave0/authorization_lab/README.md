# HEKAU · Historical acceptance and current permission

v3.12 · Wave 0 · T0.2.7b · Recovery held · CT-47 open

**An accepted event stayed recognizable after permission was revoked.**
The separate new action could proceed only with a matching approval and
decision while the tested policy stayed current. Restoring the old policy
alone let a previously valid approval work again. This last result is a
failure of continuity. Nothing here authorizes recovery.

## What the lab compared

The Windows Blood lab reopened a private copy of one earlier Mac
observation with its original Windows correlation value and pending
bytes. The same immutable input was used for the main grant comparisons.
The lab never contacted the Mac, the Vault, or a network. The historical
input is unsigned. Matching it establishes consistency with the retained
fixture only. The independent inventory pins its original bytes outside
the experiment. No original trial values belong in this directory.

The local destination starts with the historical event A as a synthetic
fixture. It can append only a distinct B. No actual send, history
disclosure, key use or live permission change was attempted.

- [Historical check](main.blood#L95) returns a status only. Its internal
  comparison remains possible after send permission is revoked. A locked
  fixture blocks that check. The command-line role is a lab convention,
  not an enforced production privilege boundary.
- [Policy revision](main.blood#L139) tracks grant, revocation and regrant.
  A new approval and a matching decision are required for the later revision.
  The fixtures model two permitted clock readings before a fixed cutoff.
  There is no real clock or production expiry check.
- [Destination check](main.blood#L164) verifies the expected candidate,
  approval and decision before a new append. An old-event request can
  report an existing A only. It has no path that appends A.
  Exit 15 indicates suppression and never grants authority.
- [Serialization](main.blood#L228) holds one exclusive policy handle
  through the claim, destination flush and completion. This orders the
  cooperating processes. The access, clock, candidate and historical
  inputs are fixed during each invocation. No exclusion against independent
  mutation of those other files or a remote destination was established.

## Observations

Build 2 produced 121 captured process exits matching the expected
observations. All 121 recorded the recovery hold and wrote zero stdout
bytes. The total includes controls, setup, synchronization and the
expected reproduction of a failure. It excludes a discarded timing run
whose controller checked the wrong marker directory. The replacement
run used a fresh folder and observed READY inside state before GO.
No expected result changed.

| Case | Actual result |
| --- | --- |
| Unchanged grant | Audit 41. Old event 15. New event 16 then 15. Audit still 41 |
| Revoke | Revoke 12. Internal audit 41. Both action requests 33. No append |
| Regrant identical rights | Regrant 13. Earlier request and new request without fresh approval both 34 |
| Approve at later revision | Approval 14. Earlier request 34. Fresh request 16 then 15. Second revocation denied further action |
| Previously completed B | Regrant did not authorize another B. Attempt to approve the completed event returned 37 |
| Uncertain prior observation | Internally consistent empty observation 40, mismatched or absent answer 24. New action held with 31 |
| Locked, expired or changed authority | Lock 38, expired fixture 33, mismatched policy 25. No new acceptance |
| Missing, pending or conflicting evidence | No append with a missing candidate, missing decision, missing destination, changed audience, different output or partial reapproval |
| Stop after claim or destination write | Exits 86 and 87. Retry 27. After revocation, audit 41 and new request 33 |
| Restore just the claim or destination | Inconsistency held with 27 in both directions |
| Restore just the policy after revocation | Audit 41. Old approval permitted B again in this restored branch, exit 16. Repetition returned 15 |

The normal and revoked starting sets differed only in policy bytes.
The rewound branch began with the revoked set except for a copy of the
original allowed policy. Its complete pre-action inputs matched the
original allowed set. All other records still contained the old approval
and decision. No independent revocation record survived in this model.
The restored branch accepted B despite the earlier revocation. This is
a stale authorization, not a second B in that same branch.

The initial sink was 105 bytes. A successful B produced 179 bytes with
the same prefix and a single exact event. The unchanged comparison,
reapproved branch and deliberate rollback control produced identical
destination bytes. The endpoint alone could not tell which policy had
permitted the append.

## Ordering tests

Each timing case started with an identical baseline. The controller
waited for the first reader's READY marker, collected intervening process
exits and then released the reader. The observer timed out without GO in
the final case.

| Intervening operation | Paused reader | Follow-up |
| --- | --- | --- |
| None | 16 | Retry 15 |
| Revocation after preliminary check | 33 | Internal audit 41 |
| Revocation then regrant | 34 | No new approval, later request 34 |
| Revocation, regrant and fresh approval | Old request 34 | Fresh request 16 then 15 |
| Revocation attempted during final lock | Competing process 36, reader 16 | Revoke retry 12. Later request 33 |
| Timeout during final lock | Competing process 36, reader 35 | Revoke retry 12. No append |

## Reproduction and evidence

Home base `99f62558df6e320efa49f62a9af8552a6a99b79e`. Use Blood 0.0.21
on Windows x64. The original main.blood below is now split into the shared
main.blood and [entry.blood](entry.blood). The original bytes were verified
by joining the shared file, one blank line and the entry starting at
`pub fn main`. Stage both files and package.blood with the unchanged
[physical trial format](../physical_destination/format.blood) in a new
build directory on D:. Run `blood check --all-errors` and
`blood build -o lab.exe`. No provider, account or host app is required.

1. Use a private physical directory on D: ending in `hk-permission`,
   free of links and junctions. Run the staged lab.exe with `seed`
   once. Preserve its newly created state directory.
2. Use only private copies of the retained historical pending file,
   original Windows correlation and matching observation as
   `prior.hk-lab`, `nonce.hk-lab` and `answer.hk-lab` under state.
   Check these copies against the original inventories. Never commit
   the data, send it to the issue or ask the Mac to rerun the trial.
3. Start every branch from a separate copy. Use fresh processes for
   `audit`, `old`, `send1`, `revoke`, `regrant`, `approve3` and
   `send3` in the orders above. The seed and explicit policy operations
   model lab inputs only. A read never authorizes a regrant.
4. For timing use `checked` before the final lock or `locked` inside
   it. Wait for a new state/ready.hk-lab and a live reader. Run the
   competing operation before `go` in a second process. The barrier is
   single-use with a ten-second limit. Collect every exit and snapshot.
   Use `stop-claim` and `stop-sink` only on separate disposable copies.
5. Compare the destination after each step, including refusals. Preserve
   partial records and quarantine failed writes or closes. Never infer
   permission from a matching observation or a missing record.

Local evidence set `hekau-authorization-01` contains both builds, the
early failure, the excluded timing attempt and the private results.
Build 1 incorrectly treated a successful CloseHandle as failure (28).
Build 2 corrected the comparison and added explicit approval and decision
revision checks. All 1,668 indexed files were rehashed.

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `fb1387c6048d9dba6f99bfcd8639c7730602b2857807a18e955dd87ff9bfa12e` |
| package.blood | `b7e6bbe605f7627b1177a7313956260341c2b25d6c06d302d45dd617b4ef0217` |
| Staged format.blood | `c9fbd41d2aee5eb48679a0065b13555962271b5346e5e615daad3cbcbef230a6` |
| lab.exe | `4cbd0b505717dbb20f827da75728fc35c6de8b446b1ec3b84094512b913de832` |
| Local inventory | `1d6f33829de3daddb9600508fe00f4b079f1a0bb2455ed83f02e534030f41a46` |

The [separate policy comparison](../policy_lab/README.md) now covers this
follow-up on one PC. Independent custody remains unverified. See
[D78](../../design.md#L773-L780) and [D87](../../design.md#L927-L944).
