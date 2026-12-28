# Mac witness security review · Torus v3.12 · Wave 0 · T0.2.7b

**28 December 2026 UTC · Generation 1 retained. Recovery remains on hold.**
The next coordinated check is a generation 1 public challenge. A match
would show that the Mac answered the Windows observer. It would leave
the latest authorized decision unproved.

Reviewed revision `b943a12b03eea5b8b90312e46a75f3ac7a114d9d`.
This read-only engineering review covers the [Mac trial](mac-wave0-7b.md),
the Blood sources and the [Windows observer](ct47-windows-hold.md#separate-public-observer).
Astra was unavailable. Independent review under D76 remains open.
The [contract definitions](../../design.md#testing) and [task list](../../tasks.md)
remain authoritative.

## What was checked

- The four Mac Blood files matched the transfer. The restricted build passed
  strict signature verification. Its entitlements matched the retained record.
  The [trial evidence](mac-wave0-7b.md) identifies the exact build hashes.
- All 37 Stage C local records and five Stage D preparation entries matched
  their manifests. The 324-byte live ledger matched the saved generation 1
  record. LibreSSL verified four previously recorded replies against the
  original public key. No new challenge, witness invocation or Keychain query
  was needed.
- The reviewed Apple and Darwin declarations, flags and attribute masks
  were consistent with the successful arm64 paths and macOS 27.3 SDK headers.
  Untested error paths, power loss and lock behavior remain open.

## Findings for the Mac and Windows maintainers

### 1. Preserve uncertain enrollment before testing interruptions

[Initialization](../mac_witness/main.blood#L46-L69) attempts to dispose
of the key after an unsuccessful initial append. The [append operation](../mac_witness/store.blood#L77-L84)
can return failure after a short write, a full write followed by a failed
flush, or a failed size check. The signed record may already be on disk.
Deleting its key could leave a record that the witness can no longer use.
Conversely, returning the public identity can fail after persistence succeeds.

This is a source finding. It was not reproduced on the live credential.
Prioritize a Blood recovery path that preserves ambiguous state, distinguishes
activation from reply delivery, and reconciles the original identity before
cleanup or another enrollment. Test each boundary on a separate approved
fixture. Do not use the retained generation 1 store for destructive tests.

### 2. Separate possession of a key from permission to act

The [Apple provider](../mac_witness/apple.blood#L75-L162) checks the public
point on reopen. It requests device-only protection and private-key usage.
The [command handler](../mac_witness/main.blood#L71-L147) checks the ledger
and fixed lab inputs. It has no authenticated caller grant for mutation or
disposal. A public identity and a confirmation word cannot establish owner
authorization. The signed app has hardened runtime and no debugger entitlement.
App Sandbox is absent. An ad hoc caller returned no signature, but exit 47
combines several possible failures. The precise Apple error was not captured.

Review explicit group selection for create, lookup and delete. The current
app claims one group, but the code relies on defaults. A future entitlement
change could alter the default group or search scope. Check a separately
provisioned caller, lock and unlock, and the exact authorized caller under
the same conditions. Record sanitized failure categories. See Apple's
[access group rules](https://developer.apple.com/documentation/security/sharing-access-to-keychain-items-among-a-collection-of-apps)
and [private-key usage flag](https://developer.apple.com/documentation/security/secaccesscontrolcreateflags/privatekeyusage).

### 3. Local consistency cannot establish the latest decision

The [ledger](../mac_witness/store.blood#L23-L87) checks ownership, modes,
type, link count, ACLs and bounds. It locks the opened file and requests
a full flush. These checks cannot distinguish an older complete signed copy
from current history. The [Windows continuity control](ct50-windows-continuity.md)
also lost that distinction when both copies rewound. Preserve the original
[CT-46 failure](recovery-v3.10.md) as a negative control.

## Open contracts

| Contract | Evidence and next required proof |
| --- | --- |
| CT-46 · blocked | Local reads preserved the ledger. Interrupt actual promotion, package use, history writes and alert claims. Check each destination for duplicate effects and prove unaffected chats can continue. |
| CT-47 · blocked | A pending read held. Establish an independently current reference, scoped authorization for the exact predecessor and candidate, and recovery of the approved bytes after a lost reply. |
| CT-48 · partial | Separate Mac hardware and one caller comparison exist. Verify trusted enrollment, OS isolation, independent restore, partitions and exclusion of competing writers. |
| CT-49 · blocked | Missing state held locally. Test offline drafts, unaffected chats, revocation, reconnection and replacement with unresolved work. |
| CT-50 · partial | Standalone signing survived process exits. Mutual expiring enrollment, authorized races, two complete generations, lost replies and coordinated restore remain open. |
| CT-51 · unqualified | Protected key use supplies no independent record of the exact latest decision. Test hardware persistence, equal-generation substitution, reset and interrupted authority transfer separately. |
| CT-52 · blocked | Rehearse expiry, renewal, loss, upgrade and return of a revoked authority. Verify continuity or keep dependent work suspended. |

## Windows coordination and build provenance

The [observer source](../mac_observer/main.blood#L99-L161) matched the
recorded bounded source hash. Both sides agree on TRS50M01, the 194-character
public pin, 16-byte challenge, generation 1 frame, SHA-256 and P-256 DER
signature transport. Live interoperability remains pending. Verify the
[Windows executable hash](ct47-windows-hold.md#artifact-sha-256) on Windows.
Confirm the pin separately before starting the 60-second input deadline.
Expect `authenticated=1` **and** exit 0. Retain the recovery hold even on
success. Keep both persona keys in the original network-denied Windows Vault.

The observed development profile expires on 4 January 2027 at 19:20:19 UTC.
Before reuse, check validity, app identity, effective group and continuity
of the original public pin and ledger. A renewal must not silently reenroll.

No native Blood compiler was found on the Mac. The [upstream v0.0.21 release](https://github.com/anomalyco/blood/releases/tag/v0.0.21)
lists an Apple Silicon archive. Its tag resolved to
`37743b769c9addf5c6ed0357caede6d6e8979992`. The Windows record reports
`8cbab21a`, which did not resolve as an upstream commit during this review.
The identifiers may describe different things. Compare the Windows version
output, archive and executable hashes, acquisition source and release manifest
before claiming equivalent native builds. No compiler was installed or run.
