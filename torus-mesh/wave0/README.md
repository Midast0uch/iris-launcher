# HEKAU Wave 0 sources · v3.13

These Blood packages are the canonical source for disposable proofs.
Run only the case in the approved task. Some older cases invoke Windows
Hello, change temporary ACLs or require isolated test stores. They are
historical controls and never run as part of the Home application.

| Folder | Role |
| --- | --- |
| [mac_checkpoint](mac_checkpoint/) | Separate disposable Keychain comparison. No joint restore credit |
| [owner_checkpoint](owner_checkpoint/) and [Mac evidence](evidence/owner-checkpoint-v3.12/) | Historical receipt reconstruction |
| [owner_commit_lab](owner_commit_lab/) | Cross-platform receipt comparison and prospective Windows control |
| [acceptance_lab](acceptance_lab/) | Delayed decisions and ordering under a local lock |
| [destination_lab](destination_lab/) and [physical_destination](physical_destination/) | Lost replies, duplicate suppression and stale observations |
| [authorization_lab](authorization_lab/) | Historical acceptance, current grants and the restored-policy failure |
| [policy_lab](policy_lab/) | CT-54 separate revocation comparison, joint rollback and repeated effect controls |
| [acceptance_order](acceptance_order/) | CT-54 local acceptance order, lost replies, mixed approvals and disclosure after revocation |
| [restart_lab](restart_lab/) | CT-54 Windows cold readers, signed pending record, historical receipt and earlier matching histories |
| [terminal_lab](terminal_lab/) | CT-54 acceptance and refusal in both orders, interrupted replies and delayed submissions |
| [mac_terminal](mac_terminal/) | [Nine Windows and Apple Silicon outcomes agree](evidence/mac-terminal-v3.13.md). Historical interoperability only |
| [transfer_lab](transfer_lab/) | CT-51 and CT-55 local transfer. Restoring the earlier record let the former writer act again |
| [coverage_lab](coverage_lab/) | CT-51 and CT-55 Windows comparison. Both writers check the coordinator and both destinations. Joint restore remains unresolved |
| [freshness](freshness/) | Historical file comparison and writer race |
| [witness](witness/) | [v3.12 Windows control](evidence/recovery-v3.12.md), [separate stores](evidence/ct50-windows-repeat.md), [signed checkpoint comparison](evidence/ct50-windows-continuity.md) and [replayed replies](evidence/ct50-windows-replay.md) |
| [continuity](continuity/) | [v3.11 signed recovery trial](evidence/recovery-v3.11.md) with fresh reader processes |
| [proof](proof/) | Windows launcher, isolated Vault and host boundary tests |
| [mls-kmp-170/worker](mls-kmp-170/worker/) | JNI inspection, receipts, [Windows recovery hold](evidence/ct47-windows-hold.md), [decision matching](evidence/ct47-windows-binding.md) and [exact candidate comparison](evidence/ct47-windows-candidate.md) |
| [mac_observer](mac_observer/) | Windows public challenge verifier. A lab match grants no release authority. |
| [mac_witness](mac_witness/) | Apple Silicon trial. See the [Mac handoff](../MAC-HANDOFF.md) for the original paired build. |
| [bc-187/worker](bc-187/worker/) | Bouncy Castle comparison |
| [up-probe](up-probe/) | Upstream Wire comparison and restart experiments |
| [wire-probe](wire-probe/) | Earlier Wire proofs, including archive7a and native/source snapshots |
| [provider](provider/) and [callbacks](callbacks/) | Earlier signing and binding trials |
| [reference](reference/) | Historical compatibility control using the installed Python C API. Exclude from runtime and independent builds. |

## Windows recovery at 7b

The [Windows recovery review](evidence/windows-boundaries.md) describes the
earlier evidence. Follow the individual build records for later trials.

- [Stage E on Windows and Mac](evidence/ct47-stage-e.md) compares five
  signed replies and explains why recovery stays held when both records are old.
- [Writer contention](evidence/ct47-windows-contention.md) and
  [interrupted storage](evidence/ct46-windows-storage.md) cover unavailable
  files, incomplete records and competing processes.
- [Locked recovery](evidence/ct44-windows-locked.md) and
  [receipt handling](evidence/ct45-windows-receipts.md) distinguish
  inspection, a peer's possession of a frame and permission to release it.
- [Closed-process restart](evidence/ct38-windows-restart.md) checks two
  synthetic participants across repeated launches on one PC. The
  [Windows role and reboot comparison](evidence/ct38-role.md) verified
  persistence after restart. Cold lock, fresh authorization, new traffic
  and independent device checks remain open.

## Build inputs

Keep external inputs separate. Several Windows fixtures use absolute paths
on D: to restrict loading. The proof launcher depends on the previously
verified native import libraries, plus wally and nghttp2 DLLs. The current
worker requires the pinned JVM and four JARs. See [provider pins](../requirements.md#t027b-v39-windows-blood-jni-results-and-stop)
and the [v3.10 recovery record](evidence/recovery-v3.10.md) before building.
Stage only source copies from Home in the approved disposable build directory.
Verify hashes against this tree before each run. Never edit a staged copy.

The standalone experiment uses Blood 0.0.21 on Windows x64. Build the
`proof` and `mls-kmp-170/worker` packages separately with `blood build -o`
and their respective output paths in the test record. No Home or Voice
process, account, source directory or backend is needed by those packages.
They do not establish platform qualification or a clean production release.
Keep public vector attribution with the corresponding provider trials.
