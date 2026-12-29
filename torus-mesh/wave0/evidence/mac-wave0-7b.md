# Mac witness · Wave 0 · T0.2.7b

**29 December 2026 UTC · v3.12 · Recovery held.** Windows reported
authentication of an older generation when both sides used stale state.
The active Mac ledger remains at generation 2. Keep CT-46 through CT-52 open.

## Original trial · 28 December 2026 UTC

Base commit `382241eb26ddd21ed1ab9fda7aa6f05694871b62`.
The [handoff](../../MAC-HANDOFF.md) and [trial notes](../mac_witness/README.md)
describe the inputs. Both archives matched the supplied hashes. All 103
outer and 38 inner manifest entries passed. Four Blood sources matched the
Home tree byte for byte. All 33 supplied objects were arm64 Mach-O.
Neither the Blood source nor the specification changed in this trial.

## Native checks and packaging

One Apple Silicon Mac, macOS 27.3.1 build 26C91. Both links used the
same objects, minimum macOS 15.0, Security and CoreFoundation. Each
credential-free probe exited 0 with no witness directory. The first link
used SDK 14.2, whose declared maximum deployment target was 14.2.99.
Stage A installed Command Line Tools 27.3. SDK 27.3 lists 15.0 as a valid
target. Execution on macOS 15 itself remains untested.

| UTC or stage | Executable | SHA-256 |
| --- | --- | --- |
| 17:38:48 | Apple clang 15.0.0, SDK 14.2 | `ee38fe66ac6c185c09fe8a3bed85256cd575a726da03c4cc25ad0e9058c87fc2` |
| 18:38:52 | Apple clang 21.0.0, SDK 27.3 | `e4087ee237a81cb5e9d42dc10e7c09592ddd48ac8d5bf3b72fb6136ffedf5ae7` |
| B2 | Initial developer signature with debugger access | `95bf4905ec1d309729a6e7e76bab69585b82120cf150efc5160c83aa46a0d84c` |
| B2 | Restricted developer signature used in C | `91f5a83c6b40f072983582ead39b1492ddb32d1a5958e14f12a7a53ba767bafd` |

The [packaging template](../mac_witness/packaging/README.md) copied the
Stage A input unchanged in Xcode 27.3 (27C47). Signing initially exited
65 without a team. Free Personal Team signing succeeded. The restricted
build passed strict verification with hardened runtime and no debugger
entitlement. App Sandbox was absent. The app and team identifiers, signing
certificate and Mac matched the profile. The app claimed one exact
Keychain group within the profile prefix. The observed profile was valid
from 2026-12-28 19:20:19 through 2027-01-04 19:20:19 UTC. Recheck
authorization and continuity before reuse. Never silently replace the key.

## Stage C · local tests at 19:24–19:25 UTC

The Blood provider requested a permanent, device-only, non-synchronizing
Secure Enclave P-256 key through the Data Protection Keychain. Each command
ran in a fresh process. The restricted build enrolled once. The Stage A
control used the same Mac user and could inspect the public ledger.

| Test | Observed |
| --- | --- |
| Enrollment and ad hoc genesis read | Enrollment 0, 178 bytes. Ad hoc read 44. |
| First synthetic reservation | Exit 12, 251 bytes. Pending read 63, no reply or change. |
| First completion | Exit 10, 324 bytes. |
| Three fresh challenges | Restricted reads exited 0. Ad hoc reads exited 47 with no reply in all three cases. |
| Wrong identity and missing store | Exits 36 and 32 respectively. No replacement store. |
| Final restricted reopen | Exit 0. Finalized ledger unchanged across reads. |
| Local LibreSSL 3.3.6 | Four replies verified against the original public key. A changed challenge failed verification. |

Directory mode 0700, file mode 0600, one file link. Exit 47 combines
several possible signing failures. The underlying Apple error was not
observed. This comparison covers one ad hoc caller. Separate provisioned
callers, hostile same-user access, lock, reboot, restore, hardware
attestation and renewal remain unverified.

## Stage D · preparation only at 19:31 UTC

The retained 324-byte generation 1 record matched the live copy. The
public pin matched enrollment. Local verification passed for the start,
reservation and final signatures. No live Windows challenge, generation 2,
mutual enrollment, independent rollback proof or recovery effect occurred.

Use the [bounded Windows observer](ct47-windows-hold.md#separate-public-observer)
with TRS50M01, a separately trusted pin and expected generation 1. Coordinate
before starting its 60-second deadline. Even an authenticated match leaves
recovery held. Preserve the existing Mac record. Keep both persona keys in
the original network-denied Windows Vault. No live use or move to 7c.

## Stage D and E follow-up · 29 December 2026 UTC

Windows reported successful generation 1 authentication in Stage D
(observer exit 0, 46.994 seconds) and rejection of the earlier signature
against a fresh challenge. Recovery stayed held.

The original restricted Mac Blood witness advanced the synthetic ledger
once. The first reservation exited 12 at 397 bytes. The repeat exited 11
and the pending read exited 63 without a signature. Both left the bytes
unchanged. The deliberate interruption exited 85 at 470 bytes. Restart
recognized completion with exit 42 and no append. Independent local
verification passed for all five stored signatures and two fresh generation
2 replies across separate processes. This was a process interruption test.

Windows reported all five Stage E comparisons ran. It detected both
generation conflicts and held recovery throughout. In the joint stale-state
simulation, Windows authenticated generation 1 after previously verifying
generation 2. The Mac used an isolated older copy with the original witness.
The active ledger stayed at generation 2. Windows results are operator
reports. The Mac did not independently inspect Windows logs.

A fresh response proves the witness answered the challenge. When both
sides rely on older records, that response cannot establish the latest
generation. Independent evidence of the latest accepted state remains
necessary. CT-47 remains open. Stay at T0.2.7b with recovery held.

### Mac integrity check after the comparisons

Three isolated reads passed the before and after checks. The final check
matched all seven baseline entries and both original Stage E manifests
(15 evidence entries and 27 private entries). Direct byte comparisons passed.

| Records | Bytes | SHA-256 |
| --- | ---: | --- |
| Original generation 1, Stage E generation 1 and isolated copy | 324 | `2b84269a78b3d40cda19e8390bcc09c6a6b782c7775087931c9e3c0477e82caf` |
| Active generation 2 and Stage E generation 2 | 470 | `a323113d9f1aa7dc814457b5df24df8e8a13eddaf12e1281028f300e2a54a074` |

Both the 324-byte and 397-byte snapshots match the active ledger prefixes.
The five files in the table have distinct file identities. The isolated
copy remains owner-only with one link and no symlinks in its path.
No ledger or credential change was needed for the comparison or final check.
