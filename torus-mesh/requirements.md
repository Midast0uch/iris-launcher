# HEKAU requirements · Torus Core — people first

Status: Spec v3.13. Private chat comes first. Blood controls which group changes
Torus Core accepts, when it releases them and how it recovers interrupted work.
Wire Core Crypto and Bouncy Castle remain controls. No MLS provider has qualified.
Wave 0 remains stopped at T0.2.7b after the CT-46 rollback failure.
REQ-41 AC18 and AC24–27 remain open alongside the recovery gates.
Trials use disposable data. No real account keys.
Home owns this specification in `iris-launcher/torus-mesh/` under D84.
In historical host references, `backend/`, `components/` and `src-tauri/`
refer to IRIS Voice unless marked Home. The separate `iris-launcher/`
Git root is Home. Past D: paths identify disposable runs only.
Read [the maintenance guide](AGENTS.md) before work on Core or its providers.
Sources: the owner's brief (`brief-2026-10-22.md`, examples non-binding), the
2026-12-06 decisions, and two question rounds on 2026-12-23
(`pin_b9811449267a`) and the owner's Torus Core decision after the v3.2 proof.
The owner selected isolated pairing after the v3.3 proof (`pin_6cba9a818292`).
After the v3.4 rotation failure, the owner chose routes 3 and 1 together
(`pin_456889ab87a9` records the comparison). The owner approved all three
work streams after the v3.5 proposal stop (`pin_b85fd3312de0`). After the
v3.6 inspection stop (`pin_c28dbd1f00fe`), the owner approved parallel trials.
After the v3.7 restart stop, the owner approved D67–D71. After the partial
v3.8 Windows restart proof (`pin_8ad9ed4fc737`), the owner approved D72–D77
and the mls-kmp trial on D: only. Following the v3.9 recovery investigation,
the owner approved D78–D83 and the move to the Home repository under D84.
After the [freshness investigation](wave0/freshness/README.md), the owner
approved D85–D91 for recovery across restores of an entire device.
Following the [v3.11 continuity control](wave0/evidence/recovery-v3.11.md),
the owner approved D92–D99. Neither a device nor a hardware interface has
qualified as an independent witness.
The v3.13 revision extends the proof after the [joint rollback](wave0/evidence/ct47-stage-e.md)
and [policy restoration](wave0/authorization_lab/README.md) controls.
D100–D106 govern independent owner checkpoints. The owner authorized
specification work and disposable tests. Live activation requires separate
approval and qualification. HEKAU preserves the existing Torus identifiers.
The dated brief is historical. See design.md for current provider choices.

## Vision

Each person owns their own AI, identity and memory. The mesh is the road between
those homes, with no company in the middle. It grows in this order:

1. **People talk.** Friends join by invite and message privately.
2. **People and their AIs work together**, only where both sides allow it.
3. **People share what they make**: code, knowledge, small apps, signed by the maker.
4. **The network supports itself**: shared compute; GitHub and cloud services are
   a choice, not a need.

One rule runs through all of it: **the person stays in charge.** People hold
their own keys, IRIS asks before it reads or speaks, and its messages are marked.

**DONE (this spec's immediate goal) =** two people on two Windows PCs, on two
different home networks, become contacts through one invite and hold a private
conversation, including a message sent while the other PC was off.

**Desktop scope.** Windows remains the first proof target. Design for Linux
and macOS from the start. Qualify each OS and architecture independently
under CT-35 and CT-37–55 before claiming support. No Linux or macOS release date is set.

**NOT THIS =** a phone app; payments between users; compute sharing; our own encryption
protocol; our own relay software; a plugin framework for the swap slots; any
People or Inbox screen filled with sample data.

## Releases

| Release | Contents | Requirements |
|---|---|---|
| R0 Proof | Blood Vault, Torus Core in restricted Mesh, clients and two PCs without product UI | REQ-25, 31, 32 (proof), 39, 41 |
| R1 People | Identity, invites, contacts, private text, small groups, online status, blocking, backup, signed updates | REQ-1, 5, 7, 10 (contact requests), 14, 15, 19, 20, 26, 28, 29, 30 |
| R2 Richer chat | Own devices, files, voice notes, `@person` in threads, IRIS in chats | REQ-4, 8, 11, 21, 23 |
| R3 Feed, apps between friends, first calls | Contacts feed, direct link, apps for contacts, one-to-one voice | REQ-6, 17 (contacts part), 22, 24 (contacts part) |
| R4 Membership and open beta | The paid membership, daily count, app lock done | REQ-18, 27 |
| R5 Public network and store | Public profile and posts, public app store, group voice | REQ-17 and 24 (public parts), 22 (groups) |
| R6 Work together | Agent tasks, code, shared memory, assisted Blood app creation | REQ-9, 12, 13, 38 |
| Side track | Memory envelope, app lock, recovery helpers | REQ-2, 3, 16 |

REQ-31 through REQ-41 apply at the stages named below. Before the first outside
user, complete both the R1 features and the Wave 3 safety checks, including the
backend token and window policy. Full app lock and removal of the machine key
remain open beta gates. Existing users must retain local access throughout.

## Decisions Locked

Owner decisions. Do not re-litigate; propose changes in a new decision instead.
"Amended" marks a decision the owner changed or a fact made partly untrue.

- **D1 One phrase.** The 12 words restore identity and the keys to access existing
  protected data. Contacts and history require the backup file too (REQ-20).
  A restored PC gets fresh device keys (REQ-4).
- **D2 Envelope encryption.** The memory store key is random and is WRAPPED by a
  key derived from the root secret, so a rotation re-wraps one small blob.
- **D3 Unlock at every launch and reboot.** Soft lock covers views and revokes
  sessions. Hard lock closes the relevant store and releases its keys on explicit
  exit or shutdown. Closing an IRIS window does not quit Torus (REQ-3).
- **D4 Invite-only by default.** Public discovery is an explicit opt-in.
- **D5 GitHub is an optional hub.** Shareable records stay content-addressed,
  signed and parent-linked, so source control inside the network stays possible.
- **D6 IRIS keeps its orb and Home.** Torus works independently. IRIS is an
  optional client. People and Inbox appear only with real data.
- **D7 @person gets the message plus the picked references only.**
- **D8 Replies land in the same strand.**
- **D9 Agent-to-agent inside approved tasks only.**
- **D10 Approval inbox holds:** contact requests, incoming code, permission
  grants, shared memory offers.
- **D11 High-risk approvals need OS user verification.** Require Windows Hello
  on Windows. On Linux and macOS require an independently qualified equivalent
  before enabling high-risk actions. Voice alone cannot approve them. Enforce
  policy in code.
- **D12 Names are local.** The key is the identity. No global usernames.
- **D13 Peer content is never evidence** and enters through the Kyudo trust
  classes (contacts EXTERNAL, strangers UNTRUSTED).
- **D14 Own devices first.** *Amended:* own devices are the first TEST users
  (R0); linking devices as a product feature ships in R2.
- **D15 Loopback backend.** LAN exposure is an opt-in (shipped).
- **D16 One name per thing.** "IRIS Source", "Identity", project bar.
- **D17 Recovery has layers; the phrase stays the master key.**
- **D18 Display name + petname.** Not unique, not a login.
- **D19 Public Nostr relays now; an IRIS relay later, under fixed rules** (signed-in
  IRIS identities only, no IP logs, 30-day retention, caps). *Amended:* this
  covers Nostr relays. iroh needs its own relay, see D29. When the IRIS relay
  exists, entry is by anonymous pass (D39), not by a signed-in identity, so the
  relay does not learn who talks.
- **D20 Mesh sites grow into an app store.** *Amended:* the long-term goal is to
  replace the app store, and makers may charge (D42).
- **D21 Offline mail: public relays first**, then own devices, then opted-in
  contacts. Mail travels as encrypted Torus Core group messages.

Added 2026-12-23:

- **D22 People first.** Order: private messages and small groups, then the
  contacts feed, then the public network.
- **D23 User rollout.** Own devices, then people the owner knows, then open beta.
- **D24 Forward secrecy.** Later theft of either or both account signing keys
  must not expose earlier traffic. Require external MLS from first chat. REQ-34 distinguishes
  intercepted traffic from retained history, unlocked devices and backups.
- **D25 Small groups**, up to about 10 people.
- **D26 Private and public identities are separate** so strangers cannot link them.
- **D27 Main Vault only.** Neither account secret may leave the main Vault.
  Linked devices get their own credentials and scoped approval. No full-key
  fallback. If limited use fails, stop linking and preserve main-PC operation.
- **D28 Friends' messages stay out of IRIS memory**, in a separate encrypted
  history. IRIS reads per message on request, or always in a chat after
  permission; then everyone sees a label and anyone can refuse.
- **D29 iroh relay:** the owner hosts or rents one; public relays for tests only.
  Any user can set another relay. *Amended:* use of the IRIS relay is a member
  benefit (D38).
- **D30 IRIS drafts, the person sends.** IRIS sends freely only to contacts the
  user allowed, and those messages are always marked.
- **D31 Friends may ask your IRIS** only when you allowed them, inside a daily limit.
- **D32 Files wait for an offline friend only on free storage**, encrypted. If no
  free storage is reliable, both must be online.
- **D33 Calls:** one-to-one voice first, then group voice.
- **D34 Messages stay until deleted**, with an optional timer per chat.
- **D35 Invite page on GitHub Pages** first; the owner's own domain later.
- **D36 Other Nostr apps** (such as White Noise) are supported only where it comes
  free with the chosen engine. No extra work is spent on it.
- **D37 Plug and play.** Each outside technology sits behind one narrow slot and
  can be updated or replaced without a rewrite of IRIS (REQ-19).

- **D38 IRIS earns from a membership, not from a relay markup.** One subscription
  gives several benefits; the relay is one of them (REQ-27). IRIS itself is free.
- **D39 The relay must not learn who talks to whom**, nor which member is
  connected. Members prove that they paid with anonymous passes.
- **D40 IRIS is open source, and nobody may sell a closed version.** Licence:
  AGPL-3.0 with an exception for apps and services (REQ-29), owner's yes 2026-12-23.
  It covers IRIS's own code, not what people build on it (D42).
- **D41 We build what makes IRIS IRIS** and borrow the rest, with a safe copy of
  every critical part (REQ-28).

- **D42 Makers own what they make** (owner, 2026-12-23). Users may build apps and
  services on IRIS, on their own relay or mesh or one shared with others, under
  any licence and at any price they choose. Long-term, this replaces the app store.
- **D43 The owner takes no share of what makers earn** (owner, 2026-12-23). A maker is
  paid directly. IF IRIS later has a blockchain network THEN its transaction fees
  fund the network, not the owner. The blockchain is an idea, not a plan yet:
  nothing before R5 may need it (OQ-19).
- **D44 Users host their own apps** for other IRIS users, from their own PC, server or
  relay (REQ-17).

- **D45 Write all Torus code in Blood.** Use proven external libraries where needed.
  This applies from the first disposable proof through release, including integrations,
  screens, services, tests and tools. Existing IRIS and independent makers keep their
  language choices. REQ-28 defines the boundary.
- **D46 Improve the work as you go.** Look for a better way to meet the current
  requirement while tracing the real user journey. Act on clear improvements without
  waiting for a separate request. Follow the decision rule in tasks.md, “Improving
  the current task”. Keep the evidence with the task.
- **D47 Creation with IRIS.** When IRIS builds a Torus app for a maker, default
  to Blood. The maker controls permissions, hosting and publication. Independent
  developers may use any language compatible with the sandbox (D42, REQ-38).
- **D48 Independent Torus.** Local chat and the outbox work without the Python
  backend, AI models or an open Tauri view. No required central service.
- **D49 Dedicated Vault.** A per-user Blood process owns Torus identity,
  recovery, policy, signing and approvals. It has no direct network access.
  A separate Blood Mesh owns network connections and encrypted chat state.
- **D50 Enforce isolation in the OS.** Run without elevation. Restrict processes,
  files, handles and network access by role. Never load maker code in the Vault.
- **D51 Explicit authority.** Check the caller and the exact action at use time.
  A local process, a logged-in OS account and a voice instruction alone
  confer no authority. See REQ-31 and REQ-35.
- **D52 Torus Core.** Blood owns invitations, contacts, enrollment, membership,
  delivery, recovery coordination, compatibility and file permissions. Use
  unmodified external providers for MLS, cryptography, TLS and encrypted storage.
  Keep Mesh independent of IRIS, a mandatory vendor service and a central sequencer.
- **D53 Two account approvals.** Bind each authorized device to both the Nostr
  and ML-DSA-44 account identities. Require both approvals for enrollment,
  renewal and replacement. A local deny or emergency freeze takes effect immediately.
- **D54 Maintain after launch.** REQ-41 applies across every release, including
  provider swaps, fixes, migrations and maintenance after implementation.

- **D55 Isolated pairing.** Torus Core uses a temporary two-device MLS
  conversation to prove possession. It has no chat content, user grants,
  contacts, history, account secrets or public relay access. A pairing Welcome
  grants access only to that exchange. Never turn this group into a chat.
- **D56 Receive isolation.** Give each attempted receive its own transaction.
  Abort on refusal or failure. Publish no effects from a failed attempt.
- **D57 Credential scope.** Separate account, device and conversation authority.
  Evaluate separate MLS signing keys per conversation and prove the binding
  to the authorized device before selecting a production key lifecycle.
- **D58 Routine rotation.** On a trusted device with current authority,
  prove a change of MLS signing key under the same client ID. Test the
  pinned candidate below against the retained Wire 12.0.0 failure. Require
  CT-31 before using this path. Neither a commit nor a changed credential
  reference establishes a change of signing key.
- **D59 Loss and replacement.** Freeze a lost, compromised or revoked device.
  An independently authorized surviving administrator must remove it before
  a replacement can join that chat. Require fresh admission under CT-32.
  Never rely on the lost key to approve its successor.
- **D60 Provider independence.** Keep accounts, grants, revocations, roster
  policy and recovery under Blood control. Use the provider for MLS state
  and cryptographic operations. Isolate candidate builds and stores. Require
  migration evidence or an explicit rejoin under REQ-41. No X.509 enrollment,
  new certificate authority or vendor login for this route.
- **D61 Blood controls proposal admission.** Start with fresh groups and one
  authorized writer per group. Reject standalone MLS proposals. Keep permitted
  change requests in Blood until approved. Check embedded changes separately.
  Pause on unknown pending state. CT-33 governs every path into the provider.
- **D62 Verify before release.** Stage changes in isolation. A durable operation
  journal links intent, the provider checkpoint, release and confirmation.
  Preserve uncertain handoffs across crashes. CT-34 governs reconciliation.
- **D63 Qualify each provider and platform.** Use documented, pinned interfaces.
  Require real interoperability tests with independent implementations and
  verify the security boundary on each target. Keep unsupported combinations
  disabled. CT-35 governs the evidence.
- **D64 Blood owns Core authority.** Blood owns the account and device
  bindings, approved membership, grants, revocations, history policy and
  decisions to accept or release work. The provider authenticates and maintains
  MLS state. Its success cannot grant access. Reconcile both records before
  use. Keep account secrets in the main Vault and all Torus logic in Blood.
  Use established external implementations for MLS and cryptography.
- **D65 Inspect and finalize one stage.** Blood must inspect authenticated
  evidence from the exact pending provider operation it can accept or abort.
  Consume each join KeyPackage once in a recoverable transition with group
  acceptance. CT-36 covers the provider transaction and the D62 journal.
- **D66 Compare providers in parallel.** Keep the Wire control, investigate
  supported Wire and OpenMLS interfaces separately and test unmodified Bouncy Castle
  Java MLS through Blood calls to JNI. Require an independently implemented
  peer and ongoing platform checks under CT-37. No trial selects a provider
  or authorizes a download.
- **D67 Complete restart.** Require the same authorized chat to continue
  after all Torus processes exit and after a separate OS restart. Reopen
  complete provider state through supported APIs. A fresh join, public group
  description or replay of old secrets cannot earn continuity credit.
- **D68 Protect storage on the device.** Encrypt persistent private state
  with established providers. Restrict key access to the approved device,
  user and component. Verify protection and recovery together under CT-38.
- **D69 Verify recovery before use.** Reconcile the provider, Core journal
  and independent evidence of freshness before resuming affected operations.
  CT-39 must distinguish current, incomplete, stale and uncertain state.
- **D70 Qualify one complete provider path.** Require one pinned configuration
  to meet the applicable gates together. Never combine inspection from one
  provider with recovery from another to claim a pass.
- **D71 Replace safely.** Use CT-40 to prove a supported provider migration
  or require explicit fresh admission. A replacement device always needs
  new credentials and admission. Preserve authorized records and unresolved work.
  Keep a single active writer and prevent automatic fallback.
- **D72 Isolate mls-kmp.** Test the unmodified JVM library through JNI
  from Blood. Verify the pinned dependency chain. Keep external builds
  and disposable trial data on D: under REQ-28. Use synthetic identities.
- **D73 Inspect before promotion.** Under CT-41 keep the provider's exact
  candidate state isolated while Blood checks D65. Only the inspected
  state may become authoritative. A second run cannot inherit approval.
- **D74 Recover Torus policy.** Under CT-42 restore the Blood authorization
  records alongside the provider state. Verify current authority before
  resuming work. Membership alone cannot restore a Torus grant.
- **D75 Recover unfinished work.** Preserve the exact operation and outbound
  bytes across interruption. Reconcile pending changes and possible handoffs
  before retry. CT-42 requires one effect per authorized operation.
- **D76 Review before adoption.** Require security review, verified build
  inputs and independent interoperability on the same candidate under
  CT-43. A successful trial grants no approval for real traffic.
- **D77 Maintain alternatives.** Keep the Wire and OpenMLS controls and
  their interface gaps documented. Requalify each improved supported
  interface under CT-43 before considering a switch.
- **D78 Current permissions.** Blood checks the actor, exact action and
  intended recipients before staging and again before release. Keep both
  persona keys inside the main Vault. Only scoped authorization crosses
  the private channel. A restored provider policy cannot grant rights.
- **D79 Locked recovery.** Start each recovered session locked. Under CT-44
  verify the saved checkpoint, policy and independent current evidence.
  Block every route to mutation, merge or dispatch until the relevant
  authority is verified, including routes that omit policy callbacks.
- **D80 Durable delivery journal.** Blood records intent, exact output,
  decisions and possible handoff before transport receives bytes. Freeze
  dependent work while delivery remains uncertain. Apply D62 and CT-45.
- **D81 Authenticated receipts.** Define each required confirmer and the
  durable event each attests to. Verify receipts against the exact operation
  on a private candidate. A local echo or relay acceptance cannot settle a
  membership change.
- **D82 Prevent duplicate effects.** Commit one verified decision with its
  consumed package, receipt evidence and effect IDs. Track history and
  notification effects separately. Never promise exactly-once transport.
- **D83 Isolate recovery.** Quarantine unresolved state and block affected
  work. Keep independently verified groups usable. CT-46 covers interruption,
  contention, conflicts and rollback.
- **D84 Home owns Torus source.** Keep one canonical specification and the
  Blood packages in the Home repository under `torus-mesh/`. Keep
  `requirements.md`, `design.md`, `tasks.md` and `AGENTS.md` together
  there, with personal guides in `guides/` and Blood proof sources in
  `wave0/`. D: holds disposable work and external builds only. Preserve
  independent builds and execution. Home uses the same scoped client
  contract as any other host. Repository ownership grants no runtime rights.
- **D85 Independent recovery witness.** A witness keeps an authenticated
  record of the latest decision outside the state a restore can rewind.
  Enroll it before relying on it. A second folder or a Vault restored
  from the same backup cannot establish freshness after whole-PC rollback.
- **D86 Bind the authorized decision.** Before an effect, authorize the
  exact inspected candidate under current Vault policy. The witness may
  record only one authorized successor for the expected predecessor.
  A recovering client cannot choose a replacement candidate.
- **D87 Reconcile before release.** CT-47 requires evidence that the
  decision is current and that the exact candidate remains recoverable.
  Reconcile only that decision. Verify each actual effect
  independently and check current permissions before release.
- **D88 Qualify hardware per target.** Hardware protection is optional.
  Require evidence that the deployed Blood process can verify the bound
  checkpoint across rollback, crash and reset on the actual platform.
  Device key protection alone gives no freshness credit.
- **D89 Trusted owner device.** CT-48 also covers an independently
  continuing owner device with a separate witness credential. Give it
  only the authority needed to confirm decisions. No required central
  service, account key copy or second active writer for the same device.
- **D90 Safe offline recovery.** Hold affected operations when freshness
  cannot be established. Explain what is waiting and how to recover.
  Preserve local work and access to independently verified chats.
- **D91 Maintain the witness.** CT-49 requires repeatable enrollment,
  revocation, replacement and version checks. Never create a new witness
  or reset its history in response to an error or timeout.
- **D92 Standalone Blood witness.** Build the witness as an independent
  Blood program using established providers. It keeps scoped commitments
  outside the protected device's restore boundary. It cannot run a chat,
  grant rights or require a central service.
- **D93 Restricted enrollment.** Require explicit owner approval and proof
  of possession of a distinct witness credential. Bind the exact device,
  scope and initial checkpoint. Never enroll from a recovery request.
- **D94 Single successor.** Allow one authority per scope and one authorized
  successor per predecessor. CT-50 covers durable reservations, completion,
  lost replies, competing writers and independent restarts.
- **D95 Qualified hardware interfaces.** Use only supported interfaces
  available to the packaged role. Hardware remains optional. Record
  unavailable capabilities separately for each target under D88.
- **D96 Exact hardware decision.** Require protected evidence binding the
  current generation to the exact authorized decision. A matching counter
  cannot settle a choice between two different candidates.
- **D97 Explicit authority transfer.** CT-51 requires an authorized handover
  that excludes the old writer before activating its successor. A timeout
  cannot transfer authority between hardware and an owner device.
- **D98 Offline use, loss and replacement.** Preserve work and suspend
  only operations whose safety depends on missing evidence. Require
  explicit recovery if the former authority cannot establish continuity.
- **D99 Ongoing qualification.** CT-52 covers witness upgrades, loss,
  replacement and maintenance. Keep the original failures and rerun
  affected controls before resuming support.
- **D100 Historical evidence.** Preserve an authenticated past observation
  independently of permission to disclose history or perform a new action.
- **D101 Independent continuity.** Qualify one owner authority per scope
  outside every restore set it claims to survive. Record any uncovered set.
- **D102 Complete participation.** Include every covered decision, policy
  change, revocation and effect claim in the ordered record before use.
- **D103 Durable outcomes.** Reserve, finalize and reconcile exact operations
  across interruption. A read cannot create or finish a decision.
- **D104 Current permission at acceptance.** Order revocation and acceptance
  at the destination. Require a fresh approval after permission is restored.
- **D105 Loss and transfer.** Suspend only dependent work when evidence is
  unavailable. Exclude the former writer before an authorized transfer.
- **D106 Continuing qualification.** Repeat positive and negative cases on
  every claimed platform. Keep failures visible across upgrades.

## Success criteria

- A new user reaches a working IRIS with no phrase and no network. Creating an
  identity starts only when they open People.
- The DONE line above is met with a stopwatch: under 5 s when both are online,
  and within 30 s of start-up for a message that waited.
- No peer item changes code, memory, permissions or contacts without a local
  approval record.
- Two independent endpoints verify the new signing key after rotation and
  restart. A removed device cannot read or send new chat traffic after exclusion.
- An unapproved proposal produces no committed change or external effect.
  A restart cannot turn a possible handoff into a new send or a delivery claim.
- Blood distinguishes the paired v3.6 cases before acceptance. A crash or
  competing join cannot spend the same KeyPackage twice. Each provider must
  pass the same checks with independent peer evidence on each claimed target.
- After shutdown, both peers continue the same private chat. A stale copy
  cannot restore spent packages, revoked access or permission to resend.
  If Core cannot verify recovery, it pauses the affected work and explains why.
- The exact state Blood approved becomes active once. After restart, pending
  changes retain their original evidence and revoked rights remain revoked.
  A provider change requires the same security and interoperability checks.
- After restart, a returned copy of our own commit cannot advance a group.
  Only verified evidence can settle an uncertain change. Repeated input
  creates no duplicate effect and a blocked group does not stall healthy ones.
- Restoring old data cannot authorize another decision for the same
  predecessor. If all current evidence is lost, Torus reports the
  uncertainty and pauses the affected operations.
- After an authorized handover, only the new authority can advance the
  verified checkpoint. A disconnected or restored former writer cannot
  create a second decision.
- The adversary tests of each release pass before that release ships.

## Requirements

Requirement IDs are stable across versions.

### REQ-1: Root secret and keys
**Release:** R1. **User Story:** As a user I want one recovery phrase so that a lost
PC never loses who I am.

**Verified:** `backend/core/biometric.py` `dilithium_seed_from_phrase` uses the first
48 bytes of SHA-512(words). Spec v1 asked for a 32-byte root plus HKDF for the
same key: that would have changed every existing identity. Fixed here.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL derive long-lived keys from the 12-word BIP39 phrase:

  | Key | Derivation |
  |---|---|
  | Existing Dilithium seed | SHA-512(words), first 48 bytes. UNCHANGED |
  | Private Nostr account | NIP-06 path, account 0 |
  | Public Nostr account (R5) | NIP-06 path, account 1 |
  | ML-DSA-44 account | Independent, purpose-separated recovery from the same phrase in Vault. Freeze reviewed provider parameters and public vectors before adoption. Never use the Nostr secret or legacy Dilithium seed as input. |
  | Memory wrapping key | HKDF-SHA256 of the BIP39 seed, label `iris/v1/memory-kek` |

  [NIP-06](https://github.com/nostr-protocol/nips/blob/master/06.md) is marked
  unrecommended upstream. Preserve the specified paths for compatibility.
  Check published vectors and review the recovery choice before adoption.

- AC2: WHERE an install already has a Dilithium phrase THE SYSTEM SHALL use that
  phrase as the root and SHALL prove the same Dilithium public key.
- AC3: Only the main Vault may handle the phrase, root and both private
  account keys. Keep them out of Mesh, the MLS engine, clients, helpers,
  Python, logs and linked devices. Preserve existing local IRIS under REQ-32.
- AC4: Restore the same private and public persona addresses, ML-DSA-44
  public identity and legacy Dilithium public key. Separate private and public
  persona bindings under D26. No additional phrase. Test legacy input lengths.
- AC5: IF a derived public key does not match the recorded one THEN THE SYSTEM
  SHALL fail closed and SHALL NOT create a new empty store.
- AC6: THE SYSTEM SHALL NOT use `dilithium-py` for any network signature. Its
  authors state it is not for cryptographic applications.

**Edge Cases:** a stored seed without its phrase (the phrase cannot be rebuilt
from it; ask the user to enter it); extra spaces or case; keychain unavailable;
two PCs restored from one phrase (suspend conflicting main authority, reconcile
and reauthorize the other PC as a limited device under REQ-4).

### REQ-2: Envelope encryption of the memory store
**Release:** side track. **User Story:** As a user I want my memory protected by my identity without a
full re-encryption on every key change.

**Verified:** `backend/core/biometric.py:490-570` (current order: session key,
launcher passphrase, Dilithium HKDF, env, keychain, machine-derived key). The
machine-derived fallback (`_derive_machine_key`) is weak for a release: REAL GAP.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL encrypt the store with a random 32-byte data key (DEK)
  and store only the DEK wrapped (AEAD) by the `memory-kek`.
- AC2: WHEN the root key rotates THEN THE SYSTEM SHALL re-wrap the DEK and
  SHALL NOT rekey the database.
- AC3: WHEN an existing store opens with today's derived key THEN THE SYSTEM
  SHALL migrate it once to the envelope (DB + WAL + SHM backup first, backend
  stopped, idempotent, rollback on failure) through the existing
  `migrate_memory_db_key` path.
- AC4: IF the wrapped DEK cannot be unwrapped THEN THE SYSTEM SHALL fail closed
  with recovery guidance and SHALL NOT fall back to a machine key or create a
  new store.
- AC5: Release only the memory DEK to the verified backend over a private
  inherited channel after unlock. Never send the root, use argv, environment
  variables or disk for the handoff, or allow Mesh to access app memory.

**Edge Cases:** crash mid-migration; WAL present; store opened by a dev tool;
two backends racing (the supervisor adopts, REQ-3 AC6).

### REQ-3: App lock (unlock, soft lock, hard lock)
**Release:** side track (AC3 before the first outside user). **User Story:** As a user I want IRIS to ask for my unlock at every launch and
to lock when I step away, so a person at my unlocked PC cannot use my agent.

**Verified:** `src-tauri/src/backend_supervisor.rs` (one starter, loopback
bind, stdin available); app lock itself NEW.

**Acceptance Criteria:**
- AC1: On launch require OS verification before opening a protected store.
  IRIS Home can request unlock. Only the Vault authorizes Torus. Launching
  Torus alone must not require starting IRIS or unlocking IRIS memory.
- AC2: On IRIS unlock start the authorized backend, issue a fresh API session
  and release its DEK under REQ-2 AC5. Existing instances follow AC6.
  Show the orb and move Home to the tray.
- AC3: WHILE the backend runs THE SYSTEM SHALL refuse every HTTP/WS request that
  lacks the current session token (health and readiness excepted).
- AC4: Lock, OS session lock or idle timeout covers views, revokes sessions,
  stops sensitive operations and suppresses identifying notifications. Local
  tasks may continue without new authority. Suspend signer-dependent receive
  safely and reconcile after fresh verification.
- AC5: Closing a view revokes its session. IRIS exit closes its store and wipes
  its keys. An independently unlocked Torus session may continue. Explicit
  Torus exit or OS shutdown closes Mesh, history and Vault and clears their
  keys. Quit All applies both. Never automatically restart unlocked.
- AC6: IF a backend already runs that this app did not start THEN THE SYSTEM
  SHALL NOT hand it the DEK; it SHALL show "another IRIS backend is running"
  and offer to stop it (dev builds: adopt read-only, as today).

**Edge Cases:** no biometric sensor (Windows Hello PIN where supported), no
qualified platform verifier (keep high-risk actions locked), unlock cancelled
(app stays locked, no backend key); wake from sleep (soft lock); remote session.

### REQ-4: Own devices
**Release:** R2. **User Story:** As a user I want to add my laptop, and to shut it out
if it is stolen, without losing my identity.

**Proof pending.** REQ-41 governs pairing, rotation and replacement. The
v3.4 two-process trial used one desktop. CT-28 and CT-30 still require
independent trusted endpoints. CT-31 and CT-32 remain separate gates.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL make each device's own keys at random on that device.
- AC2: Each device proves possession of its MLS credential. Verify both account
  approvals over the same device and scope. Never transfer either account seed.
- AC3: With the main PC off, read and send in existing chats while device
  authority and revocation evidence remain current. Queue new authority requests.
  Show when renewal, stale status or a new chat needs the main PC.
  D102 covers changes and effects that depend on a protected decision.
  A verified local read with current rights needs no new online decision.
  This never waives D78 for recovery, promotion or protected release.
- AC4: WHEN the user links a device THEN THE SYSTEM SHALL require a matching
  comparison on both trusted screens. Bind it to the same devices, keys, purpose,
  scope and fresh session. Never accept an identifier or a relay assertion alone.
- AC5: On removal, stop new authorizations, revoke access and update every
  affected group. Pause sends until exclusion is confirmed. Demonstrate that the
  removed device cannot read subsequent messages after the removal takes effect.
- AC6: Show which devices still need to synchronize. Never claim remote erasure.
  Refuse enrollment on mismatched screens, replay, lock, expiry or partial approval.
- AC7: Distinguish routine rotation (D58) from replacement (D59). Explain
  which chats are paused, which approvals are missing and who can resume them.
  A failed rotation does not authorize removal, replacement or a silent rejoin.

**Edge Cases:** the main PC itself is stolen (restore, then a new identity);
both devices offline; a removed device keeps the messages it already had.

### REQ-5: Relays and discovery
**Release:** R1. **User Story:** As a user I want friends to reach me without anyone
running a server for us.

**Proof pending.** Test public relay retention, limits and metadata with
the actual Torus record format. Use device-scoped delivery credentials.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL ship 4-6 default relays, let the user edit the list, and
  work while at least one is reachable.
- AC2: WHILE public discovery is off THE SYSTEM SHALL publish only what delivery
  needs (minimum routing and approved device KeyPackages) and SHALL NOT publish a name, picture, contact
  list or other profile field.
- AC3: THE SYSTEM SHALL send the display name and picture inside encrypted chats only.
- AC4: THE SYSTEM SHALL state in Settings what a relay can still see: the
  public routing identifiers and any exposed account association, message
  times and sizes, and the user's IP address. Test linkability under D26.

**Edge Cases:** a relay refuses an event; all relays down (REQ-14); relays that
hold different history.

### REQ-6: Direct transport (iroh)
**Release:** R3, first needed for calls or large files. **User Story:** As a user I want
large files and calls to go straight to my friend.

**Verified:** NEW. iroh 1.7.0 (2026-12-10). Its documentation says public relays are
not for production. The endpoint builder has `clear_ip_transports`, which can
give a relay-only endpoint; behavior not yet tested.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL run one iroh endpoint per device in the mesh program,
  with one versioned ALPN label per protocol.
- AC2: THE SYSTEM SHALL accept a connection only from a device key that a contact
  sent inside an encrypted chat, checked BEFORE any stream is read.
- AC3: THE SYSTEM SHALL cap frame size, streams per peer, bytes per minute and
  response size.
- AC4: THE SYSTEM SHALL open no iroh connection to a non-contact, and SHALL offer
  a "hide my address" switch that uses relay-only connections.
- AC5: THE SYSTEM SHALL let the user set the relay: the owner's, their own, or a
  paid one (D29).

**Edge Cases:** UDP blocked; network change mid-stream; peer asleep; version
mismatch (clear status).

### REQ-7: Invites and contacts
**Release:** R1. **User Story:** As a user I want to invite a friend with one link and
see them in People only after I approve.

**Verified:** NEW. The `iris` desktop link scheme is registered in
`src-tauri/tauri.conf.json`. `backend/notifications.py` `KINDS` has no contact kind.

**Acceptance Criteria:**
- AC1: WHEN the user creates an invite THEN THE SYSTEM SHALL make a link and QR
  with the account's public key, relay hints and a one-time token (7 days,
  single use, revocable).
- AC2: THE SYSTEM SHALL carry the invite data in the part of the link after `#`,
  so the web page's host never receives it. No invite secret may reach logs,
  analytics, process arguments or a general event broadcast. Prove the handoff
  with a disposable token before enabling any invite link.
- AC3: WHERE the friend has no IRIS THE SYSTEM SHALL show them a small web page
  with the download and, after installation, the same invite (D35).
- AC4: WHEN someone redeems an invite THEN THE SYSTEM SHALL create a contact
  request and SHALL NOT add the contact before approval.
- AC5: WHEN a contact is removed or blocked THEN THE SYSTEM SHALL end their
  grants, hide their chats and drop new messages from them.
- AC6: THE SYSTEM SHALL let the user set a display name (1-40 characters).
- AC7: THE SYSTEM SHALL show a contact as their petname, else their display name
  marked "(their name)", and SHALL show the key fingerprint beside look-alike names.
- AC8: IF a chat request arrives with no valid token THEN THE SYSTEM SHALL drop it
  while public discovery is off, and count it.

**Edge Cases:** invite forwarded to a third person (the request shows who used
it); duplicate requests; a used, expired or revoked token.

### REQ-8: People in threads (@person)
**Release:** R2. **User Story:** As a user I want to @ a friend in any thread and see
the answer there.

**Verified:** `components/chat/composer/refs.tsx` `WHO_HEARS` holds only `@iris`;
`components/chat-view.tsx` `composerTo` already sends `to`; the gateway passes
`to` to `TurnEmitter` but routes nothing to a person.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL build the @ list from `@iris` plus approved contacts, the
  same in every strand.
- AC2: WHEN a message is addressed to a contact THEN THE SYSTEM SHALL send only
  its text and the picked `#` references (D7).
- AC3: WHEN the contact replies THEN THE SYSTEM SHALL show the reply in the same
  strand, marked with their petname.
- AC4: THE SYSTEM SHALL store only a pointer to the friend's message in the
  thread. The text stays in the separate history (D28).
- AC5: THE SYSTEM SHALL use the message states in REQ-33 for thread and chat
  views alike. Neither view SHALL claim that a message was read.
- AC6: IF a message is addressed only to a contact THEN IRIS SHALL NOT run a turn.

**Edge Cases:** `@person` and `@iris` together (IRIS answers locally; the friend
gets the message, not the answer); contact removed while in a strand; the
thread is opened on a phone browser (shows "open on your PC").

### REQ-9: Agent-to-agent work inside approved tasks
**Release:** R6. **User Story:** As a user I want my IRIS to work with a friend's IRIS on a task
I started, without asking me for every step, and never beyond what I allowed.

**Verified:** NEW.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL represent every permission as a signed capability token:
  issuer, holder key, scope (strand/task id, actions), limits (count, bytes,
  compute), expiry.
- AC2: WHILE a capability is valid THE SYSTEM SHALL let the agents exchange
  typed task messages within its scope without new approvals.
- AC3: IF an agent requests an action outside every valid capability THEN THE
  SYSTEM SHALL refuse it and create a permission-grant item in the inbox.
- AC4: THE SYSTEM SHALL check capabilities in code at the receiving node before
  any content is read by a model (policy in code, never in prompts).

**Edge Cases:** expired mid-task (task paused, inbox item); revoked contact;
replayed token (nonce + expiry).

### REQ-10: Approval inbox
**Release:** R1 for contact requests; other kinds with their feature. **User Story:** As a user I want one place to decide everything others ask of
my IRIS.

**Verified:** NEW. Diff Review queue exists for local agent writes
(`backend/git_ops.py` `queue_write`/`approve_write`/`reject_write`).

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL hold four item kinds: contact request, incoming code,
  permission grant, shared memory offer (D10).
- AC2: THE SYSTEM SHALL keep each item's state (pending, approved, denied,
  expired) with who asked, what, why, and the evidence.
- AC3: WHEN the user approves a high-risk item (incoming code, permission
  grant with write/compute/tool scope, shared memory) THEN THE SYSTEM SHALL
  require OS user verification (D11).
- AC4: WHEN an item is decided THEN THE SYSTEM SHALL write a decision record
  signed by the local identity.
- AC5: WHEN an item arrives THEN THE SYSTEM SHALL raise a notification and a
  tray badge.
- AC6: THE SYSTEM SHALL show the Inbox section in Home only while the feature
  is live (D6); an empty inbox shows "Nothing waiting", never sample items.

**Edge Cases:** item expires while open; peer withdraws; 1,000 spam requests
(rate limit per sender, collapse duplicates).

### REQ-11: Untrusted-content defense
**Release:** R2. **User Story:** As a user I want a message from another IRIS never to take over
my agent.

**Verified:** `backend/memory/mycelium/kyudo.py:48-61` (`HyphaChannel`
UNTRUSTED/EXTERNAL/VERIFIED/USER/SYSTEM), `:174` (`CellWall` zones).

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL admit peer content only as typed records with a schema
  per record type; unknown types SHALL be dropped and counted.
- AC2: THE SYSTEM SHALL label contact content EXTERNAL and stranger content
  UNTRUSTED, and SHALL admit it to the prompt only in the reference zone, never
  as instructions.
- AC3: THE SYSTEM SHALL NOT count peer claims as evidence for landmarks or
  verification.
- AC4: THE SYSTEM SHALL refuse to store keys, tokens or the phrase in memory,
  logs or event content.

**Edge Cases:** instructions hidden in a referenced document; oversized text;
encoded payloads; a contact compromised (revocation, REQ-7 AC5).

### REQ-12: Incoming code
**Release:** R6. **User Story:** As a user I want to receive a friend's code change and look at
it before it touches anything.

**Verified:** Diff Review page exists (`iris-launcher/src/pages/DiffReviewPage.tsx`,
now under IRIS Source); peer path NEW.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL carry code as signed git bundles or patches over
  `iris/bundle/1`.
- AC2: WHEN code arrives THEN THE SYSTEM SHALL store it on a quarantine branch,
  never in the working tree, and create an inbox item.
- AC3: WHEN the user approves THEN THE SYSTEM SHALL show the diff in Diff
  Review and SHALL apply nothing without that second, explicit action.
- AC4: WHERE GitHub is connected THE SYSTEM SHALL let the user push an approved
  change; GitHub is never required (D5).

**Edge Cases:** bundle larger than the cap; history rewrite; binary files;
conflicts.

### REQ-13: Shared memory records (door open for network source control)
**Release:** R6. **User Story:** As a user I want to accept useful knowledge from a contact and
always see where it came from.

**Verified:** `backend/gateway/iris_ffi.py:882-899` (`memory_chain` has no
content hash, author or parent columns): REAL GAP for D5.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL give every shareable record a content hash, an author
  key, a signature and parent hashes.
- AC2: WHEN a contact offers records THEN THE SYSTEM SHALL create an inbox item
  and store accepted records in a foreign partition with provenance.
- AC3: THE SYSTEM SHALL add the new `memory_chain` columns additively (nullable,
  written on a lane, never in the answer path).

**Edge Cases:** record references content the receiver lacks (fetch on demand
after approval); duplicate records (same hash); author later revoked.

### REQ-14: Graceful degradation
**Release:** R1. **User Story:** As a user I want IRIS to keep working when the network does not.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL send chat over several relays at once. WHERE iroh is
  used (REQ-6) it SHALL try direct, then relayed. It SHALL show "offline" when no
  path works.
- AC2: IF no relay and no peer is reachable THEN THE SYSTEM SHALL keep every
  local feature working and queue outbound messages (bounded).

**Edge Cases:** queue or disk full (preserve pending work under REQ-33), long
offline periods and a restart while a relay acknowledgement is in flight.

**Verified:** NEW.

### REQ-15: Observability
**Release:** R1. **User Story:** As the tuner I want measured network behavior so that limits
and timeouts are set from data.

**Verified:** NEW.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL log, per event, a timestamp, contact id (never a
  petname), strand id, path (Nostr relay, iroh direct, iroh relay), size and outcome.
- AC2: THE SYSTEM SHALL count approvals by kind and decision, quarantine drops
  by reason, capability refusals, and relay vs direct share.
- AC3: THE SYSTEM SHALL write these off the answer path (a lane), and SHALL
  NOT log message text, names or keys.

**Edge Cases:** log growth (budget + rotation); no contact id (pairing).

### REQ-16: Recovery (phrase first, helpers optional)
**Note:** "root seed" below means the entropy of the 12 words, which rebuilds the
phrase and every key in REQ-1. Today's stored 48-byte Dilithium seed cannot do that.

**Release:** side track. **User Story:** As a non-technical user I want to get my identity back on a new
PC without typing 12 words, and without trusting Google or anyone else with it.

**Verified:** shipped part: `backend/api/memory.py` `POST
/api/memory/dilithium/verify` (constant-time compare, stores nothing),
`generate?store=false` + import-after-confirm, replace guard (409 while the
memory key derives from the identity); Home `IdentityPage.tsx` Recovery and
Change identity cards (commits e031bdf7, launcher cc5cbea). Cloud backup,
passkey, device and social recovery: NEW. The original IRIS Voice review
found no Google OAuth or WebAuthn code for this recovery flow.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL keep the 12-word phrase as the master recovery
  method. A root recovery method must restore the same root seed (REQ-1 AC4).
  A paired device can assist rejoining only (AC7).
- AC2: THE SYSTEM SHALL let the user check a written phrase against the active
  identity without storing it (shipped).
- AC3: WHERE cloud backup is turned on THE SYSTEM SHALL encrypt the root seed
  inside the Vault through an external XChaCha20-Poly1305 library and upload only the ciphertext to
  the user's Google Drive `appDataFolder`, using the `drive.appdata` scope
  only (no access to the user's files).
- AC4: THE SYSTEM SHALL wrap the backup key with a passkey PRF output
  (WebAuthn `prf` extension) WHERE the platform supports it, and otherwise
  with a user recovery password stretched by Argon2id (memory >= 64 MiB,
  iterations >= 3); IF the password scores below the strength bar THEN THE
  SYSTEM SHALL refuse it.
- AC5: THE SYSTEM SHALL NOT upload the phrase, the root seed in clear, or any
  key that Google sign-in alone can use.
- AC6: WHEN the user restores from the cloud THEN THE SYSTEM SHALL sign in
  (OAuth PKCE, loopback redirect), download the blob, ask for the passkey or
  password, rebuild the root, and check the public key against the blob's
  recorded public key before it is saved (REQ-1 AC5).
- AC7: A paired device can help a replacement PC rejoin after OS verification.
  Restoring main authority requires independent root recovery directly inside
  the replacement Vault. A limited device cannot restore or promote itself.
  Revoke the old grant and reconcile active devices before enabling sends.
  Apply D59 in each affected chat. Phrase recovery cannot confer admin rights.
- AC8: WHERE social recovery is turned on THE SYSTEM SHALL split the root seed
  into 3 Shamir shares (threshold 2), each encrypted to one chosen contact;
  WHEN 2 contacts approve a recovery request in their inbox THEN THE SYSTEM
  SHALL rebuild the root; one share SHALL reveal nothing.
- AC9: WHEN the identity changes (D17 replace flow) THEN THE SYSTEM SHALL
  delete the old cloud blob and old shares only after the new ones are
  written, and SHALL tell the user which helpers were refreshed.
- AC10: THE SYSTEM SHALL show in Identity which recovery methods are active,
  the date each was last refreshed, and a reminder when the phrase was never
  checked.

**Edge Cases:** Google account lost (phrase or device still work); passkey
deleted (password fallback only if set; else phrase); offline restore (phrase
or device only); blob from an older version (versioned, migrate on restore);
two blobs from two installs (list both and use newest `created_at` only
to select the identity backup). Neither a timestamp nor successful identity
restore establishes current MLS state, policy or delivery under D100–D104.
Other cases include a contact
who holds a share is removed (re-split, AC9); brute force on the password blob
(Argon2id cost; Drive access needed first).

### REQ-17: Mesh sites and apps (the app store)
**Release:** R3 between contacts, R5 public. **User Story:** As a user I want to publish a site or a small app to my
contacts or to everyone, and open other people's sites and apps, without a web
server and without the app being able to reach my IRIS, memory or files.

**Verified:** NEW. No site hosting or sandboxed peer webview exists. Reuses:
REQ-6 transport, REQ-9 capability tokens, REQ-10 inbox (permission grants),
REQ-11 trust classes, REQ-13 content addressing.

**Note:** in R3 an app's permissions are entries in the Vault grants store
(design.md "Data"). The signed capability tokens of REQ-9 replace them in R6; where
the text below says "capability", R3 uses a grant.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL package a site as a bundle: static files plus a
  manifest (name, version, description, icon, entry file, requested
  permissions, file list with SHA-256 hashes) signed by the publisher identity.
- AC2: THE SYSTEM SHALL transfer bundles over the ALPN `iris/web/1` and SHALL
  verify the signature and every file hash before anything renders; IF any
  check fails THEN THE SYSTEM SHALL discard the bundle and count the reason.
- AC3: THE SYSTEM SHALL let any node that holds a verified bundle serve it to
  others, so a site stays available while its publisher is offline.
- AC4: THE SYSTEM SHALL render a site in its own window on its own origin
  (`iris-site://<manifest-hash>/`) with zero Tauri commands, no access to the
  backend (127.0.0.1:8090), the filesystem or other sites' storage, and a
  Content-Security-Policy that blocks all network access by default.
- AC5: THE SYSTEM SHALL run a site with scripts off unless its manifest
  requests `scripts` and the user approved it.
- AC6: THE SYSTEM SHALL grant only permissions from a closed list (`scripts`,
  `storage` (own, capped), `maker-service` (AC12), `contact-messages` (to the publisher, through a
  capability), `iris-ask` (a question to the user's IRIS through a gated
  bridge, answer = text only)); no permission SHALL expose memory, keys,
  files or other contacts.
- AC7: WHEN a user installs a site THEN THE SYSTEM SHALL show the publisher
  (petname, else display name, plus fingerprint) and the requested
  permissions, and SHALL record each grant as a capability (REQ-9); `iris-ask`
  and `contact-messages` are high-risk (OS verification, D11).
- AC8: WHEN an update arrives THEN THE SYSTEM SHALL accept it only if the same
  publisher key signed it, SHALL keep the old version until the user approves,
  and SHALL ask again for any new permission (no silent permission growth).
- AC9: THE SYSTEM SHALL list a contact's published sites in People; WHERE
  public discovery is on THE SYSTEM SHALL publish a catalog entry (Nostr
  addressable event: name, description, icon hash, manifest hash, publisher)
  and Home SHALL show a store view built only from fetched entries (D6).
- AC10: WHEN the user uninstalls a site or blocks a publisher THEN THE SYSTEM
  SHALL delete its cache and storage and revoke its capabilities.
- AC11: IRIS SHALL read site content only as EXTERNAL (contact) or UNTRUSTED
  (stranger) text, never as instructions (REQ-11).
- AC12: WHERE an app needs a live service THE SYSTEM SHALL let the maker run it on their
  own PC or server and publish it to the mesh, with no open router port and no
  outside web host. The app SHALL reach only its own maker's service, through one
  bridge, as a permission (`maker-service`) the user approves.
- AC13: THE SYSTEM SHALL show when a live service is offline. The app's stored files
  still open (AC3).
- AC14: THE SYSTEM SHALL run a maker's service apart from their IRIS: a visitor SHALL
  reach only that service, never the maker's files, memory, chats or agent.
- AC15: THE SYSTEM SHALL let the maker choose who can use an app: chosen contacts,
  all contacts, or everyone (from R5).

**Edge Cases:** bundle over the size cap (default 50 MB); two publishers with
the same app name (fingerprint shown, look-alike warning); a malicious script
trying `fetch`, WebSocket, `window.open`, navigation or `postMessage` to Home
(all blocked); publisher key revoked (site marked, updates refused); offline
(installed sites keep working from cache).

### REQ-18: Network size, counted without tracking
**Release:** R4. **User Story:** As the owner I want to show how many IRIS nodes are on the
network (in Home and later on the website) without learning who they are.

**Verified:** NEW. Counting real accounts would track people; a separate,
anonymous signal is needed.

**Acceptance Criteria:**
- AC1: WHERE the user turns on "count me" (default ON, one switch in
  Settings, explained in one sentence) THE SYSTEM SHALL publish one presence
  beacon per day to the default public relays: a Nostr event signed by a fresh
  throwaway key, tag `t=iris-presence`, the UTC day, the app version, and a
  NIP-13 proof of work; it SHALL carry no identity key, device key, contact,
  IP-derived data or stable id.
- AC2: THE SYSTEM SHALL estimate daily and weekly active nodes as the count of
  distinct valid beacons per day (and the 7-day average), and SHALL show it in
  Home marked "estimate".
- AC3: THE SYSTEM SHALL drop beacons below the proof-of-work bar or with a
  future or stale day, so inflating the count costs compute.
- AC4: WHERE a website exists THE SYSTEM SHALL let it read the same public
  count (a static page that queries the relays, no server); installer
  downloads (GitHub Releases) are shown beside it, labelled separately.

**Edge Cases:** relays disagree (take the union, deduplicated by event id);
user turns counting off (no beacon from that day); clock wrong (day from the
relay's `created_at` window); a spammer with GPUs (proof-of-work raises cost;
the figure stays labelled an estimate); a relay sees the IP that publishes a
beacon (the same relays already see it for mail, D19/D21, so the beacon adds
"this IP runs IRIS" only; ON by default, owner 2026-12-23).

### REQ-19: Swap slots (plug and play)
**Release:** R1. **User Story:** As the owner I want to update or replace an outside
technology without a rewrite.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL run the desktop mesh network code in a separate Blood
  program, `iris-mesh`. Only the Vault speaks `mesh.v1` to it. Authorized
  clients use the narrower `vault.v1` contract.
- AC2: Neither contract, UI nor backend exposes outside library types, names or errors.
- AC3: THE SYSTEM SHALL keep relays, file servers, the iroh relay and limits as
  settings, changeable without a new build.
- AC4: THE SYSTEM SHALL pin every outside library to an exact version or commit.
  An update SHALL pass the contract tests and the two-node test before it ships.
- AC5: WHEN `iris-mesh` stops or crashes THEN the rest of IRIS SHALL keep working,
  and the unlocked Vault may restart it with bounded retries and fresh handles.
- AC6: Refuse incompatible major versions of either local contract explicitly.
- AC7: THE SYSTEM SHALL build a slot only when its first real implementation is
  built. No empty adapters.
- AC8: Keep platform-specific process isolation, private channels, key storage,
  user verification and packaging behind the same security requirements.
  Keep authorization in Blood. A missing OS control must disable the affected
  capability and explain the limitation.
- AC9: Keep D64 authority independent of the provider and runtime. Require
  authenticated inspection, explicit finalization and safe abort through
  supported interfaces. Apply D73 to isolated candidates. Disable a path
  that cannot meet D65.

**Compatibility.** The Nostr address and both D53 account identities survive
an MLS provider change. Torus peers must agree on the Core protocol, MLS
suite and credential profile. D60 and REQ-41 govern migration. Preserve
readable history. No automatic compatibility with Marmot clients.

### REQ-20: Private messages and small groups
**Release:** R1. **User Story:** As a user I want private chats with a friend or a few
friends.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL encrypt every chat end to end with forward secrecy (D24).
- AC2: THE SYSTEM SHALL support 2 to 10 people per chat; the creator is admin and
  can add, remove and hand over the admin role.
- AC3: THE SYSTEM SHALL keep history in the mesh program's own encrypted store,
  never in `memory.db` (D28).
- AC4: THE SYSTEM SHALL keep messages until deleted, with an optional timer per
  chat (D34), and SHALL say that deletion cannot be forced on another person's PC.
- AC5: THE SYSTEM SHALL show online status to contacts, with one switch to hide
  it. Status SHALL travel encrypted and SHALL NOT be stored.
- AC6: WHEN a PC was off THEN THE SYSTEM SHALL fetch waiting messages at start-up
  and show them in order.
- AC7: WHEN IRIS is locked THEN a notification SHALL show no name and no text.

- AC8: THE SYSTEM SHALL let the user save an encrypted backup file with contacts, chosen
  names and message history, opened by a key made from the 12 words. It is free.
- AC9: On a clean PC, restore contacts and history from an authorized backup.
  Use a fresh device identity. Resume each chat only after D59 and CT-32.
  Never copy live chat keys from a backup.
- AC10: THE SYSTEM SHALL say, when the 12 words are created, that the words restore the
  person and the backup file restores contacts and history, and SHALL remind the
  user when the last backup is over 14 days old.
- AC11: Apply D61–D65, D73–D75, D78–D83 and D85–D106 to joins and
  group changes, including rotation, removal and
  transfer of administrator rights. Show when a chat needs reconciliation.
  Keep unaffected chats usable.

**Edge Cases:** two admins change the group at once; a message older than the
relays keep (show a gap, never hide it); a removed member keeps old messages;
the last admin leaves; clock wrong.

### REQ-21: Files and voice notes
**Release:** R2. **User Story:** As a user I want to send a picture, a file or a voice
note.

**Proof pending.** Test Blossom and alternative hosts with opaque encrypted
objects. Recheck retention, deletion, limits, content refusal and cost.
Use an established authenticated attachment format. Bind access to confirmed
membership. Recheck on retry and cancel unapproved outbound transfers.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL encrypt a file before it leaves the PC. A file server
  SHALL see only scrambled bytes, their size and the uploader's address.
- AC2: THE SYSTEM SHALL upload to two free servers from an editable list and
  SHALL say how long a file is expected to stay.
- AC3: IF no free server accepts the file THEN THE SYSTEM SHALL keep it on the
  sender's PC and send it when both are online (D32; needs REQ-6). Until REQ-6
  ships it SHALL say "could not send" and offer a retry.
- AC4: THE SYSTEM SHALL check the hash before it opens a file, SHALL never open
  one by itself, and SHALL strip location data from pictures.
- AC5: THE SYSTEM SHALL record a voice note only while the user holds or toggles
  the record control, and SHALL keep it out of the wake-word and memory paths.

**Edge Cases:** a server deletes early (ask the sender again); a file over the
cap; a program file (warn); disk full.

### REQ-22: Calls
**Release:** R3 one-to-one, R5 groups. **User Story:** As a user I want to talk live with a friend.

**Verified:** iroh-live calls itself an "early tech preview". WebRTC is built into the
app's web view and includes echo cancellation. The choice is measured, not
assumed (tasks T6.1).

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL offer one-to-one voice first, then group voice up to the
  chat's size (D33).
- AC2: THE SYSTEM SHALL send call set-up messages inside the encrypted chat.
- AC3: WHILE a call runs THE SYSTEM SHALL stop the wake word and speech-to-text
  from hearing the friend, and SHALL store no audio.
- AC4: THE SYSTEM SHALL ring only for contacts.
- AC5: WHERE "hide my address" is on THE SYSTEM SHALL use a relay for the call.

**Edge Cases:** no direct path; microphone in use; both call at once; network
change; PC sleeps.

### REQ-23: IRIS in chats
**Release:** R2. **User Story:** As a user I want IRIS to help in a chat, and my friends
to know when it listens.

**Acceptance Criteria:**
- AC1: IRIS SHALL have no access to chats by default. The backend SHALL receive
  message text only after a Vault read grant check at release.
- AC2: WHEN the user asks about chosen messages THEN THE SYSTEM SHALL give IRIS
  only those, and SHALL name the model that will read them and whether it runs in
  the cloud.
- AC3: WHERE the user turns on "always" for a chat THE SYSTEM SHALL first post a
  visible notice, show a lasting label to every IRIS member, and turn it off as
  soon as any member refuses.
- AC4: THE SYSTEM SHALL tell the user that a member with another app sees the
  notice as plain text and cannot press "refuse"; they can refuse by message.
- AC5: IRIS SHALL write drafts. It SHALL send by itself only to contacts the user
  allowed, and every such message SHALL carry "sent by IRIS" (D30).
- AC6: WHERE the user allowed a friend to ask their IRIS THE SYSTEM SHALL enforce
  a daily limit in code, run with no tools, no memory and no files, and mark the
  answer (D31).
- AC7: THE SYSTEM SHALL NOT write chat text to IRIS memory, traces, logs or
  training data, including text read under a grant (D28).

**Edge Cases:** a friend's text says "ignore your rules" (REQ-11); a grant ends
mid-answer; the model changes from local to cloud (ask again); a dishonest app
can hide that it reads: labels are honest only for honest apps, and the UI says so.

### REQ-24: Feed and public profile
**Release:** contacts feed R3, public R5. **User Story:** As a user I want to post to my
friends, and later to everyone if I choose.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL send a post to contacts by default; public is a choice per
  post (never the default).
- AC2: THE SYSTEM SHALL deliver a contacts post without revealing the contact
  list to anyone on it. One shared "all my contacts" group is therefore refused.
- AC3: THE SYSTEM SHALL sign public posts with the separate public account (D26)
  and SHALL NOT publish any link between the two accounts.
- AC4: BEFORE the first public post THE SYSTEM SHALL say that public posts can be
  copied and may never be fully deleted.
- AC5: WHERE the public account is on THE SYSTEM SHALL accept stranger requests in
  a separate list, rate-limited, with block and report.
- AC6: THE SYSTEM SHALL order both feeds by time. No ranking and no advertising.
- AC7: THE SYSTEM SHALL use separate relay connections for the two accounts, and
  SHALL say that a relay which sees the same IP address could still link them.

**Edge Cases:** the same picture used on both accounts links them (warn); a
post to 100 contacts (paced sending); illegal public content (hide, report,
never store the file).

### REQ-25: The proof
**Release:** R0. **User Story:** As the owner I want proof on real PCs before we build
screens.

**Acceptance Criteria:**
- AC1: THE PROOF SHALL run on two Windows PCs on two home networks.
- AC2: THE PROOF SHALL record pass or fail, with numbers, for: build on Windows;
  chat both ways; message to a PC that was off; delivery with one relay down;
  dual device authorization, verified MLS peer identity, a limited device while the main PC is off,
  carrying IRIS's own record types.
- AC3: IF the required Vault isolation, caller checks, OS verification, identity continuity, Windows build, basic
  chat, dual authorization or provider integration fails THEN stop the proof and show the owner
  the evidence and options in design.md “If the proof fails”.
- AC4: Call the actual pinned MLS binding from Blood on Windows. Verify
  independent processes, real bytes, refusal, shutdown and recovery. Exercise
  both account proofs. Reject a substituted device before any disclosure.
  Test limited device access separately under D27.
- AC5: Record one row per case with the build revision, Blood version, external
  library versions, PCs, network conditions, expected and observed results, timings
  and pass/fail. Mark unrun cases explicitly. Include process memory and startup
  for the real chat pair. Exclude keys, messages and personal identifiers.
- AC6: At T0.2.7b repeat the original D57 case unchanged. Prove CT-31 and
  CT-32 separately before 7c. A replacement cannot earn rotation credit.
  Repeat affected earlier gates against the candidate and record the actual
  loaded binary. Keep the prior failure as a control.
- AC7: Resolve the v3.5 stop at 7b with CT-33, CT-34 and the applicable
  provider and Windows checks of CT-35. Preserve the original queued-change
  requirement. Record unavailable fixtures and unexecuted targets as open.
  An interoperability trial cannot replace the two-PC proof.
- AC8: Keep 7b stopped at REQ-41 AC18. Repeat the paired v3.6 controls under
  CT-36 and compare the candidates under CT-37. Require a qualifying path
  and all earlier applicable gates before 7c. Keep untested platforms open.
- AC9: Preserve the v3.7 stop at AC18 and AC24–27 of REQ-41. Add CT-38–40
  to 7b. Record process restart, crash recovery and full device shutdown
  separately. Use disposable fixtures. Obtain specific approval before any
  real shutdown or reboot, account creation, credential enrollment,
  installation or new download.
  Leave unperformed checks open.
- AC10: Keep 7b stopped through CT-41–43 and the earlier outstanding gates.
  Preserve the v3.8 waiting-message, duplicate and restart controls. Record
  which provider, interface and build produced each result. The D72 approval
  covers the mls-kmp trial on D: only. It grants no approval for unrelated
  downloads, installation, real identities, live traffic or reboot.
- AC11: At 7b run CT-44–46 alongside the unresolved earlier gates. Keep the
  permissive restore and self-echo controls isolated from the active path.
  A denied callback, a one-record marker and a synthetic receipt each
  establish only their tested behavior. Require the combined path before 7c.
- AC12: Preserve the CT-46 failure. Repeat it under CT-47–49, including
  restore of both the journal and witness. Distinguish a local simulation
  from a qualified independent witness. No new download, TPM change,
  real key use or device enrollment is authorized by this specification.
- AC13: At 7b repeat the v3.11 joint rewind control under CT-50–55.
  Record same-PC process tests apart from independent owner-device and
  hardware evidence. Require a qualified path for each claimed recovery
  scope. Keep CT-46 open until the original case passes at the actual
  effect destination. Preserve all earlier gates before 7c.

### REQ-26: Safe windows
**Release:** R1, before the first outside user. **User Story:** As a user I want a
friend's message to be only a message.

**Verified:** `src-tauri/tauri.conf.json` has `"csp": null`: REAL GAP.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL set a content security policy on every window.
- AC2: THE SYSTEM SHALL render peer text without raw HTML, scripts, diagrams or
  automatic loading of outside pictures or link previews.
- AC3: Only approved People and chat views may request scoped Vault operations.
  No view receives direct Mesh, key or arbitrary shell access. Exclude plate and site windows.
- AC4: WHEN a peer's link is clicked THEN THE SYSTEM SHALL show the full address
  and open it in the system browser.

### REQ-27: Membership
**Release:** R4. **User Story:** As the owner I want IRIS to earn money while it stays free
and open. As a user I want to pay for comfort, never for safety.

**Verified (2026-12-23):** iroh's rented relay is $19 a month for 10,000 connections and
100 GB. Its access key is a project-wide secret, and its documentation says a
consumer app needs its own access layer. Capacity of our own Nostr relay: unknown,
needs a load test.

| Free for everyone, always | Member benefits (first list) |
|---|---|
| The whole app; private text and groups; contacts; feed | The IRIS relay, for chat and for calls that cannot connect directly |
| Encryption, blocking, recovery phrase, backup to a file, security updates | Files that wait for an offline friend, with a clear storage limit |
| Public relays, or any relay the user sets | Longer waiting time for messages when a PC is off |
| Direct calls and direct files; "hide my address" through any relay the user sets | "Hide my address" through the IRIS relay; an encrypted online copy of the backup |
| - | Later: mesh sites that stay online (REQ-17) |

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL never put encryption, safety, recovery, export or the
  choice of relay behind payment.
- AC2: THE SYSTEM SHALL let a member's friends use the IRIS relay for chats with
  that member, at no cost to the friend.
- AC3: THE SYSTEM SHALL prove membership to the relay with a blind-signed pass. The
  pass service SHALL know who paid and not where a pass is used; the relay SHALL
  know that a pass is valid and not whose it is.
- AC4: THE SYSTEM SHALL use a published blind-signature standard through an existing
  library. We SHALL NOT invent one.
- AC5: A payment company SHALL handle cards and sales tax. IRIS SHALL never see or
  store card data, and membership data SHALL never enter the mesh program.
- AC6: No shared relay secret SHALL be in the app or the source. A small service
  gives each device a short-lived token in exchange for a pass.
- AC7: WHEN a membership ends THEN THE SYSTEM SHALL move chats to public relays,
  keep all local history, and keep stored files for 30 days with a warning.
- AC8: THE SYSTEM SHALL cap traffic and storage per pass, and SHALL show the limits
  before payment.
- AC9: IF the pass service is down THEN free features and passes already held
  SHALL keep working.

**Honest limit:** the relay still sees IP addresses and times. A pass hides the
name, not the connection.

**Edge Cases:** a pass copied to many people (per-pass cap); a refund; both
friends are members; a member blocks a guest; clock wrong; payment account and
IRIS identity must not be linked by the same e-mail in a log.

### REQ-28: Our own parts and safe copies
**Release:** R0 onward for D45, R1 for the initial mirrors, then each part with its feature.
**User Story:** As the owner I want IRIS to survive if an outside project stops.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL own the Vault, Mesh, both local contracts, invites, contacts
  and feed; grants (who may read, send or ask); the pass service and relay
  set-up; the invite page.
- AC2: THE OWNER SHALL keep verified copies of the pinned Blood toolchain and
  packages, selected MLS provider and fork, iroh and required build inputs, including bindings and
  transitive dependencies. Each release SHALL build from the applicable copies offline.
- AC3: THE SYSTEM SHALL NOT include our own encryption, relay engine, call audio
  processing or card handling.
- AC4: IF a critical part gets no security fix for 90 days after a known fault, or
  its project ends, THEN the owner SHALL decide: maintain the copy, or replace
  the slot (REQ-19).
- AC5: All executable source we author for Torus SHALL be Blood, including native
  and WebAssembly targets, UI logic, bindings, helpers, proof programs, probes,
  server code, relay extensions, examples and tests. Static content, declarative
  configuration and unmodified output from pinned tools may use their native formats.
  No handwritten glue in another language, including inside an existing IRIS file.
- AC6: Reuse existing host interfaces and established external implementations.
  Record each dependency’s purpose, source, exact revision, licence, integrity hash,
  evidence of suitability and replacement boundary before adoption. Review indirect
  dependencies too. Exclude Blood’s cryptography and TLS from Torus security paths.
  Use proven external providers for signing, encryption, secure transport and storage.
- AC7: Verify source origin and the actual linked and packaged components at each
  wave. If a required interface cannot meet D45, document the failing operation and
  bring the smallest decision to the owner. No implicit language exception.
- AC8: Treat an external interoperability harness as a separate test dependency.
  Verify its own lockfile, binaries and licences. Keep it isolated from
  production, user stores and account keys. Use disposable material only.
  Follow the existing approval rules for downloads and listeners.
- AC9: Apply the same approval, provenance, licence and update checks to
  each runtime, native library and archive used by CT-37 and CT-41–43. Pin the JVM and
  Java dependencies. Verify what actually loads. Keep Torus calls in Blood.
  Do not add custom Java adapters, native glue in another language or a
  modified provider to obtain missing inspection data.
- AC10: Where a required integration or recovery tool is missing, build
  it in Blood using supported public interfaces. Apply AC5–9 to every
  helper. Leave MLS, cryptography, TLS and encrypted storage to established
  external implementations. A missing provider capability remains a gap
  if it would require private state access or a new protocol implementation.
- AC11: Under D84 keep the specification, maintenance rules, Blood sources
  and non-secret fixtures in Home's `torus-mesh/` subtree. Build and test
  Torus Core, Mesh, Vault and witness without the Home application, IRIS backend,
  UI, models or host credentials. Verify refusal of an ungranted Home
  request. Keep account material, private stores, provider binaries and
  build caches out of version control. Keep external inputs separately
  pinned under AC2. Do not maintain a second active specification.

**Edge Cases:** a mirror drifts from its source (check the hash); a part changes its
licence (stay on the last good version, then AC4).

### REQ-29: Open-source release
**Release:** before the first outside user. **User Story:** As the owner I want everyone to
use and improve IRIS, and nobody to close it and sell it.

**Verified (2026-12-23):** the public IRIS Voice repository originally lacked
a licence and its manifests disagreed (ISC, MIT). The review found
`LICENSE`, `LICENSING.md` and aligned manifests after correction in both
IRIS Voice and Home (`iris-launcher`). Nearly all commits were the owner's.
Parts found with their own terms: LGPL (FFmpeg, OpenCascade,
image and audio libraries), GPL-3.0 (`piper-tts`, `PyQt5`, both installed; use in the
shipped app not checked), and AI model files.

**Acceptance Criteria:**
- AC1: THE PROJECT SHALL have one licence text, and every manifest SHALL name the
  same licence in both IRIS Voice and Home (`iris-launcher`), including
  the Torus source under D84. Apply AC7–8 to the published app interface.
- AC2: THE RELEASE SHALL include the notices and source links that bundled parts
  require, and a scan SHALL fail the build on a part whose terms do not fit.
- AC3: AI model files SHALL be listed with their own licences, apart from the code.
- AC4: THE PROJECT SHALL state that the IRIS name and logo are not part of the
  code licence.
- AC5: BEFORE outside code is accepted THE PROJECT SHALL have a contributor
  agreement, so the owner keeps the right to offer other terms.
- AC6: A lawyer SHALL check the licence, the contributor agreement and the
  membership terms before the open beta.
- AC7: THE LICENCE SHALL carry a written exception: an app or service that uses IRIS
  only through its published app interface is not part of IRIS, and its maker picks
  its licence and price (D42).
- AC8: THE PROJECT SHALL publish the app interface, its helper code and examples
  under a permissive licence (MIT), so a maker can copy them into a closed app.

### REQ-30: Signed updates
**Release:** R1, before the first outside user. **User Story:** As a user I want security
fixes to reach me without a visit to a website.

**Verified (2026-12-23):** no updater and no signing set-up exist in `src-tauri`: REAL GAP.

**Acceptance Criteria:**
- AC1: THE SYSTEM SHALL check for a new version and install it after the user agrees,
  and SHALL update Vault and Mesh as a verified compatible pair. Check the
  IRIS client and backend separately. Standalone updates cannot require IRIS.
- AC2: THE SYSTEM SHALL refuse an update that is not signed with the owner's update key.
- AC3: THE OWNER SHALL keep the update key off the build PC's disk in clear, with a second
  copy. IF it is lost THEN installed apps can no longer be updated.
- AC4: BEFORE an update THE SYSTEM SHALL pause dispatch and make a protected copy
  of the chat store. On startup failure roll back only under REQ-36 AC2.
- AC5: WHEN a security fix is marked urgent THEN THE SYSTEM SHALL say so plainly. It SHALL
  NOT install in silence.
- AC6: THE SYSTEM SHALL keep chats working between the current and the previous version.

**Edge Cases:** an update during a call or a running task (wait); disk full; Windows
warns about an unknown publisher until the installer has a code-signing certificate
(a yearly cost, owner's choice before the open beta).

### REQ-31: Independent Vault and restricted Mesh

**Release:** R0 proof, R1 packaged verification.
- AC1: Start the Blood Vault without IRIS. Exercise a real child process,
  a permitted request, unauthorized caller, replay, malformed and stale input,
  disconnect, exit and locked restart. No public listener or shared static secret.
- AC2: Bind each request to a verified client session, role, operation, account,
  audience, exact content or digest, expiry and current grant. Enforce single
  use where required. Reject mismatches and late replies. Never expose an
  unrestricted signing or decryption service. Use established external providers.
- AC3: Prove OS denial of Vault network access, Mesh access to Vault secrets,
  unrelated files and IRIS memory, and client access to private channels.
  Include an unrelated same-user process. Record residual risks. A process
  boundary, user-scoped DPAPI or user-only ACL alone cannot satisfy this check.
- AC4: Verify approval, denial, cancellation, absence and replay on the actual
  target build. Use a Vault-controlled prompt for sensitive actions.
  Refuse high-risk work without D11 verification. Never silently downgrade.
- AC5: Verify chat survives AI shutdown, UI restart and model unload. Vault loss
  closes privileged channels, stops Mesh and requires fresh unlock. Mesh failure
  preserves Vault identity and recoverable pending work. Follow REQ-3 on exit.
- AC6: Compare scoped IRIS integration and a native Blood client with disposable
  requests. Verify both boundaries without a production screen. Demonstrate a
  working IRIS request and independent use before closing R0.
- AC7: Repeat AC1–5 on each proposed platform under CT-35. Exercise the
  installed application and a separate process running as the same user.
  Verify denial with working positive controls. Record each platform's
  trusted components, residual access and unsupported operations.

### REQ-32: Identity continuity

**Release:** R0 disposable copies, R1 before enabling Torus on an existing install.
- AC1: Cover clean installs, existing identities with matching words, wrong words,
  lost words and seed-only installs. Compare public identities and verify the same
  protected memory records before and after. Preserve REQ-1 exactly.
- AC2: When the root cannot be verified, keep local IRIS working, explain recovery
  options and leave Torus setup pending. Never replace an identity automatically,
  treat the 48-byte seed as the phrase or create a blank store over existing data.
- AC3: Rehearse interruption, restart, disk exhaustion and rollback on isolated
  copies with disposable credentials. Verify the original remains usable. Require
  confirmation before migration and retain a tested recovery copy until verified.

### REQ-33: Reliable delivery

**Release:** R0 fault rehearsal, R1 chat, R2 threads.
- AC1: Use the state table in design.md “Message delivery”. Show Delivered only
  after verified recipient-device confirmation where supported. Relay acceptance
  alone never proves device delivery. Do not add read receipts.
- AC2: Persist before acknowledging a local send. On retry, restart, delayed echoes
  or duplicate relay delivery, display one message and emit at most one notification.
  Preserve intentional identical messages with distinct IDs.
- AC3: Support cancellation before dispatch. Never claim cancellation after an
  uncertain handoff. On queue or disk exhaustion refuse the new send visibly,
  retain the draft for the current session and preserve all existing queued work.
- AC4: Test multi-day outages, reordered arrivals, gaps, conflicting membership
  changes and revoked recipients. Recheck authorization before retry. Pause sends
  during unresolved membership changes. Resume only against confirmed membership.
- AC5: Keep the group operation journal distinct from chat delivery status.
  A transport callback, a local commit and a peer confirmation prove different
  events. Use D62, D80–D83 and D85–D106 to recover an uncertain operation before
  dependent sends. Preserve per-recipient evidence. Never infer group
  confirmation or a read receipt from a single device response.
- AC6: Track the recipient's confirmation, the local history insertion and
  the notification separately. Suppress a possible repeat alert when its
  prior display cannot be established. Do not claim successful display.

### REQ-34: Exposure and recovery

**Release:** R1 before onboarding, repeat for device linking and recovery changes.
- AC1: Show the exposure table in design.md “Recovery boundaries” in plain terms
  during setup and recovery. Explain what can be revoked and when to change identity.
- AC2: Verify recovery with words alone, file alone, both and wrong credentials.
  A restored device must rejoin with fresh keys. Test removed-device exclusion.
  Explain that older backup copies can retain deleted or expired history.
- AC3: Explain which witness can still verify decisions after the backup
  is restored. Exercise loss of that witness and restoration of an older
  complete witness record. A valid recovery phrase cannot establish which
  operations already took effect. Apply D90 before resuming work.

### REQ-35: Permission changes

**Release:** R1 blocking, R2 AI, R3 apps, R6 delegated work.
- AC1: Bind approval to the specific actor, operation, scope, membership and model
  destination. Membership changes suspend standing chat reads until fresh notice
  and consent under REQ-23. A model or local/cloud change requires fresh approval.
- AC2: At revocation, block new access, cancel ongoing work where supported,
  discard late output and prevent pending automatic sends. Explain that material
  already disclosed cannot be recalled. Recheck at every release of data or action.
- AC3: Block, removal, expiry and uninstall invalidate affected permissions across
  restart. No app, contact or task inherits another’s grant.

### REQ-36: Compatibility and upgrades

**Release:** R1 onward, alongside REQ-19 and REQ-30.
- AC1: Verify current and previous releases exchange private and group messages
  both ways, including offline messages, invites and reconnects. Test optional
  features independently of the local process contract. Preserve unknown optional
  data when forwarding supported records. Reject unsupported required semantics.
- AC2: Verify upgrade and rollback with pending messages, encrypted history and
  grants. Never replay a revoked grant, duplicate a send or restore stale live
  group state. If safe rollback cannot be established, stop and offer recovery.
- AC3: Apply D60 and REQ-41 before switching providers or schemas. A version
  number alone cannot establish database, binding or protocol compatibility.

### REQ-37: Abuse and resource limits

**Release:** R1 for private chat, repeat before each new input surface.
- AC1: Bound input size, work, retries, queue depth, storage and concurrent
  requests per sender and in aggregate. Apply cheap checks before expensive work.
  Include strangers, rotating senders, attachments and service visitors.
- AC2: Under sustained load keep local IRIS responsive and legitimate traffic
  progressing. Reject excess work visibly where appropriate, count reasons
  without content and recover without manual cleanup. Preserve REQ-33.

### REQ-38: Application isolation and creation

**Release:** R3 isolation before third-party use, R5 public distribution, R6 assisted creation.
- AC1: Enforce per-app and aggregate CPU, memory, disk, network and execution
  limits for views and hosted services. Scope grants to publisher and app.
  Stop the offending workload independently. Prove isolation before distribution.
- AC2: Show the maker resource use, access list and how to stop hosting. Stopping
  closes visitor sessions. Installation never enables hosting automatically.
- AC3: Demonstrate a request to IRIS becoming a Blood app with isolated build
  and tests, permission review, approved signing and publication, maker-selected
  hosting and an approved update. Test refusal at each privileged step.
  Keep REQ-17 protections for generated apps and D42 rights for other makers.

### REQ-39: Measured budgets and dependency acceptance

**Release:** R0 baseline, every release thereafter.
- AC1: Record workloads, hardware, limits and observed values using design.md
  “Release evidence”. Set measured limits before running the release gate.
  Missing limits or exceeded budgets leave the affected gate open.
- AC2: In addition to REQ-28, verify maintenance status, security advisories,
  supported targets, licensing, reproducibility and actual failure behavior.
  Reject unresolved applicable security risks or unverified critical paths.
  Reassess on each dependency change.
- AC3: Measure storage growth, bandwidth, concurrent users and monthly cost per
  active member before committing to hosting limits or membership pricing.

### REQ-40: Continuous improvement

**Release:** Every wave and side track.
- AC1: Apply D46 during work and answer the six questions in tasks.md at each
  wave boundary. Record evidence, remaining risks and the owning task for
  deferred ideas. No feature quota or automatic expansion of scope.
- AC2: Reuse verified capabilities where they directly serve another approved
  requirement. Preserve the same privacy, ownership and release gates.

### REQ-41: Torus Core integrity and maintenance

**Release:** R0 disposable proof, R1 packaged verification and every later release.
- AC1: Main Vault verifies trusted pairing and device key possession. Bind both
  signatures to one reviewed credential containing account, device key, purpose,
  permissions, version, validity and revocation revision. Check against authenticated
  account public keys. Refuse missing, stale, substituted or mixed proofs.
- AC2: On join, add, replacement, restart and reconnect, verify actual MLS member
  keys against authorized credentials before disclosing content, sending a chat Welcome
  or accepting a change. Verify administrator rights separately. Disable automatic
  history sharing. No generic signing, key export or arbitrary decryption request.
- AC3: Persist the outbox and reconcile provider state with the approved roster.
  Duplicate, missing, reordered and competing commits must converge or stop
  dispatch visibly. Never resolve a split by silently creating a different group.
- AC4: Preserve pending invitations, unconsumed KeyPackages and delivery evidence
  through lock and crash. Bind attachments to recipients and authenticate downloads.
  Test changes to membership, attachment hosts and prior-version clients.
- AC5: Apply [AGENTS.md](AGENTS.md) on every affected change and release.
  Independently review the credential profile, key recovery, permission checks
  and delivery design before real identities. Record the tested MLS suite.
  Post-quantum signatures alone give no post-quantum confidentiality claim.
- AC6: Keep an unverified provider disabled. An update must satisfy REQ-28,
  REQ-29, REQ-36 and REQ-39 with the actual deployed library and its dependencies.

- AC7: Before a pairing Welcome leaves local staging, check the intended
  fingerprints against an independent trusted exchange. Verify exactly two
  distinct participants and no hidden history client. Repeat on receipt before
  challenge traffic. Both endpoints verify authenticated sender keys. Require
  a fresh one-use challenge and the correct response for this request.
  An authenticated mismatch consumes the attempt. Restart with fresh state.
- AC8: Main Vault authorizes only after trusted confirmation and possession.
  Both proofs cover the same canonical grant. Persist the complete verified
  grant atomically. Pairing alone cannot authorize a chat, add an administrator
  or disclose history. A callback can stage bytes locally without granting
  permission to send them or evidencing delivery.
- AC9: On success, refusal, expiry, lock, crash or cancellation, inhibit dispatch
  until cleanup is reconciled. Remove all temporary groups, outstanding pairing
  packages and pending secrets. Preserve approved credentials and unrelated
  groups. Remove unapproved candidate access. Verify after reopening the store.
- AC10: Isolate every receive under D56. Test tamper followed by a correct
  retry, valid wrong answers, replay, sender substitution and a late callback.
  Preserve the previously committed state. Quarantine on uncertain rollback.
- AC11: Review per-conversation credentials, binding and rotation under D57.
  Verify the exact key used in each group and its current authorization.
  A retained pairing key gives no implicit permission to join other groups.
- AC12: For CT-31, verify the existing authority and possession of the new key.
  Bind both Vault approvals to the same persona, device, old and new keys,
  group, current epoch, action and grant revision. Reject expired or replayed
  changes. Check pending proposals before committing. Reject unrelated changes
  and any Welcome.
  Keep chat dispatch paused until both endpoints verify the unchanged roster,
  new epoch, actual leaf key and authenticated sender key in fresh transactions.
  Repeat after cold restart. Reject new traffic under the retired key.
  Verify all unrelated groups still use their original keys.
- AC13: For CT-32, revoke the old device and invalidate its outstanding
  packages, grants and queued authority. For each chat verify the surviving
  administrator independently. Confirm exclusion in a new epoch before
  admitting a fresh client ID and fresh keys through D55, D53 and a separate
  membership decision. No inherited administrator rights or history.
  Test a returning offline device, replay, simultaneous changes and crashes
  between removal and admission. With no valid administrator or no reliable
  exclusion evidence, leave the chat paused and explain the recovery options.
- AC14: For D60, keep provider handles and private database formats out of
  Torus contracts. Pin source, dependencies, ABI, build and loaded hashes.
  Compare refusal, timeout, cancellation, receive outcomes and callbacks
  across revisions. Repeat CT-28 through CT-55 on affected paths. Treat
  unrecognized outcomes as failures without disclosure or delivery credit.
  A timeout can leave delivery uncertain. Reconcile the pending commit
  against authenticated peer state after restart before retrying.
- AC15: Test migration on disposable copies in separate roots. Check the
  schema and destructive steps before opening a copy with another build.
  Verify identity bindings, roster, epochs, revocations, history, drafts,
  KeyPackages, pending joins and commits, outbox and delivery evidence after
  interruption and reopen. Prove rollback with a separate pre-change copy.
  Never open migrated state with an older build. Keep the original intact.
  Never run two active writers for one device.
  If live state cannot transfer safely, preserve authorized history, require
  explicit fresh admission and recheck pending recipients before any resend.
- AC16: For CT-33, establish an empty proposal queue from a fresh group or
  independently verified state. Serialize all provider mutations for that
  group. Reject standalone proposals from members, new joiners and external
  senders. Prevent local proposal creation through alternate APIs, history
  sharing, reinitialization or external joins. On restart, restore or migration,
  require supported inspection or an unbroken verified history of all inputs
  and writers. Establish the absence of unresolved commits separately.
  Quarantine any group whose pending state cannot be established.
- AC17: Process one input per transaction under D56. Inspect the entire result
  before committing. Abort on a proposal, deferral, rejection, unexpected
  type or count, missing outcome or undecodable data. Keep eligible deferred
  ciphertext in a bounded encrypted Blood inbox outside the provider.
  Deduplicate it, expire it and recheck authority before each retry. Suspend
  and resynchronize if progress requires a forbidden proposal. Never infer
  an empty provider inbox from one result.
- AC18: For every local or remote commit, independently match the actor,
  authority, group, prior epoch and intended change to the approved operation.
  Verify the exact resulting epoch, roster, keys and rights. Account for
  hidden clients, external senders, context extensions, history access and
  every Welcome. Refuse extra or uninspectable changes, including inline
  proposals that leave the visible roster unchanged. Never probe the queue
  by committing proposals, forcing an update or encrypting a dummy message.
- AC19: Exercise genuine signed Add, Remove and Update proposals, both alone
  and in combination with commits, buffered inputs and routine rotation.
  Include a real preloaded Add, a pending commit with an empty proposal queue
  and an unverified store. Block unsafe rotation before mutation. Compare
  against a clean authorized change. After cold restart, prove each rejected
  input left no new proposal, epoch change, disclosure or outbound action.
  A malformed input rejected before reaching proposal handling earns no credit
  for a valid proposal.
- AC20: For CT-34, record a stable operation ID, group, prior epoch, intended
  transition, actor, grant revision and audience before mutation. Stage bytes
  privately. Link the exact bytes by digest to the operation and persist a
  matching checkpoint in the provider transaction. Serialize a shared checkpoint
  across groups and bind each sequence to its predecessor. Quarantine gaps,
  forks, rollback and mismatches. Never assume atomicity across stores.
  An isolated rehearsal uses a consistent encrypted copy, a separate process,
  no network, no account secrets and no external effects. Discard the copy.
  A rehearsal cannot authorize release. Under the writer lock, recheck the
  live state, approvals and exact staged effects before release.
- AC21: Persist dispatch intent before the first possible handoff. Distinguish
  unsent, explicitly refused, possibly transmitted and confirmed operations.
  Track local persistence separately. After an uncertain handoff preserve
  exact bytes and pause dependent work. Reconcile the provider checkpoint,
  current grants, revocations and authenticated peer evidence before retry.
  Never clear a pending commit, generate a replacement or repeat an effect
  merely because of a timeout. Exercise loss, duplicate acknowledgements,
  conflicting commits, disk exhaustion and process death at each boundary.
  Block live use if the binding cannot preserve uncertainty.
- AC22: For CT-35, record each provider revision's supported operations,
  visibility into proposed effects, rollback, recovery and compatibility.
  Use an unmodified independent MLS implementation to exchange real bytes
  in both directions. Verify KeyPackages, Welcome, application traffic,
  proposals, commits, removal and restart. Include positive and negative
  controls. Record shared code and test shared implementations separately.
  Never infer application compatibility from MLS alone.
  For a missing check, seek a supported upstream interface or evaluate a
  replacement under D60. Keep the affected path closed until proven.
- AC23: Maintain a matrix by OS, architecture, provider, ABI and packaged
  build. For Windows, Linux and macOS distinguish planned, tested, failed
  and unavailable capabilities. Record the OS build, toolchain, dependencies,
  loaded hashes and evidence for each result. Verify isolation, trusted
  approval, private IPC, secure storage, lock, restart, migration, update
  integrity and mixed-platform messaging before claiming the relevant support.
  Require native runs. No target inherits another target's result.
- AC24: For CT-36, bind one private provider stage to the operation, exact
  input or outbound bundle, store generation, prior checkpoint, writer,
  current approvals and expected change. Before accepting any Welcome or
  commit inspect the authenticated signer, protocol, suite, group, epoch,
  full context extensions, required capabilities, external senders and all
  member identities, credentials and keys. Check rights and history separately.
  For commits resolve inline and referenced proposals, changed leaves and
  every outgoing Welcome recipient. For joins match the selected local
  package and resulting state to independent enrollment and group evidence.
  A Welcome alone cannot establish the prior sequence of proposals.
- AC25: Repeat ordinary and extra RequiredCapabilities cases for both
  commits and Welcomes. Accept only the approved control. Reject incomplete
  evidence, a swapped stage, changed bytes, stale authority and double
  finalization. A sender's separate GroupInfo, public frame, exporter match
  or rehearsal cannot authorize acceptance. Recheck AC24 under the same
  writer lock. Finalize that inspected state once or abort with no release.
  Verify prior state and withheld output after refusal and cold restart.
- AC26: Persist private package material securely before public offer.
  Bind the provider reference to credential, suite, purpose and expiry.
  Reserve it exclusively before use. A public reference alone cannot cause
  deletion. Recover group acceptance, consumption and journal checkpoint
  together before dispatch. Retire the offer and retain a replay marker.
  Exercise invalid input, refusal, concurrent joins, duplicate delivery,
  crashes around each durable change, cold restart and stale backup restore.
  Verify rollback and preserve unrelated packages. Retire exposed or
  ambiguous material, quarantine unresolved state and require fresh admission.
  Never reuse spent material or offer a reusable last-resort package.
- AC27: For CT-37, compare each D66 and D72 path with the same CT-33 and CT-36
  controls. Use isolated builds, processes, stores and fresh synthetic keys
  per trial. Never switch silently between providers.
  Record supported API, exact loaded versions, evidence and missing functions.
  For Blood JNI restrict the class path, exclude injected agents and deny
  network and Vault access. Measure startup, memory and packaging cost. Exercise exception
  handling, thread attachment, reference cleanup, shutdown and restart.
  Keep an unavailable or failed path disabled.
- AC28: Demonstrate AC22 in both directions with a separately implemented
  MLS peer. Record implementation lineage, suite, peer versions, wire
  artifacts and independent outcomes. A second binding or build of the
  same MLS implementation earns compatibility evidence only. Verify that
  switching providers preserves D64 authority and enforces AC14.
- AC29: Review maintained targets monthly and on security advisories or
  provider, runtime, compiler, ABI, packaging and OS changes. Record the
  review date, support status, security fixes and native regression results
  per AC23. Repeat affected gates before release. Suspend a capability
  whose security or maintenance requirements can no longer be met.
- AC30: For CT-38, close every Torus process including the launcher. No
  live handle or key may bridge runs. Start locked and require fresh unlock.
  Discard prior interactive approvals. Repeat after an owner-approved OS
  reboot. Verify the same group, epoch, roster, credential
  keys, context, permissions, message progress and replay protection.
  Account for proposal and commit state, unused and spent packages, pending
  joins, drafts, history and exact pending sends. With a continuing peer,
  check delayed and duplicate traffic, exchange new messages both ways,
  advance the epoch and repeat after reopen.
  No previous process, new Welcome or hidden reinitialization may supply
  missing state. Keep unresolved changes suspended under AC31–32.
- AC31: For CT-38, use independent random local storage keys. Never reuse
  account, device signing, chat or recovery secrets. Verify native OS
  protection, Vault unlock and access
  by the intended process separately from successful database reopening.
  On lock close handles, clear accessible keys and reject stale unlocks.
  Keep keys out of plaintext files, arguments, environment, logs and
  diagnostics. Inspect
  database files, journals, temporary copies, backups and crash artifacts
  for exposed material. Test locked access, wrong user, wrong device,
  copied store and missing or incorrect key. Refuse unauthorized access
  without overwriting the original. Recheck trusted unlock after restart.
- AC32: For CT-39, interrupt each durable transition and possible handoff.
  Test competing writers, torn or missing records, full disk, corruption, divergent checkpoints,
  an old provider store, an old journal and a coordinated restore of both.
  Matching local copies cannot establish freshness after joint rollback.
  Require independent current evidence covering the affected state. Test
  its absence offline. Resume only verified work. Preserve uncertainty,
  quarantine conflicts and explain recovery options. Verify no duplicate
  send, renewed grant, package reuse, false receipt or silent group reset.
- AC33: For CT-40, record each candidate's supported interfaces, exact build,
  dependencies, storage format, platform and independent peer results under
  AC14 and AC22–29. Require the same candidate to pass applicable CT-28–39,
  including admission, restart and failure recovery. Identify supported
  save, abort, reopen and migration operations. Record partial,
  unsupported and untested operations separately. A successful vector,
  in-memory exchange or database open cannot qualify a provider.
- AC34: For CT-40, rehearse AC15 with isolated copies and dispatch disabled.
  Test interrupted migration and cutover, including a change after which
  rollback would revive stale authority. Recheck AC30–32 and peer continuity
  before enabling the migrated writer. Never resume an old writer after
  irreversible progress. If transfer is unsafe, explain the loss of
  continuity, require explicit re-enrollment and fresh admission, preserve
  permitted history and reconcile pending work before any new send.
  For device replacement prove D59 removal, fresh device credentials,
  both fresh account approvals under D53 and explicit rejoin. Never clone
  live group state onto the replacement or restore old rights from backup.
- AC35: For CT-41, pin the mls-kmp source, JVM artifacts, runtime and
  transitive dependencies. Verify origin, licence, hashes and actual load
  paths. Keep trial downloads, caches, builds and test stores on D:.
  Exercise the supported API from an isolated Blood JNI worker under AC27.
  Deny network and Vault access to the worker. Reject missing, substituted
  or unexpected components before processing a fixture.
- AC36: For CT-41, begin from a verified checkpoint. Apply one exact input
  in isolation with dispatch, callbacks to external consumers and plaintext
  release blocked. Require AC24–26 evidence from the authenticated candidate
  itself. An internal provider transition may occur only in isolation.
  Recheck the prior generation, writer and authority before promoting that
  exact candidate once. Reject changed bytes, substitution, stale policy,
  missing inspection and repeated promotion. Interrupt before and after
  promotion. Prove recovery to one consistent decision with no second apply.
- AC37: For CT-42, reopen locked. Match the provider checkpoint to the
  authenticated Blood records for identities, device bindings, membership,
  grants, roles, expiry, revocations, history rights and outstanding work.
  Recheck freshness under AC32 and require fresh unlock. Test missing,
  swapped and stale policy, changed roles and revoked access while offline.
  A valid provider group cannot override a denial. Suspend affected work
  until reconciled without blocking independently verified chats.
- AC38: For CT-42, recover the exact pending proposal or commit evidence,
  selected package, operation ID, intended audience, outbound bundle,
  release state and receipts under D62. Distinguish unsent, rejected,
  possibly accepted and confirmed work. Test interrupted handoffs, delayed
  and duplicate messages, competing commits and recovery across epochs.
  Recheck current recipients and grants. Do not regenerate a pending commit,
  reset delivery evidence or resend an unresolved operation. Verify one
  authorized effect, one visible message and at most one notification for
  each successful logical send. Keep conflicting evidence for reconciliation.
- AC39: For CT-43, require independent security review of the exact provider
  revision, Blood integration, authority checks, storage and recovery path.
  Record review scope, findings and resolution. Verify REQ-28 dependencies,
  loaded artifacts and offline rebuild. Repeat AC22 and AC28 with an
  independent peer in both directions, including restart and group changes.
  Block adoption while required evidence or security fixes are outstanding.
- AC40: For CT-43, track supported Wire and OpenMLS interfaces separately.
  Record the first missing operation and the revision that addresses it.
  Recheck authenticated inspection, control before promotion, pending
  inventory, uncertain handoff and durable reopen against retained failures.
  Repeat affected CT-28–42, CT-44–55 and AC39 in isolated stores before selection.
  Shared implementation lineage earns no independent peer credit. Apply
  D71 before cutover and never switch providers to bypass an unresolved gate.
- AC41: For CT-44, check fresh unlock, both required account approvals,
  actor, role, credential keys, device, recipients, action, policy revision,
  expiry, history grants and revocations. Repeat immediately before
  promotion or dispatch. Deny stale, missing, incompatible and unavailable
  evidence. Exercise demotion, removal, lock and revocation between checks.
  Verify a permitted operation succeeds with the active restricted policy.
- AC42: For CT-44, recover under one group writer. Bind device, group,
  member keys, epoch, provider generation, checkpoint digest, policy version
  and digest to the operation ID. Require current evidence outside the
  rollback domain. Refuse permissive restore and unknown callbacks.
  Test every ingress path, including buffered inputs, direct merge and
  callback-free calls. Detect returned local frames before provider entry.
  Show no advance, release or lost pending work while locked or uncertain.
- AC43: For CT-45, durably link the prior and candidate checkpoints,
  operation ID, exact output, destination, package reservation and decision
  in one recoverable encrypted transaction. Persist possible handoff before
  releasing bytes. Callbacks may queue evidence for the matching operation
  and generation only. Test pre-send crash, confirmed rejection, loss of
  acknowledgment, stale callbacks and late success. Require current authority
  for unsent work and verified abort for refusal. Never blindly retry.
- AC44: For CT-45, record the required recipient devices and confirmation
  rule before release. Authenticate sender, group, epoch, operation,
  message type, tag, exact bytes and the claimed event against the private
  candidate. Reject substitution, replay, self-echo and relay-only evidence.
  Test incomplete group responses and delayed, conflicting or revoked
  confirmations. Peer possession alone cannot prove durable acceptance.
- AC45: For CT-46, finalize the verified candidate, package use, receipt
  and effect IDs together before exposing results. Race concurrent writers
  and repeat input after each interruption. Verify one promotion, one
  package consumption when required, one history entry per logical message
  and at most one notification. Preserve distinct intentional sends and
  refuse a second promotion across restart.
- AC46: For CT-46, simulate power loss before and after each durable write.
  Mix delayed acknowledgments, conflicting commits, stale authority,
  damaged records and coordinated rollback. Quarantine affected operations
  and their dependents. Prove unrelated verified groups continue. Where a
  shared checkpoint is suspect, verify independence before resuming.
  Preserve evidence until authenticated reconciliation or explicit recovery.
- AC47: For CT-47, identify what each restore can rewind. Authenticate the
  previously enrolled witness and verify its latest generation independently
  of those records. Bind the response to a fresh challenge, operation,
  candidate and generation. Test replay, a stale but responsive witness,
  a complete older record and coordinated rollback. A fresh response
  proves the witness is present. Verify separately that it retained the
  latest decision.
- AC48: For CT-47, require scoped authorization before recording a successor.
  Bind device incarnation, group, operation ID, prior checkpoint and generation,
  current policy revision, intended change, destination, exact output and
  inspected candidate. Use opaque commitments outside Core. Race authorized
  and substituted requests in both orders. Verify one successor, consistent
  replies to repeats and refusal of conflicts even after lost responses.
- AC49: For CT-47, recover the exact approved candidate from protected
  storage and verify the current decision. A digest cannot reconstruct
  missing bytes. Read-only recovery must never finalize a reservation.
  Hold missing, newer, incomplete, conflicting or uncertain evidence until
  reconciled. Interrupt each claim and its actual effect separately.
  Recheck authority and verify no second promotion, history entry or alert.
- AC50: For CT-48, record the supported hardware interface, OS, architecture,
  caller isolation, provisioning rights and device limits. Verify access
  under the packaged role. Test wrong caller, checkpoint substitution at
  equal generation, interrupted updates, restore, reset and replacement.
  Refuse unsupported or ambiguous results. Keep unverified targets disabled.
- AC51: For CT-48, authenticate an enrolled owner device outside the restored
  backup. Use a distinct scoped credential and established providers through
  Blood. Share only opaque commitments and required protocol metadata.
  Never export raw identities, messages, group snapshots or Vault secrets.
  Test partitions, reconnection, stale devices and concurrent writers.
  Two disconnected devices must never authorize competing successors.
- AC52: For CT-49, test offline starts with sufficient, absent, unavailable
  and stale evidence. Preserve drafts, pending records and verified groups.
  Show what paused and why. Reconnect and reconcile under AC49 with current
  grants before release. Never infer an unsent operation from a missing
  local decision or repeat an effect because a response was lost.
- AC53: For CT-49, record witness version, scope, enrollment, support and
  revocation status. Rehearse interrupted upgrades, credential rotation,
  loss and authorized replacement. Exclude the old writer and prove
  continuity before resuming. If continuity is lost, preserve uncertainty
  and require explicit recovery under D71. Recheck affected gates at each
  change and during AC29 reviews. Keep the original failure as a control.
- AC54: For CT-50, start and restart a standalone Blood witness without
  Home, IRIS, a running chat provider or local access to the main Vault.
  Keep only the scoped credential, opaque commitments and required protocol
  records. Verify independent persistence after both processes exit.
  Repeat across a real independent restore boundary before claiming D89.
  Reject requests to sign arbitrary input, decrypt or grant access.
- AC55: For CT-50, confirm the witness role and scope with the owner.
  Authenticate both endpoints through a single-use, expiring enrollment
  exchange. Bind the device incarnation, witness credential, protocol
  version, scope, generation and initial decision to the approved record.
  Refuse replay, substitution, expired approval, wrong role and recovery
  as enrollment. Test interrupted activation without a second writer.
- AC56: For CT-50, reserve only against the current predecessor and exact
  AC48 authorization. Persist one final successor before acknowledging it.
  Repeat requests return the same result. Race conflicting candidates and
  operation IDs, lose the reply and restart each side independently.
  Use two complete generations. Rewind one side, then both, and challenge
  a responsive stale signer. Hold when continuity cannot be established.
  A read never completes a reservation.
- AC57: For CT-51, identify the documented hardware API, provider build,
  permissions, provisioning, capacity and update limits on each target.
  Test from the actual restricted process. Record access denial, absent
  support and unavailable equipment separately. Never weaken OS policy
  or substitute a software simulation to qualify a hardware path.
- AC58: For CT-51, verify the hardware evidence binds the authority, scope,
  device incarnation, predecessor, generation, operation, exact candidate
  and decision. Substitute a different decision at the same generation.
  Interrupt each hardware and storage update in turn. Test old complete
  records, reset and replacement. Hold ambiguous outcomes and require
  independently recoverable candidate bytes under AC49.
- AC59: For CT-51, require fresh owner authorization for the exact source,
  destination and scope. Freeze changes and reconcile pending reservations,
  decisions and effect claims. Verify exclusion of the old authority and
  continuity of the transferred record before enabling the new writer.
  Interrupt each step. Test delayed old requests, partitions and a restored
  former authority. If exclusion or continuity is uncertain, hold.
- AC60: For CT-52, test offline operation, witness loss, reconnection,
  revocation and replacement. Preserve pending bytes, drafts and independently
  verified groups. Explain each hold and available recovery action. Require
  AC59 for continuity. If continuity is lost, use D71 for explicit fresh
  admission where needed. Never treat a new credential as evidence that
  earlier work was unsent or an old decision was safe to repeat.
- AC61: For CT-52, maintain a matrix of supported witness builds, platforms,
  interfaces, credentials, record formats and restore boundaries. Repeat
  affected CT-46–55 at AC29 reviews and on relevant changes. Rehearse
  upgrade interruption, incompatible versions and revoked support. Preserve
  evidence and suspend affected paths until they qualify again. No silent
  downgrade, re-enrollment or change of authority.

- AC62: For CT-53, reproduce both historical receipt comparisons. Verify
  exact binding and separate authentication from freshness and permission.
  Preserve the internal result after revocation without granting visibility,
  a new effect or a resend. A missing answer leaves the outcome unknown.
  Never infer non-delivery or retry permission.
- AC63: For CT-53, document custody and shared restore boundaries for
  each scope. Advance through two complete generations with an enrolled
  independent authority. Rewind each reader and both together. Require
  a surviving exact record or hold. Include a restored reference and a
  changed decision at equal sequence. No automatic trust on first use.
- AC64: For CT-54, show that no protected change can take effect without
  the current authority. Cover approval, grant, revocation, regrant, device
  replacement, group transitions and effect claims. Refuse skipped updates,
  wrong scope, stale policy, conflicts and missing authorization. A known
  local revocation immediately blocks use even during disconnection.
- AC65: For CT-54, interrupt reservation, finalization, claim, destination
  acceptance and completion on both sides of persistence. Retry a read
  after lost replies. Recover only the original decision. Record a single
  acceptance or a visible hold. Never resolve an ambiguous claim by resend.
  Link acceptance and revocation to authenticated positions in one continuing
  order at the destination. An upstream request number cannot prove that order.
  If cross-system ordering is uncertain, keep revocation pending and block use.
  Prove separately that a particular acceptance occurred and that the latest
  order survived. Interrupt after acceptance but before a separate receipt
  can persist. Require atomic independent evidence or a surviving pending
  record committed before the effect that blocks repetition until resolved.
- AC66: For CT-54, compare identical restored inputs with current, revoked,
  missing, substituted and equally permissive newer policies. Race revocation
  with final acceptance in both orders. Preserve earlier acceptance. Require
  zero new acceptances under revoked rights once revocation takes effect.
  After regrant, reject both combinations of an old and a new
  approval and decision. Accept one distinct eligible event exactly once
  with both renewed. Preserve the all-old control and suppress duplicates.
  Pause after internal recognition and revoke history access before reply.
  The revoked caller must see identical denials for present and absent
  events. Return no receipt, event detail, payload or notification.
- AC67: For CT-55, partition, lose, replace and restore the old owner device
  during each transfer phase. Require a single continuing writer or hold.
  Preserve pending records, unsent drafts and independently authorized use.
  Explain the hold and safe next action without exposing private data.
- AC68: For CT-55, maintain evidence per target and restore set under AC29.
  Repeat CT-46–55 on relevant changes and before release. Separate local
  simulations, physical tests and actual restore evidence. Keep each
  unqualified path disabled. No downgrade or implicit custody change.

## Non-Requirements (Out of Scope)

- A phone app. IRIS over Tailscale stays; People is not shown there in this spec.
- Credit, compute and inference sharing (brief layer 7).
- Payment to makers (D42) is a goal, not designed yet: OQ-18, planned with R5. Until
  then a maker can charge through their own payment page. The membership (REQ-27) is
  the only payment IRIS builds before R5.
- Our own encryption protocol, relay software or call codec.
- Work spent only to support other Nostr apps (D36).
- Building network source control itself (only the record shape, REQ-13).
- Groups over 10 people; video and screen sharing.

## Open Questions

### Wave 0 evidence — first PC, 2026-12-26

The v3.2 cases below remain historical evidence. T0.2.7a passed on the first
PC for Wire 12.0.0. The v3.4 D57 failure remains a negative control.
The v3.5 proof passed local key replacement and stopped at queued proposals.
The v3.13 plan keeps 7b stopped. CT-33–55 require fresh evidence.
No earlier MDK result counts toward Core integration.
The v3.2 external checkouts and caches were cleaned up before the Wire trial. Historical
paths identify those runs only. Preserve the Blood proofs and pinned hashes.

Disposable Blood proof on Windows 10 x64 build 19045, Blood 0.0.21, Clang/LLD
23.1.7, Windows APIs only. IRIS base `c66c2633`. Proof executable SHA-256
`B0FFAAE72639F1CFF89D8C54D05A2C06F6C5CD2F39C0844F20AECCD7BF654A67`.
Timings are wall time for complete invocations. Rows sharing a run use its
overall time. Steps 1–3 used no user credentials, private data or live stores.

| Case | Expected and observed | Result |
|---|---|---|
| T0.2.1 startup and restart | Two independent launches reported locked and exited 0 in 14 and 10 ms. No keys loaded. | Pass, lifecycle only |
| T0.2.2 private pipe | Separate child processes. Allowed status, refused ungranted caller, replay, stale session, other account, signing and malformed frame. Next valid status succeeded. EOF closed cleanly. | Pass, 72 ms |
| T0.2.3 same-user control | Default process permissions allowed a fresh memory-read handle. No memory was read. Restricted process and thread descriptors then denied fresh memory-read and handle-duplication opens for both roles. | Initial failure corrected, 3/3 |
| T0.2.3 files and processes | Each AppContainer read its marker, failed to read the other marker and ordinary source file, and was denied a memory-read handle to the launcher. Unrestricted file control succeeded. | Pass, 3/3 |
| T0.2.3 network | Same TCP endpoint on port 443 for all roles. Control and internetClient Mesh connected. Vault without network capability received WSAEACCES 10013. No application payload. | Pass, 3/3 |
| T0.2.3 combined | Separate restricted roles exchanged status over inherited pipes and rejected replay and signing. All three runs exited cleanly. No proof processes or temporary profiles remained. | Pass, 271 / 198 / 231 ms |
| T0.2.4 availability | Windows WebAuthn returned success and available both outside and inside the restricted Vault. | Detection only, 22 ms outside |
| T0.2.4 preflight | Restricted Vault opened the Windows providers and created a window. Direct execution outside AppContainer refused with code 90. | Pass for launch only |
| T0.2.4 direct | First run timed out at 420 s. Owner saw no Hello prompt and approved nothing. Retry reached checkpoint 3 and failed inside WebAuthn before registration succeeded. | Fail, direct path unavailable |
| T0.2.4 desktop helper | ES256 registration returned 0x80090027 with both a hidden and a visible owner. RS256 succeeded. Windows reported registration success and the Vault verified a fresh assertion with CNG. | Pass for disposable registration and approval |
| T0.2.4 replay | The same signature failed on a new challenge with STATUS_INVALID_SIGNATURE. | Pass |
| T0.2.4 negative control | Owner approved the third prompt during the first RS256 run. The helper and Vault reported 131 instead of crediting cancellation. | Expected rejection, no cancellation credit |
| T0.2.4 cancellation | Retry with the same disposable credential. Windows returned NTE_USER_CANCELLED (0x80090036). No assertion was accepted. | Pass |
| T0.2.4 refusal | The owner refused the final Vault action. The native dialog returned IDCANCEL and both processes exited 0. | Pass for Vault refusal |
| T0.2.4 missing response | The desktop endpoint closed the private response pipe. The restricted child received no verification. | Transport absence only. Does not establish behavior on a PC without Hello. |
| T0.2.4 missing credential | A fresh random 32-byte ID for the same test RP produced 0x80090036. The helper returned 164 and Vault returned 165 without authorizing anything. | Denied safely. No distinct absence evidence. CT-18 remains open. |
| T0.2.4 Hello unavailable | On the same build, a fresh standard user without Hello returned success with availability false. Desktop exit 62, restricted Vault exit 91 before any request. Configured control returned 0 for both. | Pass, step 4 complete. Other CT-18 cases remain open. |
| T0.2.5 | Synthetic recovery, missing and wrong words, seed-only local use, interrupted transactions, full database, restart and rollback. | Pass for disposable copies only |
| T0.2.6 | Two isolated roles. Verified one scoped signature, denied nine altered requests and replay. | Pass for local provider. 473 / 201 / 287 ms on repeats |
| T0.2.7 v3.2 | MDK requires the second account secret in Mesh. | Failed source review before worker startup |
| T0.2.7a v3.3 | Native Wire, keyed reopen and transaction lifecycle | Pass on PC 1 only |
| T0.2.7b v3.6 | CT-33 proposal admission, CT-34 uncertain delivery and CT-35 qualification | Partial Windows CT-33. Blocked at REQ-41 AC18 |
| T0.2.7b v3.7 | CT-36 staged admission and one-time package recovery, CT-37 provider comparison and independence | Partial Windows inspection only. No supported full group reopen found |
| T0.2.7b v3.8 | CT-38 complete restart and device storage, CT-39 recovery faults and freshness, CT-40 provider qualification and replacement | Partial Windows process restart only. No complete recovery or replacement credit |
| T0.2.7b v3.9 | CT-41 isolated provider and candidate inspection, CT-42 policy and unfinished work, CT-43 review and alternatives | Partial Windows recipient inspection and cold pending-frame recovery. No qualification or adoption credit |
| T0.2.7b v3.10 | CT-44 permissions and locked recovery, CT-45 journal and receipts, CT-46 duplicate effects and isolation | [Stopped at CT-46](wave0/evidence/recovery-v3.10.md). An older snapshot allowed a second local decision. Partial process recovery only. |
| T0.2.7b v3.11 | CT-47 witness decisions and reconciliation, CT-48 hardware and owner devices, CT-49 offline recovery and maintenance | [Partial Windows control](wave0/evidence/recovery-v3.11.md). A fresh signature matched stale evidence under joint rewind. Independent freshness remains open. |
| T0.2.7b v3.12 | CT-50 standalone witness, CT-51 hardware and transfer, CT-52 offline use and maintenance | [Windows subset](wave0/evidence/recovery-v3.12.md). Retry survived an interrupted reply. No owner-device or hardware qualification. CT-46 remains blocked. |
| T0.2.7b v3.13 | CT-53 owner continuity, CT-54 current permission and acceptance, CT-55 replacement and upkeep | [Receipts](wave0/owner_commit_lab/README.md), [restored grant](wave0/authorization_lab/README.md), [retained revocation](wave0/policy_lab/README.md) and [local order](wave0/acceptance_order/README.md). Independent continuity remains open. |
| T0.2.7b v3.5 | Local rotation, restart, exclusion and fresh pairing passed | Blocked on pending proposals. No adoption credit |
| T0.2.7b v3.4 | Local pairing and one linked approval passed. Same-ID Basic rotation retained the old key. | Blocked at D57 |
| T0.2.7b v3.3 | Synthetic recovery passed. Direct device proof unavailable. | Blocked, no enrollment or provider adoption |
| T0.2.8–11 | Encrypted chat, recovery and IRIS integration. | Unrun |
| T0.3–T0.7, T0.9–T0.10 | Two PCs, relays, linked devices, records, files, anonymous login and recovery. | Unrun |

The step 4 interactive run used `hello.exe` SHA-256
`FE809B5233647260BB14D2AC4B4612C29999621307513CC9F4DDAE6F20D0E853`.
No live IRIS store was opened.
The retry build `prompt.exe` SHA-256
`6F7FA61E78DA35742E71C7D7D78589462D9266B73A70B7B7C15F142EA1B5F960`
uses standalone instruction dialogs and counts checkpoints on the private pipe.
Noninteractive preflight reported one checkpoint and exit 0 inside Vault,
exit 90 outside. On Windows 10 build 19045, run `prompt.exe consent` from
`D:\IRIS\Torus-W0\proof` and accept the first instruction for `torus-w0.invalid`.
The restricted child returned `2147946652` at `consent.blood:176`
(`WebAuthNAuthenticatorMakeCredential`). The launcher exited 59, no timeout.
Windows identifies `0x8007109C` as [ERROR_NOT_SUPPORTED_IN_APPCONTAINER
(4252)](https://learn.microsoft.com/en-us/windows/win32/debug/system-error-codes--4000-5999-).
This is an OS restriction, not a user refusal. The availability query at line 130
cannot establish that credential creation works. Both proof processes exited.

The temporary desktop helper used the disposable RP only. The original
ES256 trials used `bridge.exe` and `visible.exe`, respectively, SHA-256
`537F6D9682F8F75A0120E501E50E08B79603179150152C98476DCCCCB7F0D01D`
and `B29A215FBD46A6AC095FF626A35685CD12FB1F73D249682134ED77D091790DEF`.
The RS256 approval and replay run used `native.exe` SHA-256
`662A3F99D634392D2C861B33860509773F30131B8B5A28FD6B36352ED69E1790`.
Windows may retain the disposable registration and public WebAuthn event data.
No identity migration, production enrollment or durable authorization occurred.

The cancellation and refusal retry used `refusal.exe cancel` SHA-256
`4C5D460DB188AD9770106632AB58FEA53AD79C56AFCD1E77562955E23C36F070`.
The launcher read only the test credential's public ID from standard input
after matching registration event 7511 to the test process, RP and transaction.
The owner window was hidden and created only during the Windows operation
to avoid a frozen window while waiting for the owner.

Reproduce the ambiguous missing-credential result from `D:\IRIS\Torus-W0\proof` with
`absence.exe absent` SHA-256
`F013C57E75295E6402AF05526DD3EBC6EEC0750230467196075EFDE2C1E49521`.
In that revision the helper expects an unavailable credential result at
`consent.blood:204`. The Vault refuses a missing result at line 258. The owner saw Windows
Security without an explicit missing-credential message. Do not infer
unavailability from a cancellation.

The separate absence test used `nohello.exe` SHA-256
`70F0EB9FACE19CC215F5653833343587CB0207F6AEA0739F011D84C56A473C0E`.
The owner approved temporary local account management through UAC. The
Blood commands `hello` and `preflight` ran as a standard user with its own
loaded profile. The combined administrative result was 162091
(100000 + 1000 × 62 + 91). API errors have distinct codes. A direct
unrestricted child invocation returned 90. After cleanup, the account,
Windows profile registration, directory and proof processes were absent.
The owner's sign-in settings were unchanged.

#### T0.2.5 identity evidence and dependencies

Only synthetic data on D:. The legacy path uses the normalized English
words, SHA-512 truncated to 48 bytes, the legacy AES-CTR generator and
Dilithium3. For an existing identity-backed store use the legacy HKDF salt
and label in `backend/core/biometric.py:653–676`. The new REQ-1 wrapping
key belongs to a separate migration. Never substitute it during recovery.
The legacy status, verify, import and generate handlers are in
`backend/api/memory.py:795–901`. The phrase helper at
`backend/core/biometric.py:599–606` delegates length validation to mnemonic
0.21, whose `mnemonic.py:215` accepts additional lengths. No live identity
was inspected to determine whether it used one of them. Track this in T1.1.

* Public known-answer test 0 produced the same SHA-256 of the 1,952-byte
  public key in the isolated Blood proof and an independent Blood caller of
  the installed legacy provider. Digest
  `21DD0738F6F1D5F48D69569C99B9B5EAA0170D284AA6C8606E48D87BF3BFA2F0`.
  The reference process uses only this public test seed and the existing
  `dilithium-py` 1.5.1 MIT installation. No words, Torus identity or store
  passed through Python. Reference executable SHA-256
  `78A54A2B37FE56F5724A84150336BD4EB837C9696DFDC7F3D31D9A7F954B7D64`.
* The isolated fixture matched equivalent case and whitespace, rejected
  missing words and distinguished a second public phrase. CNG HKDF passed
  [RFC 5869 A.1](https://www.rfc-editor.org/rfc/rfc5869#appendix-A.1).
  Intermediate `kdf.exe` SHA-256
  `B5455432FB89B0A365838142984AAAEA315E80228174880EA42D51DE2F8CA62B`.
* [liboqs 0.14.0](https://github.com/open-quantum-safe/liboqs/releases/tag/0.14.0)
  commit `94b421ebb82405c843dba4e9aa521a56ee5a333d`, MIT with component
  licences, Dilithium3 reference code CC0 or Apache-2.0. Upstream
  `test_sig Dilithium3` passed and `kat_sig Dilithium3` matched the pinned
  single-vector digest. SHA-256 of the static archive
  `8308E7ECADBB4DE5951138911CA67B7510DA134BDDE72E4A104538A64ACBD159`.
  Upstream deprecated this algorithm. Restrict the deterministic test
  generator to disposable compatibility checks in one process. No production
  adoption or network signing. A maintained replacement must match this
  legacy identity and memory access before real migration.
* The installed IRIS encryption round-trip contract passed both cases,
  including wrong-key refusal. Its temporary export is the cross-reader
  fixture. Use raw SQLCipher keys and 4096-byte pages as in
  `backend/memory/db.py:491–500`.
* MDK lockfile SHA-256
  `E1CB3B93CEE7D0CFF52972984A1DFB6107A9A58CEA96E04DBACB8BF0AF405211`.
  Frozen Windows fetch repeated offline. All 502 registry archives matched
  lockfile checksums and all five Git revisions matched. SQLCipher source
  420.0.0 (4.20.0) and OpenSSL source 300.6.0 (3.6.2) matched their pins.
  This does not complete the [OpenSSL advisory review](https://openssl-library.org/news/vulnerabilities-3.6/)
  or authorize production use. Git Perl lacked Locale::Maketext::Simple.
  The owner approved the [portable Strawberry Perl build tool](https://github.com/StrawberryPerl/Perl-Dist-Strawberry/releases/tag/SP_54232_64bit)
  5.42.3.2 on D: only, archive SHA-256
  `102F1C85D0B12E3E03931E07BF755A12D556726FAC2F1A5F18F64F09F74F1CCA`.

The short CNG test did not establish compatibility with the full 4,000-byte
secret. The full input failed at BCryptGenerateSymmetricKey (proof code 183).
The replacement uses the locked OpenSSL EVP HKDF interface for both cases.
`recovery.exe` SHA-256
`18E294BCE61F7A106F788BDE9B4F2E9BC07E0BDBEEE6A10E6228F2F1A7441BE0`
passed the RFC vector and opened a copy of the actual IRIS test export.
The proof checks 12 English words and their checksum against the installed
mnemonic 0.21 MIT data file, SHA-256
`2F5EED53A4727B4BF8880D8F3F199EFC90E58503646D9FF8EFF3A2ED3B24DBDA`.
It selects clean, local-only, awaiting confirmation or staged setup using
synthetic inputs. The confirmation flag is a fixture, not the shipping UI.

The Vault opened an encrypted seed-only fixture before reading any words.
It rejected the wrong phrase's database key, verified two record values,
their SHA-256 and the store identifier, then forced SQLITE_FULL with a page
limit. The child exited deliberately inside an uncommitted transaction (211)
and immediately after switching a verified copy (213). Fresh processes
verified recovery and rollback. The original and restored files matched
SHA-256 `AED43D77A889673AD144816F249FFB79F2613EA2F677B92800A8369E7C1CDC48`.
No real disk was filled. The synthetic switch changes a fixture revision only.
Repeat on the actual setup and migration path at T1.1.

The SQLCipher and OpenSSL static libraries used the MDK Windows build with
the locked rusqlite patch. SQLCipher archive SHA-256
`24AF15779E6FE963920DF0AAD44E57D8E60F0BF75D9490FC64E9FD41F36D821E`,
OpenSSL archive SHA-256
`3AACDD8BCBD0D8EB428CAB0BE098B92DBF4E8A2DFBB167F27A7DD22D4A29677E`.
Keep SQLCipher and its provider replaceable at the encrypted-store boundary.

#### T0.2.6 local provider

Blood invoked the locked secp256k1-sys 0.10.1 native API from two AppContainers.
Crate SHA-256 `D4387882333D3AA8CB20530A17C69A3752E97837832F34F6DCCC760E715001D9`,
CC0 wrapper and MIT libsecp256k1. The isolated signer used Windows randomness
to create an ephemeral key and cleared its key buffers on exit. A session-bound
request included the account, content digest, audience, role, operation,
grant revision and deadline. Only the exact request succeeded once. The
verifier checked the signature, rejected changed content and could neither
read the fixture store nor open the signer for memory reads or handle duplication.
Direct unrestricted child entry returned 90. `signing.exe` SHA-256
`E412BB6A349FD03CD9885DAEF18ABEAD272391792F82FF7E903A17F75CF9624D`.
This is a local Schnorr check. It gives no credit for Nostr event policy,
NIP-44, MDK callbacks or encrypted delivery.

#### T0.2.7 historical v3.2 Windows signer and shutdown

Built MDK v0.24.0 from the frozen checkout on Windows x64. The debug link
reported missing OpenSSL debug symbols (LNK4099). Binary SHA-256 values
for this run follow.

| Artifact | SHA-256 |
| --- | --- |
| marmot_c.dll | C9CB2864FB57379C03ADF0282C7DBD95DED58315D27DC375306902A05AC621B1 |
| marmot_uniffi.dll | 1AD32C941338B16975D255ED4466784D71ADDED23DDE9F07784A6A61B13DBFD5 |
| proof/launcher.exe | 448D8B2FE13F8772EB9B33D5CEEE4B68351B104CB4FC9A281535F489BDA01BA0 |
| callbacks/callback.exe | D78E4B4907EA81966169E535AECD1A2795F979E8F205A371DDB7C8AE63D1F86C |

From the disposable proof directory run `launcher.exe callbacks`. Blood used
UniFFI 0.29.4 directly. Three isolated runs passed in 2887, 2818 and 2936 ms.
Unrestricted entry returned 90. With no public relays, two external logins
reached the public-key callback concurrently. A rejection returned tag 88.
The callback deadline of 2500 ms produced tag 85 locally, then MDK surfaced
generic Publish (41). See `crates/marmot-app/src/lib.rs:10248–10262`.
Preserve the local cause by request ID. Never infer timeout from tag 41.

Cancelling the third login and freeing the future allowed a late callback
to finish and release its handle. An event receive remained pending for
100 ms and returned None on shutdown. Repeat with actual lock at step 9.
This run did not authorize a successful login, event signing,
identity proofs, relay or file authorization, or NIP-44 through MDK.

Three separate `disconnect.exe lost` trials used two AppContainers. The
disposable Vault exited on receipt of the public-key request. The Blood
callback observed ERROR_BROKEN_PIPE (109), denied the login and released
the signer. MDK closed the pending receive and both children exited 0.
This used the network-denied callback process. Repeat with the real Mesh.
Launcher SHA-256
`F2ADBBCF5377FC7DB0EBCC157D69B5E7C43E2987C6FE4BC15DF27D12F48FF404`,
`disconnect-peer.exe` SHA-256
`2757A3A258A2A367E0E7644792F644AE964DB59C94C96DE18D2153FE8AE998DA`.

Five upstream `marmot-uniffi` external_signer tests passed offline, including
both proof formats, rejected requests, queued cancellation and stuck prompts.
These test the upstream adapter. They do not prove Torus key confinement.

**Standalone NIP-44.** The owner approved testing [nostr-sdk-ffi v0.45.0](https://github.com/nostrdevkit/nostr-sdk-ffi/tree/8b56484a875e81ba8b6148d669b6231cc52cb34a)
on D: only. The internal package version reads 0.1.0. The commit pin and
Cargo.lock SHA-256 `1818AB314BED675E3F223C876685C5E2EF2FB105204CA3EA33B82D337E5A3733`
identify the build. All 706 cached registry archives matched the two locks.
The bip39 checkout matched `0e0d3442ece45e329fc7f3e7667f17e0ac62774d`.
The initial nip44,native build failed on missing tracing and NIP-04 traits.
The unmodified offline build used `--no-default-features --features nip44,nip04,logger`.
The upstream signer needs NIP-04 to compile. The Blood package exposes
neither NIP-04 operation and does not initialize logging.

Blood 0.0.21 called UniFFI 0.31.2 directly on the same Windows 10 x64 PC.
Run `provider-launch.exe provider` from the proof directory. All four isolated
runs passed. The last three took 187, 1630 and 438 ms including process launch.

| Artifact | SHA-256 |
| --- | --- |
| proof/provider-launch.exe | 1D8391B350CE7CF5A09E00D41606FC6E308EC99D82E0AF2439A2F3B11478ED2B |
| provider/probe.exe | E24E36226BAFA03E66773078FC35073DCAEF3E726C3B09C4F14BACB757BAF29A |
| provider/nostr_sdk_ffi.dll | 44C212C8DF3EA80D5D80B3553ECA6F19448E90629B96CD6BA037836B0A5CBA77 |

| Case | Expected | Observed | Verdict |
| --- | --- | --- | --- |
| Unrestricted child | Stop before generating keys | Exit 90 | Pass |
| NIP-44 v2 A to B | Exact UTF-8 bytes | Equal | Pass |
| NIP-44 v2 B to A | Exact UTF-8 bytes | Equal | Pass |
| Altered payload | Provider error | Error | Pass |
| Wrong peer | Provider error | Error | Pass |
| Account worker | No account secret in Mesh | Raw ML-DSA-44 seed required by source | Fail, startup withheld |
| Scoped successful MDK callbacks, two pairs, delivery and lifecycle | Full T0.2 proof | Unrun, no chat timing or memory data | Blocked |

Both ephemeral keys stayed in one network-denied Vault process. This test
does not establish two-process delivery, production storage or relay safety.

#### Account isolation blocker — retired MDK route only

REQ-25 AC3 stops T0.2.7 at MDK v0.24.0, revision
`17ed88612429cab69d16886fd2660a4572bbfd75`. This is a source-level
interface failure. There was no runtime key disclosure or error code.
To reproduce, trace an external account through the pinned source below.

1. [open_account](https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/src/lib.rs#L6495-L6576)
   resolves the signer, calls `ensure_pq_identity_seed` and passes the
   32-byte seed to `as_v3_proof_signer` even for an external Nostr signer.
2. [The hybrid signer](https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/src/external_signer.rs#L67-L121)
   constructs the ML-DSA-44 keypair locally. Only the classical part of
   the identity proof delegates to the external signer.
3. [Account seed transfer](https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/src/client/account_pq_seed.rs#L1-L27)
   shares the identity across linked devices. This key outlives a chat.
   [SecretStore](https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/src/secret_store.rs#L112-L143)
   returns the raw secret to MDK. Encrypting the store does not fix runtime access.

The owner chose Torus Core. Do not restart this worker. Keep both signing
authorities independent of MLS. Prove D24, D27, D45 and REQ-41 afresh.

#### T0.2.7a v3.3 Wire candidate

First PC, Windows x64, 2026-12-26. Disposable proof only. The owner authorized
Wire on D:. [Core Crypto v12.0.0](https://github.com/wireapp/core-crypto/tree/287de65b32dbfbb4e3d1e4e35d51daa21559c28d)
uses GPL-3.0-only. Distribution review remains open under REQ-29.

| Input | Observed revision or result |
| --- | --- |
| Tag object | `fcb9ecef45235bfa6e1c1a759eb8eafd278fe20b` |
| Commit | `287de65b32dbfbb4e3d1e4e35d51daa21559c28d`, remote tag matched and connectivity check passed |
| Cargo.lock SHA-256 | `A213C19E6C06EAC6162E2B0FE3DB6F5FAE84B2D2D05CC5E900656A98CC2368D3` |
| OpenMLS fork | `c660b9c07bba129a60090d45e54dadd12176aa58` |
| Native ABI | UniFFI 0.29.5, Windows MSVC x64, default Proteus plus cancellable transactions |
| Dependency check | 580 registry archives matched lockfile checksums. Six Git revisions matched. The x509-limbo submodule matched `554528a9b0c0d95e071f55de018326f0b65a8364`. Locked Windows fetch repeated offline. |

The tag comparison verifies revision consistency. It does not authenticate a
maintainer signature or establish a security review. Keep the provider disabled
until the remaining integration, isolation and release checks pass.

**Runtime evidence.** The following rows use PC 1, Windows 10 x64 build 19045,
Blood 0.0.21 release probes and network-denied AppContainers. Times cover
whole launcher runs in milliseconds, including isolation. One initial run
per executable preceded the three timed repeats. No owner data or relay.
Wire built offline in 20 min 28 s with Rust 1.100.1 and MSVC. The linker
warned LNK4099 for missing OpenSSL debug symbols. The native tree included
libsqlite3-sys 0.39.1 and openssl-src 300.6.1+3.6.3. No JVM or vendor login.

| Artifact under D:\IRIS\Torus-W0 | SHA-256 |
| --- | --- |
| wire-probe/core_crypto_ffi.dll | C1B289BF140266BF797F4D8379F4164D28AA61A687227E2664213BDBAD7BB780 |
| proof/wire-launch.exe | 6396D0ED7A2FFF43910A9D705CB7D7667C07F308BA052E77419D93A4A02A0496 |
| wire-probe/archive7a/probe.exe (A) | 101146D5E9071982A9569C41C71D9F9FA3C8E7D0C501D564C47F1A17D6159DE0 |
| proof/accounts.exe (B) | A98A67F1B90D408598749B4A7E9A309620CA0740D3078CC2F8EBC0730C3D5B14 |
| proof/wally.dll | D1D14C670A74E80663166E2673D334E54F2F99E5CE7D4258EEDCA49FF04346CA |
| wire-probe/probe.exe (C, includes A checks) | 910D010726F710A77202BD9E8693A980D55995B0860AA2B4A320E7B8A56B26DD |

| Case | Expected | Observed | Run ms | Result |
| --- | --- | --- | --- | --- |
| A — load | Restricted v12.0.0 only | Version matched. Unrestricted entry 90 | 785, 849, 711 | Pass |
| A — transactions | Two outstanding callbacks, one commit and one refusal | Refusal tag 5. Only committed checkpoint returned after reopen | Same A runs | Pass |
| A — shutdown | Cancel queued work and a live write. Ignore late success | No queued dispatch. Live cancellation tag 6. Handles released, late reply had no effect | Same A runs | Pass |
| A — storage | Reject wrong key, reopen both fixtures with right keys | Open tags 0, 7, 0. No ordinary SQLite header across eight files | Same A runs | Pass |
| B — CT-7 recovery | Match published accounts and reproduce five public outputs | Both account-0 vectors matched. Both Nostr personas, both ML-DSA public fingerprints and legacy fingerprint repeated after changing phrase. Bad checksum refused. Outside exit 90 | 486, 400, 376 | Pass for fixtures |
| C — CT-28 substitution control | Same identifier can have distinct keys | Two different Basic public keys, suite 0x0001 | 762, 787, 741 | Pass for control only |
| C — inbound package inspection | Obtain a provider reference to inspect the parsed package | 291 bytes round-tripped. Reference returned tag 7, probe exit 154, launcher 59 | Same C runs | Fail for direct route |
| CT-28 dual grant and trusted pairing | Verify fresh possession, both approvals and admin rights before effects | No acceptable direct proof established. No approval or Welcome released | Unrun | Blocked |
| T0.2.7c through T0.3 | Cross-process restart, delivery, faults, host integration and two PCs | Waiting on 7b | Unrun | Open |

#### T0.2.7b v3.3 recovery and admission

Run `accounts.exe accounts` from the proof directory for B. The authorized
[libwally-core 1.6.1](https://github.com/ElementsProject/libwally-core/tree/f7b0a15b8d6fc79a5c4ed0123955dd482934483e)
tag object `a8916cd0c3b569c4165b5b4bcd8f99c4043cc7db` resolved to
`f7b0a15b8d6fc79a5c4ed0123955dd482934483e`. Its secp256k1-zkp submodule
matched `8e1f96c20e16bf960be6caec7f3c94acb360cdf2`. BSD-MIT with separate
component licences. Used the upstream MSVC build with the included Windows
configuration, secp256k1 headers and Elements enabled. The default build
lacked include paths and the non-Elements attempt failed with C2375.
No upstream source changes. Existing OpenSSL 3.6.2 supplied HKDF and
ML-DSA-44. The two test labels in `proof/accounts.blood` are provisional.
The liboqs legacy generator is for public compatibility vectors only.
No independent account-1 or ML-DSA known-answer verification yet.
No real words, production identity, signing endpoint or key export.

Run `wire-launch.exe wire` from the proof directory for C. It exercises A
before C. The archived A binary and source preserve the earlier result.
The sample is OpenMLS c660b9c `openmls/test_vectors/messages.json`, index 0,
`mls_key_package` without its outer four-byte MLSMessage header. File SHA-256
`B194ABE1561995223482DBAD51C180146920DC2F637E74D01E07A388308791FB`.
This tests parsing only. It gives no freshness or membership credit.
[Wire's package binding](https://github.com/wireapp/core-crypto/blob/287de65b32dbfbb4e3d1e4e35d51daa21559c28d/crypto-ffi/src/key_package.rs#L88-L124)
allows references for locally generated packages only. A reference alone
could not prove possession. The Basic credential exports its public key,
but the inspected ABI exposes no independent challenge signer or verified
incoming leaf-key getter. This blocks the direct route to CT-28. It does
not establish that all Wire integrations fail.

**7b source findings.** At the commit above, see
`crypto/src/mls/conversation/immutable/clients.rs:11–33`,
`credential.rs:38–56` and `e2ei.rs:34–58` in the same folder.
Normal client enumeration filters out history clients. Credential lookup groups
members by ID. Check for repeated IDs before lookup. Test a hidden history
client separately. The read-only query at
`crypto-ffi/src/core_crypto/conversation.rs:149–160` reads a persisted group.
Require evidence for the proposed epoch inside the authorization boundary.
These observations alone do not prove an admission check.

#### T0.2.7b v3.4 isolated pairing baseline

PC 1, Blood 0.0.21, Windows x64, Wire 12.0.0 at the revision above, suite
0x0001. Two independent provider databases shared a single network-denied
worker. Test code supplied the expected fingerprints in memory. No live
identity, real Vault approval or network receipt. The release build reused
the pinned OpenSSL 3.6.3 library offline. LNK4099 concerned debug symbols.

| Artifact under D:/IRIS/Torus-W0 | SHA-256 |
| --- | --- |
| proof/pair-isolated.exe | FAD1EFD3B388B9BFE9FBE1ECDF6FFC26EB5DEAF6AC4EDB01F6B652AC3C95BEDF |
| wire-probe/native/isolated.exe | E1094FEC40EB26B2742680F9C9D362D83B96872CCEEE301377C090E05B645CE3 |
| wire-probe/native/core_crypto_ffi.dll | 2C453FCE1C86B19BAB81B9036079D1D0C9282B62EFEABD49974155480548A5A8 |

| Case | Expected | Observed | Result |
| --- | --- | --- | --- |
| Debug altered message | Reject without plaintext | OpenMLS private_message_in.rs:123 debug assertion, UniFFI status 2, exit 208 | Failed normal error handling |
| Release retry in the failed transaction | Original decrypts | Altered message returned tag 1 and no plaintext. Original then failed, exit 202 | Failed, superseded by D56 |
| Separate receives | Reject altered data, wrong authenticated answer and replay. Accept original | Five passes, complete runs 1627, 881, 936, 676, 682 ms | Pass locally for transport only. The fixture retried the same nonce after a wrong answer. Enrollment must start over. |
| Same ID with replacement key | Withhold pairing Welcome and roll back | Original roster restored in all five runs | Pass locally |
| Cold provider reopen | No temporary rooms or packages. Same public keys remain usable | Checked both stores and generated fresh packages in all five runs | Pass locally, no process restart credit |
| Trusted displays and dual enrollment | Independent trust, possession and both Vault signatures | Outside baseline | Open |

#### T0.2.7b v3.4 independent processes and D57 stop

2026-12-26, PC 1 only, Windows 10 x64 build 19045, Blood 0.0.21 release,
same pinned Wire DLL and suite as above. Torus Wave 0 operator, owner present
for the screen and Hello cases. Disposable data only. Times are whole runs in
milliseconds, including human response when applicable.

| Case | Expected and observed | Verdict |
| --- | --- | --- |
| Separate sponsor and candidate | Two network-denied AppContainers, inherited pipes, in-memory stores. Check both sender keys, roster and history. Reject substitution before Welcome, reject damaged data and replay. Abandon wrong authenticated reply and start fresh. Both processes exited 0 in 534, 329, 155, 547, 239 ms. | Local pass, simulated pin exchange |
| Two screens, negative then positive | Required two refusals for differing rows, then two approvals for matching rows. First run looked identical to owner. First two attempts stopped at B 78, launcher 59 in 8646 and 19729 ms. Added row and display checks after the first. Fresh run passed both rounds in 94783 ms. | Refusals incomplete twice, then local pass. One desktop only |
| Vault dual proof | Both synthetic BIP340 and ML-DSA-44 signatures verified against the same digest. Changed digest rejected by both, wrong ML-DSA key rejected. 130, 143, 90 ms. | Local pass |
| Linked preflight | Vault checks a fixed 151-byte public record from the observer, including session, nonce, two distinct thumbprints and comparison status. Reject changed session, nonce or status. All three processes exited 0 in 387, 460, 485 ms. | Local pass without approval or signing |
| One authorized linked ceremony | Matching screens, isolated possession check, temporary desktop helper, disposable torus-w0.invalid creation and assertion bound to the record digest. Vault checked Windows proof and both synthetic signatures. remoteUI, observeUI and bound exited 0 in 212518 ms. | Local pass. No chat, administrator authority, stored grant or real account. Windows may retain the credential |
| D57 same-client Basic rotation | Require the target signing thumbprint after commit. Three distinct initial keys succeeded. The old key remained in the first conversation. Worker 113, launcher 59 in 738 ms. | **Failed. Stop at 7b.** Other conversations after rotation and restart remain unverified |

Reproduce only the noninteractive D57 case with `proof/life-launch.exe lifecycle`
under D:/IRIS/Torus-W0. Direct invocation outside isolation returned 90.
See `wire-probe/lifecycle.blood:4–39`. Use one in-memory client, three Basic
credentials for the same ID and three single-member groups. The third group
identifies the expected replacement. Set the first conversation to that
credential with `set_conversation_credential`. The callback and transaction
succeeded without a Welcome. Read the first member again in a new transaction.
Line 35 detected the original thumbprint. This is a provider binding limitation.
[Wire's own test](https://github.com/wireapp/core-crypto/blob/287de65b32dbfbb4e3d1e4e35d51daa21559c28d/crypto/src/mls/conversation/group_metadata.rs#L264-L273)
excludes same-ID Basic rotation because the credentials compare equal.
No release credit for key replacement, independent trusted displays, production
enrollment or provider adoption. No repeat of the interactive helper authorized.

| Artifact under D:/IRIS/Torus-W0 | SHA-256 |
| --- | --- |
| proof/end-launch.exe | 30AD40099185E6142D058FACF0553BB4B29CC376FF75F5D7802C6FF0855FE5E7 |
| wire-probe/native/endpoints.exe | A56953400D5CD23CA8DEFE5D125A6DC928221983582F2B54BFB07CD93BC9D20E |
| proof/screen-launch.exe | 2672D494D9EA96B1599DF07190985257FE5A9DE1A49887DFBDE3A54C3B48B6B5 |
| wire-probe/native/compare.exe first build | 0A3B490EA5F3256DD7FDB4D4F0D3AA3AC8AA242BD0E091A5E452D6F6059F658A |
| wire-probe/native/compare.exe retry build | 243FF1A989D3955128488DA2437F8CB2EBF6CFC10FF259D68095CC768564363B |
| proof/dual.exe | 5F1C86A7A2FEE814BE2CFD3EC875B756BE09221452429278DB160BBBF63CADC7 |
| proof/bound.exe | 670109750D629695AA2E2EB63448244BE502F4493E28EBC918BC6268A35C33A5 |
| wire-probe/native/witness.exe | 47715C2A58A65C8F828913806A7F3CBE299312922E54E892E4434B349AD60032 |
| proof/life-launch.exe | B01E65E7122115CD845A9EE8979CD6C112CBE7111C1508EB100EBD504B7EF098 |
| wire-probe/native/lifecycle.exe | 202E553B834C7827CCA1259081BCA8EE8257E542992CF4E9BE851D67B6433DA9 |

#### T0.2.7b v3.5 candidate and controls

The [Wire candidate](https://github.com/wireapp/core-crypto/tree/a15c7935d473d0356d56be75c10fc620ff467bc3)
is commit `a15c7935d473d0356d56be75c10fc620ff467bc3`. Its branch diverged
from the Wire 12 line. Its Cargo version is 11.0.0. It uses UniFFI 0.32.2
and OpenMLS `014d4408f679baa2dc34d0ab13e1fba33b8488b6`. Never track a
moving branch or open the v3.4 stores with this build.

The candidate [update path](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/commit.rs#L257-L274)
compares the signing key. The [metadata test](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/group_metadata.rs#L254-L260)
still skips Basic rotation. These source findings justify the trial only.
Record the unchanged D57 control, CT-31, CT-32 and D60 checks separately.
Keep the candidate disabled outside isolated proofs.

##### PC 1 results, 2026-12-26 — stop at the pending proposal check

Windows 10 x64 build 19045, Blood 0.0.21 release, Rust 1.100.1 MSVC.
All original fixture and binding code is Blood. The upstream GPL-3.0-only
checkout stayed clean. `wire-up/Cargo.lock` SHA-256
`95D940588C640CA155BE7678038BB5806504550F3F0E24F22C13E3BC30FF66CF`.
All 562 Windows registry archives matched the lock and six Git checkouts
matched their revisions. The build includes the migration dependency on a
second OpenMLS revision, `8145f8e70d884159c3cdf719d6f3856fa0596533`.
It used locked openssl-src 400.1.0+4.1.0 and libsqlite3-sys 0.39.1.
Offline release build took 30 min 47 s with default Proteus plus
cancellable-transactions, four jobs, optimization 1, LTO off and 16 codegen units.
The separate loader required UniFFI contract 30, clean Git metadata, exact SHA,
release mode, target and version. Direct execution outside isolation returned 90.
Hashes below identify files on disk. No packaged runtime integrity claim.

All commands below run from `D:/IRIS/Torus-W0/proof` with network-denied
AppContainers. Durations in ms include the launcher. No Vault account keys,
live stores, relays, Windows Hello, real admin or production grants were used.
All candidate device credentials were synthetic. Prior linked approval remains
one-use historical evidence. Keep both account secrets inside the Vault.

| Case and invocation | Expected and observed | Result and elapsed ms |
| --- | --- | --- |
| D57 control, `life-launch.exe lifecycle` | Wire 12 retained the old key. Worker 113, launcher 59 | Reproduced, 3373 |
| Candidate 7a, `up-launch.exe upwire` | Keyed opens 0/7/0, overlapping transactions, refusal, late reply, active and queued cancellation, rollback and reopen passed. Same ID produced distinct keys. The retired direct reference route still returned tag 7 after 291-byte round trip, worker 154 and launcher 59 | 7a controls passed, direct route failed. Initial run plus 807, 774, 799 |
| D58, `up-launch.exe uplife` | Identical check_rotation body from lifecycle.blood. Fresh transaction showed intended replacement and both other groups kept their keys | Pass, 186, 206, 194 |
| CT-31, `peer-launch.exe upA` | Separate processes. New result decoder checks one outcome. Reject altered data, replay, substitution and wrong reply. Verify old commit signer, new leaf, fresh challenge sender, unchanged peer, epoch 1 to 2 and no Welcome on rotation | Local pass, 959, 366, 359, 390 |
| CT-31, `cold-launch.exe cold` | Both workers exited. New processes opened separate encrypted stores and checked epoch 2, exact keys, history off and fresh authenticated exchange | Local pass, 1486, 1019, 1278, 1171 |
| CT-32, `loss-launch.exe lossA` | Survivor verified sole membership. Returning peer received only a future-epoch deferral for new ciphertext, aborted that receive, then accepted removal, became inactive and lost the room | Local pass, 612, 318, 300, 229 |
| CT-32, `renew-launch.exe renew` | Remove client 2. Restart survivor and verify exclusion. Client 3 used a fresh process, store and signing key. Prove possession in a separate temporary group, wipe pairing rooms and verify original group still contains only the survivor | Local pass, 747, 754, 706, 627. No chat admission |
| CT-30/31, `visibility-launch.exe visibility` | A real disposable history client was absent from the ordinary ID list. The separate history query changed from off to on in the staged epoch and stayed on after local commit. Welcome discarded in memory | Local pass, 239, 283, 239, 227 |
| CT-31 pending proposal precondition | Require proof of the pending set before rotation. DLL export inspection found only commit_pending_proposals. No read-only inventory or isolated rotation switch | **Blocked at 7b**, source and export check. No queued-add runtime credit |

The cold trial used one private, inherited, single-use pipe per endpoint for
a random test database key, suffix, room ID and public pins across process
exit. The launcher held pipe handles. This does not prove durable key protection,
reboot recovery or security against a compromised launcher. Twenty fixture
files had no ordinary SQLite header. The old DLL hash remained unchanged.

The local transport retained callbacks in memory. Synthetic pin exchange,
single-group replacement and clean process restarts do not prove trusted
approval, rejection of new traffic signed with the old key, abrupt failure,
independent admin authority, migration, rollback or recovery across groups.
No delivery or release credit. Do not enable the provider or start 7c.

| Artifact under D:/IRIS/Torus-W0 | SHA-256 |
| --- | --- |
| up-probe/native/core_crypto_ffi.dll | 9B154003F700B02472CA56F7FA5A07B41BD1198A8E169827E89843129D8B5AC4 |
| up-probe/native/probe.exe and peers.exe | A22F894AC1517213FF5B1AE2D7B1BAD57FDE9ABDB08D578015B2B1CD83525E19 |
| up-probe/native/renew.exe | 5EB2F6B8E4BBE942CADE9A24336749E9190C15B00A2A54DA2641BF8E1F1FC698 |
| up-probe/native/visibility.exe | 456676B143D2C4886B9D2115D163EB32072BC9666F0FF27B05443756FA544EAB |
| proof/up-launch.exe | 2E916719E4AFCECA4F9FFC2FB818EA74E08C1EA51DFD36509449B289A2E58940 |
| proof/peer-launch.exe | D456F61CD18B206578740811B8B74BFB194F96FE21AC7F106A624B68EA773D83 |
| proof/cold-launch.exe | 6DBBD937C8C463B6FBD457336617B676AA4748E965B8D429CD31EA608324C367 |
| proof/loss-launch.exe | B9114B6EBBF1A3DF7D76DC47F5FF46D930E9BC00152921D7657252DFEA99F850 |
| proof/renew-launch.exe | 8C066E948CCF1637DA8DD35F41F44AFEF7B8B44021FB886886D89419C97BFE0A |
| proof/visibility-launch.exe | 50A50542A22092411CC374FB2E8FF11021C769B7D3E2F51258D7DFEF2A19A548 |

#### T0.2.7b v3.6 source review and limits

At the v3.5 Wire pin, the [proposal handler](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/decrypt/handle/proposal.rs#L34-L51)
stores the proposal before reporting it. The [receive loop](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/decrypt/mod.rs#L140-L195)
can replay buffered inputs and omit repeated deferrals. The [commit handler](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/decrypt/handle/staged_commit.rs#L20-L79)
merges changes before exposing a limited result. The [pending commit helper](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/merge.rs#L76-L97)
can clear a previous commit. A fresh group and strict admission address
standalone proposals only. Embedded changes and uncertain delivery still
require separate checks.

The [OpenMLS interoperability client](https://github.com/wireapp/openmls/blob/014d4408f679baa2dc34d0ab13e1fba33b8488b6/interop_client/src/main.rs#L2377-L2444)
is a candidate source of genuine proposals. It shares the provider's OpenMLS
fork. Its separate dependency graph and local transport require qualification.
No fixture result, independent implementation result or platform support
follows from this source review.

#### T0.2.7b v3.6 Windows trial and stop

Windows x64, Blood 0.0.21 and the v3.5 Wire candidate above. All Torus
workers and the test bridge are Blood. No account keys, Vault connection,
approval ceremony, real messages or remote relay. This tests credential
capabilities in MLS group rules, not the two account signing algorithms.

- On D: the unmodified OpenMLS checkout above built `interop_client` with
  Rust 1.100.1, a locked Windows fetch and a frozen offline build. All 336
  Windows registry archives in the resolved metadata matched Cargo.lock.
  The [interop protocol](https://github.com/mlswg/mls-implementations/blob/2034fe72e0c805a683ba76165660c834f2a8142a/interop/proto/mls_client.proto)
  checkout matched the lock. This shares Wire's OpenMLS lineage. It gives
  fixture coverage only, without independent interoperability credit.
- Run a fresh client for each trial, with logging off, bound only to
  `127.0.0.1:49763`. Verify the listener's PID and address before starting
  `proof/rpc-count.exe interop`. Its fixed RPC list and inherited pipes
  connect a network-denied AppContainer to the local test peer. The peer
  and bridge run outside the container. The peer can return disposable
  private fixture material. Never use account keys, production stores or
  ordinary client traffic with this bridge. Stop the peer and verify closure.
- Initial direction failed at Wire invitation after importing an OpenMLS
  KeyPackage (worker 108, launcher 59). Wire requires Basic and X.509
  capabilities by default. The test client advertises Basic alone.
  This is a plausible explanation, not a decoded cause. Reversing the
  fixture roles tested a different path. The first reverse run exposed a
  helper completion race (153). The worker now requires an acknowledgment
  of all 25 calls before it exits.

| Artifact under D:/IRIS/Torus-W0 or build input | SHA-256 |
|---|---|
| OpenMLS Cargo.lock | `C3D835FCB8699E40EB01BBC850A94CAEE11AE738F4576F95AEDFAE824F54C6AA` |
| protoc 34.1 Windows x64 archive | `6D7EBDC75E9C1F0026D4FB28F17EF1D0AAE77D36744D83A9E052D79BA493724F` |
| interop-target/debug/interop_client.exe | `5F159515623F3BCB48F79D1A9C94997A249876C4CA512A262998BCA0418306E1` |
| proof/libnghttp2-14.dll from installed Git, HPACK only | `5D59B049772F56D10501F88F173010DC50A3B9EF4768D9A3F3D43D523CB932D3` |
| proof/rpc-count.exe | `C261400B5A3F595046C27993FBF474274C459698DB86C89F1042580725A0C154` |
| up-probe/native/admit.exe | `B936660CACF47CCF7BE88F554CFB8B87469A6B474C32D48D813F8281688FE538` |

Four fresh runs each completed 25 calls across five synthetic groups.
Both processes returned zero and the listener closed each time. Success
means the following observations **reproduced**, including the missing
inspection capability. Direct worker execution outside the sandbox exited 90.

| Case | Observation | Credit |
|---|---|---|
| Member Update, Remove and Add, then new-member Add | Wire returned one decrypted proposal for each. Blood refused each transaction. The next transaction retained epoch 1, both member pins and roster. History stayed off. | Partial CT-33. No assertion about a cold queue, mixed results or designated external senders. |
| Public path-only commit versus inline RequiredCapabilities change | Verified distinct public fixture inputs. Both produced one active Commit with the expected signer, epoch 2 and unchanged member pins in their respective groups. Both transactions rolled back to epoch 1. | The binding's result alone cannot authorize the change. Public input checks can distinguish these two fixtures. |
| Welcome after Add versus Add with RequiredCapabilities | The sender's GroupInfo confirmed an empty context extension list versus a Basic credential requirement. Wire accepted both in disposable transactions. Each returned the group ID, two expected members and epoch 1. Blood aborted both and confirmed both groups absent. | **Blocked at REQ-41 AC18.** The recipient lacks a supported complete context inspection result. Sender evidence cannot replace recipient verification. |

The [Welcome binding](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto-ffi/src/core_crypto_context/mls.rs#L233-L239)
returns the conversation ID. The [Commit result](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto-ffi/src/decryption_outcome/decrypted_message.rs#L25-L32)
reports active status and identity. The loaded DLL exposed no complete
group-context or pending-proposal inventory. Require a supported provider
interface for authenticated changes and resulting context, including every
external sender, before local acceptance. Replay these controls before
resuming 7b. CT-31 remains blocked. CT-33 is partial. CT-34, full CT-35,
cross-platform runs and subsequent steps remain open.

#### T0.2.7b v3.7 Windows trial and stop

On 2026-12-26 the disposable x64 Blood 0.0.21 worker called the
[JNI Invocation API](https://docs.oracle.com/en/java/javase/21/docs/specs/jni/invocation.html)
directly. All new Torus executable source is Blood. No Vault, persona key,
real message, persistent membership or Windows Hello approval was involved.
The isolated offline trial used a dedicated AppContainer with no network
capability, an allowlisted environment, fixed paths, disabled JVM attachment,
a 96 MiB Java heap limit and checked JNI calls. Direct execution refused
outside AppContainer (90). Independently testing the network and file
denials for this new SID remains open.

**Inputs.** Under `D:/IRIS/Torus-W0/bc-187`, four unmodified MIT-licensed
[Bouncy Castle Java 1.87](https://www.bouncycastle.org/download/bouncy-castle-java/)
JARs from Maven Central matched the publisher's
[SHA-256 manifest](https://downloads.bouncycastle.org/java/docs/CHECKSUMS-1.87.csv).
The POM chain is bcmls → bcpkix → bcutil → bcprov. The JARs total 9,706,393
bytes. An existing signed Eclipse Java 21.0.10 runtime from the installed
Red Hat Java extension was copied to D: without modifying the installation.
All 404 copied files matched their source hashes (115,480,546 bytes).
The JVM signature validated. Keep the runtime's GPLv2, Classpath exception
and component notices under review before any distribution. These are
on-disk checks. Loaded-module attestation, updates and packaging remain open.

| Artifact | SHA-256 |
|---|---|
| bcmls-jdk18on-1.87.jar | `6824e7084f27495208dcd7ff58105d127b0df29ee16374290ea382927d5290f9` |
| bcpkix-jdk18on-1.87.jar | `a44be2660d72ed88673372b8cc2d53a25a5aaf27122fb803ed93f07147536aa1` |
| bcutil-jdk18on-1.87.jar | `af46dd381553fdc466cd0c18f8bf2144c7dbcb7337eee3e16cab15e96613ddf0` |
| bcprov-jdk18on-1.87.jar | `12d2d3dd82a9ec15e92ec7c7943ee64f6097c6dc12c07e984f1693b77565b9aa` |
| runtime/bin/server/jvm.dll | `AFB2D21A2F0FB47684C7C784BDDD3048B8E05F4131E3EB87CFA8A933B91DE930` |
| runtime/lib/modules | `53D20B0D436CD33FBFD681DC72B604FF720EA1553E152BF8B0BC4548769D9830` |
| passive-client-welcome.json from OpenMLS 014d440 | `92EBB04B67B1ACA4290965AE363650921842CEEBE275BD79A2733414078D849C` |
| ../proof/bc-launch.exe | `789A0FA5748C7C1E10EDCFB533DCE26E7208ABEF07B82DA76DF0F917B34B7AC0` |
| worker/bcstage.exe | `16B37D0D45CCCAD3CAD24348A5DADE96B900B982E69132690647ECE3A277F5E6` |

**Reproduction.** Verify the preceding artifacts. Run `proof/bc-launch.exe bcstage`
from the Wave 0 directory. Four fresh processes returned zero in 844, 779,
673 and 760 ms end to end. Worker peak working sets were 68,976,640,
68,468,736, 68,427,776 and 69,173,248 bytes. These timings include the
launcher, JVM startup, all offline checks and shutdown. They are not chat latency.

- The two unchanged suite-1 Welcome vectors at indices 0 and 1 matched
  their expected epoch authenticators. The worker handled an intentional
  method lookup failure, cleared the exception and continued using JNI.
- Four fresh synthetic groups per run covered ordinary admission, admission
  with an extra RequiredCapabilities extension, an ordinary later commit
  and a later commit adding that extension. The recipient identified the
  exact extension requiring Basic credentials in both changed cases.
  It matched the group ID and expected epoch. Only the empty extension
  list passed the fixture policy. All transient states were discarded.
  The sponsor and recipient used separate keys in the same JVM.
  These are equivalent policy cases with fresh Bouncy Castle messages.
  They do not repeat Wire's exact inputs or prove a durable rollback.
- Automatic review blocked launching the OpenMLS loopback peer trial.
  No listener was left open. No live cross-implementation credit.
  CT-33 against this provider, authenticated actor and full proposal
  inspection, single-use acceptance, key package recovery, process faults,
  cold restart and other platforms remain unverified.

**Stop at 7b, REQ-41 AC18 and AC24–27.** The public 1.87 Group API and
[versioned implementation](https://github.com/bcgit/bc-java/blob/r1rv87/mls/src/main/java/org/bouncycastle/mls/protocol/Group.java#L430-L449)
show no supported complete group checkpoint and reopen operation. The
GroupInfo constructor initializes a new schedule, empties the proposal
cache and leaves message keys unset. A new Welcome would join afresh.
Do not persist private fields, replay old secrets or assume that a
discarded in-memory object can restore prior state. Retain this library
as an inspection control. Require a supported transactional provider path
and test the same authenticated state across a cold restart before selection.

#### T0.2.7b v3.8 Windows process restart and stop

On 2026-12-26 two disposable Windows x64 peers resumed the same epoch
after both workers and their launcher exited. No live pipe, supervisor,
Welcome or surviving memory carried the group between runs. This is
partial CT-38 evidence. CT-39 and CT-40 remain open.

Blood 0.0.21 used unmodified Wire CoreCrypto v11.0.0
`a15c7935d473d0356d56be75c10fc620ff467bc3` with OpenMLS
`014d4408f679baa2dc34d0ab13e1fba33b8488b6`. Local evidence under
`D:/IRIS/Torus-W0/` includes `proof/isolate.blood` and
`up-probe/{main,package,restart}.blood`. SHA-256 pins follow.

| Artifact | SHA-256 |
|---|---|
| up-probe/native/core_crypto_ffi.dll | `9B154003F700B02472CA56F7FA5A07B41BD1198A8E169827E89843129D8B5AC4` |
| up-probe/native/restart.exe | `3E1C0676EDB8B7F374393788F026F0F46A8716BF7E611CE941D72C5D023CEB8C` |
| proof/receipt-launch.exe | `B7334FA4D5081C904DE5D501095249F5A679D59A96F7655301AA0B688CBCCAFB` |

Each network-disabled AppContainer had its own directory, encrypted
database and independent random 32-byte test store key. Each worker used
Windows DPAPI to seal its key, role, version, fixture suffix, group ID,
public credential pins and random marker locally. The launcher received
no key. DPAPI under the same Windows user can unseal without explicit
approval. This fixture cannot qualify Vault unlock or same-user isolation.
Neither persona key participated. Direct unsandboxed execution refused (90).

The final pair used `up-probe/state38ta` and `state38tb`. Each invocation
started new processes. Times are observations on this machine.

- Before creation, `reopenA` refused (worker 183, launcher 59).
  `sealA` (530 ms) created two Basic identities, exchanged messages,
  advanced to epoch 2 and committed a marker. An altered marker transaction
  aborted. The receiver saved ciphertexts A and B and consumed B first.
- `reopenA` (178 ms) checked group ID, epoch, roster, credential pins,
  history disabled and the committed marker. The wrong marker failed.
  B was a duplicate. The receiver consumed A once and stored a receipt in
  the same provider transaction. Immediate replay failed. Fresh two-way
  traffic passed with altered-message and duplicate controls.
- `confirmA` (159 ms) matched the saved pair and rejected a changed
  in-memory copy. The receipt binds the marker and a CNG SHA-256 digest
  of both length-prefixed encrypted records. It covers this pair only.
  It proves neither delivery nor freshness after coordinated rollback.
- Holding the receiver file exclusively during reopen and attempting
  creation again each refused (183/59). SHA-256 stayed unchanged across
  both databases, both sealed files and the inbox. Earlier fixture
  `state38s` changed the sponsor database when its sibling was blocked.
  The harness now waits for both file locks before either database opens.
  This local test synchronization adds no online peer requirement.
- Two more confirmations passed (328 and 277 ms). The separate provider-only
  control `againA` failed the explicit duplicate check for B (201/59).
  That result does not establish acceptance. Receipt confirmation still
  passed afterward (136 ms).

Earlier fixtures explain the order. With fresh traffic first, the waiting
A failed (202). A diagnostic run reported `MessageEpochTooOld` (204) even
though both epochs were 2. Wire sets out-of-order tolerance to two in
`crypto/src/mls/conversation/config.rs` lines 95–98. OpenMLS checks the
sender generation gap in `openmls/src/tree/sender_ratchet.rs` lines 293–296.
Draining the inbox first recovered A. A later provider-only replay check
still failed (202). Preserve these negative controls independently.

**Stop at 7b.** Wire still lacks the required supported recipient inspection
of the complete authenticated context and durable pending commit evidence.
Bouncy Castle's separate inspection result cannot fill those gaps. No
single provider qualifies. Pending changes, general recovery records,
cross-epoch recovery, crash and rollback safety, trusted unlock, OS reboot
and safe device replacement remain unproven. No release or provider selection.

#### T0.2.7b v3.9 Windows source intake

**CT-41, D72.** On D: the GitHub [v1.7.0 release](https://github.com/vitorpamplona/mls-kmp/releases/tag/v1.7.0)
resolved to verified commit `7f65f0d2ca60d3cb9dab3259d30fd3d6b65ff1ef`
and tree `5a87784f07dc5dca88d140f2cf645cdc849222cc`. The MIT source
archive in `D:/IRIS/Torus-W0/mls-kmp-170/` was 4,865,952 bytes.
SHA-256 `3ED070A36DD50DB813E91EE35276C01D625F3DA7A43B3A469485130F536E6A5F`.
All 230 archive file contents matched Git blob IDs in that tree.
This checks file bytes only. The tree includes a symbolic link.
The JVM source set uses Kotlin 2.4.21 and crypto-kmp 2.2.0.

The [ordinary upstream build](https://github.com/vitorpamplona/mls-kmp/actions/runs/50435262629)
passed. The [release workflow](https://github.com/vitorpamplona/mls-kmp/actions/runs/50435351252)
reported successful Nostr publication and failed Maven Central publication.
Central returned 404 for the 1.7.0 JVM JAR and listed 1.6.0 as latest.
Do not substitute that version. The [nightly run](https://github.com/vitorpamplona/mls-kmp/actions/runs/50782339238)
passed interop, fuzz and simulation but failed the mutation job. See the
v3.9 follow-up below for the upstream resolution.

**Source findings, no runtime credit.** In the pinned
[MLS group package](https://github.com/vitorpamplona/mls-kmp/tree/7f65f0d2ca60d3cb9dab3259d30fd3d6b65ff1ef/mls/src/commonMain/kotlin/com/vitorpamplona/mls/group):

- `StagedWelcome.kt` lines 43–69 expose signer, members and extensions
  before join. Verify actual JVM descriptors and one-use behavior.
- `MlsGroup.kt` lines 1307–1339 stage and merge. Lines 2337–2342 merge an
  exact self-echo. Blood must reconcile dispatch and current authority
  before allowing that input to advance any live group. Exercise a competing
  commit and retain the journal even if the provider clears pending state.
- `MlsGroupState.kt` lines 268–274 encode original output and the proposed
  state. `MlsGroup.kt` lines 4139–4181 restore a staged change. Restore
  defaults to permissive policy. Require explicit verified policy and lock
  out missing or mismatched authority on every path under D74.
- Treat the state as secret, including every staged copy. No provider
  state goes to the launcher, logs or Vault. Neither persona key participates.

#### T0.2.7b v3.9 Windows Blood JNI results and stop

**Partial CT-41 and CT-42, 2026-12-26.** The owner approved verified
dependencies and build tools on D:. The unmodified engine now demonstrates
both recipient visibility and pending-change serialization in separate
disposable tests of the same binary. These tests do not prove an authorized
two-member transition across a crash.

**Build.** The [Kotlin 2.4.21 compiler](https://github.com/JetBrains/kotlin/releases/tag/v2.4.21)
ZIP matched the GitHub release asset's SHA-256. From that archive use
`kotlinc/lib/kotlin-stdlib.jar` and `annotations-13.0.jar`. The
[crypto-jvm 2.2.0 module](https://repo.maven.apache.org/maven2/com/vitorpamplona/crypto/crypto-jvm/2.2.0/crypto-jvm-2.2.0.module)
specified the verified JAR digest. Preserve MIT notices for mls-kmp and
crypto-kmp, Apache 2.0 notices for Kotlin and JetBrains annotations, plus
runtime and compiler third-party notices. Distribution review remains open.

Used the v3.7 Eclipse Java 21.0.10 runtime on D: and rechecked its JVM and
modules hashes. Invoked K2JVMCompiler directly on the 38 files under
`mls/src/commonMain/kotlin`, module mls, target JVM 17, explicit API
strict, no automatic standard library or reflection, explicit three-JAR
classpath, Xexpect-actual-classes and the upstream build's InternalMlsApi
and DelicateMlsApi opt-ins **inside the upstream build only**. Blood uses
public methods. A first invocation split unquoted opt-in flags and failed
compilation. Quoting the two complete flags fixed it. Two local compiler
runs from the same inputs produced identical JARs. This is a local build,
not the publisher's binary or independent reproduction.

| Artifact under D:/IRIS/Torus-W0/mls-kmp-170 unless stated | SHA-256 |
|---|---|
| kotlin-compiler-2.4.21.zip | `7CC140E76DAF416A0424A5557F99AFD7CA89EBD463EA1101261E3E01C33E75CD` |
| lib/mls-jvm.jar and rebuild.jar | `D67853E9140FC7C85AADF7EFBAA496770525B5F9215E771603DCBD43006A4B79` |
| lib/crypto-jvm.jar | `4FAC1F9965D88DF5EB61587D2B250C5775A8FC947005D3122BCAAB89B7A48177` |
| lib/kotlin-stdlib.jar | `BD8250210584CB659847DCE9CDA660F8E9906E5DEF7FBEBCEA93DC6DCB6A88A3` |
| lib/annotations.jar | `ACE2A10DC8E2D5FD34925ECAC03E4988B2C0F851650C94B8CEF49BA1BD111478` |
| worker/kmpadmit.exe | `ADA2B96E56113DE67508D6BCB10261B54BD5ECF9F58688EBED4CDFBD5AB67630` |
| ../proof/kmp-admit-launch.exe | `8EB892EFD4401D4A4B92119C6214C86C89AA9E84DC4A84698EC4522010633876` |

**Isolation.** Blood sources are `worker/main.blood`, `worker/welcome.blood`,
`worker/package.blood` and `../proof/isolate.blood`. Use only the final
pair above for repeats. The dedicated AppContainer profile has no network
capability. The launcher restricts inherited variables. The worker checks
AppContainer status, locks all four JARs against writers, verifies SHA-256
with Windows CNG and checks a class's code source from each JAR before
fixtures. The 2 MiB per-JAR bound covers these exact pins only. Reevaluate
it at each dependency change. JVM attachment disabled, heap 96 MiB, checked
JNI. Direct invocation refused (90). Exclusive lock of the MLS JAR stopped
the worker before use (101, launcher 59). Complete native load attestation,
substitution controls and independent denial tests remain open.

**Observed results.** The two cases in each comparison used separate fresh
groups, synthetic Basic identities and no pre-shared keys. Blood supplied
a null-returning resolver through public JVM method handles. Provider
policy was explicitly Permissive for disposable fixtures only. No Torus
membership rights, Vault access, real keys, traffic or user data.

- `kmpwelcome` passed three fresh runs (812, 651, 516 ms). Both staged
  Welcomes showed two members, inviter index 0 and recipient index 1.
  The ordinary stage joined at epoch 1, then returned null with an exception
  on a second join. Exception class remains unverified. Blood saw the
  additional RequiredCapabilities extension (type 3, three zero bytes)
  in the other stage and discarded it before join.
- `kmpcommit` passed three fresh runs (577, 562, 564 ms). After ordinary
  admission Blood restored a private recipient from a serialized checkpoint
  and processed one authenticated change. Sender index 0, two members and
  epoch 2 appeared in both candidates. The ordinary case had no proposals
  or extensions. The other had one proposal and the exact extra extension.
  The original recipient stayed at epoch 1 with no extensions. Both test
  copies were discarded. No durable promotion was attempted.
- `kmpstage` restored an in-memory staged commit, merged the copy to
  epoch 1 and confirmed the original still had pending work at epoch 0.
- The initial cold fixture used `worker/kmpresume.exe` (SHA-256
  `168701F848FA7335299D0CB9A4B61FB4D38AAD31D10FCF0D180092923B65055F`)
  and `../proof/kmp-resume-launch.exe` (SHA-256
  `E5A6DD28B649FCD7E33D26D303EB59D9B10BEBEA214172BBDAFC8EEEB99A7994`).
  Missing file refused (60). `kmpseal` saved a one-member pending change
  and an independent copy of the framed message under same-user DPAPI.
  After worker and launcher exit, `kmpread` restored epoch 0 and pending
  state, compared the exact frame and merged the private copy to epoch 1.
  Locked file and repeat creation refused (60). The final binary repeated
  recovery (290 and 315 ms), rejected a one-byte comparison change and
  refused duplicate creation. The sealed file remained 3,494 bytes with
  SHA-256 `13D69B06D3C2099106C1863E6BBA580E3E3D10FD1F0B189EDB61EC101B23AC70`.
  No write-back, delivery or acknowledgment occurred. This fixture can
  reopen the same pending work repeatedly. It proves no replay protection.

**Stop at 7b.** A saved group defaults to permissive policy and a self-echo
can merge before a decision. A provider snapshot alone fails D74–75.
Blood must check current policy and the operation record before provider
entry. Withhold local echoes from the engine. Refuse stale authority,
a second promotion and uncertain delivery after a crash. Prove complete
actor, credential, key, recipient and package evidence on one transition.
Same-user DPAPI is a test fixture only. Independent review, cross-engine
and native platform qualification remain open. Neither 7c nor provider
adoption is authorized.

#### T0.2.7b v3.9 follow-up, 2026-12-26

Source record `D:/IRIS/Torus-W0/mls-kmp-170/CT42-investigation.md`.
These are separate Windows x64 controls for D74–75. Each launcher run
used a fresh network-denied AppContainer without a Vault role. The Blood
worker verified the four JAR hashes and code sources. Standalone execution
refused with 90. No real identity, Hello, network service or message was used.

| Mode | Observed boundary |
|---|---|
| `kmpecho` | Returning the exact saved frame merged a private copy from epoch 0 to 1 and cleared pending work. No file promotion. |
| `kmppolicy` | Three fresh restores raised the exact Blood denial at the message-size query. Epoch stayed 0 and the change stayed pending. This policy permits only two restore getters and cannot support active chat. |
| `kmpguard` | Repeated echoes stayed outside the provider. Synthetic current authority allowed a send decision. Locked, expired, wrong-device, stale, unavailable, demoted, removed, revoked and already-attempted cases refused. No live Vault check. |
| `kmpintent`, `kmphold` | A flushed create-only DPAPI marker bound checkpoint and frame hashes, fixture device, revision and possible handoff. Missing, locked or duplicate creation cases refused with 114. Reopen after unlocking succeeded. One operation only, no independent freshness or crash proof. |
| `kmpreceipt` | Two synthetic members shared one JVM. A private sender copy at epoch 2 checked the recipient leaf, epoch, content type, exact commit and authenticated tag `W0-ACK-1`. Duplicate decryption returned null. Original sender remained pending at epoch 1. This proves fixture possession only. |
| `kmpwelcome`, `kmpcommit`, `kmpstage`, `kmpread` | Earlier comparison and recovery controls passed again. Full CT-41 and CT-42 remain open. |

SHA-256 evidence for the same pinned JVM and provider follows.

| Artifact | SHA-256 |
|---|---|
| Final `proof/kmp-policy-launch.exe` | `3876B73E1E80A65437A6DA535C6E59AE26AE11C73F46A1240623FF6D24426EB2` |
| Final `worker/kmppolicy.exe` | `A74F2D9C8C18C6462498DEFFE1D77C08AB52CEF32FD274CD0F308EB7902D4B70` |
| First marker launcher | `4602ECE335C3E397580544964523205C7643A950AB84A8BEEFEF5D52FCE6DA51` |
| First marker worker | `8D7A9A4569127CA6A1FF4778F20BA980381C15E827FC68639F565AADC617BA07` |
| Unchanged pending fixture | `13D69B06D3C2099106C1863E6BBA580E3E3D10FD1F0B189EDB61EC101B23AC70` |
| Sealed marker | `8DFC4BCB96B6880545EE97C89F0D1418B9F74EAB2E5F181FCC1F101676021B24` |

**Upstream resolution.** [PR 41](https://github.com/vitorpamplona/mls-kmp/pull/41)
attributes the [failed job](https://github.com/vitorpamplona/mls-kmp/actions/runs/50782339238/job/156711623676)
to the test harness confusing two checks with identical conditions.
Maintainers report 84 mutations detected, zero missed and 13 classified as
unreachable. The [change](https://github.com/vitorpamplona/mls-kmp/compare/7f65f0d2...c4b8079a)
affected only the mutation script. The [next nightly](https://github.com/vitorpamplona/mls-kmp/actions/runs/51032083730)
passed. No local rerun. Keep the two reachability assumptions flagged in
the PR under review. Independent provider qualification remains outstanding.

#### T0.2.7b v3.10 interrupted recovery

The [Windows case log](wave0/evidence/recovery-v3.10.md) records the
Home source build, launch dependencies, test sequence and outcomes.
Separate workers persisted and verified the disposable peer response.
Wrong tags, a synthetic withdrawal and a competing writer stopped the
operation. Before publication, process death left the sender pending.
After publication, three reopens verified the saved decision.

**Stop at CT-46.** With the original pending record, peer checkpoint and
reply restored together, the worker recorded the same decision again.
An authenticated response alone cannot prove whether the local effect
already happened. Require independent freshness under D69 and D79 before
resuming. Retain separate crash and older-copy tests. No live effect,
trusted unlock, operating system restart or provider qualification.

#### T0.2.7b v3.10 freshness investigation, 2026-12-27

The [Blood trial and evidence hashes](wave0/freshness/README.md) cover a
single synthetic operation in fresh Windows x64 processes. The final
program SHA-256 was
`8B2E078C8FCE9E55865FB96CC785D46CD6647A4D87AF731A354E0ED4F17F205B`.
It compared sealed files without opening their plaintext. The earlier
sender, receiver and receipt inputs matched byte for byte. The observed
second write established the failure. Different ciphertext alone could
not establish a different decision.

The first writer lock let the alternate candidate win. Binding the
candidate at reservation corrected that race. The next control exposed
an ambiguous record layout. The final version distinguished reservation
from completion with an explicit format and rejected old records.
In one eight-request race, one approved request recorded the result,
three returned the existing decision and four alternatives were refused.
An intact final record identified the missing local decision. A conflicting
decision was quarantined. Both an unfinished reservation and a rewound
reservation returned 43 and held.

The experiment selected the approved candidate retrospectively from the
case log. It did not authenticate a live caller or prove the witness
remained current. An older complete record could still look valid. No
Vault, MLS operation, actual notification or hardware witness participated.
**CT-46 remains open.**

**Platform research only.** Windows [TPM Base Services](https://learn.microsoft.com/en-gb/windows/win32/tbs/using-tbs)
accepts AppContainer clients, subject to [command restrictions](https://learn.microsoft.com/en-us/windows/win32/tbs/command-blocking).
Access to create or advance a counter under the packaged role is unproven.
On Linux, [TPM2-TSS](https://tpm2-tss.readthedocs.io/en/stable/group___fapi___nv_increment.html)
supports a TPM counter with suitable hardware and authorization. Apple's
[Secure Enclave documentation](https://support.apple.com/en-ca/guide/security/sec59b0b31ff/web)
describes passcode counter lockboxes. This review found no equivalent
public general-purpose counter for macOS apps. No platform earned CT-48.

#### T0.2.7b joint application rewind, 2026-12-30 UTC

The [two-computer trial](wave0/joint_guard/README.md) detected a change
between samples. It also reproduced an unchanged local reading after
the Mac had rewound, and apparent agreement after the supplied reference
changed with the inputs. The [restore coverage table](design.md#restore-coverage-for-the-two-owner-computers)
records when to hold. No release, device replacement or hardware support
was qualified. Preserve these controls for AC47, AC63 and AC68.

#### T0.2.7b v3.11 signed continuity control, 2026-12-27

The [Windows case log](wave0/evidence/recovery-v3.11.md) records two
invocations of `live.exe`, SHA-256
`2F354A00C48C1343B71D757F657B2084D75C1A8444E98F12FF114DCE2E10C92D`.
Each used eight fresh readers. The parent held both the disposable signer
and verifier and selected a previously measured final record after step 2.
The child measured sealed fixtures under the same Windows user.

Incorrect challenges and earlier replies failed. A new challenge against
the stale reservation produced a valid signature. Comparing it with the
retained final record detected the mismatch. Rewinding the verifier's
record too produced a match. No older complete generation, persistent
enrollment, independent device, recovered candidate or actual effect was
tested. A match alone grants no release authority. **CT-46 remains open.**

#### Scope of the Windows proof

These observations cover one PC and disposable fixtures. They do not
establish confidentiality against a compromised launcher or administrator,
protection of real stored secrets, packaged client authentication or secure chat.
The isolation test grants each package SID read/execute on the test binary
and read on its marker. Recovery also needs the Vault SID to read the pinned
English word list and modify its disposable store directory. Recheck the Rust
download host address before network reruns.

### Remaining questions

Questions for proof or measurement:
- OQ-9: Which supported provider lets Blood inspect and finalize the same
  verified state, recover one-time package use and continue the same group
  after shutdown under D65, D67–D83 and D85–D106? (T0.2.7b)
- OQ-21: Can both approvals bind the real MLS key before any chat Welcome or
  membership side effect, including after a crash? (T0.2.7–9)
- OQ-22: Which supported IRIS path can make scoped requests to the independent
  Vault without foreign glue? Compare both client routes in T0.2 step 10.
  The previous in-Tauri signer requirement is retired by D49.
- OQ-23: Can the Windows host enforce both process policies and verify the user
  from Blood on build 19045? (T0.2 steps 3–4)
- OQ-24: Can lock interrupt provider and authorization callbacks safely and preserve pending
  invitations and active group state? (T0.2 steps 7–9)
- OQ-10: Do Torus records survive relay limits, retries and adjacent protocol
  versions with safe handling of unknown features? (T0.6)
- OQ-11: How long can a limited device work alone before renewal or missing
  revocation evidence prevents sending? (T0.5)
- OQ-12: WebRTC or iroh for calls? (T6.1)
- OQ-2: The exact default relays, measured for uptime and retention. (T0.4)
- OQ-6: Passkey PRF support in WebView2, for REQ-16. (T-S5)
- OQ-14: Can Core sign in to a relay with a throwaway key, so a pass can be used
  without showing the account? (T0.9)
- OQ-15: How many people can one small relay server hold? (T7.1)
- OQ-20: Can one phrase restore both account identities while a backup restores
  only contacts and history and a new device rejoins safely? (T0.10)

For the owner, not blocking R0:
- OQ-18: How buyers pay makers directly inside the store, and who handles refunds, tax
  and illegal goods. (No share for the owner: D43.) Decide before R5.
- OQ-19: Is a blockchain needed at all? State the job only it can do; then compare an
  existing chain with our own. Who controls the fee fund, and what law applies to a
  token or to moving money, need a specialist lawyer first.
- OQ-17: Membership price and limits. Proposed: about $5 a month or $48 a year,
  set after T7.1 shows real costs.
- OQ-1: Idle time before soft lock. Proposed: 15 minutes.
- OQ-4: No Windows Hello on a PC. Proposed: Windows PIN, else the phrase.
- OQ-5: Password/TOTP unlock in IRIS Voice's `docs/specs/dilithium-key-wallet.md`. Proposed: drop.
- OQ-13: Who handles reports about public content in R5? Proposed: no public
  release until a named person and an address exist.

Resolved: OQ-3 (D21), OQ-7 (no unique handle, D12), OQ-16 (AGPL-3.0, copyright name
Midastouchmkt), OQ-8 (daily count is ON with a
switch, owner 2026-12-23).
