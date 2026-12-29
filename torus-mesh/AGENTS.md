# HEKAU · Torus Core maintenance instructions

Applies to HEKAU v3.13 work throughout implementation and after release.
Read the repository rules, then requirements.md, design.md and tasks.md.
Use this checklist for every Torus change, including work in other directories.
The contract IDs in design.md define the tests. Keep work evidence with the
affected task and release. Never record private keys, messages or personal IDs.

## Home repository boundary (D84, REQ-28 AC11)

- Home owns the single maintained Torus tree at `iris-launcher/torus-mesh/`.
  Keep the specification and this checklist at its root, learning material
  under `guides/` and canonical Wave 0 Blood packages under `wave0/`.
  Edit source here. Treat copies on `D:` as disposable build fixtures.
  Verify staged source hashes against Home before recording a trial.
- From a clean checkout build, test and start Core, Mesh and Vault separately
  with only the approved toolchain and pinned inputs. Require no Home app,
  IRIS Voice, Tauri, Python, models, host credentials or host data. Keep
  the legacy reference fixture outside the runtime and independent build.
- Verify denial of an ungranted Home request through the same scoped
  interface used by other hosts. Keep only non-secret synthetic fixtures
  in Git. Exclude keys, personal data, stores, provider artifacts, downloads,
  caches and build outputs. Never maintain a second active specification.

## Non-negotiable boundaries

- D45 and REQ-28 govern all Torus code, including bindings, tests, helpers
  and tools. Build missing Torus resources in Blood within D45. Never add
  cryptographic primitives or custom MLS cryptography. Pin unmodified
  providers and verify what loads.
- Both account secrets stay in the network-denied main Vault. No seed transfer,
  duplicate full-key fallback, arbitrary signing endpoint or general decrypt API.
  Fail closed if either approval or its verified device binding is unavailable.
- Keep device keys, grant policy, membership state and message delivery distinct.
  Under D64, Blood owns Core policy, grants, admission, recovery and release.
  The provider performs MLS cryptography and returns authenticated facts.
  Provider acceptance alone grants no Torus authority.
- No fixture success authorizes production. Use isolated copies, synthetic
  identities and owner-approved external trials. Preserve legacy IRIS access.

## Provider changes and migration (D60, D63, D66, D70, D71)

Apply REQ-41 in full. Keep Core policy and release evidence
independent of Wire. Require the same contracts for any successor. Never add
a required vendor service, hosted certificate authority or custom crypto.

1. Keep the Wire 12.0.0 D57 case and its version check intact. Worker 113 at
   T0.2.7b reproduced the old signing key after a successful commit. Preserve
   this as a negative control. A successful callback proves no key change.
2. Test the D58 candidate `a15c7935d473d0356d56be75c10fc620ff467bc3`
   separately. Its manifest says 11.0.0. Check the clean source revision,
   locked dependency hashes, toolchain, UniFFI contract, loaded library hash and
   build metadata. Isolate binaries, stores and outputs by revision. Refuse
   unknown combinations. Never substitute a moving branch or an older DLL.
3. Rehearse first open and interrupted migration on disposable copies. Compare
   groups, credentials, KeyPackages, pending joins and commits, revocations,
   outbox and history before and after. Treat a dropped record, unreadable
   history or migration warning as unresolved until reconciled. Prove rollback
   on a separate copy. Never reopen migrated state with an older provider.
4. Map each required operation to a supported export and a passing contract.
   Keep source inspection, exported functions and observed behavior separate.
   Wire's internal proposal filters are unavailable to the pinned native API.
   Never infer an empty queue from a roster, a successful update or no Welcome.
   Do not sign a trial commit, encrypt a dummy message or read private provider
   storage to test the queue. Recheck inspection and filtering on every update.
5. Qualify each OS, architecture, compiler, provider and suite under CT-35.
   Record the native calling convention, callback lifetimes and buffer ownership.
   Repeat sandbox, network, file, same-user process and trusted approval checks
   on the installed target. Check private IPC, secure storage, lock, restart,
   migration, update integrity and messaging across platforms. Track planned,
   tested, failed and unavailable capabilities separately. Keep Linux and macOS
   unverified until separate native runs. Cross-builds, emulation and compiler
   CI cannot establish Torus support.
6. Under D66, compare providers on the same CT-33 and CT-36 controls.
   Isolate parallel builds, stores and fresh synthetic keys per trial.
   Preserve the Wire controls. For the Bouncy Castle Java 1.87 trial, call
   unmodified public APIs directly from Blood through JNI. Pin and verify the
   JDK, loaded JVM, class path, JARs and method descriptors. Isolate synthetic
   MLS material from both account keys. Check exception handling, thread and
   reference lifetimes, shutdown, temporary files and crash diagnostics.
   Measure startup, memory and packaging cost. Disable failed paths.
   Never add custom Java or Rust glue or depend on private fields.
7. Under D70, qualify one exact provider build on each target against all
   applicable CT-28–39 and CT-41–55 cases. Record storage
   format, dependencies and unsupported or untested operations. Keep API
   review, isolated inspection, independent peer results and production
   qualification separate. Record shared MLS implementations explicitly.
   Never combine inspection from one provider
   with persistence from another to claim one working path.
8. Under D71, stop writers and dispatch before replacement. Preserve a
   protected checkpoint and prove migration on a copy. Require supported
   transfer of complete state. Repeat AC30–32 and verify peer continuity
   before resuming. Never let both copies act or resume an old writer after
   irreversible progress. If transfer is unsafe, explain lost continuity.
   Require explicit re-enrollment and fresh admission. Preserve permitted
   history and revocations. Reconcile pending work before any new send.

## Provider trials and adoption (D72, D73, D76, D77)

- D72 and REQ-41 AC35 govern the isolated mls-kmp trial. Keep approved
  downloads, caches, builds and test stores on `D:` only. Deny network
  and Vault access to the worker. Pin the release, JVM, Kotlin runtime,
  crypto provider and all transitive dependencies. Verify origin, licence,
  hashes and actual load paths. Reject missing, changed or extra components
  before processing a fixture.
  Use direct Blood JNI and supported public interfaces only. Repeat D66
  isolation and lifecycle checks with disposable groups and synthetic keys.
- Under D73, restore a private candidate from the authenticated checkpoint
  before processing a mutating input. Never let the trial touch live state
  or dispatch. Block external callbacks and plaintext release. Apply D65
  to that exact candidate. Include resolved proposals,
  actor, recipient, context and resulting keys. Reject missing evidence,
  including a local echo that omits the changes. Recheck prior generation,
  writer and current authority before promotion. Promote the verified
  candidate once under the same writer lock. Interrupt before and after
  promotion to verify one decision. Never rerun the input on a
  second group. Discard rejected state and prove the original is unchanged.
- Under D76, require independent security review of the exact provider,
  Blood integration, authority, storage and recovery. Record scope, findings
  and resolution. Verify REQ-28 dependencies and offline rebuild. Repeat
  AC22 and AC28 in both directions with an independent peer, including
  restart and group changes. Block adoption pending evidence and fixes.
- Under D77, track supported Wire and OpenMLS interfaces independently.
  Record the first missing operation and revision addressing it. Replay
  retained failures for inspection, promotion, pending inventory, uncertain
  handoff and reopen. Repeat affected CT-28–42, CT-44–55 and AC39 in isolation.
  Apply D71 before cutover. Never switch automatically.

## Shutdown and recovery (D67–D69, D74, D75)

- Under D67, exit all processes holding live state, including the provider
  runtime. Close all stores. Repeat after full shutdown and power-on.
  Reopen the same group in a fresh process through a supported
  provider API. Compare the authenticated checkpoint, epoch, credentials,
  keys, roster, context, permissions, message progress, proposals, commits,
  joins, package ledger, journal, drafts, history and exact pending sends.
  Exchange messages both ways with the continuing peer. Check replay denial,
  advance the epoch and reopen again. Never reconstruct private
  fields or replay old secrets. GroupInfo, a new Welcome and retained
  objects cannot establish continuity.
- Under D68, keep the device storage key separate from both account keys.
  Verify OS protection per user and component. Encrypt private state.
  Inspect files, journals, backups, temporary copies, process arguments,
  environment, logs and crash artifacts for leaks. Check least privilege
  across Core, provider, Mesh and Vault. Test lock, wrong user, missing
  or incorrect keys and trusted unlock after restart. Preserve the original
  on failure. Never fall back to plaintext.
- Under D69, interrupt every durable change and verify recovery before
  allowing output. Compare provider state with Blood's journal, active
  grants, revocations and independent freshness evidence. A valid older
  provider store and journal can agree after joint rollback. Interrupt
  each handoff. Quarantine unresolved state, explain recovery options
  and block dependent sends. Never infer freshness from local time alone.
- Under D74, reopen locked and require fresh unlock. Match authenticated
  Blood policy to the provider checkpoint. Recheck identities, device
  bindings, membership, roles, expiry, grants, revocations, history rights,
  outstanding work and freshness under AC32. Suspend only affected chats.
  Block missing, stale, substituted or permissive defaults. Repeat a denial
  and a permitted control after every restore, upgrade and replacement.
- Under D75, reconcile each unfinished change and exact outbound bundle
  with the exact proposal or commit, package, operation ID, checkpoint,
  audience, release state and receipts. Distinguish unsent, rejected,
  possibly accepted and confirmed work. Never resend unresolved work.
  Never regenerate an existing commit or outbound ciphertext on restart.
  Recheck authorization before release. Preserve distinct identical sends.
  Keep conflicting evidence under D62 until authenticated reconciliation.
  Check one visible message and at most one notification per successful send.

## Group operations (D61, D62, D65)

- Keep T0.2.7b stopped at REQ-41 AC18 and AC24–27. Require AC30–68 for
  qualification and replacement. Preserve the v3.6 path-only Commit
  and plain Welcome controls alongside the RequiredCapabilities variants.
  The same visible roster and epoch hid different contexts. Repeat both
  pairs on each candidate before resuming. Keep CT-31 blocked pending proof.
- Retain the v3.7 Bouncy Castle 1.87 inspection control. No supported full
  group reopen was found. The blocked peer launch earned no interoperability
  credit. Preserve the exact trial limits in requirements.md.
- Maintain one authorized writer per group and prove its state came from
  a fresh group or a verified checkpoint. On import, restore or migration,
  quarantine the group if pending work or control over inputs is uncertain.
  Exercise local APIs, external joins, history and reinitialization as possible
  alternate routes for proposals. Keep them closed to unapproved changes.
- Keep change requests in Blood until approved. Process each inbound envelope
  in a fresh transaction. Inspect every outcome, including buffered results.
  Abort the entire transaction on a standalone proposal, deferral, rejection
  or unverified change. Reject missing, extra and undecodable outcomes. Keep
  eligible deferred ciphertext in the bounded Blood inbox. Deduplicate, expire
  and recheck authority before retry. Never release part of a rejected batch.
- Verify embedded changes independently against the approved operation.
  Check the actor, scope, keys, roster, epoch and history access in isolation.
  Check hidden clients, external senders, context extensions and every Welcome.
  Block uninspectable changes even if visible membership stays the same.
  Apply D80 to every callback. Never infer delivery from a callback.
- Under D65, inspect the provider's authenticated staged result before
  promotion. Recheck REQ-41 AC24 under the same writer lock. Bind the exact
  input or outbound bundle, grant, actor, group and prior checkpoint to
  that stage and store generation. For commits resolve each proposal,
  author, reference, effect, changed leaf and outgoing recipient.
  For each Welcome require recipient verification of the signer, recipient,
  KeyPackage and complete resulting group context against independent
  enrollment and group evidence. Compare the exact member
  keys, rights, extensions, required capabilities and external senders.
  Reject missing or unknown facts. Sender reports and separate parses cannot
  authorize promotion. Promote only the inspected stage once or abort it.
- Persist each private KeyPackage securely before offering it. Bind its
  reference to credential, suite, purpose and expiry. Prevent deletion by
  public reference alone. Reserve it for one operation. Bind the reservation
  to the recipient and exact Welcome. Commit admission and consumption as
  one recoverable decision with the journal checkpoint. Retire the offer and
  retain a replay marker. On restart reconcile the ledger with provider
  state before any release. Reject replay, competing claims and reuse of
  spent packages. Retire exposed or ambiguous material. Quarantine uncertain
  outcomes and require fresh admission. Never publish a reusable package.

## Authorization and delivery (D78–D83, REQ-41 AC41–46)

- D78 requires fresh unlock and both scoped Vault approvals via private IPC.
  Check actor, credential keys, device binding, role, group, action, audience,
  history rights, policy revision, expiry and revocations before staging.
  Recheck immediately before promotion and each release. Serialize release
  with revocation. Hold affected work when current evidence is unavailable.
- D79 starts each group locked under one writer. Bind the operation to the
  device, group, actual member keys, epoch, provider generation, checkpoint
  digest, policy version and digest. Verify independently current evidence.
  Block mutation, merge, disclosure and dispatch until recovery succeeds.
  Match returned local frames before every provider entry, including buffered
  and callback-free paths. Reject unknown callbacks. Prove an authorized
  action works under the active restricted policy.
- D80 requires approved intent before mutation. Use one recoverable encrypted
  transaction for the operation ID, prior and candidate checkpoints, exact
  output, destination, audience, package reservation, permission revision
  and decision. Commit possible handoff before exposing bytes to transport.
  If that fails, release nothing. Callbacks may only queue evidence for the
  matching operation and generation. Never merge or dispatch from a callback.
  Preserve uncertainty across crashes, even if transport may never have run.
  On confirmed rejection verify abort and the original state.
- Under D81, record required peers and the event each must confirm before
  release. On a private candidate authenticate the actor and device, group,
  epoch, operation, audience, message type, version, tag, exact saved bytes
  and event. Require current authority. Verify possession, durable message
  acceptance and durable group changes separately. Issue durable receipts
  only after committing the effect. Relay responses and echoes settle none.
- D82 finalizes the verified candidate, package use, receipt, decision and
  effect IDs together before exposing results. Deduplicate history by chat,
  authenticated sender and logical ID. Quarantine conflicts. Claim a first
  insert's notification durably before display. Suppress a second alert
  after uncertainty. Never promise exactly-once network delivery.
- D83 holds disputed operations and all dependents. Preserve encrypted
  evidence until authenticated reconciliation or explicit recovery. Resume
  unrelated groups only after proving independent storage, writer, authority
  and freshness. Explain the affected scope without disclosing content.

Retain separate v3.9 controls in `wave0/mls-kmp-170/worker/`. The unguarded
echo merged pending state. The diagnostic policy blocked processing and
the guard exercised synthetic decisions. Neither proves active authorization.
The flushed marker covered one operation. The two-member receipt showed
possession in one JVM. Keep durable acceptance and recovery gates open
until the corresponding contracts pass.

Keep the [v3.10 rollback reproduction](wave0/evidence/recovery-v3.10.md)
beside the normal pre-publication crash control. Test both with and without
an independent current record. If their local files look the same, require
authenticated reconciliation or suspend the dependent effects.

## Recovery witnesses (D85–D91, REQ-41 AC47–53)

- D85 requires a previously enrolled witness outside the state a restore
  can rewind. Document which records survive each restore. Authenticate
  its response against a fresh challenge, operation, candidate and generation.
  Verify independently that it retains the latest decision. A responsive
  witness can still hold a complete older record. A second folder or Vault
  in the same backup cannot establish freshness after a whole-device restore.
- D86 requires scoped Vault approval of the inspected candidate before any
  effect. Bind device incarnation, group, operation ID, prior checkpoint and
  generation, current policy revision, change, destination, exact output
  and candidate. Give the witness opaque commitments. Allow one authorized
  successor for that predecessor. A recovering client cannot nominate a
  substitute. Return the same decision for repeats and refuse conflicts.
- D87 requires protected recovery of the exact approved bytes. Verify the
  current decision, recheck permissions and reconcile only that result.
  Never complete a reservation during a read or regenerate missing bytes
  from a digest. Hold missing, incomplete, newer or conflicting evidence.
  Interrupt each durable claim and actual effect separately. Verify promotion,
  history and alerts at their destinations under D82.
- D88 keeps hardware optional and disabled on unverified targets. Record
  the supported interface, OS, architecture, caller isolation, provisioning
  rights and device limits. Verify the packaged Blood role can check the
  exact checkpoint after interrupted updates, restore, reset and replacement.
  Protection of a device key alone gives no evidence of freshness.
- D89 permits an independently continuing owner device outside the restored
  backup. Authenticate it with a distinct scoped credential through approved
  providers called from Blood. Share only opaque commitments and necessary
  protocol metadata. Exclude raw identities, messages, provider snapshots
  and Vault secrets. Never require a central service. Prevent disconnected
  writers from authorizing competing successors.
- D90 preserves drafts, pending work and independently verified chats offline.
  Explain affected holds. Never infer an unsent operation from a missing
  decision. After reconnect, repeat D87 with current grants before release.
- D91 records witness version, scope, enrollment, support and revocation.
  Rehearse interrupted upgrades, rotation, loss and authorized replacement.
  Exclude the old writer and prove continuity before resuming. Never reset
  history or reenroll on timeout. If continuity is lost, preserve uncertainty
  and require explicit recovery under D71.

Keep the [witness experiment](wave0/freshness/README.md) and the original
CT-46 failure as separate controls. Repeat the alternate-first race, old
format rejection and joint rewind on disposable copies. The local emulator
used a retrospectively selected candidate and an unauthenticated finalize
command. Its digest checks consistency only. Keep CT-47–49 open until
their own contracts pass.

## Witness implementation and transfer (D92–D99, REQ-41 AC54–61)

- D92 keeps the witness a standalone Blood program. Verify independent
  build, launch and reopen after both processes exit, without a chat
  provider, local Vault access or host services. Test a real independent
  restore boundary before crediting D89. Retain only the scoped credential,
  opaque commitments and required protocol records. Verify refusal of
  arbitrary signing, decryption and access grants.
- D93 requires explicit owner approval of the role and scope. Authenticate
  both ends in an expiring single-use exchange. Verify possession of the
  distinct witness credential. Bind it to the device incarnation, protocol
  version, scope, generation and initial decision. Refuse replay, substitution,
  expiry, wrong role and enrollment from recovery. Interrupt activation and
  verify only one writer can act.
- D94 permits one authority per scope. Reserve against the current
  predecessor and AC48 approval. Persist one final successor before
  acknowledging it. Repeat the same result for exact retries. Race competing
  operations and candidates, lose replies and restart each side separately.
  Use two complete generations. Rewind one side, then both. Challenge a
  stale signer. Hold unresolved continuity. Reads never finalize work.
- D95 qualifies each supported hardware interface separately under D88.
  Record target, interface version, packaged caller, provisioning rights,
  persistence guarantees and limits. Exercise only approved disposable
  resources. Disable unqualified paths. Never modify hardware during a
  source review or substitute emulation for a native result.
- D96 verifies the exact authorized decision across shutdown and restore.
  Bind authority, scope, device incarnation, predecessor, generation,
  operation, candidate and decision. Reject substitution at equal generation.
  Interrupt hardware and storage updates separately. Test old complete records,
  reset and replacement. Hold ambiguous outcomes. Require exact recoverable
  bytes under AC49. A counter alone cannot identify the decision.
- D97 requires fresh owner approval of the exact source, destination and
  scope. Freeze changes and reconcile reservations, decisions and effect
  claims. Prove exclusion and continuity before activating the next writer.
  Interrupt every step. Test delayed requests and restored former authorities.
  Never switch automatically on timeout or partition.
- D98 preserves D90 holds during loss, replacement and offline use. Keep
  pending bytes, drafts and verified independent chats. Explain recovery
  options. Require AC59 for continuity or explicit fresh admission under D71
  where needed. A replacement credential cannot settle prior delivery.
- D99 tracks witness builds, platforms, interfaces, credentials, record
  formats and restore boundaries under D91. Repeat affected CT-46–55
  during AC29 reviews and on changes. Rehearse interrupted upgrades,
  incompatible versions and withdrawn support. Preserve evidence and
  suspend affected paths until requalified. Never silently downgrade.

Keep the [v3.11 signed recovery trial](wave0/evidence/recovery-v3.11.md)
beside the CT-46 failure. The signer and verifier shared one parent.
A fresh signature over the old reservation matched after joint rewind.
Repeat with a complete older generation and independent authority loss.
This trial leaves CT-47 and the 7b stop open.

## Owner checkpoints (D100–D106, REQ-41 AC62–68)

- Record who controls each store and which copies can rewind together.
  Advance protected changes through the enrolled writer. A copied receipt,
  newer timestamp, signed read or separate process cannot establish continuity.
- Verify current authority at the destination. Count actual events across
  lost replies, interrupted claims and retries. Preserve the negative tests
  for stale empty destinations, restored grants and jointly restored readers.
  Test revocation before and during acceptance. A renewed grant needs a new
  exact approval and decision and cannot duplicate an accepted effect.
  Bind acceptance and revocation to verified positions at the destination.
  Test both mixed revisions. Revoke history access after lookup and check
  that a caller cannot distinguish a present record from an absent one.
  Record output, notification and timing coverage separately.
  Keep acceptance receipts distinct from evidence of the latest order.
  Repeat the restart cases after storage changes. Interrupt between actual
  acceptance and receipt persistence. Verify that a surviving claim blocks
  repeats whenever independent evidence cannot commit with the effect.
- Before transfer, freeze and reconcile current policy, pending work and
  claims. Verify exclusion, reopen and refusal of the old writer. Repeat
  CT-53–55 after changes to custody, ordering, grants, storage or destinations.
  Attach hashes, failure boundaries and limitations to the release record.
- Keep the historical Torus technical identifiers. Public coordination
  carries sanitized discussion only. No runtime, evidence trust, owner
  approval or permission depends on a Git issue or agent message.

## Before changing a path

Trace the real input, decision, persistence boundary, callback and restart path.
Identify the failure the old build exposes. Run the smallest relevant existing
contract first. Pair every denial with a successful control. Record the before
and after build hashes. If the scenario lacks a runnable contract, record the
gap and implement the spec case in Blood before claiming coverage.

| Surface | Rehearse on changes and during maintenance | Required evidence |
| --- | --- | --- |
| Isolated pairing | Compare trusted screens, replace the key under the same ID, add a history client, fail after each approval and restart. | CT-28/30. Only the dedicated pairing Welcome can leave local staging before enrollment. Check both keys, spent attempts, zero chat release and complete cleanup. |
| Receive failures | Alter one input, abort, retry the intact input, replay it and send an authenticated wrong answer. Run debug and release builds. | CT-30. Fresh transactions, no duplicate output. Burn failed enrollment attempts. Preserve debug assertion and release evidence separately. |
| Routine rotation (D58) | CT-31. With a healthy old key, rotate one chat under the same Basic ID. Test mixed or stale approvals, queued proposals, conflicting commits, offline peers and cold restart. | Bind both Vault approvals to the exact transition. Check the new leaf and authenticated sender at both ends. Deny stale authority. Require unchanged roster and unrelated chat keys, no unexpected Welcome and no unapproved proposal. |
| Loss and replacement (D59) | CT-32. Lose or suspect a device, remove it while offline, reconnect it, interrupt removal and fresh admission. Repeat with no surviving authorized administrator. | Stop affected sends. Require independent authorized removal and evidence of exclusion before fresh pairing and admission. Deny old grants, queued content, inherited admin rights and automatic history. Without authority keep the chat blocked. |
| Proposal admission (D61) | CT-33. Use genuine signed Add, Remove and Update proposals, a preloaded queue, mixed results, embedded changes and a clean approved control. Repeat on restart and each route into the provider. | Prove rollback, no unintended approval, no release and no proposal carried into a later rotation, removal or add. Keep the queued proposal case open until directly exercised. |
| Verification and delivery (D62) | CT-34. Interrupt each journal, checkpoint, verification, handoff and receipt boundary. Inject explicit rejection, lost acknowledgement, replay and conflicting peer state. | Verify one authorized effect or visible suspension after cold restart. No duplicate commit, early Welcome, stale recipient or dependent send during uncertainty. |
| Provider and platform (D63) | CT-35. Exercise both directions with an independent MLS implementation. Recheck malformed traffic, restart, key changes and removal. Repeat with vendor services unreachable. | Record exact peer revisions, targets, operations, denials and successful controls. Distinguish same-engine processes, external fixtures, independent implementations and the two-PC test. |
| Staged admission (D64, D65) | CT-36. Compare the paired Commit and Welcome controls, substitute the staged input, race two claims on one KeyPackage and interrupt each reservation, promotion and consumption boundary. Restore stale backups and verify unrelated packages. | Prove exact recipient context, denial without release and one authorized promotion after cold restart. No duplicate join, spent package reuse or ambiguous active state. |
| Provider independence (D66) | CT-37. Compare candidates on identical cases with separate stores. Change the loaded runtime or binding, interrupt persistence and repeat with an independent peer offline from vendor services. | Record API coverage, verified runtime hashes, isolation, restart and both directions of interoperability per target. Keep failed and unavailable capabilities visible. No automatic fallback. |
| Shutdown and storage (D67, D68) | CT-38. Exit all workers with pending operations and unused packages. Restart from protected storage. Try the wrong device, locked storage and copied files. | Prove continuity, bidirectional messaging, preserved pending state and package use. Verify access denials and absence of exposed secrets. |
| Recovery and freshness (D69) | CT-39. Interrupt writes, exhaust disk, corrupt or mix generations and restore a valid stale copy. Repeat with freshness evidence unavailable. | Recover one consistent current decision or remain suspended. No stale approvals, repeated effects, reused packages or premature dispatch. |
| Qualification and replacement (D70, D71) | CT-40. Repeat the same controls on each candidate. Interrupt replacement before and after cutover. Exercise unsupported migration and stale rollback. | Record one complete qualified path per target or a visible gap. Prove one active writer, preserved history, exclusion of revoked devices and no silent fallback. |
| Isolated candidate (D72, D73) | CT-41. Change a dependency, substitute a candidate and replay a local echo. Run both v3.6 control pairs and a permitted change. | Verify loaded artifacts and one promotion of exactly the inspected state. No live mutation or release on denial. |
| Policy and unfinished work (D74, D75) | CT-42. Remove, downgrade or swap policy. Interrupt a change and a send around each checkpoint, handoff and receipt. Restart with a revoked recipient. Repeat with competing commits, late receipts and duplicate messages across epochs. | Prove equivalent policy enforcement and exact recovery or suspension. No regenerated changes, duplicate effects or stale dispatch. |
| Adoption and alternatives (D76, D77) | CT-43. Recheck review findings, dependency provenance and independent peer behavior. Repeat failed controls when Wire or OpenMLS adds supported interfaces. | Record qualification per revision and target, remaining gaps and next review. No adoption on partial evidence or automatic switch. |
| Current authority and locked recovery (D78, D79) | CT-44. Swap policy, lock or revoke between checks, inject an echo, try direct merge and exercise unknown callbacks. | Prove no advance, disclosure or lost pending work while blocked. Include a successful authorized control. |
| Journal and receipts (D80, D81) | CT-45. Interrupt intent, handoff, acceptance and confirmation. Inject rejection, stale callbacks, lost or conflicting receipts, partial group responses and late success. | Compare exact saved output and required device evidence. Refuse stale, substituted, replayed or relay-only confirmation. No blind retry. |
| Local effects and recovery scope (D82, D83) | CT-46. Race writers, duplicates and cancellation. Interrupt both sides of each write. Combine delayed receipts, competing commits, damaged records and joint rollback. | One promotion and package use when required. Preserve independent chats and distinct sends. Verify one history entry and at most one alert per logical message across restart. |
| Decision and reconciliation (D85–D87) | CT-47. Replay a response, rewind a complete witness, race both request orders, lose the answer and remove the approved candidate. | Prove one authorized successor, stable repeat results, no finalization during reads and no repeated effects. |
| Hardware and owner devices (D88, D89) | CT-48. Try the wrong caller, substitute a checkpoint at equal generation, restore or replace the device and partition competing writers. | Record each target separately. Verify independent authority, stale-device denial, reconnection and one successor. |
| Offline recovery and maintenance (D90, D91) | CT-49. Start offline with sufficient, absent, unavailable and stale evidence. Interrupt upgrade, rotate credentials, revoke and replace the witness. | Verify preserved work, visible holds, healthy independent chats and exclusion of the old writer. Reconcile before release. |
| Standalone witness (D92–D94) | CT-50. Enroll and restart independently. Race two authorized claims, substitute a candidate and lose the reply. Rewind to an older complete record. | Verify scoped access, one durable successor, idempotent replies and suspension on unresolved freshness. |
| Hardware and transfer (D95–D97) | CT-51. Test packaged callers, equal-generation substitution, crashes, reset and interrupted transfers. Reconnect both authorities. | Prove exact decision continuity and exclusion of the old writer. Keep unverified targets disabled. |
| Owner continuity (D100, D101) | CT-53. Restore each copy and all copies. | Identify surviving evidence or suspend use. |
| Authorization and effects (D102–D104) | CT-54. Lose replies, restore policy, race revocation. | No stale approval, repeat or unconfirmed release. |
| Transfer and upkeep (D105, D106) | CT-55. Interrupt transfer and reconnect old writers. | One proven authority or hold. Repeat per target. |
| Offline operation and upkeep (D98, D99) | CT-52. Disconnect, lose, revoke, upgrade and replace the witness. Return the original device after recovery. | Preserve verified work, reject stale authority and prove continuity or explain the hold. Record support and retest evidence. |
| Home boundary (D84) | REQ-28 AC11. Repeat independent builds, launch and host denial after repository, packaging or integration changes. | Record exact source and input hashes, clean checkout results and denied access without a grant. |
| Credential lifecycle | Reopen after cleanup and test each affected chat separately. Replay an old grant and inspect leftover packages. | CT-21/28/30/31/32. No spare pairing packages or stale grants. Preserve unrelated groups. Recheck actual sender keys after restart. |
| Membership and admin rights | Concurrent add, remove and transfer. Duplicate ID with a different key. Revoked sender. | CT-22/28/29. All peers agree on roster and epoch or dispatch stops. Zero unauthorized Welcome or history. |
| Relays and ordering | Split views, conflicting commits, missing messages, duplicates, days offline and one relay down. | CT-20/29. Reconcile via authenticated state. Show gaps. No blind retries or false delivery. |
| Linking and recovery | Interrupt every approval and restart after the first signature. Replay an old grant. Remove an offline device. | CT-7/18/19/21/28. Neither secret crosses IPC. New keys on restore. Verify post-removal exclusion. |
| Crashes and durability | Kill before and after dispatch, provider commit, acknowledgement and persistence. Exhaust disk and queue. | CT-20/29. One message and at most one notification per ID. Preserve distinct identical sends and unsent drafts. |
| Versions and updates | Current and prior clients in both directions, unknown required features, interrupted schema upgrade and rollback on a copy. | CT-1/16/23. Retain readable history, pending work and revocations. No stale active state. |
| Invites and attachments | Expiry, reuse, revocation, lock, token leakage, forged or truncated files, failed host and audience change. | CT-8/24/27/29. No leaked token or unauthorized plaintext. Verify authenticity before opening. |
| Providers and isolation | Native library or dependency change, wrong store key, unavailable Vault, invalid TLS peer, late callback and shutdown. | CT-17/18/26/28. Match loaded binary and hashes. Verify process and file denials and release every handle. |

## When to run

1. Every affected change runs the relevant rows above and the two-process
   local relay suite when available. Keep unimplemented cases explicitly open.
   Do not replace a failing case with an easier one.
2. During active maintenance, review advisories immediately on notice and review
   other pinned dependencies monthly under design.md. Recheck licences, build
   provenance, target support, upstream fixes and offline mirrors. Rehearse
   disrupted delivery, restore and compatibility on the supported branch.
   Repeat CT-31 through CT-55 monthly and on changes to the provider,
   binding, runtime, platform, policy, storage, delivery path or witness.
   Repeat affected gates on hardware, enrollment, transfer and witness
   lifecycle changes. Record an owner, date, fixes and native results per
   target. Suspend unsupported
   capabilities under AC29.
3. Before every release repeat D84 and all applicable rows. Run the two-PC
   test on different networks, the release adversary suite and REQ-39
   measurements. Exercise two
   and ten people. Compare startup, memory, queue depth, latency, recovery,
   duplication and failures against the prior verified release.
4. After an incident reproduce on a copy, stop affected dispatch, preserve
   sanitized diagnostics, repair the owning boundary and repeat affected rows.
   A restored database alone cannot establish current membership or authority.

## Release record

Record one row per case with date, owner, build hash, provider and dependency
hashes, target triples, versions, fault timing, expected and observed state, counts,
duration, verdict and evidence location. Assign every failure an owning task
and recheck condition. Treat an unknown result as open. A leak, lost state,
unauthorized admission, split roster or gate failure blocks the affected release.
Escalate any required change to an owner decision. Never relax D24 or D27.

This is a maintenance procedure. It does not install a background service or
claim that any planned suite has already run.
