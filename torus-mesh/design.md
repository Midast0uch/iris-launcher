# HEKAU design · Torus Core — people first

Status: v3.13 for requirements.md v3.13. D45 applies to every wave.
Follow [AGENTS.md](AGENTS.md) for ongoing maintenance.
**[proof]** marks a design that still needs evidence on the target platform.

## The idea in one picture

The main Vault controls both account identities. Torus Core runs inside
restricted Mesh and owns the application protocol. It uses a replaceable
MLS implementation. IRIS is an optional client with explicit grants.

```mermaid
flowchart LR
  Home["IRIS Home / orb"] <-->|vault.v1| Vault
  Native["Blood client"] <-->|vault.v1| Vault
  Vault["Torus Vault · Blood · offline"] <--> OS["OS verification and protected storage"]
  Vault <-->|mesh.v1| Mesh["Torus Core · Blood in restricted Mesh"]
  Vault -->|granted text only| Agent["Optional IRIS backend"]
  Agent -->|draft only| Vault
  Agent --- Memory[("IRIS memory")]
  Mesh --- History[("Encrypted chat history")]
  Mesh --- MLS["External MLS · device keys and verified group state"]
  Mesh <-->|opaque commitments| Witness["One enrolled authority per scope · Blood witness or qualified hardware"]
  Mesh <--> Network["Nostr relays, encrypted file hosts, later iroh"]
```

| Role | Allowed | Denied |
|---|---|---|
| Vault | Native approval, private storage, external crypto, grant checks and scoped data routing | Network, browsing, agent execution, plugins from makers |
| Mesh | Operational chat keys, history, bounded transfers, authorized network paths | Root, account secret, Vault files, IRIS memory, unrelated files |
| Recovery witness | Confirm one authorized successor and report its retained decision | Chat, group secrets, general signing, user grants and unilateral recovery |
| Clients | Approved display and user actions within their own session | Raw signing, master credentials, direct Mesh channel |
| Agent | Only released messages and its own app resources | Chat database, delegated approvals, Vault keys |
| Maker app | Explicit sandbox capabilities | Inherited grants, internal channels, identity and private stores |

Mesh necessarily sees decrypted chat content. Isolation limits the damage of a
compromise but cannot make a compromised chat endpoint confidential. Protect
against unrelated processes and hostile inputs. Do not promise safety against
administrator compromise, a hostile OS or an already compromised Vault.

## Technology choices

The existing IRIS shell and backend keep their languages. Every new Torus behavior,
including code inside a host process, follows D45 and REQ-28. A candidate library
must pass its actual use case before adoption. Version numbers below identify the
starting points for proof.

| Need | Choice | Pin | Why | Rejected |
|---|---|---|---|---|
| Language | Blood for all Torus source | pin the compiler and packages proved in T0.1 | one language across client, services, UI and verification | handwritten Rust, Python, C or JavaScript adapters |
| Encrypted chat | Blood Core controls admission and calls external MLS | D72 mls-kmp trial. Keep the Wire, OpenMLS and Bouncy Castle evidence under D66 and D77. | Require authenticated inspection, safe persistence and interoperable wire bytes | MDK v0.24.0 requires an account seed in Mesh. NIP-44 alone lacks MLS group state. |
| Relays | Public Nostr relays | list in settings | Free, many operators, offline delivery | Own relay now (cost, D19) |
| Files | Blossom candidates | measured host list | Exchange authenticated encrypted objects through existing services | Depending on one host for durability |
| Direct link | iroh via its [C interface](https://docs.iroh.computer/languages/c) **[proof]** | 1.7.0 candidate, verify matching binding revision in T6.2 | Windows x64 listed, build from source | assuming the interface exposes every relay control |
| Calls | Not chosen; measured in T6.1 | - | iroh-live is an early preview; WebRTC is mature and has echo cancellation | A call server (cost, sees who calls) |
| Dual authorization | libsecp256k1 and [OpenSSL ML-DSA-44](https://docs.openssl.org/3.6/man7/EVP_SIGNATURE-ML-DSA/) candidates | Verify exact supported revisions and public vectors before use | Vault approves a device with both keys | Legacy Dilithium for network use |
| Invite page | One static page on GitHub Pages | - | Free; moves to the owner's domain unchanged | A web app |

### Torus Core provider decision

**Blood Core authority (D64).** The main Vault alone holds both account keys,
checks trusted approval and issues scoped grants. In restricted Mesh, Blood
owns the peer protocol, admission decisions under those grants, administrator
checks, group policy, package reservations, recovery journal and dispatch.
An unmodified external MLS library validates the protocol, performs cryptography
and manages private device and group state. Its successful return cannot grant
permission. No provider may contact a relay, publish a package, release a
Welcome or supply a second route around Core. Apply the same controls to
pairing and chat, with separate grants, stores and audiences.

Use separate builds and disposable stores for the two Wire revisions. Neither
is approved for release. Identify the loaded provider by revision and binary hash.
D61–D83 and D85–D106 apply together. The v3.5 proposal check remains open. In v3.6 the
recipient could not inspect the complete authenticated Welcome context at
7b (REQ-41 AC18). In v3.7 Bouncy Castle showed the changed extension in
memory but lacked a supported complete participant restore. The v3.8 Wire
fixture reopened after process exit and confirmed a saved pair by local
receipt. The separate provider-only duplicate check failed. Neither delivery
nor joint rollback protection follows from that receipt. The v3.9 mls-kmp
trial exposed an automatic merge on a returning local commit. In v3.10 an
older snapshot allowed a second local decision. The v3.11 signed control
matched stale evidence when both views rewound. Keep 7b stopped at CT-46.
Retain the AC18 and AC24–27 gaps and require AC30–68. Keep 7c and live chat
blocked. Windows evidence cannot qualify Linux or macOS. See [owner checkpoints](#owner-checkpoints).

| Role | Wire revision | OpenMLS fork | UniFFI |
| --- | --- | --- | --- |
| v3.4 evidence and D57 negative control | [v12.0.0](https://github.com/wireapp/core-crypto/blob/287de65b32dbfbb4e3d1e4e35d51daa21559c28d/Cargo.toml) | `c660b9c07bba129a60090d45e54dadd12176aa58` | 0.29.5 |
| D58 routine rotation trial | [a15c7935d473d0356d56be75c10fc620ff467bc3](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/Cargo.toml) | `014d4408f679baa2dc34d0ab13e1fba33b8488b6` | 0.32.2 |

The trial comes from a divergent branch whose manifest says 11.0.0. Never
resolve a moving branch, substitute a version label or share a v12 store
with the rotation trial. Verify each source revision, lock, exported ABI, runtime dependencies and
actual DLL hashes. A JVM-targeted bundle or a passing older UniFFI test alone
gives no Windows integration credit. Review licensing against REQ-29 before
distribution. Require independent review before use with real identities.

Airdress MLS on mls-rs is a conditional second candidate. Its Ed25519
delegation root cannot substitute for either account approval. Require strict
root and revocation lookup, verified Windows support and no independent third
enrollment authority. The direct AWS UniFFI path must first demonstrate
complete message byte conversion and persistent private KeyPackages.
Do not switch providers silently. No new foreign glue or homegrown crypto.

**Isolated mls-kmp trial (D72, REQ-41 AC35, CT-41) [proof].** Use a
separate D: directory for the approved [mls-kmp](https://github.com/vitorpamplona/mls-kmp)
trial, downloads, caches, builds, runtime and synthetic stores. Pin the release,
source revision, JVM artifacts, Kotlin runtime, crypto-kmp and transitive
dependencies. Verify origin, hashes, licences and paths of loaded classes
and native binaries. Reject missing, substituted or unexpected components
and apply the D66 JVM restrictions before passing input.
Use direct JNI calls from Blood in a network-denied worker with no access
to Vault or production data. This trial grants no system installation,
account access, listener or provider adoption.

Build missing bindings, recovery tools, storage coordination and policy checks in Blood
where supported public operations suffice. Verify descriptors, ownership,
exceptions and callback behavior on the pinned runtime. If a required
callback cannot be expressed from Blood, keep the affected path closed.
No handwritten Kotlin, Java, Rust or C adapter, internal test interface,
private reflection, replacement MLS implementation or custom cryptography.
Use established providers for TLS and encrypted storage under REQ-28 AC10.

**v3.9 evidence.** The diagnostic controls separated a permissive restore,
a restrictive callback that blocked processing at a size query, a Blood
check before calling the provider, a single flushed intent marker and an
encrypted response between two test members in one JVM. None establishes
durable promotion, active chat policy or cross-process delivery. Retain the
controls as separate comparisons for CT-44–46. The [upstream script fix](https://github.com/vitorpamplona/mls-kmp/pull/41)
and [subsequent nightly](https://github.com/vitorpamplona/mls-kmp/actions/runs/51032083730)
resolve the earlier job failure. The change concerned mutation-test
classification. Keep the two reachability assumptions under review.
The upstream result does not satisfy independent review under D76.

### Blood and external libraries

**Build.** Start with the installed Blood compiler. Pin the exact working version,
packages and target in the build record. Keep external builds isolated on D:.
Keep temporary toolchains and caches off the host PATH after each run.
The [Windows notes](https://github.com/anomalyco/blood/blob/v0.0.23/docs/windows-bootstrap.md)
describe experimental support. Verify the packaged build as well as development builds.

**Windows boundaries [proof].** Run as an ordinary user. Enforce Vault network
denial independently of application code. Evaluate separate AppContainer identities
and minimal capabilities, including explicit grants to role-specific files.
Test private pipes, OS verification and SQLCipher in the actual restricted context.
Verify process tokens and real denied operations alongside successful controls.
Do not weaken isolation silently if a library fails. No persistent service, firewall
change or elevation by default. Use per-user protected storage as one layer.
Keep portable account recovery separate from device-bound storage under D68.

**Verification [proof].** On Windows 10 build 19045 evaluate native WebAuthn
with the platform authenticator and required user verification. The desktop
RequestVerificationForWindowAsync interface requires build 22000. Detect support,
bind each challenge to a single pending action and verify the result through a
proven provider. The Vault displays the account, destination and action. Unlock
and a specific high-risk approval are separate decisions. No voice-only fallback.

**Observed limit (T0.2.4).** On build 19045 the restricted Vault detected Hello
but Windows refused direct WebAuthn registration with error 4252. Keep high-risk
operations locked. Do not move Vault outside isolation or count detection as
approval. See the reproduction in requirements.md under Wave 0 evidence.

**Disposable helper for T0.2.4 and one completed T0.2.7b ceremony.** The Blood launcher acts
as a temporary desktop helper with ordinary user access. The isolated Vault
shows the action, supplies fresh challenges through inherited pipes and checks
the returned credential ID, RP hash, presence, verification flags and Windows
CNG signature. The helper calls WebAuthn for the fixed test RP. No Torus root,
store or signing key enters it. Treat the helper as trusted during enrollment.
It supplies the initial public key and can substitute it if compromised.
No production approval follows from this experiment. A shipping design must
authenticate enrollment and address helper integrity and desktop access.

The 7b observer and candidate used separate restricted processes on one
desktop. The Vault generated both synthetic account keys and bound a fresh
session to their public keys. The observer reported public pairing evidence
over a dedicated pipe. The helper received only public WebAuthn inputs.
The observer, launcher and initial enrollment still require independent trust
review. Mesh cannot attest to its own pairing. The one-use permission is spent.

**Home repository boundary (D84, REQ-28 AC11).** Home owns the canonical
Torus specification, maintenance guide, Blood packages and synthetic fixtures
under `iris-launcher/torus-mesh/`. Keep a single maintained copy. Build,
test and start Vault, Mesh and Core independently without Home, IRIS,
Tauri, Python, models, a host account or host data. Verify this from a clean checkout
with only the approved toolchain and pinned external inputs. Home and IRIS
use the same scoped client interface as other hosts. Repository ownership
confers no runtime access. Verify refusal of an ungranted Home request.
Keep keys, personal data, test stores, external
libraries, downloads, build outputs and caches out of source control.

**Device admission [proof].** Use a reviewed credential profile and existing
library encoders. Require proof of possession during trusted pairing. Bind
the account's pinned public keys, persona, device signing key and identifier,
permission set, purpose, validity, grant revision and protocol version. Both
Vault signatures cover the same canonical enrollment. Bind the interactive
challenge to this request and consume it once. Reject mixed proofs, wrong
persona, unapproved rotation and stale replies. Refuse arbitrary bytes to sign.
No network path enters the Vault. Keep the legacy IRIS identity local.

**MLS [proof].** Blood creates a device-only Basic credential. Bind its actual
public key to the enrollment. Compare every authenticated member thumbprint
with the approved device set. A provider status or client ID alone is insufficient.
Test absent, duplicate and malformed identities. Count IDs before converting
to a map. Wire's identity lookup groups by ID and its ordinary roster excludes
history clients. Prove history sharing is off for the proposed epoch, including
after a Welcome. A check against the prior epoch cannot authorize a change. Require this check and separate
admin authority before chat admission, key change, chat Welcome release and accepting
commits. Verify incoming changes within an abortable transaction and quarantine
unverified content. Prove no network callback discloses data before authorization.
If the binding cannot enforce this ordering, reject it.

**Isolated pairing (D55, CT-30).** Use device-only Basic credentials in a separate
pairing conversation. Direct inspection of an incoming package cannot prove
possession. The first PC proof demonstrated the following provider operations.
Cross-process trust and Vault authorization remain separate gates.

1. Each endpoint creates a local credential. Independently authenticate the two
   intended keys through trusted displays. Bind the comparison to the session,
   roles, scope and pinned account. An ID, network message or Mesh success flag
   cannot supply that trust. Verify raw key to thumbprint correspondence through
   a reviewed provider. Wire's JWK thumbprint differs from the raw key hash.
2. Use fresh one-use packages under D65. Keep pairing storage and transport isolated
   from real chats. Wire invokes transport before merging an add
   (`crypto/src/mls/conversation/mutable/commit.rs:17–36,53–70`). Hold the bundle
   locally. A successful local callback acknowledges staging only. Verify
   the intended two keys, unique IDs, exact group and disabled history in
   staged state under D65. Isolate any necessary persistence with external
   dispatch disabled. A rehearsal cannot stand in for the actual stage.
   Discard rejected state and reconcile its package. After successful
   checks, release the pairing Welcome over the private pairing channel.
3. The receiver verifies the same conditions before responding. Bind a fresh
   challenge to the exact pending enrollment. Authenticate both senders,
   request and response. An authenticated wrong answer, cancellation, lock,
   disconnect, change or timeout consumes the attempt. Require a fresh session
   and challenge. Transport retry tests never grant a second approval attempt.
4. Main Vault independently checks trusted confirmation, possession evidence,
   freshness and policy. Keep all MLS providers outside Vault. Never accept a bare verdict
   from Mesh. Use only reviewed, typed evidence and authenticated restricted
   IPC. Persist both valid signatures together or neither. Only an authorized
   credential and a separate administrator decision can admit a chat member.
5. Journal pending state before outward effects. Track all local group IDs,
   including each initial solo group, and pairing package references. Wipe
   temporary groups and remove only the associated packages. Quarantine
   unapproved keys. Check cleanup at startup and after interrupted steps.
   Retain approved device credentials in their keyed local store. Reopen,
   verify the expected public key, then generate fresh packages. A logical
   wipe makes no physical-erasure guarantee.

**Receive boundary (D56).** Start a fresh provider transaction for each receive.
Run D78 and D79 before handing the provider any bytes, including replayed
records, callbacks, catch-up, retries and receipts.
Apply D61 to the complete result and D65 to the exact proposed state.
Abort a failed transaction before processing
another input. On panic, uncertain persistence or rollback failure stop the
affected session and reconcile on reopen. Never emit plaintext, callbacks,
notifications or permissions from a rejected result. Keep debug assertion
behavior separate from release error handling.

**Key lifecycle (D57).** Compare per-chat signing credentials with retained
device credentials under [RFC 9750 §8.4.3.1](https://www.rfc-editor.org/rfc/rfc9750.html#section-8.4.3.1).
Test credential binding to both account approvals, separate personas, rotation,
revocation, loss, offline use and restart. Require independent review before
real identities. No new signing authority or custom cryptography.

**D57 control from v3.4.** Wire v12.0.0 compared Basic credentials by
client ID and retained the old key despite a successful commit. Keep the
original failure at `lifecycle.blood:35` (worker 113, launcher 59) and the
unchanged assertion. See the 7b evidence in requirements.md. The approved
trial separates planned rotation from loss. Neither route uses a certificate
authority, changes the account roots or relaxes the admission checks.

**Routine rotation (D58, CT-31) [proof].** Use this route only while the
current device and key remain trusted. The [candidate implementation](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/commit.rs#L253-L274)
compares the signature key too. The existing signer authenticates the commit
and the new signer authenticates the leaf. Its [metadata test](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/group_metadata.rs#L254-L260)
still skips Basic credentials. PC 1 passed the D57 assertion, peer checks and
cold restart under the v3.5 pin. See the 7b evidence in requirements.md.

**7b binding limit.** The built DLL exposes
[commit_pending_proposals](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto-ffi/src/core_crypto_context/mls.rs#L275-L279).
[Its implementation](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/commit.rs#L296-L326)
can send and merge changes. The [signer update](https://github.com/wireapp/openmls/blob/014d4408f679baa2dc34d0ab13e1fba33b8488b6/openmls/src/group/mls_group/updates.rs#L78-L106)
consumes pending proposals. Neither a read-only proposal inventory nor an
option to exclude proposals was found in the exported rotation path.
Keep rotation suspended on unknown state. Never call the commit operation
as a read-only query. A locally held callback alone cannot establish a clean
queue. Separately, visibility.blood:106–124 confirmed that the ordinary ID
list omits history clients even while the history check can detect them.

1. Generate a fresh operational key. Prove possession under D55. Require both
   Vault approvals on one transition binding the old and new keys, stable
   client ID, persona, intended conversation, epoch, scope and grant revision.
   Verify the actor's group authority separately. A refresh of MLS encryption
   material cannot demonstrate a signing-key change.
2. Serialize changes for that conversation. Require D61 clean proposal evidence
   and D62 resolution of earlier commits before starting. Check the exact
   effect before dispatch. An update can incorporate queued
   proposals. Allow only the approved key change. Refuse extra members,
   removals, changed rights, history clients or any Welcome. If the API cannot
   establish this before release, stop. Simulated delivery proves nothing here.
3. Pause application sends through confirmation. Verify the new leaf and
   authenticated sender at both endpoints after merge and cold restart. Reject
   the old key for new operations. Reconcile each conversation separately.
   Retire obsolete packages and credentials only after accounting for all
   remaining references. Never rotate unrelated conversations implicitly.

**Loss, compromise or replacement (D59, CT-32) [proof].** Freeze the old
device immediately. Deny grants, packages and new sends locally. Track
confirmed exclusion separately for each conversation. A trusted surviving
member with independent administrative authority removes the exact old
client. Verify the committed epoch excludes it before admitting another
device. Require fresh enrollment, both Vault approvals, a new client ID,
new keys, a separate keyed store and a distinct unused KeyPackage per chat.
Confirm a separate admission decision and the exact new roster before chat
release. A shared account identifier confers no administrator rights.

Wire [exposes separate add and remove operations](https://github.com/wireapp/core-crypto/blob/287de65b32dbfbb4e3d1e4e35d51daa21559c28d/crypto-ffi/src/core_crypto_context/mls.rs#L235-L260).
Do not rely on an atomic swap, self-removal, a fresh external join to evict
the old key or a successful callback to prove exclusion. If the last device
is lost, no authorized committer survives, or the epoch is uncertain, keep
the affected chat suspended. Recovery of an account alone cannot restore
group membership. Never create a replacement group silently.

### Group changes (REQ-41 AC16 onward)

**Strict admission (D61, CT-33) [proof].** Blood starts from a fresh verified
group and records every mutation through one authorized writer. Cover creation,
join, local changes, receive, recovery and reopen. Refuse local standalone
proposals across all APIs and reject them from members, joiners and external
senders. Quarantine imported, migrated or restored groups until verified
clean and continuous control over all writers and inputs is established.
An empty application inbox proves nothing about provider state.

Inspect every [receive outcome](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto-ffi/src/core_crypto_context/mls.rs#L341-L362),
including automatically replayed inputs. Abort the entire command on a
standalone proposal, deferral, rejection, decode error, unexpected result
type or count, missing result or unexpected effect.
Suppress all output. Keep only eligible deferred ciphertext in a bounded,
encrypted Core inbox outside provider state. Deduplicate and expire entries.
Recheck authority before retry in a fresh transaction once the prerequisite
is resolved. Never feed a forbidden proposal back
to complete a commit. Suspend and resync if progress requires it.

Require independent approval and supported inspection of each embedded change
before accepting a commit. Bind the authenticated actor, authority, exact
action, credential keys, roster, rights, history access, epoch and scope to that
decision. Inspect external senders, context extensions and every Welcome.
A matching final member list can hide other changes. Refuse opaque
or additional effects, unapproved external joins, reinitialization and hidden
history clients. Leave history sharing off. An incomplete binding blocks the
affected operation even with perfect standalone proposal filtering.

**Authenticated inspection (D65, CT-36) [proof].** Keep a single pending
operation under the group writer lock. Bind the operation ID to the store
generation, prior checkpoint, digest of the exact input or outgoing bundle,
expected change, current grants and one private provider transaction. Keep
the provider handle local. Do not expose it over IPC or persist a pointer.

1. Ask the provider to authenticate and stage the exact Welcome or commit
   in isolation. No callback can publish bytes. No application plaintext,
   permission, notification or history becomes available.
2. Inspect the verified state from that same stage before final acceptance.
   Require the protocol version, suite, group, epoch, authenticated actor,
   complete context extensions, required capabilities, every external sender and full membership
   including actual credential keys, duplicate IDs and hidden clients.
   Inspect each commit's resolved changes, including references, inline
   proposals, changed leaf and every outgoing Welcome recipient. On join
   check the selected local package, signer and full resulting state against
   independently approved enrollment and group evidence. Do not infer prior
   changes from a Welcome alone. Apply D61 and check rights separately.
3. Recheck all evidence in step 2 under the same writer lock, including
   approval revision, expiry, revocation, package and operation binding.
   Finalize only that inspected state once under D62.
   A new transaction, different input, stale approval or changed checkpoint
   invalidates the result. Abort and discard withheld output on failure.
   If rollback or package status is uncertain, quarantine before any retry.

**Exact candidate before promotion (D73, REQ-41 AC36, CT-41) [proof].**
Keep the verified active state unchanged while the provider processes one
input from a verified checkpoint in a private candidate under D65. Use supported staging or a complete
isolated successor state with no externally visible effects. For a Welcome,
inspect the authenticated join before granting membership. For incoming or
local commits, inspect the actor, resolved proposals and proposed state,
including changed keys, external senders, custom and required extensions,
history clients, credentials and rights. Reject missing, extra or opaque
effects. Preserve the D61 prohibition on standalone proposals.

Only that inspected candidate can become authoritative. Under the same
writer lock recheck the prior generation, exact bytes, policy, grants and
package reservation. Bind the candidate and withheld outputs to the D62
journal and promote once with the D65 package transition. Never replay
the input on the live group after inspecting another instance. A D62
rehearsal is disposable and cannot be promoted. If the provider already
changed live state or cannot retain the exact approved successor, stop.

**7b control from v3.6.** The Windows trial compared an ordinary Add with
an Add carrying a RequiredCapabilities change. Both Welcomes yielded the
same visible membership and epoch. The [Wire receive API](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto-ffi/src/core_crypto_context/mls.rs#L233-L239)
returns a group ID. The [sender's exported GroupInfo](https://github.com/wireapp/openmls/blob/014d4408f679baa2dc34d0ab13e1fba33b8488b6/openmls/src/group/mls_group/commit_builder.rs#L1392-L1424)
is constructed separately. A public frame, peer assertion, matching exporter,
first external sender or replay on another copy cannot establish the recipient's
actual context. Preserve both Welcome cases and the corresponding commit
controls in requirements.md. Reject a binding that cannot distinguish them.

**One-time KeyPackages (D65, CT-36) [proof].** Follow
[RFC 9420 §16.8](https://www.rfc-editor.org/rfc/rfc9420.html#section-16.8)
with no reusable last-resort package. Store the private package durably with
the provider before publishing the public bytes. Record the provider's exact
package reference, credential, suite, purpose and expiry. Keep unrelated
credentials and packages independent.

Reserve the selected reference exclusively for one operation before use.
Rate-limit invalid inputs. A public reference alone cannot authorize deletion.
Link acceptance, package consumption, new group state and the D62 checkpoint
in one recoverable transition. Withhold dispatch until the provider and Core
journal agree. Retire the public offer, retain a replay marker and verify
the spent private package cannot be reused after cold restart. Never restore
a spent reference from backup or republish a package after uncertain use.
On refusal verify rollback and account for the reservation separately from
pairing-attempt expiry. Retire an exposed or ambiguous package and require
fresh admission when necessary. Quarantine any unresolved store disagreement.
Replenish independently with fresh provider-generated packages. Replenishment
cannot clear a quarantine or approve an interrupted join.

**Isolated verification (D62, CT-34) [proof].** A rehearsal may disprove a
claim. It cannot authorize dispatch. Use synthetic data. Quiesce the test
writer and capture a consistent
encrypted snapshot including committed WAL data. Bind it to the exact provider,
store generation, group, epoch and approvals. Use a separate disposable process
and store with network denied, local capture only, no outside observers, no
secret logging and no account keys. Discard the copy after the check. Reject
stale results and recheck the live state under the same writer lock.

On the D58 pin, [the commit helper](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/commit.rs#L296-L308)
[clears an existing pending commit](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/mls/conversation/mutable/merge.rs#L77-L97)
before checking proposals. Even zero callbacks on a copy cannot certify both
conditions. Never probe by sending, encrypting a dummy message or editing
provider tables. Verify abort and cold reopen independently.

**Operation journal (D62).** Serialize per group and persist the approved
intent before mutation. Stage the exact candidate bytes privately, bind the
digest to the operation and independently verify their effects before release.
Discard rejected output. Record a durable dispatch marker before any
possible network handoff. Keep local persistence, permission to send and
delivery evidence separate. Only one unresolved change may own a group.
For Wire, test [set_data and get_data](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto/src/transaction_context/mod.rs#L247-L260)
as one store-wide checkpoint in the provider transaction. Serialize updates
to that slot across groups. Bind a monotonically increasing sequence to the
durable journal entry and prior checkpoint. Reconcile before the next write
and on restart. This cannot make two databases atomic or detect coordinated
rollback by itself. Quarantine unexplained gaps, forks or rollback.

Distinguish confirmed rejection from possible acceptance. The pinned
[transport error](https://github.com/wireapp/core-crypto/blob/a15c7935d473d0356d56be75c10fc620ff467bc3/crypto-ffi/src/error/mls_transport.rs#L4-L25)
only represents rejection. Never report a timeout as rejection or success.
Block live use where the binding cannot preserve an uncertain outcome.
Freeze sends on loss of acknowledgement, crash during handoff or competing
views. Preserve exact bytes, recheck grants and revocations, and reconcile with supported provider
operations and authenticated peers, including our own returning commit or a
superseding commit. Verify epoch, keys, authorized effect and delivery before
resuming. Never infer acceptance from relay speed, retry blindly or clear
uncertainty by rollback. A rollback cannot recall a transmitted commit.

Use the consistency cases in [RFC 9750 §5.2](https://www.rfc-editor.org/rfc/rfc9750.html#section-5.2).
Bound callback waits and queue size. Keep blocking work off the UI thread.
Copy borrowed values in time, free owned results once and quiesce callbacks
before releasing handles. Keep library errors private and map causes by request ID.

**Transport and storage.** Follow the [Blood security warning](https://github.com/anomalyco/blood/blob/v0.0.23/.github/SECURITY.md).
Use the external engine’s secure connections and encrypted store where available.
For separate services and file transfers verify the actual TLS provider, certificate
and hostname checks, and refusal of invalid peers. Review indirect package choices.
Never substitute plain SQLite for encrypted chat history.

**Key recovery [proof].** Pin an independently reviewed, versioned recovery
profile for the ML-DSA-44 account key under D1. Use a separate purpose and
persona from NIP-06, IRIS and storage. Verify recovery against pre-recorded
public fingerprints. Recovery cannot add entropy to existing words. Never
claim post-quantum chat confidentiality from signatures. Record the actual
MLS suite, review status and interoperability results.

## Swap slots

| Slot | Today | Change it when | Cost of a change |
|---|---|---|---|
| Relay list | public relays | one is slow or closes | a setting |
| File servers | public Blossom | limits or deletion hurt | a setting |
| iroh relay | owner's relay | traffic grows | a setting |
| MLS provider | Isolated trials under D66 and D72 | API, security or maintenance failure | D60–D83 and D85–D106. Reprove admission, restart, delivery, interoperability and migration before a swap |
| Direct link | iroh | a better transport exists | one module in `iris-mesh` |
| Calls | T6.1 result | quality or upkeep | one module plus call set-up version |
| Key protection | Windows first | Additional OS target or OS change | One Blood Vault boundary with separately qualified native controls under D63 |
| Whole mesh program | `iris-mesh` | anything larger | keep `mesh.v1`, replace the program |

**Not swappable:** the account key type, because it is the person's address.

**Update routine:** a security advisory on a pinned part is handled at once. Other
updates: at most monthly, one part at a time, contract tests then the two-node test,
with a copy of the history store first. A provider store upgrade may be one-way.

## Build, copy or borrow

| Part | Decision | Reason |
|---|---|---|
| Vault, Torus Core in Mesh, local contracts, grants | Build in Blood | Controls access to the network and private content |
| Invites, contacts, feed, IRIS in chats, UI | Build in Blood | User-facing behavior |
| Pass service, relay extension, invite page | Blood and static content | D39, with external signing and payment providers |
| Compiler, packages, native bindings | Pin and mirror | Reproduce the verified build under REQ-28 |
| MLS, storage, crypto and iroh | Mirror verified upstream inputs | Pin forks, transitive dependencies, licence and build evidence under REQ-28 |
| Encryption and blind signatures | Borrow only | One small mistake exposes everyone |
| Relay engine | Borrow | Mature programs exist, such as strfry (GPL-3.0, run as a separate server) |
| Call audio | Borrow | Echo cancellation is a specialist field |
| Cards and sales tax | Borrow | Law and fraud risk |

A mirror is a copy, not a fork. We change it only if REQ-28 AC4 applies.

## Membership and passes

Think of a cinema. The ticket desk knows who paid. The usher sees a valid ticket and
no name. The desk stamps the ticket through a sealed envelope, so even the desk
cannot recognise it later.

```mermaid
sequenceDiagram
  participant M as Member's app
  participant S as Pass service
  participant R as IRIS relay
  participant F as Friend's app
  M->>S: signed in as a paying member, sends sealed passes
  S-->>M: stamps them (cannot see inside)
  M->>F: some passes, inside the encrypted chat
  M->>R: opens a pass with a throwaway key
  F->>R: opens a pass with a throwaway key
  R->>R: stamp valid? not used before?
  R-->>M: this throwaway key may use the relay this week
```

- Candidate library: `blind-rsa-signatures` 0.19.0 (MIT, 2026-11-18), for the published
  blind RSA standard. Its quality is not reviewed yet.
- strfry plugins receive the signed-in key, so a throwaway key can be allowed for a
  week without changing the relay. This covers sending. Reading stays open: the
  contents are encrypted and chat IDs are random.
- For calls, the service swaps a pass for a short-lived iroh token tied to one
  device. The shared iroh key stays on the service.
- Weekly passes, asked for at random times, so buying and using do not line up.

**Cost picture (estimates, 2026-12-23).** Text: about 0.06 GB per active user per month
(200 messages a day, 2 KB each, five readers). A relayed voice call: about 0.05 GB per
hour. Stored files are the main cost: 50 GB is about $0.92 a month on Cloudflare R2 at
its January 2027 price.

## Licence

Chosen: **AGPL-3.0**, version 3 only, with the exception in `LICENSING.md`. Anyone may use, change and even sell IRIS, but whoever gives it
to others, or runs a changed version for others over a network, must share their
source under the same terms. That is D40.

| Option | Open source | Blocks a closed resale | Note |
|---|---|---|---|
| **AGPL-3.0** | Yes | Yes | An open resale is still allowed; the trademark stops use of the name |
| GPL-3.0 | Yes | Yes, except hosted services | A company could run a changed IRIS as a closed service |
| MIT, ISC, Apache-2.0 | Yes | No | Fails D40 |
| Business Source, PolyForm Noncommercial | No | Yes, blocks all resale | Cannot be called open source |

**Apps and services on top (D42).** Think of a road and the shops beside it. The road
(IRIS) stays public. Each shop belongs to its owner. The exception in REQ-29 AC7 makes
that line explicit, so a maker does not have to guess. A changed copy of IRIS itself is
road, not shop: its source must be shared.

**What no open-source licence can do:** forbid someone to earn money with an open copy.
The name and the IRIS relay stay with the owner; the store belongs to its users (D43). A licence protects
the code, not the idea of a feature.

The owner, as copyright holder, can also sell a separate licence to a company that
cannot accept the AGPL. GPL-3.0 parts inside the app would limit that; T3.5 checks
them. The pass service is open too: members pay for the running service.

## Client access through `vault.v1`

Compare an existing Tauri shell capability with declarative restrictions and a
Blood WebAssembly client against a native Blood client with private local IPC.
Neither a URL nor an executable name establishes caller authority. No general
shell permission. Verify launch provenance, role, binary identity and session
ownership. Prefer private inherited handles with an explicit allowlist. Where
an independent client must reconnect, authenticate both ends through an OS-bound
channel, restrict access to the intended principal and session, reject remote
clients and prove same-user impostors cannot use it. No local HTTP listener.

Negotiate version and features. Allow user intents such as contact requests,
selected reads, drafts, send, cancel and lock. Keep signing, key use and final
approval private. Bind request IDs to the channel, account, action, audience,
payload digest, grant revision and expiry. Use the external provider for hashes.
Invalidate sessions on disconnect. Never put secrets in argv, URLs, environment
or logs. Route invites around the current full-URL print in `src-tauri/src/main.rs`
and prove no token leaks through output, event broadcasts or OS command lines.
If an existing route cannot satisfy this, keep it disabled.

## The contract: `mesh.v1`

On Windows the Vault executable starts in a short bootstrap mode before any unlock.
It creates the private pipes and launches the restricted Vault and Mesh with
distinct Windows identities. Each receives only its own handles. The bootstrap
closes its copies and has no signing or chat API. Protect process and thread
objects at creation. Test denial of fresh same-user opens for memory reads and
handle duplication. The original creator remains trusted. Protect its binaries,
close privileged launch handles promptly and test the packaged lifecycle.
The Vault controls the Mesh session. Exit on loss of the authorized channel.
Use JSON-RPC
2.0 over bounded stdin/stdout frames, one message per line. Sanitize stderr.
Use scoped file handles or checked paths in the shared transfer area. No access
to the Vault directory. Reject unsolicited responses and expire pending calls.

```text
Start:    hello{version} -> {version, features[]}
          open{account_public_keys, device_grant, store_key, settings}
Ask back: authorize_device{request_id, session, challenge, enrollment, possession_proof} -> dual_approval | refused
          authorize_action{request_id, session, actor, account, role, operation, audience, digest, grant_revision, expires_at} -> scoped_result | refused
People:   invite.create | invite.revoke | invite.redeem
          contact.accept | contact.refuse | contact.block | contact.list
Chat:     chat.create | chat.members | chat.send | chat.cancel | chat.history | chat.delete | chat.timer
Files:    file.send | file.fetch
Presence: presence.set
Settings: relays.set | servers.set
Events:   message | message_state | request | presence | chat_changed | gap | path | error

message_state: {chat, message_id, state, reason_code?}   # see Message delivery
error: {code, retry: bool, text}                      # our codes, never a library's
```

Later releases add methods; they do not change these. `features[]` tells the UI
what to show, so an unfinished feature has no button.

## Data

```text
Vault private storage (OS protection plus verified unlock)
  main only: phrase or root, Nostr and ML-DSA-44 secrets, recovery profile
  per installation: protected Mesh storage key material, approved public keys, grants and revocations

iris-mesh store (own SQLCipher files, D28)
  provider keyed store: operational credentials, unused KeyPackages, group state
  package record {provider_ref, package_ref, credential_ref, suite, purpose, expiry,
                  publication_state, reservation_operation?, consumption_state, checkpoint}
  Core: contacts, messages, invitations, media references, approved roster
  group journal {chat, prior_epoch, proposed_epoch, operation_id, audience,
                 policy_profile, policy_revision, policy_digest, input_digest,
                 operation, actor_ref, old_device_ref?, new_device_ref?, grant_revision, admin_approval_ref,
                 provider_ref, store_generation, sequence, prior_checkpoint, candidate_digest?,
                 persistence_state, dispatch_started, delivery_state, evidence_ref?}
  delivery_state = unsent | explicitly_refused | possibly_transmitted | confirmed
  attempt {operation_id, generation, destination, wire_digest, dispatch_started, evidence_ref?}
  peer_evidence {operation_id, generation, chat, epoch, actor_key_ref, wire_digest,
                 evidence_kind, required_audience_ref, receipt_ref, verified_outcome}
  effect {chat, authenticated_sender, logical_id, effect_kind, decision_ref, state}
  witness binding {scope_ref, device_incarnation, credential_ref, version,
                   enrollment_ref, support_state, revocation_revision, authority_generation,
                   authority_kind, transfer_ref?}
  decision {scope_ref, predecessor_generation, predecessor_digest, operation_id,
            authorization_ref, candidate_ref, commitment, generation, phase, proof_ref}
  deferred inbox {chat, input_digest, ciphertext, prerequisite, expiry, retry_count}
  contacts {account_pub, petname, their_name, state, added_at}
  invites  {token_hash, expires_at, used_by?, revoked}
  outbox   {chat, message_id, operation_id, sealed_bytes_ref, wire_digest, state, tries,
            dispatch_started, membership_version, grant_id?, relay_evidence, protocol_version}

Vault grants (Blood, encrypted local records)
  grant {id, actor, operation, scope, revision, expires_at?, revoked_at?}
  read  {chat, messages[] | always, membership_version, model_id, destination}
  send  {contact, chat, membership_version}
  ask   {contact, per_day}
  app   {publisher, app_id, capability, resource}

Backend
  strand turn: {kind: "peer", chat, message_id}       # pointer only, no text
```

Core carries the versioned application envelope `{iris: 1, type, body}`
inside MLS. Validate the negotiated version, authenticated sender and size
before routing. Test expiry, duplicates and unknown features in T0.6.
Do not render unrecognized application bytes or fall back to plaintext.

## Message delivery

| State | Evidence and allowed action |
|---|---|
| Queued | Durable encrypted local record. Cancel only if dispatch has never started. |
| Sending | Dispatch started. An interrupted attempt may already have reached a relay. Reconcile before retry. |
| Accepted | A relay accepted the message. This says nothing about the recipient’s device. |
| Delivered | D81 verified durable acceptance of this exact message by the recipient device. Show only confirmed recipients. No read status. |
| Failed | Show the cause and whether retry is safe. Distinguish unknown outcome from confirmed rejection. |
| Cancelled | Local cancellation won the race with first dispatch. Never submit this ID. |

Assign one stable ID per intentional send. Commit the encrypted pending data and
state before telling the user it is queued. Serialize the first dispatch and cancel
against that record. On a timeout, keep the ID and dispatch history. A retry must
retain the same logical ID across transports, after checking current membership
and grants. Do not retry automatically if the provider cannot reconcile safely.
An authenticated receipt may arrive before a relay response. Never regress
Delivered to Accepted or apply a late failure to a confirmed delivery.

**Unfinished work (D75, REQ-41 AC38, CT-42) [proof].** Before handoff,
durably bind the exact serialized outbound records and destinations to the
operation ID, prior and candidate state, proposal or commit evidence, any Welcome, package use,
logical message and release conditions. Protect all private records under
D68. Preserve the provider's pending change separately from the active
group. A serialized group alone cannot prove a pending commit survived.
Verify the supported restore path for each pending operation and separately
for each unsent output. If any required state is missing, suspend that work.

On restart reconcile saved inputs before new traffic under D69. Under D74
recheck the current audience and authority. For an unsent operation release
only the authorized saved bytes. On confirmed refusal follow supported
abort and verify the original state. For a possible handoff freeze dependent
effects until authenticated reconciliation. On confirmation finish once
and suppress duplicate dispatch, history insertion, notification and receipt
effects. Never regenerate a pending commit, consume a package twice or
reencrypt a message to guess what was sent. Distinguish local consumption
from a relay acknowledgement and an authenticated peer receipt.

**Durable delivery journal (D80, REQ-41 AC43, CT-45) [proof].** Use one
encrypted transaction for the D62 and D75 operation, prior and candidate
state references, exact output, audience, destination, package reservation,
permission revision and decision. Bind immutable protected state by digest.
Only the owning writer may release work. Apply D85–D87 to the handoff
decision separately from any later group promotion. Commit the possible handoff marker
before a transport can see bytes. If that write fails, send nothing. A crash
after the marker leaves the attempt uncertain even if transport never ran.

Callbacks only queue evidence for a specific operation and generation.
They cannot grant permission, merge, release output or create a replacement.
Keep stale, conflicting and duplicate evidence separate from the accepted
decision. Reconcile each destination independently. Use D75 for recovery
of each delivery state. A returning local frame or relay acceptance cannot
resolve an uncertain group change.

**Authenticated receipts (D81, REQ-41 AC44, CT-45) [proof].** Before release
record which peers must confirm and the durable event each must attest.
Distinguish verified possession, durable message acceptance and durable group
change. A receiver can issue a durable confirmation only after committing
the stated effect. A sender verifies the protected receipt on a private
candidate. Check the authenticated tag, receipt type and version, group, epoch, actor
credential and authorized device key, exact operation, intended audience
and the exact saved bytes bound to the receipt. Require the expected
event and current authority. Reject substitutions, replay, wrong epochs,
unexpected origin, stale authority and malformed evidence before promotion.

Show only the confirmation each peer actually supplied. Never equate
receipt of an encrypted echo with durable storage, group-wide delivery or
reading. Hold the change until the recorded confirmation rule is met and
the provider agrees. Use D69 to reconcile missing or conflicting evidence.

**Duplicate effects (D82, REQ-41 AC45, CT-46) [proof].** Verify the current
witness decision under D87 before applying the local result. Commit the exact
approved candidate, spent package, verified receipt, journal decision and
effect IDs as one recoverable change. Reconcile the provider checkpoint
before visible release. Deduplicate durable history by chat, authenticated
sender and logical ID. Conflicting bytes under one ID require reconciliation.
Track promotion, history, receipt and notification outcomes separately.
Grant notification eligibility only to the first accepted insert. Claim it
durably before external presentation. On an uncertain notification outcome
avoid a second alert and leave the message in history. The guarantee covers
local effects, not exactly-once network delivery. Respect protocol dependencies,
then use stable ordering for ties. Preserve visible gaps through catch-up.
During conflicting group changes, pause dispatch, reconcile through the engine
and recheck recipients. Require fresh confirmation if the audience changed.
Keep a bounded replay record after local deletion so catch-up cannot resurrect
expired messages. Measure its retention against the supported replay window.

## Recovery boundaries

**Current permissions (D78, REQ-41 AC41, CT-44) [proof].** Blood requires
a fresh unlock and current scoped authorization from the main Vault over
private IPC. Check both approvals, account and device binding, actor key,
group, operation, intended recipients, role, history rights, expiry, grant
revision and revocations. Recheck before staging, immediately before
promotion and before each release. Serialize release against revocation.
Refuse missing, mismatched, incompatible or stale evidence. Keep a possible
prior handoff in reconciliation even when the grant is revoked.

**Locked recovery (D79, REQ-41 AC42, CT-44) [proof].** Acquire one writer
per group and start in quarantine. Bind the D74 policy and D69 checkpoint
to the device, actual member keys, epoch, provider generation, operation and
exact pending frames. Compare against independently current authority.
While locked block direct merge, input processing, state mutation, dispatch
and disclosure. Allow only the minimal protected checks needed to recover
after unlock. Verify active policy enforcement before enabling traffic.
Permit only reviewed public callbacks and reject unknown calls. Neither the
permissive fixture nor the diagnostic deny-all policy qualifies for chat.

Before every provider input compare against pending local frames. Keep
matching echoes outside the provider, regardless of transport or ordering.
The pinned [self-echo path](https://github.com/vitorpamplona/mls-kmp/blob/7f65f0d2ca60d3cb9dab3259d30fd3d6b65ff1ef/mls/src/commonMain/kotlin/com/vitorpamplona/mls/group/MlsGroup.kt#L2283-L2288)
can merge before an authorization hook runs. If matching or current policy
cannot be established, suspend dependent work. Never invoke a direct merge
as a way to test a decision.

**Complete restart (D67, REQ-41 AC30, CT-38) [proof].** A normal restart
continues the same participant. On hard exit stop new work, block dispatch,
settle or record in-flight operations and close every provider transaction.
Release leases and handles, clear temporary secrets and terminate the provider
runtime, Mesh, Vault and launcher. No local process, live handle or key may
bridge the two runs. Keep the earlier live-pipe worker test as a baseline.
A crash can skip every exit hook.

Start locked with fresh processes. After authorized unlock, acquire exclusive
ownership and use only a supported durable provider store or complete,
versioned provider export and restore. Verify continuity of the device
credential, group, epoch, context, roster and rights. Preserve private tree
state, message ratchets in both directions, outstanding out-of-order delivery
and replay protection through the provider. Prove this by behavior without
exporting secrets. Reconcile packages, joins, proposals, pending commits, grants, revocations,
history, drafts and outbox with the Core journal under D69. Never resume
unspent interactive approval from a previous session.

**Restore Torus policy (D74, REQ-41 AC37, CT-42) [proof].** Treat provider
state and application rules separately. The [mls-kmp policy documentation](https://github.com/vitorpamplona/mls-kmp#the-mlsgrouppolicy-seam)
warns that restoring group data alone can omit the policy. Bind the approved
policy profile, version and digest to the device, group, provider generation
and durable checkpoint. Restore the required policy on every creation,
join, candidate, restart and migration path before processing live input.
After fresh unlock reconcile authenticated Blood records for identities,
device bindings, membership, roles, expiry, history rights and pending work.
Verify actual enforcement against current Vault grants and revocations
under D69. A stored policy label cannot prove an active check.
Require the same permitted and denied operations before and after reopening.
Block missing, permissive, stale, altered or incompatible policy. A legitimate
policy change requires a reviewed transition and revalidation of pending work.

Require fresh two-way messages and a subsequent authorized group change
without rejoining, resetting counters or replaying the original Welcome.
Record process restart, forced termination and actual OS restart separately.
A process-only success earns no reboot credit. These tests grant no permission
to reboot a real PC, create accounts, enroll credentials or install software.

**Device storage protection (D68, REQ-41 AC31, CT-38) [proof].** Keep the
installation's random storage keys separate from the recovery phrase, account
keys and device signing keys. Protect them through verified native storage
and Vault unlock. Bind access to the intended installation, role and store.
Deliver only the necessary store access over the authenticated private
channel. Verify authorized key access separately from database reopening.
On lock close protected handles, clear accessible key material and invalidate
prior unlocks. Keep secrets out of command lines, environment variables, logs,
telemetry, crash reports and portable backups. Use established external
cryptography for storage and key protection. OS file permissions alone
cannot protect a copied database.

Cover private provider state, history, Core journals, temporary copies,
sidecar files, recovery writes and migration staging. Check the effective
access of the packaged application. Test another user, unrelated same-user
processes, a different device, a copied store, an absent or incorrect key
and a locked Vault. If native
protection or verified unlock fails, stay locked. Never generate replacement
keys over an existing store. A new machine follows account recovery and
fresh membership under D59, even when history can be restored.

**Recovery verification (D69, REQ-41 AC32, CT-39) [proof].** Keep all
outward effects blocked during reconciliation. Compare the last durable
provider checkpoint with the D62 operation sequence, store generation,
device binding, package dispositions and current Vault authority. Verify
each affected conversation against the authenticated group state. Resolve
uncertain handoffs using authenticated peer evidence. Preserve exact bytes,
attempt history and unresolved work until the outcome is known.

Under the local writer lock, reconcile the saved inbox before fresh traffic
can advance a sender ratchet. Bind accepted record IDs and exact bytes to
the durable outcome before advancing the reader. Check receipts on restart.
An out-of-window error alone cannot establish a duplicate. Quarantine
unresolved records and suspend dependent effects. The Windows fixture's
two-worker readiness check belongs only to the harness.

Matching files can both be old. Distinguish integrity from freshness. Record
which independent evidence survives each rollback scenario and its limits.
A local timestamp, successful decryption or agreement between restored
copies cannot prove freshness. Where evidence is stale, conflicting or
unavailable, hold dependent operations and show why. Keep unrelated verified
groups usable only when their state is independent. Quarantine a shared
store on unresolved store-wide failure. Preserve the original for recovery.
Never silently reset, resend, accept a revoked grant or reuse a spent package.

**Recovery isolation (D83, REQ-41 AC46, CT-46) [proof].** Determine which
operations depend on each disputed checkpoint, store, grant or device.
Hold those operations and preserve their encrypted evidence across restart.
Continue a healthy conversation only after verifying its independent writer,
authority, storage and freshness. Shared uncertainty blocks all dependent
groups. Offline absence of current revocation evidence cannot renew access.
Resume only after a fresh authorized reconciliation selects one consistent
decision. Explain the blocked scope and recovery options without exposing
content or requiring unrelated peers to be online.

### Recovery after a restored backup

**Independent witness (D85, REQ-41 AC47, CT-47) [proof].** For each
recovery path list the records that can rewind together. A process crash
can leave a durable local decision intact. A whole-PC restore can rewind
the journal, provider, Vault and all local copies together. Before relying
on a witness, enroll it outside the relevant restore boundary. Record the
scope, credential, version and initial generation under owner authorization.
Use Blood for the integration and established providers for authentication.
Keep Home and IRIS out of the recovery path. The Vault stays offline.

Authenticate each response against the enrolled credential. Bind a fresh
challenge, scope, operation, candidate commitment, generation and outcome.
Prove separately that the witness retained the latest generation and its
bound decision across the failure being tested. A stale witness can answer
a new challenge. Where both records could have rewound and continuity is
unknown, hold under D90. Never initialize an empty witness during recovery.

**Authorized decision (D86, REQ-41 AC48, CT-47) [proof].** Under the D79
writer lock, verify the predecessor and inspect the exact D73 candidate.
Retain it in protected, recoverable storage. Obtain scoped Vault authorization
binding the device incarnation, group, operation ID, prior generation and
checkpoint, current policy revision, intended change, destination, exact
output and candidate. Use a versioned, unambiguous encoding. Send only
opaque commitments and necessary protocol metadata outside Core.

The enrolled witness checks the scoped authorization and conditionally
reserves the successor only if the predecessor is still current. Bind the
exact candidate at reservation. Distinguish reserved and final records by
format and phase. An explicit authorized finalization records one successor
durably before the corresponding effect. Repeating the same request returns
the existing decision. Refuse a different successor even if it arrives
first, races a retry or uses another operation ID for the same predecessor.
Never let the recovering caller choose an alternative candidate.

**Reconcile before release (D87, REQ-41 AC49, CT-47) [proof].** Start with
a read-only query. Preserve the D80 attempt and D81 peer evidence separately.
Do not infer a distributed transaction from a local write and a remote reply.

| Evidence after restart | Action |
| --- | --- |
| Current final decision matches the candidate and predecessor | Recover the exact protected candidate, verify its digest and current grants, then reconcile only that recorded result |
| Current witness agrees with an applied local decision | Return the existing outcome. Check each effect separately |
| Reservation only, missing decision or lost reply | Hold and query the enrolled witness. A read cannot finalize or authorize another attempt |
| Newer, stale, conflicting or unverified decision, or missing candidate bytes | Quarantine dependent work. Preserve evidence for authenticated reconciliation or explicit recovery |

A digest identifies a candidate but cannot reconstruct it. Verify each
stable effect ID against its durable claim and the actual receiving system.
Protect claims against the same rollback as the decision. Separate dispatch,
membership, package consumption, history, peer receipt and notification.
An interrupted claim may already have reached its destination. Reconcile
before release and suppress ambiguous repeat alerts. Never use a recipient
receipt to infer what the sender displayed.

**Platform hardware (D88, REQ-41 AC50, CT-48) [proof].** Hardware is optional.
Record the supported interface, OS build, architecture, provisioning rights,
caller isolation, update limits, reset behavior and replacement procedure.
Require the actual packaged role to verify both the generation and its bound
decision. A device key or an incrementing number alone cannot distinguish
different checkpoints at the same generation. Test interrupted updates and
restore across that boundary. Keep unverified or ambiguous paths disabled.
The Windows, Linux and macOS research in requirements.md grants no hardware
qualification or permission to provision, change or reset a TPM.

**Trusted owner device (D89, REQ-41 AC51, CT-48) [proof].** Use a previously
enrolled, independently continuing owner device outside the restored backup.
Give it a distinct scoped witness credential. It cannot enroll chat members,
sign arbitrary data, issue Vault grants or run a second writer for the same
participant. Never send raw identities, messages, private state, snapshots or
either persona secret. No central service is required. Keep one authoritative
successor path per scope. A partition cannot authorize another device or
hardware path to advance the same predecessor independently.

**Offline recovery (D90, REQ-41 AC52, CT-49) [proof].** Offline use may
resume only for work with sufficient current authority and witness evidence.
If evidence is absent, unreachable or stale, show which operation paused,
why and how to reconnect or request recovery. Preserve drafts, pending bytes
and verified independent groups under D83. A missing local record cannot
establish that a send never started. On reconnect repeat D87 with fresh
grants. Never switch witnesses or repeat an effect after a timeout.

**Witness maintenance (D91, REQ-41 AC53, CT-49) [proof].** Track enrollment,
scope, version, support and revocation for each witness. Rehearse credential
rotation, interrupted upgrades, loss and authorized replacement. Exclude
the former writer, carry forward the verified latest decision and outstanding
claims, then prove continuity before enabling the successor. Where continuity
is lost, preserve uncertainty and follow explicit D71 recovery. Never reset
history to resolve an error. Repeat affected checks on each change and at
the monthly AC29 review.

### Who can confirm the latest decision?

**Standalone witness (D92, REQ-41 AC54, CT-50) [proof].** Build an
independently runnable Blood program for a continuing owner device under
D89. Give it a separate protected store and restricted identity. It must
work with the original PC shut down and without Home, IRIS, the Vault,
an MLS runtime or a required central service. Use established providers
for private storage, authentication and secure transport. Keep the main
Vault network-denied. The witness retains opaque commitments and necessary
protocol metadata. Core alone retains the recoverable candidate.

Use bounded, versioned records for authenticated reads, reservation and
explicit finalization. Separate each capability. A read has no write path.
Reject malformed, oversized, unsupported or out-of-scope input before
mutation. A process on the same restored PC can test the interface but
cannot qualify independent recovery.

**Restricted enrollment (D93, REQ-41 AC55, CT-50) [proof].** Require a
trusted owner decision and a single-use, expiring exchange with fresh proof
of possession before pinning the distinct witness credential and authorized
caller. Bind the device incarnation, witness role,
scope, protocol, permitted actions, authority generation and verified starting
checkpoint. Check current Vault authorization, expiry and revocation. Verify
the enrollment independently at both ends. Reject an unsolicited binding,
identity substitution, replay, wider scope and a missing predecessor.
Neither a chat grant nor a familiar account name confers witness rights.
Keep both persona secrets in the main Vault. Do not export real keys,
message content, raw identities, provider snapshots or general signing access.

**Single successor (D94, REQ-41 AC56, CT-50) [proof].** Distinguish the
authority generation from the decision sequence. First check the enrolled
authority and authenticated request. Under one durable writer for that
scope compare the exact current predecessor and reserve only the authorized
D86 candidate. Finalize only the matching reservation after rechecking
authority. Persist the decision before acknowledging it. On retry return
the original outcome for the identical operation and commitment. Never let
a changed destination, output or candidate reuse an operation ID. Refuse
two successors of the same predecessor, including during restart, lost
responses or partition. Require D85 continuity even for a valid fresh
signature. Use D87 to reconcile each local effect separately.

**Qualified hardware interfaces (D95, REQ-41 AC57, CT-51) [proof].**
Evaluate a supported public API independently on each target under D88.
Check discovery, permitted reads, provisioning, authenticated updates and
reopen separately. A successful device query cannot establish write access.
Require evidence for the exact packaged role, OS build, architecture,
hardware, command restrictions, capacity, update limits and failure modes.
Use only approved disposable environments for state-changing trials.
Unsupported or inaccessible paths stay disabled. Do not alter system
security policy or hardware ownership to make a test pass.

**Hardware decision binding (D96, REQ-41 AC58, CT-51) [proof].** Require
independent proof that the enrolled hardware retained the authority, scope,
device incarnation, predecessor, generation, operation, exact candidate
commitment and decision. Retain the protected candidate bytes separately.
Distinguish data supplied in a challenge from
state read back from protected storage. A key signature, counter value or
fresh challenge alone cannot prove which candidate won. Verify the binding
after each interrupted update, old disk restore, restart or hardware reset.
Refuse equal-generation substitution. If the hardware and journal disagree,
preserve both records and withhold effects under D87. Never guess the
missing decision from a larger number.

**Explicit authority transfer (D97, REQ-41 AC59, CT-51) [proof].** Switching
between owner devices or hardware requires fresh owner authorization.
Freeze new reservations. Reconcile pending reservations, outstanding decisions
and claims before proceeding. Bind the source, destination, scope, last verified decision
and next authority generation to the transfer. Prove the previous authority
cannot issue another successor before activating the new one. Verify the
new authority retained the same decision and outstanding work after reopen.
Reject the old generation on every path. If interrupted, resume only the
recorded transfer after verifying exclusive authority. When that cannot
be proved, hold both paths. A timeout never activates a backup writer.

**Offline, lost or replaced witness (D98, REQ-41 AC60, CT-52) [proof].**
Distinguish a disconnected enrolled device from a lost credential, reset
hardware or untrusted history. Apply D90 while disconnected. Preserve drafts,
outstanding work and independent chats. Show the affected actions and the
evidence required to resume. On return authenticate the witness again and
reconcile current grants and D87 decisions. On loss revoke the old credential
and require owner-approved recovery. Use D97 only with proven continuity.
Otherwise follow D71 for explicit replacement and fresh admission. Preserve
unresolved effects without reissuing them. No automatic re-enrollment.

**Maintenance (D99, REQ-41 AC61, CT-52) [proof].** Extend D91 reviews to
the standalone binary, provider and runtime pins, protocol and store formats,
hardware interfaces and transfer history. Track the owner, supported targets,
revision, credentials, restore boundaries, measured results and outstanding
risks in the qualification matrix. Repeat affected CT-46–55 after dependency,
firmware, OS, policy, credential and schema changes and at each AC29 review.
Rehearse interrupted upgrades and reject a downgrade that could restore old
authority. Keep the CT-46 failure and v3.11 joint rewind as regression cases.
Suspend unsupported paths without silently changing the authority.

| Lost or exposed item | What the user needs to know |
|---|---|
| Either account key | Freeze grants and notify contacts. Re-establish trust in both keys before resuming. Test captured traffic separately from readable local history. |
| Encrypted backup alone | The file requires the recovery secret. A copied file cannot be remotely erased. |
| Recovery phrase alone | The holder can reconstruct identity keys. Change identity and warn contacts. Words alone do not contain history. |
| Phrase and backup | The holder can read history saved in that copy, including later deletions. |
| Unlocked PC | Local plaintext and current authority are exposed. Revoke a limited device. Treat a stolen main Vault as identity compromise. |

**Migration.** Existing Python phrase handling in `backend/core/biometric.py` is
a legacy path. Inventory all existing entry points and verify the Vault
can replace them for Torus without routing words through Python. Use synthetic
identities and isolated store copies first. Compare public fingerprints, store
identity and known record digests before and after. Never persist proof secrets.
For a seed-only installation, require matching words in the Vault before
enabling Torus. Preserve local use if unavailable. A failed check leaves the old
identity and store active. Keep memory rekeying in REQ-2’s existing migration.
For a confirmed migration, stage, verify, switch atomically and verify after
restart. Recover interrupted work from the last verified state.

## Flows

### Invite to first message

```mermaid
sequenceDiagram
  participant A as Alice
  participant AM as Alice's Vault and Mesh
  participant R as Relays
  participant BM as Bob's Vault and Mesh
  participant B as Bob
  A->>AM: invite.create
  AM-->>A: link + QR (authenticated account binding, routing hints, fragment token)
  A-->>B: sends link through a chosen channel
  B->>BM: opens link and verifies intended identity
  BM->>R: submits protected contact request bound to token and verified device
  R->>AM: delivered, even if Alice was off
  AM->>AM: token valid, unused, not expired?
  AM-->>A: "Bob wants to connect"
  A->>AM: accept, petname
  AM->>R: after authorization, exchange verified MLS admission and acceptance
  Note over A,B: chat is open both ways
```

### Limited device (D27) **[proof]**

A linked device holds only independent operational credentials and public
authorizations. New authority requires verified main Vault approval over a
protected handoff. No raw seed transfer or remote general-purpose signer.
Allow established group operations within the exact grant. Measure usable
offline time against credential expiry, revocation freshness and provider
renewal. Show a pending state when fresh evidence is required. Revocation
stops local grants immediately. Track group exclusion and offline peers
separately. Apply D58 only to trusted devices. Follow D59 for loss or replacement.

### IRIS reads a chat

1. The user selects messages and asks IRIS.
2. The Vault identifies the model and local or cloud destination and records the grant.
3. Before the first handoff, compare the current grant revision, actor,
   membership, selected records and destination with the approved work.
   Serialize the check and release against revocation in the Vault. Pass
   only approved messages to the backend, marked EXTERNAL in the reference zone.
4. Before each further disclosure, output or automatic dispatch, compare the current
   grant revision, actor, chat membership and destination with the approved work.
   Serialize revocation and release in the Vault. Stop pending work on
   mismatch, suppress late results and require fresh approval. A standing read
   also needs renewed group notice after a membership change. Acknowledge any
   earlier disclosure that cannot be undone.
5. The answer returns as a draft. The user sends it.

The turn is flagged `private_peer`. That flag stops memory, trace, log and training
writers. It is one check at the store chokepoint, not one per writer.

### A friend asks your IRIS

The question runs as a turn with no tools, no memory and no files, under the
friend's daily limit. The answer is marked "sent by IRIS".

### Contacts feed

A post is sent once into each contact's existing private chat, as a `post` record,
and shown in Feed instead of the chat. Nobody learns who else received it. The cost
is one send per contact; at 100 contacts, sends are spread over about a minute.

### Lost PC

Use D1 recovery inside the replacement main Vault. Check both account
identities and unchanged IRIS continuity before rejoining. Restore contacts
and readable history from the authenticated backup. Never clone live device
keys, MLS state, pending grants or replayable outbox authority. Reconcile old
membership through D59. A paired limited device can support verification but
cannot reconstruct the root or promote itself. Test CT-21 and CT-32 together.

## Key decisions

| # | Decision | Reason | Rejected |
|---|---|---|---|
| K1 | Dilithium seed derivation unchanged; Nostr accounts by NIP-06; HKDF for the memory key | Keeps existing identities; standard path | v1's single 32-byte root (would change identities) |
| K2 | Random memory key, wrapped | D2 | Key derived from identity |
| K3 | Account keys in Vault, chat keys in Mesh | Independent lifecycle and OS isolation | Embedded signer |
| K4 | Scoped private handoffs | No inherited ambient authority | env, argv, public listener |
| K5 | Contacts and chats in the mesh store (v1: backend store) | D28 | `memory.db` |
| K6 | Clients ask Vault for chat operations | Enforce permission before disclosure | Backend proxy |
| K7 | A thread stores a pointer to a friend's message (v1: a full turn) | D28 | Copy of the text |
| K8 | Dual device approvals in the main Vault | MLS sees independent device keys. Prove admission before disclosure. | Raw account material in Mesh or linked devices |
| K9 | Unlock by OS check | D3, D11 | TOTP |
| K10-K11, K14 | Recovery backup, 2-of-3 shares, sandboxed sites | Unchanged from v1; REQ-16 and REQ-17 hold the rules | - |
| K12 | Names not unique | D12, D18 | Username registry |
| K13 | Feed by fan-out | Hides the contact list | One group of all contacts |
| K15 | Public account is a second account with its own relay connections | D26 | One account with a switch |
| K16 | D58 for a trusted key change, D59 for removal and fresh admission | A lost key cannot establish its own successor | Silent replacement or automatic promotion |

## Where the code changes
Torus source lives under D84. Host paths below identify optional integration
points and regression checks, never build dependencies. Verify the host
interface before depending on it. If an interface is missing, follow REQ-28 AC7.

| Area | Torus work in Blood | Existing boundary to verify |
|---|---|---|
| `iris-mesh/` | Native executable, bindings and two-node runner | Versioned stdio contract, independent build |
| Blood Vault | Key access, approvals, child lifecycle, client and update policy | External providers, OS restrictions and independent startup |
| Blood recovery witness | Separate build, restricted enrollment and durable decisions | Independent owner device, optional qualified hardware and explicit transfer |
| IRIS client | Restricted intents and invite handoff | Audit existing deep links, backend starter and allowed windows |
| Packaging | Bundle the executable and signed dependencies | Declarative CSP and capabilities in `src-tauri/`, commands only for `launcher`, `main`, `wing-chat` |
| Home, orb and chat | Blood views and event handling, native or WebAssembly **[proof]** | Existing Home rail, Identity, `components/chat/composer/refs.tsx` and `components/chat-view.tsx`. Show real data by `features[]` only |
| Backend | Enforce session access at every entry and pass only approved turns and notifications | `backend/main.py`, `agent/turn_protocol.py`, `notifications.py`, Kyudo trust classes. Prove there is no bypass |
| Services | Hosting, catalogue, membership and relay policy | External relay, payment, media and crypto providers |
| Peer apps | Blood sandbox controls and example app | REQ-17 applies to all maker languages. Never run a downloaded native executable as a site |

The owner approves screen mockups before implementation. Keep the existing Tauri
shell and Python agent. Verify that the view cannot read host secrets. Test
privileged operations separately in the Vault.

## Compatibility and isolation

**Provider independence (D60, REQ-41 AC14–15) [proof].** Blood owns grants, group policy,
the outbox and delivery evidence. Keep provider handles, errors, transaction
objects and serialized private state behind the local binding. Keep the
negotiated peer format independent of the DLL version. No provider switch
may grant authority, repeat a dispatch or erase an unresolved operation.

Use a separate build, binding, process, database and test directory per pin.
Repeat CT-28 through CT-55 on affected paths. Recheck decrypt outcomes,
cancellation, ownership and callback completion. Reject unknown responses
without disclosing content or claiming delivery.
Distinguish explicit rejection from timeout after possible acceptance. Keep
an uncertain commit pending until authenticated evidence resolves it. Never
resend blindly. Apply D70 and D76 before selection and D71 before any replacement.

**Provider and platform qualification (D63, CT-35) [proof].** Record each
revision, target OS, architecture, compiler, binding and loaded library hash.
Separate source review, exported API, local execution, independent peer
interoperability and packaged isolation evidence. Require supported controls
for D61 and D62. Review upstream inspection, exclusion, transactional abort
and delivery semantics. Apply D60 to alternatives. Preserve the same Blood
policy, both offline Vault authorities and independent review in every case.

Use a pinned unmodified independent MLS peer to originate real signed test
traffic. The OpenMLS interop client at the D58 fork is a Windows fixture
with shared implementation ancestry. Record that limit. It cannot establish
cross-implementation compatibility alone. Verify its own dependencies,
transport isolation and supported commands before use. Keep test services
out of production. No new download or listener follows from this design.

Windows is the first target. Keep Linux and macOS as compatibility goals.
Use common Blood records and wire formats. Qualify native identity separation,
authenticated IPC, trusted approval, protected key storage, process access,
filesystem restrictions, Vault network denial and Mesh confinement separately
on each packaged target. Test restart, updates and failure of each control
under ordinary user privileges. Disable unsupported paths. No target inherits
another target's security results.

**Parallel provider trials (D66, CT-37) [proof].** Run each candidate under
the same Blood policy with separate disposable identities, processes, stores
and evidence. Parallel evaluation never gives two writers access to one
device. No automatic fallback. Record the first unsupported operation and
retain failing controls when a candidate changes.

| Trial | First evidence required | Limits |
|---|---|---|
| Supported Wire interface | Repeat the v3.6 controls with a pinned public API that exposes authenticated context and changes before finalization | Existing pins remain controls. No reading private tables or relying on logs |
| Supported OpenMLS interface | Prove an unmodified binding callable from Blood can expose verified staged changes, package handling and durable encrypted restart | An internal Rust function or interop test service alone cannot serve as a production binding |
| Bouncy Castle Java MLS through Blood JNI | Call an unmodified provider directly and inspect the verified Welcome and commit state under D65 | No handwritten Java, C or Rust adapter, private reflection or substitute protocol implementation |
| Independent MLS peer | Exchange real wire bytes in both directions with a different implementation under the same suite and profile | Record shared code. Wire against its OpenMLS fork gives no independent implementation credit |

For the Java trial, pin the runtime, JARs, transitive dependencies, licence
and loaded hashes. Use the documented JVM invocation interface from a
restricted Blood worker with an explicit class path. Deny injected agents,
unapproved classes, network access and Vault access.
Keep Java references local to the worker. Check thread attachment, reference
lifetimes, exceptions, cancellation, bounded allocations, shutdown and process
death. Measure startup time, memory use and packaged size on each target.
Reject an interface that requires private fields, unsupported serialization
or new foreign glue. A successful JVM launch or an in-memory exchange gives
no persistence, recovery or platform credit.

Refresh the D63 matrix monthly, on security advisories and on every relevant
provider, runtime, ABI, compiler, OS or packaging change. Record the owner,
date, security fixes and native results. Review support status, licence and offline
rebuilds. Rerun affected admission, interoperability, restart, isolation and
migration controls on the actual target. Withdraw unsupported combinations
without silently changing a user's provider or group.

**Provider qualification (D70, REQ-41 AC33, CT-40) [proof].** Track each
candidate as a control, interoperability peer or potential durable engine
with distinct evidence for each role. Require one deployable configuration
to pass authenticated inspection and finalization, complete restart,
device storage, fault recovery, independent interoperability and the other
applicable CT-28–39 security and maintenance gates. Apply CT-40–55 before
selection and replacement. Identify the exact build,
platform, dependencies, storage format, independent peer and supported save,
abort, reopen and migration operations. Separate partial, unsupported and
untested capabilities. Never combine different libraries'
partial results into a pass. Record unsupported functions and the earliest
blocking operation for each build. Repeat qualification after relevant changes.

The v3.7 Bouncy Castle Java 1.87 trial distinguished the Welcome and commit
extension cases in one JVM. Its [GroupInfo constructor](https://github.com/bcgit/bc-java/blob/r1rv87/mls/src/main/java/org/bouncycastle/mls/protocol/Group.java#L430-L449)
starts a new schedule and leaves message keys unset. An external join changes
the group. Neither provides D67 recovery. Keep the trial as an inspection
control. The independent loopback trial did not run. Preserve the Wire
controls separately. Exclude private reflection, memory snapshots, database
edits, replay of old secrets and undocumented serialization.

**Safe replacement (D71, REQ-41 AC34, CT-40) [proof].** Inspect compatibility,
schema changes and destructive steps before opening any copy. Rehearse a
supported conversion on expendable encrypted copies with dispatch disabled
and originals sealed. Quiesce the old writer before cutover. Never run two
active writers for one device. Verify D67–D69 on the target, including
revocations, pending deliveries, history settings and untouched groups.
Verify peer continuity, record the active generation durably and check it again on cold reopen.
Enable dispatch only after reconciling every affected operation.

Before irreversible change, test rollback with an intact pre-change copy.
Never open migrated state with an older provider. After state advances,
block stale writers and recover forward. If no supported conversion exists,
preserve authorized history and the original store. Explain the loss of continuity.
Require explicit re-enrollment and approved rejoin. For device replacement
verify D59 exclusion, new credentials and both fresh D53 approvals. Never
copy live group state to the new device or inherit rights from backup.
Recheck queued recipients and rights. A replacement cannot inherit a pending
dispatch, silently create a group or count as successful participant restore.

**Security review and independent interoperability (D76, REQ-41 AC39,
CT-43) [proof].** Before adoption obtain independent review of the exact
provider revision and dependency chain, Blood binding, authorization checks,
candidate promotion, storage and crash recovery. Record the scope, findings,
resolution and retest evidence. Verify the offline rebuild and actual loaded
artifacts under REQ-28. Exchange real messages with a separately implemented
MLS peer in both directions, including membership changes and restart.
Keep vectors, same-engine tests and independent exchanges distinct.
Missing evidence or unresolved required security fixes block adoption.

**Maintain alternatives (D77, REQ-41 AC40, CT-43) [proof].** At D66 reviews,
track Wire and upstream OpenMLS separately. For each pin record the first
unsupported operation and any revision that exposes a suitable public
interface. Distinguish a source function from an API callable in Blood.

- For Wire, retain D57, the pending-change controls, the v3.6 Welcome and
  commit cases, and the v3.8 saved inbox and duplicate controls. Recheck
  recipient inspection, uncertain handoff and cold recovery together.
- For OpenMLS, verify that the binding exposes the authenticated Welcome
  signer, complete context, resolved proposals and candidate control. Check
  package consumption, pending inventory and restoration of exact work.
  Inspection that discards the candidate before a second application fails
  D73. A Wire test against its own OpenMLS fork cannot establish independence.

Build any missing supported integration under D45. Keep each revision in
its own isolated test store. Repeat the affected CT-28–42, CT-44–55 and D76 before
selection. Apply D71 before cutover. Never change providers to bypass a
failed check or to clear unresolved work.

Negotiate local `mesh.v1` features separately from the peer record version.
For current and previous releases, test both sender directions on the same
fixtures. Use shared capabilities only. Refuse unsupported required operations
with an upgrade explanation. Leave queued work and history intact. Before an
upgrade, quiesce dispatch and stage the encrypted copy. Check startup and data
before resuming traffic. Roll back only before any irreversible state advance.
If keys, membership or grants may have changed, fail closed and reconcile first.

Apply size and rate limits at ingress before decoding large bodies. Bound work
per sender and globally. Reserve capacity for existing conversations and local
controls. Reject excess load without displacing pending messages. Measure the
cost of rejection and recovery as well as success.

Each view and maker service has a separate resource owner. Enforce measured
limits at the host boundary, including cumulative use across apps and visitors.
Stop the affected work and release its resources on revocation or budget breach.
If isolation cannot be enforced, leave that execution mode unavailable.

**Assisted creation (R6).** A maker describes a small booking app. IRIS generates
Blood source in an isolated workspace, builds and tests it against synthetic
bookings, then shows permissions, hosting costs and intended audience. Bind
approval to the exact bundle digest. Sign only after approval. Obtain explicit
permission to publish and to start hosting. A changed digest invalidates approval.
An update repeats review and tests. Refusal keeps the last approved version intact.

## Failure behavior

- Mesh startup failure leaves IRIS usable. While unlocked, restart with fresh
  handles and bounded retries. Reconcile pending operations before resending.
- AI shutdown or UI restart revokes that client only. Vault loss ends Mesh.
  Never restore an unlocked session automatically.
- Soft lock invalidates approvals, pauses sensitive callbacks and applies D68.
  Preserve pending invites and unused KeyPackages in protected storage.
  Verify resumption after fresh unlock.
  Hard exit closes channels, cancels waits, drains callbacks, releases store
  leases and clears transient keys. Apply D67–D69 before resuming traffic.
- No relay answers: retain pending records and distinguish unsent from uncertain handoff.
- Relays no longer hold old messages: show a gap marker.
- Signature not answered (main PC off): "This needs your main PC."
- Bad, oversize or unknown record: dropped before the UI or a model, counted.
- Store cannot open: fail closed; never create an empty one over it.

## Honest limits

- A relay sees times, sizes and the user's IP address. This is private content, not
  anonymity.
- A friend can always copy or screenshot what they receive.
- Free relays and file servers can close or delete without notice.
- A provider may have Windows, licence or interface gaps. A new profile requires peer agreement.

The [v3.10 Windows trial](wave0/evidence/recovery-v3.10.md) reproduced a
second local decision after restoring an older snapshot. Keep 7b closed.
The [local witness experiment](wave0/freshness/README.md) first let a
substitute win, then exposed an ambiguous format. The final version bound
the candidate at reservation. In one eight-request race one recorded it,
three found it recorded and four conflicts failed. Both an incomplete
reservation and a rewound reservation returned hold. The test selected a
historical candidate retrospectively. It had no authenticated live caller,
independent freshness proof or actual effect. A complete older witness
could still appear current. Retain these cases alongside the original failure.

In the [v3.11 signed control](wave0/evidence/recovery-v3.11.md) an
in-memory verifier detected a stale reservation despite a valid signature.
Rewinding both views made the same response match. The signer and verifier
shared a parent process. No prior enrollment, complete older generation or
independent device was tested. Keep any effect blocked until the verifier
establishes continuity independently.

The [v3.12 witness trial](wave0/evidence/recovery-v3.12.md) persisted two
signed decisions across process exits. An observer given the expected
generation rejected a fresh signature from an older complete ledger.
The observer still lacks independent evidence after a joint restore.
No production authorization, hardware or recovery credit follows.

## If the proof fails

Stop at the failed gate. Show the owner the exact revision, failed operation,
sanitized error and smallest reproducible case. Distinguish compiler, Windows
linking, host integration, identity continuity, binding coverage, signer and
protocol failures. For a host or migration failure preserve local IRIS and
identify the missing interface or failed continuity check before proceeding.

1. Prefer a published fix or another supported interface to the same engine.
2. If necessary, compare an established compatible library callable from Blood.
   Prove forward secrecy, external signing, offline delivery and interoperability again.
3. If neither works, leave the gate open for an explicit owner decision. Do not
   introduce foreign glue, move keys into the mesh or downgrade D24.

## Release evidence

Use the REQ-25 rows for proof. Extend the same evidence for each release with
workload, sample count, hardware, cold/warm state, baseline, limit, observed
value, units and verdict. Keep aggregate evidence free of identifiers. Derive
resource limits from reproducible trials before the release check. Record why
each limit protects the user. Never relax a limit to pass a failing run.

| Workload | Measure |
|---|---|
| Idle, launch, active two-person and ten-person chats | Startup, private memory, CPU, disk growth, traffic, median and p95 delay |
| Both online, then offline catch-up | Send to recipient display under 5 s online, waiting message visible within 30 s of startup |
| Flood, full queue, stalled relay, restart | Peak work, queue depth, rejections, local responsiveness, recovery time and missing or duplicated messages |
| Hosting and calls when available | Concurrent users, per-app resources, bandwidth, retention, monthly fixed and variable cost per active member |

For every external dependency retain the REQ-28 inventory, review date, relevant
advisories and disposition, maintenance evidence, platform test and offline build
result. A passing developer build cannot establish packaged support.

## Testing

Contract tests (each proven to fail on a broken build first):

- CT-1 Both local contracts: every method and event round-trips, unknown major version refused,
  no library name in any error.
- CT-2 Every backend route except health returns 401 without the token.
- CT-3 With no grant, no chat text reaches the backend (search the whole turn payload).
- CT-4 A `private_peer` turn writes no text to `memory.db`, traces or logs.
- CT-5 Granted text is EXTERNAL and only in the reference zone.
- CT-6 An `@person` send carries no strand history.
- CT-7 Same phrase gives the same three original public keys including legacy Dilithium. Also verify reproducible ML-DSA-44 identity and distinct persona bindings.
- CT-8 Invite: reused, expired, revoked and missing tokens are refused.
- CT-9 Recovery (REQ-16), unchanged from v1.
- CT-10 Site sandbox (REQ-17), unchanged from v1.
- CT-11 Peer text with HTML, script and a remote picture runs and loads nothing.
- CT-12 A post reveals no other receiver.
- CT-13 The pass service's and the relay's stored data, put side by side, cannot match a
  member to a pass. A used or forged pass is refused.
- CT-14 No relay key or service secret exists in the source or the packaged app.
- CT-15 A backup restores contacts and history on a clean PC and contains no live chat key.
- CT-16 An update with a wrong or missing signature is refused.
- CT-17 Blood integration. On a packaged Windows build, verify the source and
  dependency inventory against REQ-28. Exercise actual bindings, refused signing,
  interrupted receive and clean restart. Reject invalid TLS certificates and
  hostname mismatches on secure network paths. Confirm the providers in use.
- CT-18 REQ-31. Start Vault alone and prove a real authorized exchange with a
  child. Reject unrelated clients, replay, wrong account, stale and malformed input.
  Verify OS isolation with positive controls, OS approval and refusal, independent
  IRIS restart, loss of each process, locked restart and no secret leakage.
  Keep each subcase separate. A launch alone cannot pass the contract.
- CT-27 Send a synthetic invite through the actual client handoff. Search captured
  output, command lines, event recipients and logs for its unique token. Refuse
  forwarding on the wrong client or after revocation.
- CT-19 REQ-32. Exercise each migration case and interrupt each switch on copies.
  Verify the original identity, protected records, restart and safe rollback.
- CT-20 REQ-33. Interrupt before and after relay acceptance, race cancellation,
  repeat and reorder events across relays, fill disk and queue, reconnect after
  days offline and change group membership. Check states, counts and drafts.
- CT-21 REQ-34. Exercise the recovery matrix, deleted history in old backups,
  fresh-device rejoin and removal. Compare user warnings with observed access.
- CT-22 REQ-35. Revoke during generation, change membership or model, block
  before dispatch and restart. No new disclosure, late output or inherited grant.
- CT-23 REQ-36. Run the two-version matrix, unsupported feature and major version
  cases, interrupted updates and rollback with pending sends and revoked grants.
- CT-24 REQ-37. Run the release adversary load with one and many senders.
  Check bounded resource use, legitimate progress, recovery and preserved queues.
- CT-25 REQ-38. Exhaust one app and the shared budget, attempt cross-app access,
  stop hosting and revoke during use. Other approved workloads remain isolated.
  For R6 change a reviewed bundle and refuse each privileged action in turn.
- CT-26 REQ-39. Compare measured limits and provider inventory with the actual
  release. Missing evidence, a substituted provider or a breached limit fails.
- CT-28 REQ-41. Verify both independent device approvals against the actual
  MLS keys. Refuse substitution, wrong scope, one missing approval, stale grants,
  replay, expired authority, admin impersonation and late callbacks. Check zero
  disclosure across each refusal, including callbacks and pending chat Welcomes.
- CT-29 REQ-41. Restart between KeyPackage publication and Welcome. Partition
  relays, race conflicting commits and crash on both sides of acceptance.
  Require one confirmed roster and epoch or visible suspension. Rejoin safely.
  Exercise delayed removal, file host loss, changed audience and grant expiry.

- CT-30 REQ-4, REQ-25, REQ-41. Exercise isolated pairing with independent
  processes, then two trusted screens. Include positive controls, a substituted
  device under the same ID, hidden history, mismatched screens, stale scope,
  wrong authenticated answer, replay, tamper then retry, rollback failure,
  late completion, cancellation and crash at each handoff. Verify no chat
  release, one-use attempts, cleanup after restart and unrelated data intact.
  Prove the same retained device public key and correct fresh credentials.
- CT-31 REQ-41 AC12. Run the unchanged D57 control and the same assertion on the
  D58 pin in isolation. Test multiple conversations, distinct keys, the same
  client ID, both peers and cold restart. Compare leaf and sender keys before
  and after. Reject old-key traffic, cross-chat substitution, pending adds,
  unexpected Welcome, stale grants and late replies. Interrupt before and
  after dispatch and merge. Require one authorized epoch or visible suspension,
  with unrelated groups unchanged. Repeat on each provider change under D60.
- CT-32 REQ-4, REQ-41 AC13. Remove a lost or compromised device from several groups.
  Interrupt between exclusion and admission. Test the last device, no surviving
  administrator, duplicate IDs, an offline peer, split views and an old backup.
  Require fresh credentials and separate approval. Verify after restart that
  the removed device cannot read new traffic and the new one gets no history.
  Account for every group, including those still suspended. Repeat on migration
  copies and prove no stale authority, duplicate delivery or silent group reset.
- CT-33 REQ-41 AC16–19. Compare a clean rotation with real signed standalone Add,
  Remove and Update proposals, referenced and embedded changes, delayed inputs,
  mixed results and a hidden history client. Verify whole-command abort,
  no disclosure or dispatch, bounded deferral and unchanged state on reopen.
  Include an intentionally queued Add in a disposable control, an unresolved
  commit with no proposals and a store lacking provenance. Refuse each unsafe
  rotation before mutation. Prove a separately approved change still works.
- CT-34 REQ-41 AC20–21. Interrupt journal writes, checkpoint, dispatch, acceptance
  and merge. Race two groups, change a snapshot, inject rollback failure,
  disk exhaustion, explicit rejection, timeout after acceptance, duplicate
  acknowledgements, late echo and competing commit.
  Measure actual callbacks and traffic. Require no rehearsal leakage, no
  duplicate dispatch and authenticated convergence or visible suspension
  after cold restart. Check originals and unrelated groups independently.
- CT-35 REQ-41 AC22–23. Run bidirectional KeyPackage, Welcome, application, proposal,
  commit, removal and restart cases with independently generated fixtures.
  Compare supported operations and refusals by provider and platform. Verify
  loaded libraries and repeat isolation denial and positive controls on each
  claimed target. Test mixed target pairs and version skew. Record untested
  combinations explicitly. Missing controls block the corresponding claim.
- CT-36 REQ-41 AC24–26. Repeat the two v3.6 Welcomes and the two public commits.
  Accept the approved control and refuse the unapproved context before any
  release. Exercise hidden clients, extra external senders, substituted
  GroupInfo, exchanged stage handles, stale grants, replay and double finish.
  Race two Welcomes for one package. Crash before and after reservation,
  provider commit, journal update, retirement and replenishment. Check refusal, rollback,
  disk exhaustion, cold restart and stale backup. Require one authorized join
  or visible quarantine, no reuse or leakage and unrelated packages intact.
- CT-37 REQ-41 AC27–29. Compare all candidates against CT-33 and CT-36
  and record evidence per capability. Test both directions with an independent
  implementation, vendor services unavailable, package recovery, rotation,
  exclusion and delivery uncertainty. Exercise runtime failure, restart and
  supported migration. Recheck packaged platform controls under CT-35.
  A missing result stays open. No successful provider offsets another's failure.
- CT-38 REQ-41 AC30–31. Terminate all components between sessions. Test
  normal exit and process death separately. Start locked, verify denial,
  then unlock and continue the same group with the existing peer. Include
  queued, delayed, duplicate and fresh traffic in both directions, a later
  commit and another cold reopen. Verify protected storage and key isolation
  under D68. Repeat after a separately owner-approved OS reboot and record
  that result independently.
- CT-39 REQ-41 AC32. Interrupt every durable boundary. Inject disk exhaustion,
  partial writes, missing or damaged records, stale single stores, coordinated
  rollback, concurrent writers and conflicting peer views. Exercise offline
  recovery and later reconciliation. Require preserved evidence, no duplicate
  effects or false receipts and verified continuity or visible suspension before release.
- CT-40 REQ-41 AC33–34. Qualify each candidate separately on each claimed
  target. Rehearse compatible replacement, interrupted cutover, stale writer,
  rollback before irreversible change, recovery after advance and refusal of
  an incompatible store. Test explicit replacement and rejoin separately.
  Verify one active writer, preserved history, unchanged authority and no
  unintended dispatch, package reuse or silent downgrade after cold restart.
- CT-41 REQ-41 AC35–36. Verify D72 provenance and isolation with positive
  and negative load and access controls. Run CT-33 and CT-36 against the
  same pin. Substitute input, candidate, writer or generation and revoke
  approval after inspection. Interrupt on each side of promotion. Require
  one authorized decision, no second apply and no premature output.
- CT-42 REQ-41 AC37–38. Reopen locked with correct, missing, swapped and
  stale policy. Change a role and revoke a grant while offline. Exercise
  unfinished joins, packages, proposals, competing commits, delayed inputs,
  interrupted handoffs and duplicate replies across epochs. Reconcile each
  delivery state under D75. Verify one authorized effect, one visible message
  and at most one notification per successful logical send. Preserve conflicts
  and continue independently verified chats.
- CT-43 REQ-41 AC39–40. Match the independent review, offline build and
  two-way peer evidence to the exact candidate. Verify refusal on missing
  or stale evidence. Reproduce retained failures on their original pins and
  repeat the same assertions on supported alternatives. Record remaining
  gaps by provider and target. Require D70 and D71 before any switch.
- CT-44 REQ-41 AC41–42. Reopen locked and refuse stale unlock, missing
  policy, substituted checkpoint, wrong device, demotion, removal, expiry
  and offline revocation. Lock or revoke between the initial and final check.
  Exercise callback-free calls, direct merge and exact echoes through
  all ingress paths. Require no unauthorized provider call or effect.
  Verify the saved epoch and pending work after restart, then show that
  current authorization allows the intended action once.
- CT-45 REQ-41 AC43–44. Crash before and after intent, handoff, recipient
  persistence and confirmation. Test delayed and contradictory callbacks,
  confirmed refusal, late success, local echo, relay success, wrong signer,
  epoch, operation, body, tag, type, recipient, revocation and partial group
  confirmation. Verify a genuine durable
  receipt across separate processes and cold restart. Require no false
  delivery claim, regenerated commit or uncertain resend.
- CT-46 REQ-41 AC45–46. Race writers, duplicate deliveries and cancellation.
  Simulate power loss on both sides of each durable write. Replay inputs
  after each interruption and preserve distinct intentional sends. Mix
  delayed acknowledgements and conflicting commits. Restore stale stores together,
  corrupt one record and revoke shared authority. Require one decision,
  one history entry and at most one notification per accepted logical send.
  Verify package use, pending work and receipt effects after restart.
  Show that independent chats progress while dependent work stays held.
  Repeat the applicable controls with the Home and IRIS hosts absent.
- CT-47 REQ-41 AC47–49. Repeat the CT-46 snapshot failure and ordinary
  pre-write crash. Race authorized and substituted candidates in both
  orders. Lose a final reply, replay an old one and rewind the witness to
  reserved and complete states, separately and with the PC. Challenge a
  responsive stale witness. Remove the exact candidate. Interrupt each
  claim and its actual effect. Verify one authorized successor, consistent
  retries, no read-side finalization and no repeated effects.
- CT-48 REQ-41 AC50–51. For each proposed platform test the packaged
  caller and a denied caller, equal-generation substitution, interrupted
  updates, restore, reset and replacement in approved isolated conditions.
  Separately test a continuing owner device, stale credentials, partitions,
  competing writers and reconnection. Verify minimal disclosure and no
  competing successors. Record missing hardware or device evidence separately.
- CT-49 REQ-41 AC52–53. Start offline with adequate, missing, unreachable
  and stale evidence. Confirm drafts and independent chats survive. Reconnect
  after revocation and verify D87. Interrupt enrollment, upgrade, rotation
  and replacement. Deny the old writer, incompatible versions and unauthorized
  reset. Require explicit recovery when continuity cannot be proved.
- CT-50 REQ-41 AC54–56. Exercise the standalone Blood witness with both
  hosts absent. Reject arbitrary signing, decryption and access grants.
  Interrupt enrollment. Test wrong caller, expired or widened scope,
  substitution and replay. Complete two generations. Race authorized and
  conflicting decisions in both orders. Drop replies, restart each side
  independently, rewind one side and then both across a real restore boundary and
  query a responsive witness with an older complete generation. Require one
  durable successor, idempotent replies and no write from a read request.
- CT-51 REQ-41 AC57–59. Test actual hardware access and denials by target.
  Substitute a different decision at the same generation, interrupt each
  update, rewind the disk and test reset or replacement on approved fixtures.
  Interrupt transfer before and after excluding the former writer. Partition
  the authorities and restore the former writer with delayed requests.
  Require one verified active authority or visible suspension. Distinguish
  denied access, missing interfaces and unavailable equipment. A simulation
  earns no hardware credit.
- CT-52 REQ-41 AC60–61. Exercise offline recovery, stale evidence, permanent
  loss, revocation, replacement and return of the old witness. Preserve
  uncertain effects and unaffected chats. Test interrupted upgrades and
  incompatible versions. Repeat CT-46–51 under the affected configurations
  and record each missing result before any release decision.

- CT-53 REQ-41 AC62–63. Compare independently reconstructed historic
  receipts and check who authenticated each one. Challenge an old responsive
  reader with and without a surviving later decision. Substitute a different
  decision at the same sequence. Drop the reference and rewind every copy.
  Record the indistinguishable match separately. Require a hold whenever
  independence or the current binding cannot be established.
- CT-54 REQ-41 AC64–66. Follow a single protected change from approval
  to acceptance. Race changes and interrupt every durable boundary. Repeat
  after a lost reply, restoring the client, claim, policy and destination
  separately and together. Count actual destination events. Test a stale
  empty answer and delayed valid reply. Neither can authorize a repeat.
  Exercise the [policy comparison](#policy-comparison) in both orders.
  Restart both readers on identical pre-acceptance records. Vary only the
  surviving evidence using the [restart cases](#restart-evidence).
  Compare both mixed approval and decision pairs. Pause after recognition,
  revoke access and compare all caller-visible outputs for a known event
  and an absent one. Preserve internal evidence independently of the reply.
- CT-55 REQ-41 AC67–68. Partition during transfer, interrupt each step,
  reconnect both writers and restore the former authority. Test offline
  access, loss, incompatible upgrade and rollback. Require preserved work,
  explicit exclusion and a current reopen under the new authority or a
  visible hold. Repeat on each supported target and declared failure set.

Two-node tests: a local relay and two `iris-mesh` programs on one PC for every change
(target: about a minute); two real PCs before each release.

Adversary tests per release: 1,000 chat requests, forged signer reply, oversize
record, replayed invite, removed member, injected instructions, look-alike names.

## Owner checkpoints

**Evidence and custody (D100–D101, CT-53) [proof].** An owner checkpoint
is the durable record of what the enrolled authority has committed for a
scope. Extend D85–D94 within the same authority. Do not add a second writer,
a mandatory hosted service or a dependency on Home, IRIS or GitHub.
Blood owns the state transitions. Established providers authenticate the
records. Neither persona key leaves the network-denied main Vault.

| Evidence | Permitted conclusion | Limit |
| --- | --- | --- |
| [Retrospective HKCO1 comparison](wave0/owner_commit_lab/README.md) | Both reconstructions agree on the same bytes | Unsigned and captured after the fact |
| [Stage E challenge](wave0/evidence/ct47-stage-e.md) | The enrolled test credential answered a new challenge | A restored ledger can still answer |
| [Separate Keychain trial](wave0/mac_checkpoint/README.md) | A surviving entry can distinguish a changed application file | Same-device restoration remains unqualified |
| [Destination observation](wave0/physical_destination/README.md) | Evidence about one event in the observed store | An older store can report an empty history |
| Independently maintained owner record | Current decision only for its enrolled scope and proven failures | Requires continuous participation and proof that the record survived |

Identify which combination of client, authority, grant history, destination,
backups and hardware can be restored together. Test against the actual
failure boundary. A separate path or process only demonstrates separation
of inputs. A device that could rewind with every other copy cannot qualify
for that failure. With no surviving distinction, identical old inputs are
indistinguishable. Keep that path disabled even when signatures verify.
Never use the test controller's knowledge as a production signal.

### Restore coverage for the two owner computers

Apply D85, D90 and D101 to each scope before enabling a recovery path.
The [joint file comparison](wave0/joint_guard/README.md) used two physical
computers. Its local mirror did not observe the remote change until a
new sample arrived. Neither an operator nor a development service belongs
in the runtime decision. A Git revision identifies source, never the
current owner decision.

| What could have rewound | Evidence still needed | Result without it |
| --- | --- | --- |
| One client, accepting authority still running | Fresh authenticated response from the enrolled, continuing writer for the exact decision, grants and claim | Keep the claim pending and hold dependent work |
| Both application stores | A proven surviving order outside both file restores, with every writer bound to it | Preserve earlier evidence. No automatic selection of the larger sequence |
| Observing process lost, stale mirror, unavailable authority or uncertain restore scope | Re-establish continuity from the qualified source, independently of the restored state | Suspend use. A new observation cannot inherit the earlier session |
| Both devices and all records they can restore together | A separately proven surviving authority or qualified hardware for this failure | Disable in-place recovery even when every signature and position agrees |

If no such source exists, D71 governs fresh admission. First exclude
the retired writer and verify the new identity binding and approvals.
Until then, preserve drafts and unresolved actions without dispatch.
Never convert an old pending operation into a fresh send. Allow only
independently qualified scopes to continue. No row currently qualifies
whole-device joint recovery on Windows and macOS.

**Participation (D102, CT-54) [proof].** Protect a transition if restoring
it could change authority, membership, an accepted group state or permission
to repeat an effect. Include related grants, revocations, authority transfer
and the destination claim. A draft and a permitted read of independently
verified local history do not advance the record. D78 still governs access.
REQ-4 AC3 permits ordinary delegated use in existing chats with the main
PC offline only while all required rights and evidence remain current.
Recovery, promotion and release subject to D78 always require fresh main
Vault checks over private IPC. Hold when unavailable. Delegation cannot
waive that requirement.

Use D86's exact binding and versioned encoding. Keep authority incarnation,
decision sequence, policy revision and per-effect status distinct. Bind the
predecessor, current policy commitment, approval, candidate, destination
and output to the decision. Bind each claim to that decision and a stable
event ID. Keep the same event identity across permission changes. Send only
opaque commitments and necessary metadata to the witness. Retain protected
candidate bytes under D87. A counter alone cannot identify the decision.

The current writer orders every covered change. A copied checkpoint is a
lower bound if any change could bypass it. A local denial takes effect
immediately. Show a requested revocation as pending until the authority
durably orders it. Never promise remote revocation before that point.
Refuse dependent use when current authority cannot be reached or proved.
Do not acknowledge a grant or final result ahead of durable participation.

**Interrupted actions (D103, CT-54) [proof].** Under D94 persist the exact
reservation and then its explicit authorized final decision. Reopen and
verify each before reporting success. Claim each effect durably before
dispatch. At the destination order acceptance with a unique durable record
for the event. Bind the recorded outcome to the exact request. Record
completion only after verifying that outcome. The local claim and remote
acceptance can fail separately. Neither is an atomic transaction across hosts.

| Last known evidence | Safe behavior |
| --- | --- |
| Reservation, missing final or conflicting successor | Read the existing decision. Hold dependent work. No automatic finalization |
| Final without recoverable candidate or current rights | Preserve the historical decision. Withhold release |
| Claim without a confirmed outcome | Query the exact destination without mutation. Hold on silence, ambiguity or a stale empty reading |
| Exact durable acceptance | Reconcile the original claim once. Suppress the same effect even after regrant |
| Disagreement about identity, output, authority or scope | Preserve both records and suspend the affected operation |

### Policy comparison

The [Windows comparison](wave0/policy_lab/README.md) blocked an older
approval with a surviving revocation. A current grant alone did not stop a
repeat when the decision and destination both rewound. Test these separately.
The [local order trial](wave0/acceptance_order/README.md) also reproduced
a repeat after a complete rewind. It compared denial bytes after a change
to history access. It did not measure timing or a remote destination.

**Permission at acceptance (D104, CT-54) [proof].** Recheck D78 under the
same ordering rule as the destination's irreversible acceptance. Include
the enrolled authority, current grant and revocation history, exact policy
revision, access state, eligibility, expiry, audience, output and approval.
An earlier read can become stale before use. For a remote destination require
a proven common ordering of acceptance and revocation with durable duplicate
suppression. A caller lock or an extra network read cannot establish this.
If the destination cannot participate, hold that effect.

At the actual commit point, bind the stable event ID and exact decision
to the authority incarnation, effective policy revision and commitment,
and durable position. Authenticate the acceptance and revocation positions
in the same continuing history. A sequence allocated upstream establishes
only request order. Where the systems cannot commit together, require
proof that the previous writer is excluded and all outstanding acceptances
are resolved before confirming revocation. Busy, timeout or partition
leaves it pending. An unverifiable order keeps dependent work on hold.

```text
authority_order {scope_ref, authority_generation, position, predecessor_ref,
                 entry_kind, policy_revision, policy_digest, decision_ref?,
                 effect_ref?, destination_ref?, outcome?, proof_ref}
```

Use the authority_order record for each grant, revocation, claim
and acceptance. Within a scope and authority generation, a position has
one predecessor and one entry. At transfer link to the frozen prior head.
Claim and acceptance entries require a decision, stable effect reference
and destination. An acceptance also requires the durable outcome. Check
the proof and policy binding on every entry. Never treat a missing field
on one of those entries as a default or as an empty history.

**Disclosure after recognition.** Reconciliation can recognize an event
internally. Before answering, recheck the caller's separate history right
under the same ordering rule through response release. On revocation
discard any prepared answer. Give the same permitted denial regardless
of whether an event exists. Compare status, response bytes, metadata,
visible logs and notifications. Assess observable timing separately.
An approval to send grants no right to read history. A read cannot change
the destination or renew an earlier approval.

| Starting condition or ordering | Required observation |
| --- | --- |
| Current permission and exact decision | One acceptance, retry suppressed |
| Restored old grant and surviving revocation, including after restart | No new acceptance. Internal history remains recognizable |
| Local denial and older positive reference | Deny. Never overwrite either side to make them agree |
| Missing, partial, substituted or wrong-scope reference | Hold without creating or repairing a reference |
| Same rights granted at a later revision | Refuse stale approval and decision. Require both renewed for an unconsumed action |
| Revocation completes after preliminary check but before acceptance | Deny even with a previously valid response |
| Acceptance wins before revocation | Preserve the one acceptance. Suppress repeats. Deny subsequent actions |
| Every grant record rewound | Retain the stale-match failure. No qualification for joint restore |
| Claim and destination both rewound, policy still current | Require a surviving independent claim or hold. An undetectable repeat disqualifies the path |
| History right revoked after lookup | Same caller-visible denial for present and absent events. No receipt or alert |

### Restart evidence

**An event and the latest order require separate proof (D103, CT-54).**
An independently retained, authenticated receipt can disprove a restored
history that ends before that event. It cannot establish the latest
permission or rule out later changes. Require the following receipt fields
in addition to the order entry. References must resolve to the exact
authenticated records under D81 and D87.

```text
acceptance_receipt {scope_ref, destination_incarnation, authority_generation,
                    effect_ref, output_commitment, decision_commitment,
                    policy_revision, position, outcome=accepted, proof_ref}
continuity_checkpoint {scope_ref, authority_generation, position,
                       ordered_prefix_commitment, predecessor_ref, proof_ref}
```

Bind the authority generation to its enrolled incarnation. Verify checkpoint
continuity from enrollment through any transfer. Cover pending work and
revocations as well as acceptances. Require evidence that the event belongs
to that history. A digest alone requires the matching authenticated event
and proof of inclusion. An equal position with different content is a
conflict. The newest number seen by either reader cannot settle it.

Commit acceptance and independently surviving evidence together, or persist
an independent pending claim before the effect. In the latter case every
writer must honor that claim until authenticated reconciliation resolves
it. A crash before the receipt is stored can leave the claim unresolved.
Delaying the reply cannot prevent that failure.

| Surviving evidence with both readers restored | Required result |
| --- | --- |
| Exact later acceptance receipt alone | Detect stale history, prevent repetition and hold decisions requiring the latest order |
| Pending claim alone | Preserve uncertainty and block repeat. No claim of acceptance |
| Absent, conflicting or unverifiable evidence | Hold. Never infer non-delivery or repair by sending again |
| Independently current history containing the exact acceptance | Recognize the past outcome only. Check current permissions separately before use or disclosure |
| Every reference can rewind together | Record the indistinguishable case. Disable recovery for that boundary |

**Transfer and upkeep (D105–D106, CT-55) [proof].** Extend D97's frozen
transfer to include policy history, outstanding claims, exact decisions
and destination outcomes. Verify exclusion before activation. Reopen the
successor and challenge the retired writer. Uncertain exclusion, loss or
missing continuity requires D98 suspension. Show what remains usable,
what evidence is missing and how to seek explicit recovery. A replacement
starts no new history for an unresolved action. Apply D99 to every authority,
destination and supported combination. Record what can rewind together,
what survived, the actual number of effects and any untested failure.
