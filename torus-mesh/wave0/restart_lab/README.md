# HEKAU · Restart after a lost reply

v3.13 · Wave 0 · T0.2.7b · CT-54 local comparison · Recovery held

The original hashes below refer to revision `30ba515`. The
[shared provider regression](../terminal_lab/permission.md#build-and-verification)
covers the later service declarations. This reader does not issue
policy changes or call the cancellation service.

**A pending record cannot tell us whether the action happened.** Stopping
on either side of acceptance gave the same pending result after restart.
The outside observer counted zero acceptances in the first case and one
in the second. Both readers held. An acceptance receipt showed that one
event occurred, even when an earlier order omitted it. That receipt did
not say whether a later revocation existed.

This is a local test of the [restart cases](../../design.md#restart-evidence).
Two new Windows processes used separate byte-identical old order files
and one verifier implementation. The controller chose which copies survived.
It retained the actual destination snapshots outside the readers' inputs.
No Mac process, independent hardware, system restore, network, host app,
account, original witness or Vault participated.

## What the writer persisted

[Blood](main.blood#L40) used the fixed HKO1 vector from the
[original destination comparison](../acceptance_order/README.md).
The only effect was a flushed append at a disposable destination. Only
one preselected event and its complete policy history are legal. The
[Windows provider](provider.blood#L29) generated a fresh in-memory
P-256 test key for each new writer. Windows CNG did the hashing, signing
and verification. Only the public verification blob was exported.
The controller preserved that blob separately. A caller supplying both
a replacement blob and its own history would not prove enrollment.

Each 64-byte signature covers a distinct role, scope and exact literal
prefix including the authority, destination, operation, output, decision
and revision. No arbitrary signing input exists. The pending signature
covers the intended claim before the destination append. The receipt
and head at the same position have different roles. Later heads cover
the complete prefix including prior changes. The fixture does not provide
an extensible ledger, real authorization or a qualified external clock.

| Stop point | Writer exit | Destination events | Evidence after restart | Both reader exits |
| --- | ---: | ---: | --- | ---: |
| Pending flushed, before local claim | 85 | 0 | Start and pending | 41 |
| Acceptance flushed, before receipt | 87 | 1 | Start and pending | 41 |
| Receipt flushed, before first head | 88 | 1 | Start, pending and receipt | 46 |
| Completed through second revocation | 16 | 1 | Full prefix and seven signatures | 50 |

The crash rows used separate signer processes. Their respective signatures
differ. Two reader roles in each row received the same prior 179-byte order.
A second, single-signer series cut one complete proof at exact signature
boundaries, holding the public pin and receipt bytes constant.

## Evidence comparisons

| Surviving input | Both exits | Interpretation |
| --- | ---: | --- |
| Start alone, including a clean cut to the original signed start | 40 | Old agreement cannot establish freshness |
| Exact pending prefix | 41 | Unresolved. No conclusion about delivery |
| Missing, empty or oversized proof | 42 | No usable evidence |
| Partial signature, other signer, substituted record role or incomplete chain | 43 | Verification refused |
| Missing or inconsistent full order for a signed head | 44 | No matching history |
| Exact receipt alone, or through the receipt boundary | 46 | Historical acceptance only |
| Head at acceptance, revocation, regrant and later revocation | 47, 48, 49, 50 | The supplied signed history includes that position |
| Missing public pin | 25 | No verifier was established |

The equal-position control compared two complete 218-byte orders. Both
ended revoked. In one, acceptance came before the first revocation.
In the other, it occurred after a regrant. The signed head matched only
the first order. The verifier refused the other with exit 44. That second
order was a different prior fixture, not another signed head from this
signer. A bare receipt does not validate a supplied prefix.

### Comparing two copies

The paired reader mode additionally checks another signed prefix from
the same issuer. It compares only authenticated complete heads along
this one fixed chain. For a missing, pending or receipt-only local
record it returns the local classification without claiming agreement.

| Reader view and reference | Both exits |
| --- | ---: |
| Earlier acceptance and surviving subsequent revocation | 53 |
| Earlier acceptance and surviving final history | 53 |
| Later view with older reference | 54 |
| Matching final pair | 52 |
| Both copies cut back to the same earlier valid head | 52 |
| Missing, pending, incomplete or conflicting reference with a valid local head | 51 |

**Agreement alone is insufficient.** The two matching pairs returned
the same result despite different history. The lab retains the recovery
hold for every result. Neither comparison process has a send command on
its read path. They cannot confer permission to view or repeat the event.

### Writer limits

Repeating explicit fixture setup returned 19 and preserved the files.
This tests exclusive creation, not distributed deduplication. A single
public pin was enough to stop initialization. A surviving journal without
a pin also stopped setup. In build 3 this last case created a new pin
before stopping. Build 4 checks for the journal first. Repeating both
one-file cases now leaves the surviving directory byte-identical.
With both files absent, explicitly initializing a fresh fixture accepts
one event again. The readers never initialize a fixture. No result proves
that every independent writer enforces a surviving claim across restore.

The next unresolved question is whether a destination can prove what
happened between the pending record and a durable receipt. Keep the
claim unresolved unless authenticated, independently retained evidence
settles the exact attempt. The absence of an event cannot authorize retry.
A real failure boundary, independent custody, current scoped authority,
coverage of all writers and durable destination evidence remain necessary.

## Reproduction and evidence

Use Blood 0.0.21 on Windows x64 and a fresh physical directory on D:.
Stage [main.blood](main.blood), [provider.blood](provider.blood) and
[package.blood](package.blood). Stage the unchanged
[shared input and file routines](../authorization_lab/main.blood) as
local.blood and the [existing format](../physical_destination/format.blood)
as format.blood. Verify each staged hash against Home. Run
`blood check --all-errors` and `blood build -o lab.exe`.

1. Use a fresh directory ending in hk-permission for each writer. Place
   lab.exe there. Copy the six baseline state files from the prior control
   and its complete seed snapshot into owner-order/order.hk-lab.
   Run `issue`, `stop-pending`, `stop-accept` and `stop-receipt` in separate
   directories. Keep the public pin, proof and exact destination snapshots
   outside both restored inputs. Count events independently at each stop.
2. Use a fresh directory per reader pair. Place the same seed bytes into
   caller.hk-lab and destination.hk-lab. Copy the corresponding retained
   pin.hk-lab and proof.hk-lab. For a full head supply the exact complete
   order as prefix.hk-lab. Each command opens fresh handles in a new
   process. Run `caller` and `destination` and compare input hashes before
   and after each. These are lab-internal statuses, never user-facing.
3. For a single writer compare complete proof prefixes of 64 through
   448 bytes in 64-byte steps. Use bytes 128 through 191 for the detached
   receipt. Compare missing, malformed, conflicting and wrong-role cases.
   Run `caller-head` and `destination-head` with the additional proof
   and order in reference. Both use the same independently copied pin.
4. Capture actual exits, streams and original input hashes for each
   process. Treat a missing or nonmatching pin as unverified. Never
   route test data or executable files through public coordination.

Build 4 produced 91 captured exits in 47 directories. These include
40 reader pairs, four writer runs, four repeated initializations and
three setup controls. Every run emitted the hold on stderr with empty
stdout. All 2,208 indexed files covering the earlier builds and final
captures were rehashed in the private hekau-restart-01 experiment.
Build 1 stopped on an overlapping buffer view. Build 2 added the first
executable control. Build 3 added the second signed comparison. The
counts above refer to build 4 only.

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `deaa171578b1ce263d8f981991bddcb48ee6b02578b5ba9bf8d0046c5563aceb` |
| provider.blood | `cdb66a30206f3236672e9184b7d79db3f2e1e35b38022090779fb7218a005d2a` |
| package.blood | `91e78dd15311e8f67dd08d4e7442f0196f5d587d09c76c2b82f7a0bb1452eec8` |
| local.blood | `9b7af663786e3d24297cb753d8d7aaec8bf5676457a26c70c9831df8e45b4e40` |
| format.blood | `c9fbd41d2aee5eb48679a0065b13555962271b5346e5e615daad3cbcbef230a6` |
| lab.exe | `ae69d48f69e223b526d77d7239698509acfb1c60ef6b2b7262f98f60c5e7d60c` |
| Private inventory | `570391f6e4ad5ab52507c9a0d1886abe2a0d52bbd7c21a6ce6d514b9f582390c` |
