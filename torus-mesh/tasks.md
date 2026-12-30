# HEKAU tasks · Torus Core — people first

For requirements.md v3.13 and design.md v3.13. Follow the [maintenance guide](AGENTS.md)
for every change. A wave ends on real program evidence. Changes to the IRIS
answer path also run the measured loop in IRIS Voice’s AGENTS.md §6.
D45 and REQ-28 apply to every checkbox, including disposable proofs, tests, UI,
server work and the side track. Write all new Torus code in Blood. Verify host
interfaces before relying on them. Keep existing IRIS regression tests intact.

`[owner]` marks a step that needs the owner's yes or hands.

## Improving the current task

D46 applies while doing each task, before declaring it done. Trace the real path
from the person’s action to the result. Look for unnecessary steps, failure modes,
privacy leaks, duplicate work and measured delays. A checklist is a minimum outcome.

| Finding | Action |
|---|---|
| A missing capability or a better implementation directly serves the current requirement within the task’s bounds | Build it now without waiting for a separate request. Replace any weaker path and verify the result. |
| A useful idea belongs to a later wave or needs more evidence | Add it beside the relevant task with the user benefit, evidence so far and the smallest test that could settle it. Continue independent work. |
| A change alters a locked decision, public contract, trust boundary, cost commitment or approval requirement | Show the owner the trade-off and recommendation before making that change. Keep explicit approval gates. |
| A failure breaks a required gate | Keep the gate open. Follow its stop rule and report the evidence. |

Use the same input before and after. Record the task ID, build revision, observed
problem, change, result and remaining risk with the existing verification evidence.
Use a failure reproduction for correctness, measured values for performance, or
steps and errors for usability. Preserve the original acceptance tests and limits.
Update the affected spec text when the implementation changes a documented detail.
No quota for extra features. Stop when the task and its checks are complete.

For example, if testing the offline queue shows people repeatedly pressing Send,
use the approved message state to show that the message is waiting for a relay.
Check that a reconnect delivers it once without another press.
If a reconnect shows the same message twice, fix it during chat work
and replay the same delivery. If that repair needs a new wire format, bring the
compatibility decision to the owner first.

### End of each wave and side track (REQ-40)

Answer these questions against the actual build before closing the wave.

1. Can the person complete the task with fewer steps?
2. Can the same workload use fewer resources?
3. Can we expose less information?
4. Can we recover from more failures without losing work?
5. Can we remove an unnecessary dependency?
6. Can another approved IRIS feature reuse this capability safely?

Record findings with the existing task evidence, including unchanged results
where appropriate. Apply the decision table above. A deferred opportunity needs
a destination task and a way to test it. Do not delay a passed gate for ideas
outside its scope.

## Timeline and why this order

Three rules set the order:

1. **One-way doors first.** What cannot change after a friend joins is settled before
   the first friend: both account identities, device grants, the record format, the invite link, the backup
   format, the way updates are signed, the licence.
2. **No person before protection.** Safe windows, backend login, updates and restore are
   gates, not later improvements.
3. **Each layer is used by the next.** Chat carries invites, app offers and call set-up;
   the direct link carries apps, files and calls.

| Layer | Waves | What it gives | Who can use IRIS after it |
|---|---|---|---|
| Ground: proof, keys, mesh program | 0-1 | Nothing to see yet | The owner's two PCs |
| People: chat, groups, safety | 2-3 | A private messenger | People the owner knows |
| Habit: files, voice notes, IRIS in chats, feed | 4-5 | A reason to open it daily | The same people |
| Makers: direct link, apps, voice | 6 | Friends host apps for friends | The same people, as makers |
| Income: membership, lock | 7 | The network pays for itself | Open beta |
| Public: profiles, store | 8 | The app store goal | Everyone |
| Together: agents, code, memory | 9 | IRIS works with IRIS | Everyone |

At each provider change repeat D60–D106 and CT-31 through CT-55. Keep
unverified builds disabled. Windows is the first proof platform. Qualify
Linux x86-64 and Apple Silicon macOS separately with native builds and
cross-platform peers. Verify every additional CPU target independently.
At each wave boundary check the actual source and dependency inventory against
REQ-28. Apply REQ-39 to each new dependency and workload. Run CT-17 and CT-26
on packaged builds. Record limits before verification and repeat the appropriate
compatibility, abuse and permission checks for every new input surface.

## Wave 0 — The proof (R0). No product code

**DONE =** The owner has seen the REQ-25 results from two real PCs, including
successful independent Vault, isolation, verification, identity continuity, signing and
two-way chat through Blood. Mark every case, including failures, explicitly.
Resolve any mandatory failure before Wave 1. Record later-feature limits with
their owning task. No unrun case counts as a pass.
**NOT THIS =** production screens, `mesh.v1`, a permanent key ring or reusable product code.

- [x] T0.1 Initial inventory. Ask before additional downloads or installations.
  Owner approved the Wire 12 baseline and the separate v3.5 upstream trial
  on D: with its locked inputs. Preserve the original binary, store and system
  toolchains. Keep checkouts, locked build inputs and artifacts on D:.
  The owner approved OpenMLS dependencies for v3.6 and Bouncy Castle for
  v3.7 on D:. Record the exact trial dependencies. Keep both account keys
  inside the main Vault. No account secrets enter the trials.
  Keep the unmodified interoperability client and build dependencies test-only.
  - Inventory observed on the first PC: Blood 0.0.21 (`8cbab21a`), Clang and
    LLD 23.1.7 under `D:\IRIS\llvm\bin`, MSVC 14.50.35717, Windows SDK
    10.0.26100.0, Rust and Cargo 1.93.0, CMake 4.3.3, Python 3.14.4 and Git 2.47.1.
  - Historical v3.2 builds used a disposable Rust 1.100.1 and MDK v0.24.0.
    Cleanup removed the previous source and tool caches. For Wire, reuse
    the same portable Rust 1.100.1 and Strawberry Perl folders restored on D:.
    This inventory does not imply provider availability or adoption.
- [ ] T0.2 (REQ-25, REQ-31, REQ-32, REQ-39, REQ-41, OQ-9, OQ-21 through OQ-24)
  Use disposable data on one Windows PC. Record each CT-18 subcase separately.
  Steps 1–11 precede T0.3. All proof source is Blood.
  **Progress (2026-12-26).** Steps 1–3 passed on disposable fixtures. For
  step 4 the authorized temporary Blood helper and isolated Vault demonstrated
  approval, replay rejection, Windows cancellation and explicit Vault refusal.
  A missing credential returned cancellation. The Vault denied the request.
  A separate standard user without Hello proved absence on the same PC.
  Account and profile cleanup verified. Steps 4–6 passed for disposable cases.
  MDK failed the v3.2 boundary at step 7. That route is retired. Prior
  callback and NIP-44 cases are historical only. Wire passed step 7a.
  In v3.4, 7b stopped at D57. Same-ID Basic rotation retained the old key.
  In v3.5 the pinned candidate passed local rotation and recovery controls.
  In v3.6 four Windows runs reproduced a missing recipient check on Welcome.
  In v3.7 Blood saw the changed extension on the recipient through Bouncy
  Castle. The public API lacks a verified complete restart path.
  In v3.8 Wire resumed a disposable group after all test processes exited.
  Recipient context inspection and pending commit recovery still block 7b.
  In v3.9 the same mls-kmp build distinguished both Welcome and commit
  cases and recovered a single-member pending frame after process exit.
  The independent policy and durable operation checks remain open.
  In v3.10 the Home repository owns Torus under D84. The Windows controls
  reproduced self-echo promotion, blocked the echo on a restricted restore
  and verified a separate encrypted peer acknowledgment. Reconcile the
  entire transition under one writer before granting recovery credit.
  In v3.11 D85–D91 require an independent current decision before
  recovery can release effects. A responsive witness can itself be stale.
  Keep the [file experiment](wave0/freshness/README.md) as a control.
  In v3.12 D92–D99 require a standalone Blood witness, one writer and
  explicit transfer. A single PC cannot qualify an independent device.
  In v3.13 D100–D106 require a continuously participating owner authority
  and separate proof of current permission at the destination. See the
  [owner checkpoint contracts](design.md#owner-checkpoints).
  Keep Wire and OpenMLS as tracked alternatives. Build missing interfaces in Blood only where
  supported provider operations suffice. Never recreate MLS or cryptography.
  Separate a worker restart, termination of every Torus process,
  an OS reboot and replacement of the device. Keep 7b closed
  until the recipient can verify the exact state it accepts and recover
  safely. No provider adoption, chat release
  or further Hello ceremony follows from this approval.
  Independent trusted confirmation, dual enrollment and chat remain open.
  Recheck the actual provider and account paths before crediting isolation.
  See requirements.md “Wave 0 evidence”.
  1. Launch Vault alone without an IRIS dependency. Exercise locked startup,
     clean exit and locked restart. No identity creation.
  2. Exercise a real private child channel, permitted operation, unrelated caller,
     denied request, wrong account, replay, malformed input, stale reply and EOF.
  3. Prove OS isolation. Verify Vault network denial and Mesh file and process
     restrictions with positive controls. Inspect handles and test same-user denial.
  4. On the target OS verify approval, refusal, cancellation, absence and replay
     with disposable material. Coordinate interactive verification with the owner.
  5. Rehearse CT-19 with synthetic identities and isolated store copies. Verify
     missing and wrong words, seed-only, interrupted setup and local recovery.
  6. Call external crypto providers from Blood. Verify actual provider, key
     confinement and no unrestricted operations before connecting MLS.
  7. **Provider and device admission, in order.**
     - [x] 7a Pin Wire Core Crypto v12.0.0, fork, ABI, dependencies and licence.
       Verify Windows x64 loading from Blood without a JVM, handwritten foreign
       adapter, vendor account or public network. Reopen a keyed test database.
       Exercise provider shutdown, concurrent callbacks, refusal and cancellation.
     - [ ] 7b CT-7, CT-28 and CT-30 through CT-55. Use synthetic identities exclusively.
       - [x] Exercise local pairing in isolated stores. Record the failed
         same-transaction retry and successful D56 control.
       - [x] Run separate network-denied endpoints with serialized data.
         Verify sender, roster, history, fresh challenges, substitution,
         wrong response, replay and normal teardown on PC 1.
       - [x] Exercise mismatch refusal and matching screens locally. Bind one
         disposable Hello assertion to synthetic pairing and both Vault signatures.
       - [ ] Verify independent trusted displays and request binding. Consume
         failed attempts. Test expiry, interruption, lock and crash cleanup.
       - [ ] Verify both Vault signatures, exact device and administrator scope.
         Inspect IPC and logs. Deny partial approval or changed authority.
       - [x] D60. Pin Wire a15c7935d473d0356d56be75c10fc620ff467bc3
         separately. Check lock, license, fork, ABI, build metadata and DLL
         hash. Repeat 7a in a separate directory with disposable stores.
         Never relax the original version check or open existing stores.
       - [x] CT-31, D57–D58. Repeat the unchanged check_rotation assertion
         under the candidate's separate version and ABI checks. Verify the
         intended key and unchanged unrelated chats, then both peers after
         process restart. Exercise a real history client in an isolated store.
       - [x] CT-33, D61 fixture build only. Pin the OpenMLS interoperability client at
         014d4408f679baa2dc34d0ab13e1fba33b8488b6 and the protocol at
         2034fe72e0c805a683ba76165660c834f2a8142a. Verify locked inputs
         and build offline. Confine the fixture to isolated local test use.
         Disable message tracing. Use only synthetic data and no Vault path.
       - [x] Reproduce the four standalone proposal refusals and compare
         ordinary and changed group contexts on disposable Windows fixtures.
         See requirements.md “T0.2.7b v3.6 Windows trial and stop”.
       - [ ] **Blocked, AC18.** Require recipient-side authenticated inspection
         of every Welcome and inline change before acceptance. Re-run the
         paired context cases. A sender's GroupInfo alone is insufficient.
       - [x] Windows fixture only. Exit both workers and launcher, reopen
         epoch 2, drain the saved pair before fresh traffic, verify the
         bounded receipt on another launch and refuse locked or existing
         stores without changing the five files. See v3.8 Windows evidence.
       - [ ] CT-38, D67 and D68. Keep the earlier live-pipe test as a baseline.
         Prove a separate clean start after both workers and launcher exit.
         No process may retain a key or live handle between the two runs.
         Use isolated disposable stores and independent random local storage
         keys. No account, chat or recovery secret doubles as a database key.
         Verify prior membership, epoch, identities and operational continuity
         through fresh authenticated traffic in both directions after reopen.
         Distinguish storage feasibility from secure authorization to unlock.
       - [x] [Windows journal role and post-reboot comparison](wave0/evidence/ct38-role.md).
         The staged worker refused a different AppContainer role. Both
         builds reopened the saved rounds after a verified Windows restart.
         No fresh unlock, caller authentication or new traffic was tested.
       - [ ] Deny the wrong device, user, process, missing protection and
         stale unlock. Start locked. Close handles and clear accessible key
         material on lock. Qualify native protection separately for each target.
       - [ ] [owner] Observe cold locked startup through an authorized
         reboot, fresh unlock and continuing traffic. A post-login read
         alone cannot demonstrate these requirements.
       - [ ] CT-39, D69. Interrupt around package use, transaction commit,
         dispatch and acknowledgement. Test disk full, competing writers,
         inconsistent checkpoints, a jointly rolled-back journal and store,
         corruption and stale backups. Verify freshness outside that rollback
         domain. Block ambiguous operations and preserve proven healthy groups.
       - [ ] CT-40, D70 and D71. Require inspection and durable continuity in the
         same provider. Record supported save, abort, reopen and migration
         interfaces. Prove removal of a lost device, new device credentials,
         both fresh account approvals and separate rejoin. Restore allowed
         history without cloning an active group or resurrecting old rights.
       - [x] Windows subset only. Match the verified source, repeat the
         JVM build, compare recipient extensions in two Welcome and two
         commit cases, recover a disposable exact frame after process exit.
         See requirements.md “v3.9 Windows Blood JNI results and stop”.
       - [ ] CT-41, D72 (REQ-41 AC35). The owner approved mls-kmp on D:.
         Pin source, JVM build, compiler, dependencies, runtime and loaded
         hashes. Record origin, licence, build flags and any failed upstream
         checks. Reject unexpected inputs. Use Blood JNI in an isolated
         network-denied worker without Vault access. Repeat AC27 controls.
       - [ ] CT-41, D73 (AC36). Run the ordinary and extra-capability
         Welcome and commit pairs. Inspect the exact authenticated candidate
         under one writer lock. Withhold output and rights. Reject wrong
         packages, stale policy, replacement state and double finalization.
         Interrupt promotion on both sides and verify one durable decision.
       - [x] [Windows journal restore](wave0/evidence/ct42-policy.md).
         Verify the two provider callbacks per restore and reject seven
         mismatched policy or trace controls. Disposable reader only.
       - [ ] CT-42, D74 (AC37). Start locked and reapply verified policy
         at every restore. Test omitted rules, wrong device, stale evidence,
         offline revocation, changed membership and history restrictions.
         Suspend affected groups until current authority is established.
       - [ ] CT-42, D75 (AC38). Restart with a staged local change and an
         empty proposal queue. Check the exact outbound bytes, package,
         audience, operation, dispatch state and receipts. Repeat with lost
         acknowledgements, delayed duplicates and competing commits across
         epochs. Never rebuild or resend uncertain work. Prove one effect.
       - [ ] CT-43, D76 (AC39). Require independent review and resolution
         of security findings, offline reproduction and independent peer
         tests in both directions. Include Blood boundaries and recovery.
       - [ ] CT-43, D77 (AC40). Track missing Wire and OpenMLS interfaces
         by revision and monitor supported releases. Rerun qualification
         before use. No automatic switch, shared live store or split proof.
       - [x] Windows process interruption subset. Reopen the recipient and
         verify its reply in a fresh sender copy. Interrupt both sides of
         decision publication. Confirm no second decision on normal reopen.
       - [ ] **Stopped at CT-46.** The [older snapshot](wave0/evidence/recovery-v3.10.md)
         allowed a second decision. Reconcile an independent current record
         before permitting any recovery effect. Deny missing proof. Recheck
         both the older snapshot and the genuine pre-publication crash.
       - [ ] CT-44, D78 and D79 (REQ-41 AC41–42). Open locked with a restrictive
         provider policy. Verify both Vault approvals, identities, scoped
         grants, time, recipients, device, exact checkpoint and fresh authority.
         Recheck at promotion and release. Exercise revocation during restart,
         expired unlock, lost policy, wrong device, mixed grants, offline
         uncertainty and direct calls that bypass a provider callback.
       - [ ] CT-45, D80 and D81 (AC43–44). Persist exact pending outputs with the
         operation, original and candidate state, package and destination.
         Interrupt before and after possible handoff and receipt. Keep echoes
         out of the provider. Verify an eligible peer acknowledgment against
         a private candidate. Reject a wrong peer, epoch, operation, bytes,
         receipt type and replay. Test late and conflicting evidence.
       - [ ] CT-46, D82 and D83 (AC45–46). Force exit on either side of durable
         promotion. Reopen twice. Deduplicate each effect by stable identity.
         Hold uncertain work without retry. Verify independent groups remain
         usable and shared corruption suspends all dependent groups. Include
         disk failure, concurrent writers, stale backup and uncertain freshness.
       - [x] [Windows CT-47 control](wave0/evidence/recovery-v3.11.md).
         Two runs of eight readers distinguished a reserved operation
         from a lost final decision while the parent stayed current.
         Joint rewind matched a stale signed reply. No gate credit.
       - [x] [Joint application file comparison](wave0/joint_guard/README.md).
         Windows compared both CT-46 publications. The Mac restored its
         separate projection. A stale local copy hid the Mac change until
         refreshed. A cold mismatch proved no continuity. No full device,
         independent witness or recovery credit.
       - [ ] CT-47, D85 (AC47). Reproduce the CT-46 pair with identical
         restored files. Authenticate an enrolled witness beyond the restore
         boundary. Test stale complete state, joint rollback, replay and
         a responsive witness that lost its latest generation.
       - [ ] CT-47, D86 (AC48). Require a scoped Vault authorization for the
         exact successor and expected predecessor. Race competing writers in
         both orders. Lose the response and verify a single recorded outcome.
       - [ ] CT-47, D87 (AC49). Recover the original protected candidate.
         Interrupt every claim and effect. Refuse missing bytes, conflicts,
         changed grants and recovery attempts to complete a reservation.
       - [ ] CT-48, D88 (AC50). Qualify hardware separately on Windows,
         macOS and Linux under the packaged identity. Record permissions,
         limits, substitution, interrupted writes, reset and replacement.
         Keep unsupported targets disabled. Obtain approval before changes.
       - [ ] CT-48, D89 (AC51). Verify an independent owner device with a
         distinct scoped credential. Inspect opaque traffic. Partition,
         reconnect and race devices. Exclude competing authorized successors.
       - [ ] CT-49, D90 (AC52). Exercise verified and uncertain offline
         starts. Preserve drafts and independent chats. Explain each hold.
         Reconcile on reconnect without repeating an uncertain effect.
       - [ ] CT-49, D91 (AC53). Rehearse upgrade, revocation, rotation,
         loss and replacement. Prove continuity and exclusion of the old
         writer. Require D71 recovery if continuity cannot be verified.
       - [x] [Windows CT-50 subset](wave0/evidence/recovery-v3.12.md).
         Two signed completions, eight reservation attempts and a forced
         exit after flush. Retry returned the existing result. Joint
         rollback remains a scripted hold. No independent device credit.
       - [ ] CT-50, D92 (AC54). Build and launch the standalone Blood
         witness with a separate store. Restart each side independently.
         Inspect all exchanged fields and prove denied access to both keys.
       - [ ] CT-50, D93 (AC55). Pair with trusted confirmation at both ends.
         Verify scoped credentials, enrollment version and initial decision.
         Refuse replay, wrong scope, wrong device and unapproved requests.
       - [ ] CT-50, D94 (AC56). Complete two generations. Race both orders,
         lose the final reply and restart. Require one authorized successor,
         stable retries and refusal of a signed older complete decision.
       - [ ] CT-51, D95 (AC57). Probe each packaged platform read-only.
         Require approval before provisioning. Keep unqualified paths off.
       - [ ] CT-51, D96 (AC58). Substitute a different checkpoint at equal
         generation. Test power loss, throttling, clear and replacement.
         Compare actual retained hardware evidence with the authorized bytes.
       - [x] [Local transfer control](wave0/transfer_lab/README.md).
         Windows interrupted all four phases and challenged the former
         writer before the successor acted. Rewinding the continuing record
         restored the old writer's ability to act. In six pairs of local
         stores, a destination that missed the cutoff still accepted the
         delayed action. CT-51 and CT-55 stay open.
       - [x] [Windows destination coverage](wave0/coverage_lab/README.md).
         Both writers now check the same three records in this local
         control. Restoring one destination no longer permitted a repeat.
         The [partial restore comparison](wave0/coverage_lab/restore.md)
         found a repeat after restoring the coordinator and the former
         writer's selected destination. The successor repeated after all
         three were restored. No independent transfer credit.
       - [ ] CT-51, D97 (AC59). Interrupt each transfer phase. Prove the
         prior writer is excluded before the successor can advance. Partition
         and reconnect both paths. Never switch authority on timeout.
       - [ ] CT-52, D98 (AC60). Test single-device limitations, offline
         drafts, lost witnesses, revocation and replacement with outstanding
         claims. Explain each hold and follow D71 if continuity is lost.
       - [ ] CT-52, D99 (AC61). Repeat joint rollback and compatibility
         checks on changes and during maintenance. Keep per-platform
         evidence, limitations and recovery procedures current.
       - [x] Historical controls only. Compare [both receipts](wave0/owner_commit_lab/README.md)
         and retain the [stale signed match](wave0/evidence/ct47-stage-e.md),
         [lost reply](wave0/physical_destination/README.md) and
         [revived grant](wave0/authorization_lab/README.md) cases.
       - [ ] CT-53, D100–D101 (AC62–63). Inventory authority and restore
         boundaries. Prove the exact current record survives the claimed
         restore. Rewind every copy as the required negative comparison.
       - [ ] CT-54, D102–D103 (AC64–65). Trace each protected update and
         destination claim through one writer. Interrupt every durable
         step. Reconcile by read only and count actual acceptances.
       - [x] [Windows restart control](wave0/restart_lab/README.md).
         Two cold readers held the same pending result before and after
         acceptance. Signed histories agreed even after a joint rewind.
         This verifies local behavior only. Independent custody stays open.
       - [x] [Local acceptance and closure](wave0/terminal_lab/README.md).
         One or zero acceptances survived a lost reply. Missing terminal
         evidence held both readers. Former independent writers remain untested.
       - [x] [Mac terminal reader](wave0/evidence/mac-terminal-v3.13.md).
         All nine reported native exits match the retained Windows results.
         No independent custody, current authority or writer exclusion credit.
       - [x] [Windows retained order comparison](wave0/acceptor_lab/README.md).
         Across 24 restored client sets the surviving order suppressed
         every repeat. Rewinding the order allowed repeats. A consistent
         replacement at the same position remained indistinguishable
         under its own binding. No independent custody credit.
       - [x] [Paired historical outcome comparison](wave0/terminal_lab/paired.md).
         The Mac retained both outcomes while Windows restored the matching
         pending copies. Windows distinguished the signed outcomes with
         matching local references. No live authority or writer exclusion.
       - [ ] CT-54, D103 (AC65). Run the [restart cases](design.md#restart-evidence)
         across an independent restore boundary with every writer participating.
         Start with identical older inputs. Compare a surviving receipt, pending
         claim, missing or conflicting evidence and a current continuing
         history. Stop between acceptance and receipt persistence. Require
         independent protection before the effect or in the same commit.
       - [x] [Windows permission control](wave0/policy_lab/README.md).
         A retained revocation blocked the old approval. Jointly restored
         permissions and jointly restored effect records remain failures.
       - [x] [Windows ordering and disclosure controls](wave0/acceptance_order/README.md).
         The observed denial bytes matched for present and absent events.
         Restoring the entire order allowed a repeat. No remote credit.
       - [x] [Windows withdrawal during a queued operation](wave0/terminal_lab/permission.md).
         A surviving issuer refused proposals and effects after its local
         order and policy were restored. The signed claim blocked a second
         issuer. No credit for a lost issuer plus missing records.
       - [x] [Windows history comparison](wave0/history_lab/README.md).
         A live withdrawal survived a visibility file rewind. A separate
         cold caller withheld both answers. The same Windows identity
         could still distinguish the synthetic orders by file length.
       - [ ] CT-54, D104 (AC66). Test identical restored inputs against
         separate permission records. Race both orders. Repeat at the
         actual destination across independent restore and process loss.
         Compare committed positions, count effects outside the restored
         set and test both mixed approval and decision pairs. Revoke history
         access between lookup and reply. Compare caller-visible denials
         for present and absent events, including notifications and timing.
       - [x] [Windows two-scope comparison](wave0/acceptor_lab/scopes.md).
         Missing or busy writer, grant or store records held dependent
         work. Independent work completed once and the pending claim
         and both drafts survived. Local file controls only.
       - [ ] CT-55, D105–D106 (AC67–68). Prove exclusive transfer, loss
         handling, return of a retired writer and upgrade continuity.
         Record each qualified target and each unsupported restore case.
       - [ ] D64. Trace one authorized writer from request to durable outcome.
         Keep policy, rights, operation records and release decisions in Blood.
         Keep MLS transitions inside established external implementations.
         Give each provider its own isolated process and expendable store.
       - [x] Windows inspection control. Blood called Bouncy Castle 1.87 via JNI.
         Two public vectors and four local cases passed in four fresh processes.
         See requirements.md “T0.2.7b v3.7 Windows trial and stop”.
       - [ ] **Blocked, AC24–27.** Demonstrate a supported way to inspect
         the authenticated actor and changes, finalize the exact stage and
         reopen the complete group after interruption. GroupInfo alone
         cannot recover an active participant. No provider selection.
       - [ ] CT-37, D66. Compare the pinned Wire baseline with supported
         OpenMLS interfaces and the Bouncy Castle Java trial. Check published
         hashes, license, transitive dependencies and actual loaded artifacts.
         Call the JVM directly from Blood via JNI. No custom Java, Rust or C.
         Deny unapproved class paths, agents, network and Vault access.
         Check authenticated context, signer, pending state, transaction abort
         and supported encrypted restart before selecting a provider.
         Separate an independent test peer from a durable engine candidate.
       - [ ] CT-36, D65. Replay the two Welcome and two inline cases from
         v3.6. Compare every verified extension, sender, credential, proposal
         and resulting right with the approved operation. Reject a substituted
         GroupInfo, wrong stage, changed store or epoch, stale approval and
         duplicate use. Apply exactly the verified stage once or abort.
       - [ ] Interrupt before and after one-time KeyPackage consumption,
         staging, acceptance and durable write. Reopen cold. Verify package
         disposition, no reuse, pending approvals and zero unintended output.
         Quarantine ambiguous state. Exercise replenishment independently.
       - [ ] CT-37. Test both directions with an independent implementation.
         Record platform, revision, isolation and evidence per operation.
         Re-run after upgrades, migrations and at each maintenance review.
       - [ ] Start from proven clean stores with one writer. Generate genuine
         Add, Remove, Update and external proposals. Reject standalone and
         mixed outcomes atomically. Keep deferred ciphertext outside Wire.
         Verify after restart. Exercise inline changes separately, including
         group extensions, history and a valid control. Suspend on uncertainty.
       - [ ] CT-31 stop. Prove queued changes cannot enter rotation before
         authorization. The commit operation can clear a pending commit and
         sign queued changes. Never use it to inspect production state.
         Test stale senders, substitution, mixed approvals and unexpected Welcome.
       - [ ] CT-34, D62. Correlate the Blood journal with the store-wide
         checkpoint. Rehearse on consistent disposable copies without network
         or signing authority. Never treat a clean rehearsal as live approval.
         Interrupt before and after dispatch, local commit and acknowledgement.
         Reconcile ambiguous delivery before retry. Reject stale copies, duplicate
         commits and restored authority. Preserve independent healthy chats.
       - [ ] CT-35, D63. Inspect actual exports and verify capability on each
         OS and CPU. Prove native callback ABI, protected storage, local approval,
         process isolation, network denial, restart and mixed-platform exchange.
         Keep unsupported targets explicit. Never carry Windows credit across.
       - [x] CT-32 local control. Confirm exclusion, defer later ciphertext
         without plaintext, restart the survivor and pair a fresh third ID
         separately. Verify the original room still excludes both devices.
       - [ ] CT-32, D59. Suspend a lost or compromised device. Have a
         surviving authorized member remove it. Confirm exclusion before
         independent pairing and admission with fresh credentials. Track
         every group through outages, crashes, offline peers and replay.
         Keep groups without an authorized survivor suspended.
       - [ ] Repeat provider controls on disposable migration copies.
         Account for pending operations, inventory every change and prove
         recovery without resurrecting revoked grants. Block 7c until all
         required 7b results pass and remaining risks are recorded.
     - [ ] 7c Exchange serialized KeyPackages across separate processes. Restart
       between publication and Welcome. Verify correct and wrong key behavior.
  8. Exchange encrypted messages locally through an existing relay between two
     independent pairs. Measure startup, memory, timing and counts for REQ-39.
     Verify no required vendor service. Repeat at two and ten members.
  9. Run CT-20 and CT-29 with lost acknowledgements, competing commits, split
     relay views, lock with pending invites, disk exhaustion, terminal close,
     Vault failure and locked restart. Repeat OS isolation with real dependencies.
  10. Compare restricted IRIS and native client routes without product screens.
      Demonstrate a verified IRIS request and denial. Verify CT-27 before invites.
  11. Stop the disposable AI backend, unload its models and restart its view.
      Confirm authorized messaging, pending work and independent Quit behavior.
  **Stop at the first required failure** (design.md “If the proof fails”).
  Apply REQ-28 AC7 if integration needs new foreign-language code.
- [ ] T0.3 (step 12) `[owner]` Second PC on another home network: chat both ways; one PC off,
  then on; one relay blocked. Record end-to-end times and message counts.
  Replay with an extended outage, delayed acknowledgements and a restart.
- [ ] T0.4 (OQ-2) Test about 10 public relays for a week with a small scheduled probe:
  accepts actual Core envelopes, uptime, retention and size limits. Pick 4–6.
- [ ] T0.5 (OQ-11, D27) Link a second independently keyed device using both
  approvals. Turn off the main PC. Measure offline sending, renewal limits,
  stale status refusal and exclusion on removal. No full-key fallback.
- [ ] T0.6 (OQ-10) Round-trip Core application records inside MLS. Exercise
  duplicate, unknown, required and prior-version records under CT-23.
- [ ] T0.7 (REQ-21) Exercise authenticated attachment transfer with disposable
  content on three approved test hosts. Test tampering, host loss and revocation.
- [ ] T0.9 (OQ-14, D39) Verify scoped relay login and anonymous pass separation.
  Confirm ordinary delivery can proceed without online main account signing.
- [ ] T0.10 (OQ-20, REQ-34) Simulate a lost PC using disposable identities on
  a clean profile. Retain the original. Check each recovery input separately and
  together. Verify both account identities, fresh device keys and removal.
- [ ] T0.11 (REQ-41) Review trust, credential format, rotation, proposals, delivery and recovery
  independently before real identities. Record residual risks and owner decisions.
- [ ] T0.8 Add the REQ-25 evidence table under Open Questions in requirements.md,
  link the results from an MCM pin and show the owner. Keep unresolved cases visible.

- [x] T0.12a (D84, REQ-28 AC11) Place the authoritative specification,
  maintenance rules, guides and Blood proof sources under `torus-mesh/`
  in IRIS Home. Keep dependencies, private stores and binaries outside Git.
- [ ] T0.12b Verify clean independent builds and releases without Voice or
  Home services before Wave 1. Hosts use the same versioned client contract.
  Verify the distribution and repository boundaries under REQ-29.

## Wave 1 — Keys and the mesh program (R1)

**DONE =** Two independently started Vault and Mesh pairs exchange a message
through `mesh.v1`. Each local account secret stays in its Vault.
**NOT THIS =** iroh, files, device linking, empty slots.

- [ ] T1.1 (REQ-1) Blood Vault: phrase, NIP-06 accounts, ML-DSA-44 recovery profile and unchanged Dilithium seed.
  CT-7 against today's `biometric.py` values. Repeat CT-19 with the real setup
  path (REQ-32). Verify that legacy phrase entry cannot bypass the Vault.
  Confirm before switching an existing identity to the verified path.
  Check legacy import lengths. The installed mnemonic 0.21 validator accepts
  15, 18, 21 and 24 words as well as 12. Never truncate or replace an existing
  identity. Keep unsupported lengths local and setup pending under REQ-32.
- [ ] T1.2 (REQ-19, REQ-41) Torus Core in the restricted `iris-mesh/` Blood package.
  Implement D55–D106 and CT-30 through CT-55. Implement hello, open, dual admission, scoped actions, chat.send and chat.history.
  Exercise `vault.v1` and `mesh.v1` (CT-1).
- [ ] T1.3 (REQ-19 AC5) Vault supervises Mesh. Repeat CT-18 on the packaged pair.
  Verify both shutdown scopes. Keep existing backend supervisor tests green.
- [ ] T1.4 (REQ-20 AC3) Keep chat history in Mesh's encrypted store. Keep the
  store key in the protected key ring and fail closed if unavailable.
  Verify D67–D69 at unlock, restart and lock. Never auto-resume a session.
  Require D70–D106 before provider migration or replacement-device admission.
- [ ] T1.5 One-minute Blood test runner with two nodes and a local relay.
- [ ] T1.6 (REQ-28) `[owner]` Verify mirrors of Blood, packages, selected MLS
  binding and fork, external providers, iroh and build inputs. Build offline.
  Include the actual linked providers in the inventory. Repeat when pins change.
- [ ] T1.7 (REQ-19, REQ-20 AC8) Fix the one-way formats, each with a version number: record
  envelope (with a reserved `app` type), invite link, backup file. Include stable
  message IDs, required versus optional features and prior-version fixtures (REQ-36).

## Wave 2 — People (R1)

**DONE =** the spec's DONE line: invite, accept, private chat, and a message to a PC that
was off, on two home networks, in the real app.
**NOT THIS =** feed, files, `@person`, IRIS reading anything, sample contacts.

- [ ] T2.1 `[owner]` Mockup of People, a chat, Inbox and the invite screen. Approve
  before T2.4.
- [ ] T2.2 (REQ-7, REQ-35) Invites and contacts in `iris-mesh`. CT-8. Verify
  blocking while work is pending and after restart (CT-22).
- [ ] T2.3 (REQ-7 AC2-AC3) Secure invite handoff and static page. Pass CT-27
  before enabling the route. `[owner]` Publish it on GitHub Pages.
- [ ] T2.4 (REQ-7, 10, 20, OQ-22) After approval, verify the Blood view in Home
  with real contacts and permission checks. Build People, Inbox and the identity
  step with the phrase check in the Vault. Keep privileged work out of Home.
- [ ] T2.5 (REQ-20 AC2, REQ-33, REQ-41) Groups: create, add, remove, admin hand-over.
  Repeat CT-31 through CT-34 for partial completion across multiple groups.
  Prevent any grant from a lost device authorizing its own replacement.
  Race two changes with a pending send. Run CT-28 and CT-29. Verify the new audience.
- [ ] T2.6 (REQ-20 AC4-AC7) Timer, delete, online status, waiting messages, gap marker,
  quiet notifications.
- [ ] T2.7 (REQ-14, REQ-15, REQ-33) Implement the delivery table in design.md.
  Run CT-20 on the durable outbox, including full disk, cancellation and recovery.
  Record visible message counts and notifications, including identical new sends.
  Apply CT-53–55 before releasing uncertain work. A restored outbox cannot
  prove that an earlier send failed.
- [ ] T2.9 (REQ-20 AC8-AC10) Backup to a file and restore on a clean PC. Test: lose the PC,
  keep the words and the file, get the contacts and history back. Run CT-21
  and show the REQ-34 exposure and recovery limits at setup and restore.
  Report separately which history was restored and which current permissions
  and decisions were verified under CT-53–55. Never resend from a backup.
- [ ] T2.8 (REQ-5) Default relays from T0.4, editable in Settings; nothing published beyond
  delivery needs; the plain statement of what a relay can see.

## Wave 3 — Safe for the first friend (R1 gate)

**DONE =** Waves 1 and 2 pass. CT-1, CT-2, CT-7, CT-8, CT-11, CT-14 through CT-24
(R1 cases), CT-26, CT-27 and the R1 adversary tests pass in a packaged build.
Requalify applicable CT-46–55 on that exact build before outside use.
Unverified restore paths remain disabled. All required 7b gates still apply.
Complete the R1 licence, restore, signed update and dependency checks.
Wave 3 can run beside Wave 2. **Nobody outside the owner's PCs joins before this.**

- [ ] T3.1 (REQ-26 AC1) Content security policy on every window. Ripple: check the orb,
  chat, workspace plates and Home by eye; plates run generated pages.
- [ ] T3.2 (REQ-26 AC2-AC4) Safe peer text; mesh commands only for named windows.
- [ ] T3.3 (REQ-3 AC3) Session token on the backend. Ripple: every frontend call,
  `ws_client.rs`, `iris-api.ts`, the Tailscale phone link, evals.
- [ ] T3.4 (REQ-37, REQ-39) Run CT-24 and CT-26. Combine the 1,000-request
  adversary run with legitimate chat, rotating senders, slow relays and recovery.
  Check responsiveness, resource peaks and observed delivery times.
- [ ] T3.5 (REQ-29) Licence scan of everything that ships, including Blood runtime,
  packages, generated bindings, external libraries, FFmpeg, OpenCascade, Python
  parts, wake-word and voice model files. Find out whether `piper-tts` and `PyQt5` ship at all.
  Wake word: `violawake` 0.2.10 is Apache-2.0. It uses `openwakeword`, whose code is
  Apache-2.0 but whose included models are CC BY-NC-SA (no commercial use). Ship none of
  those models unless the exact file has its own free licence; check the shared sound
  models and how "hey iris" was trained. `pvporcupine` is installed but retired: remove.
- [x] T3.8 (REQ-29 AC1, AC4, AC7) `LICENSE`, `LICENSING.md` with the app exception, and
  matching manifests in both repositories (2026-12-23).
- [ ] T3.6 (REQ-29 AC2, AC5, AC6, AC8) `[owner]` Review provider licensing including the Wire GPL terms, notices from T3.5 and contributor
  agreement, lawyer check of the exception, MIT licence on the app interface when
  it exists. Verify publication rights in Home before any distribution.
- [ ] T3.9 (REQ-30) Signed updates: installed build N updates itself to N+1; a wrong signature
  is refused. Run CT-23 (REQ-36) in both directions with two actual builds.
  Check failed startup, rollback and queued work. `[owner]` keeps the signing
  key offline with a second copy.
- [ ] T3.7 `[owner]` Invite the first people.

## Wave 4 — Richer chat (R2)

**DONE =** one thread holds an `@friend` question, their answer with a file, and an IRIS
draft that the user sent. CT-3 through CT-6 and R2 cases of CT-20 through CT-22 pass.

- [ ] T4.1 (REQ-8) `@person`: contacts list, send, pointer turns.
- [ ] T4.2 (REQ-23 AC1-AC2, AC7, REQ-35) Read grants and `private_peer`.
  CT-3, CT-4 first. Run CT-22 with withdrawal during a turn and model changes.
- [ ] T4.3 (REQ-11, REQ-23 AC5) Drafts, marked messages, allowed contacts; injection drill.
- [ ] T4.4 (REQ-23 AC3-AC4, AC6) "Always" with notice and refusal. Repeat
  notice and consent after membership changes. Test pending automatic sends,
  friend requests to IRIS, daily limits and late output after revocation.
- [ ] T4.5 (REQ-21) Files, then voice notes. Repeat CT-24 and CT-29 for attachments.
- [ ] T4.6 (REQ-4) Limited devices. Repeat CT-21 and CT-28 through CT-55 after
  removal. Verify authority expiry, new credentials and offline peer catch-up.

## Wave 5 — Contacts feed (R3)

- [ ] T5.1 `[owner]` Feed mockup.
- [ ] T5.2 (REQ-24 AC1-AC2, AC6) Post records, fan-out, Feed view. CT-12.

## Wave 6 — Direct link, apps between friends, first calls (R3)

**DONE =** a friend opens an app that runs on your PC, and you talk by voice, with no
outside web host.
**NOT THIS =** a public store, payments, group voice.

- [ ] T6.1 (REQ-22, OQ-12) Same two PCs: WebRTC in the web view against iroh. Compare
  connection rate, delay, echo and work. Keep one; delete the other.
- [ ] T6.2 (REQ-6) Verify the iroh C interface against the chosen engine revision
  from Blood on Windows. Pin both. Test relay-only mode with a network capture and
  verify caps before relying on it for files, services or calls.
- [ ] T6.3 `[owner]` Host or rent the iroh relay (D29). State the monthly cost first.
- [ ] T6.4 (REQ-22) One-to-one voice; wake word and speech-to-text paused.
- [ ] T6.5 (REQ-21 AC3) Direct file sending when no server accepts a file.
- [ ] T6.6 (REQ-17 AC4-AC6, REQ-38) Prove isolation with a hostile local test app
  before any app arrives from the network. Run CT-10, CT-22 and CT-25 for views.
  Local work may start after Wave 3.
- [ ] T6.7 (REQ-17 AC1-AC3, AC7-AC8, AC10-AC11) Signed app bundles, shared with contacts;
  install, update, remove.
- [ ] T6.8 (REQ-17 AC12-AC15, REQ-38) Live services from a maker’s own PC.
  Show usage, access and stop controls. Run CT-24 and CT-25 with competing apps
  and hostile visitors. Verify termination of active sessions before sharing.
- [ ] T6.9 (REQ-29 AC8) Publish the app interface, helper code and one example under MIT.

## Wave 7 — Membership and open beta (R4)

**DONE =** a stranger can install IRIS, invite a friend and buy a membership, and every open
beta gate below is met.
**Open beta gates:** app lock and machine-key removal (T-S2, T-S3); updates proved
(T3.9); restore proved (T2.9); lawyer check (REQ-29 AC6).

- [ ] T7.1 (REQ-27, REQ-39, OQ-15) Load-test a small relay and prove blind passes.
  Record capacity, storage growth, bandwidth, fixed and variable monthly costs,
  active-member assumptions and cost per member before setting prices or limits.
- [ ] T7.2 (REQ-27 AC3-AC6, AC9) Blood pass service and relay plugin using the
  external blind-signature provider verified in T7.1. CT-13, CT-14.
- [ ] T7.3 (REQ-27 AC2, AC7-AC8) Guest passes, limits, end of membership.
- [ ] T7.4 (REQ-18) Daily count with its switch.
- [ ] T7.5 `[owner]` OQ-17 price; payment company account; lawyer check. Open the beta.

## Wave 8 — Public network and app store (R5)

- [ ] T8.1 `[owner]` OQ-13: a named person and address for reports, before anything public.
- [ ] T8.2 (REQ-24 AC3-AC5, AC7) Public account, public posts, stranger requests, block
  and report.
- [ ] T8.3 (REQ-17 AC9) Public app catalogue and store view. Repeat CT-24 and
  CT-25 with untrusted publishers and public visitors before public distribution.
- [ ] T8.4 `[owner]` (D42, D43, OQ-18, OQ-19) Plan how makers are paid. Blockchain only if
  OQ-19 shows a job that nothing simpler does.
- [ ] T8.5 (REQ-22) Group voice.

## Wave 9 — Work together (R6)

Re-plan with the owner before starting; the rules in the requirements stand.

- [ ] T9.1 (REQ-9, REQ-10) Capability tokens, agent tasks, other Inbox kinds.
- [ ] T9.2 (REQ-12) Signed code bundles, quarantine branch, Diff Review.
- [ ] T9.3 (REQ-13) `memory_chain` provenance columns; memory offers.
- [ ] T9.4 (D47, REQ-38 AC3) Demonstrate IRIS creating the Blood booking app in
  design.md. Test isolated creation, permission review, digest-bound approval,
  signing, publication, opt-in hosting, update and refusal at each step (CT-25).

## Side track — Memory key, lock, recovery

Independent of the waves above, but T-S2 and T-S3 must be done before the open beta
(Wave 7).

- [ ] T-S1 (REQ-2) Envelope; migration on a COPY of the owner's store first. Resolve the
  path; `memory.db` is on D:. Repeat CT-19 before any live migration.
- [ ] T-S2 (REQ-3) Unlock at launch, soft lock, hard lock. Covers People too.
- [ ] T-S3 (REQ-2 AC4) Remove the machine-key fallback in release.
- [x] T-S4 (REQ-16 AC2) Phrase check without storing; confirm before save; replace guard
  (shipped, e031bdf7).
- [ ] T-S5 (REQ-16 AC3-AC6) Google backup; measure passkey PRF (OQ-6).
- [ ] T-S6 (REQ-16 AC7-AC8) Assist rejoining from a paired device without
  root transfer (needs T4.6). Test 2-of-3 contact recovery (needs Wave 2).

## Order

```text
0 proof -> 1 keys, mesh -> 2 people --+-> first friends -> 4 richer chat -> 5 feed
                           3 safety --+                         |
                                                                v
     9 together <- 8 public, store <- 7 membership, beta <- 6 direct link, apps, voice
                                          ^
                    side track: lock, memory key
```
