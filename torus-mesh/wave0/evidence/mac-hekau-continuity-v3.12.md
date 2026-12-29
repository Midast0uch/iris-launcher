# HEKAU (formerly Torus Mesh) · Mac continuity after the rename

**29 December 2026 UTC · v3.12 · Wave 0 · T0.2.7b · Recovery held**

No technical identity change was detected. The directory rename alone
requires no repeat of the [Stage E comparisons](mac-wave0-7b.md).
The joint rollback finding remains open under CT-47.

## Read-only inspection

The checkout was clean on `torus-wave0-mac` at
`4e67b3de32c52449521435abe696916e70a58c8f`. Only the Mac evidence report
changed since the Stage E source revision
`feb5118324a6e62c3ed6e7582452c3f684a9e5b7`. The Blood sources and
specification were unchanged.

The physical project root is `~/Hekau`. The former `~/Torus` path is a
compatibility symlink. The original working directory resolves to
`~/Hekau/Wave0-verified/Stage-C/live`. The witness opens
`torus-witness/ledger.bin` relative to its working directory. Both root
paths reached the same owner-only, single-link live file. The isolated
older copy remained a distinct file. Use the physical working directory
for future checks.

Strict code signature verification passed for the original restricted
TorusWitness executable with hardened runtime. The Apple Development
signing certificate, embedded profile and signed entitlements matched
the retained records. The profile included this Mac and was valid at
inspection through 2027-01-04 19:20:19 UTC. Recheck before reuse.
The bundle and signing identifier remained `org.torusmesh.wave0.witness.lab`.
The signed application retained exactly one Keychain group, the original
application identifier including its private team prefix. The profile
allowed that group. Account and device identifiers are omitted.

| Retained comparison | SHA-256 |
| --- | --- |
| Restricted executable | `91f5a83c6b40f072983582ead39b1492ddb32d1a5958e14f12a7a53ba767bafd` |
| Decoded public witness identity, 97 bytes | `0c2389068e4a4643f6074c6fbe77ba049a88a8236514cde0b63abbbab5641819` |
| Active generation 2 and its snapshot, 470 bytes | `a323113d9f1aa7dc814457b5df24df8e8a13eddaf12e1281028f300e2a54a074` |
| Original, retained and isolated generation 1, 324 bytes | `2b84269a78b3d40cda19e8390bcc09c6a6b782c7775087931c9e3c0477e82caf` |

All 49 baseline and Stage E manifest entries passed, along with both
final comparison evidence entries. The 324-byte and 397-byte snapshots
matched the live prefixes. The identity matched the retained public key
and ledger headers. The ledger magic remains `TRS50M01`. The signed
frame prefix remains `TRS50M01:lab:authority1:`, with chain values
`genesis`, `0>1:alpha:A` and `0>1:alpha:A/1>2:beta:B`.

The inspection did not launch the witness, access Keychain items, start
a challenge or exercise private signing. Current key usability and
restore behavior remain untested by this inspection.

## Apple hardware review

Stage E showed that a genuine witness can answer a fresh challenge using
an older valid decision. When both parties have stale records, they need
independent evidence of the latest accepted decision.

- [Secure Enclave keys](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave)
  protect signing operations. Apple describes internal anti-replay
  mechanisms and [counter lockboxes](https://support.apple.com/en-ca/guide/security/sec59b0b31ff/web).
  The reviewed public interfaces exposed no general facility for this
  standalone app to bind a recovery decision to an irreversible hardware counter.
- A separate [Data Protection Keychain](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains)
  record of the generation and decision digest could detect a restored
  application ledger if that record stays current. Apple documents
  [same-device restoration for ThisDeviceOnly items](https://developer.apple.com/documentation/security/restricting-keychain-item-accessibility).
  Device binding alone cannot establish that the record survived rollback.
- [App Attest verification](https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server)
  compares an assertion counter against a previously retained value.
  The counter tracks assertions. It does not identify the latest recovery
  decision. Standalone witness compatibility was not tested.
- [Managed Device Attestation](https://support.apple.com/en-euro/guide/security/sec8a37b4cb2/web)
  establishes device properties and attestation freshness. Those properties
  do not establish which HEKAU recovery decision is current.

For architecture review, distinguish restoring application files alone
from restoring every participating record together. Evaluate a separate
Keychain checkpoint for the first case. For the second, identify a record
of the latest accepted decision outside the shared restore boundary and
test that it remains independently verifiable. Keep recovery held if that
evidence is missing, stale, conflicting or unavailable.

These are research findings only. No mechanism was implemented or
approved. Preserve the existing technical identifiers and both persona
keys in the original Windows Vault. No advancement to 7c.
