# Windows recovery boundaries at Wave 0, 7b

**Hold publication.** A receipt shows what a peer saw. It cannot tell a
restored sender whether it already acted. A fresh signature can describe
old history when both records return to the same earlier state.

Independent [T0.11](../../tasks.md#L426-L427) review of source and recorded
experiments, 2026-12-28. Line links refer to Home revision
`d086de70a03969a6fc7cf85fe4487587eb9c610b`. No reruns or real identities.
All [CT-44 through CT-52](../../tasks.md#L261-L331) remain open.
This review covers the Windows portion of 7b only.

## Provider and recovery decisions

[Windows x64 trials](ct47-windows-hold.md#original-failure-and-guarded-replay)
used Blood 0.0.21, an AppContainer worker and
[mls-kmp 1.7.0 via JNI](../../requirements.md#L2642).
The [private candidates](../../requirements.md#L2697-L2709) exposed an
extra extension and a proposal. Inspection alone gives no promotion rights.
[Rotation and proposals](../../tasks.md#L351-L372) still need exact-stage
approval, queue isolation and independent peer checks.

| Gate | Recorded boundary | Evidence required before release |
| --- | --- | --- |
| CT-44 | [TrialAuthority](../mls-kmp-170/worker/control.blood#L3-L12) uses synthetic fields. [Revocation](../mls-kmp-170/worker/journal.blood#L156-L159) returns 203. | Restart locked. Verify both Vault approvals, current grants, device, checkpoint and recipients at promotion and release, including calls without callbacks. |
| CT-45 | [Reply check](../mls-kmp-170/worker/receipt.blood#L66-L84) compares sender, epoch, content and tag. Wrong tag returns 153. | Persist exact intent and candidate per destination. Reconcile uncertain handoff, delayed or conflicting receipts and revoked peers. |
| CT-46 | [Restored input](recovery-v3.10.md) permitted a second publication. [Six holds](ct47-windows-hold.md#L40-L53) returned 208, including a legitimate first attempt. | Interrupt each actual effect, verify durable deduplication, test disk loss and check unaffected groups. |
| CT-47 | [Local reopen](../mls-kmp-170/worker/journal.blood#L130-L145) checks reply equality, group state and replay refusal. [Joint rewind](recovery-v3.11.md#results) matched stale signed state. | Independently establish the current predecessor and approved successor. Bind the exact protected candidate. Race both orders. Reads must never finalize reservations. |
| CT-48 | [Windows hardware query](recovery-v3.12.md#what-remains-unproved) returned `0x800710DF`. Hardware support is unresolved. | Qualify the packaged identity. Prove a separately enrolled owner device survives restore, partition and reconnect. |
| CT-49 | [Observer](ct47-windows-hold.md#separate-public-observer) bounded reply input at 60 seconds. Even exit 0 reports a hold. | Explain holds in the client. Preserve drafts and independent chats. Recheck authority on reconnect. |
| CT-50 | [Windows witness](recovery-v3.12.md#procedure-and-results) recorded two generations. Eight competing launches reserved once. Retry after exit 85 returned 42 with unchanged bytes. | Prove mutual approval, scoped enrollment and independent restart. Detect joint rewind without a scripted expectation. |
| CT-51 | No qualified hardware record or authority transfer. | Test equal-generation substitution, interrupted writes, reset and replacement. Exclude the former writer before advancing. |
| CT-52 | No continuity proof after loss, replacement or incompatible upgrades. | Preserve uncertain effects. Reconnect the former writer and prove exclusion. Require explicit D71 recovery when continuity is lost. |

## Witness maintenance

Build prefixes link to full SHA-256 records. All paths are lab-only.
No trusted enrollment, rotation or revocation lifecycle is qualified.

| Target and interface | Credential and restore boundary |
| --- | --- |
| Windows [2F354A00](recovery-v3.11.md), [TRS47V01](../continuity/signed.blood#L32-L39) | Disposable CNG P-256 key. One parent signs and verifies for the lifetime of the exercise. |
| Windows [6CE19091](recovery-v3.12.md#scope-and-measured-inputs), [TRS50V02](../witness/main.blood#L132-L160) | Fixed lab scope. Current-user DPAPI protects the [exported witness key](../witness/main.blood#L53-L97). Pin, ledger and key can rewind together. |
| Windows [67B71125](ct47-windows-hold.md#artifact-sha-256), [TRS50M01](../mac_observer/main.blood#L121-L139) | Public observer only. Operator supplies the expected generation. Separate from the worker and earlier [14AAC579](../mac_witness/README.md#evidence-and-limits) build. |
| [Apple Silicon trial](../mac_witness/apple.blood#L140-L153), TRS50M01 | Intended separate Keychain and Secure Enclave credential. Windows produced objects only. Native execution and restore independence remain unverified. Linux remains unqualified. |

Under [D91](../../AGENTS.md#L300-L305) and [D99](../../AGENTS.md#L353-L357),
repeat affected CT-46 through CT-52 [monthly and on advisories](../../requirements.md#L1641-L1645)
or changes to builds, storage, hardware, credentials, authority or formats.
Record exact hashes, scope, support and revocation status. Rehearse interrupted
upgrades, joint rollback and replacement. Suspend unsupported paths.
Never downgrade or reenroll on timeout.
