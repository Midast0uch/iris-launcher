# HEKAU · Apple Silicon handoff

**29 December 2026 · Spec v3.13 · Wave 0 · T0.2.7b · Recovery held.**

The original Mac build and Stage E are complete as historical controls.
Keep the enrolled witness, application identity, Keychain group, protocol
names and both generations unchanged. Do not rerun setup after a rename.
The two persona keys remain in the network-denied Windows Vault.

Read [maintenance](AGENTS.md), [requirements](requirements.md) REQ-41 AC62–68,
[owner checkpoints](design.md#owner-checkpoints) and [the 7b plan](tasks.md).
Compare [Stage E](wave0/evidence/ct47-stage-e.md), [the Mac receipts](wave0/evidence/owner-checkpoint-v3.12/README.md),
[the Windows comparison](wave0/owner_commit_lab/README.md) and
[the authorization trial](wave0/authorization_lab/README.md). Read the
[separate policy comparison](wave0/policy_lab/README.md) and the
[Windows ordering and disclosure controls](wave0/acceptance_order/README.md).
Use a verified matching revision for new work. Older bundles remain evidence
for their own revisions only.

The Mac design review raised the need to check history access at reply
time. CT-54 now requires this check. The follow-up review distinguished
a surviving acceptance receipt from proof of the latest order. The
[restart cases](design.md#restart-evidence) require both readers to start
with the same older history. Vary only the independent evidence.
The [Windows restart control](wave0/restart_lab/README.md) reproduced
the same pending result on both sides of acceptance. A later retained
history exposed the rewind. Two equally old histories still agreed.
The [Windows terminal control](wave0/terminal_lab/README.md) tested a
delayed request after acceptance or closure.
The [Mac terminal comparison](wave0/evidence/mac-terminal-v3.13.md) is
complete. All nine exits agreed. Preserve the original archive and the
separate verification copy. Use LF line endings for future Mac manifests.
The original witness and Keychain stay untouched.
The [Windows transfer control](wave0/transfer_lab/README.md) stopped
delayed requests while a shared record remained current. Restoring its
earlier bytes let the former writer act again. The open question is
whether a separate destination can enforce exclusion during a partition.
The [Windows coverage comparison](wave0/coverage_lab/restore.md) showed
which records carry evidence. Restoring the coordinator and the selected
destination erased the earlier writer's action. The successor needed
all three records to rewind before a repeat became possible.
The [physical comparison](wave0/acceptor_lab/README.md#physical-comparison-with-the-mac)
and [Mac client rewind](wave0/evidence/mac-joint-continuity.md) are complete.
Do not repeat them. Keep the accepting order and its evidence unchanged.
The [Windows observer](wave0/joint_guard/README.md) detected the older pair
only after the measurement was refreshed. There is no live transport or
independent authority in that comparison. CT-47, CT-51 and CT-55 remain open.
An old destination can report no record.
Neither an empty result nor a previous acceptance permits sending again.
No live rollout, fresh enrollment, hardware change or recovery is authorized.
Keep issue #1 for sanitized design questions and results only. Exchange no
trial values there. Owner approvals stay in the original private sessions.

## Archived v3.12 instructions

The remainder records the original probe procedure for reproducibility.
It is not a current work order.

**28 December 2026 · v3.12 · T0.2.7b remains blocked.** Link the existing Blood objects and run only the credential-free Mac probe. Success establishes that macOS can load the executable and call the Apple random number and SHA-256 services. Enrollment and independent recovery remain separate tests.

## Start the new chat

Open the Mac's Downloads folder in a local Codex session with access to the new **Torus-Wave0-Mac.zip**. Verify its SHA-256 against the value supplied separately by the owner. Extract into a fresh directory. Keep the inner ZIP closed until verification. The Mac needs no Windows drive, MCM database, remote desktop session, Git credentials or Blood download for this first check.

The extracted folder contains the complete published Torus subtree, `REVISION.txt`, `SHA256SUMS` and `TorusMac-W0.zip`. The revision file identifies the Home commit and Git tree. The inner archive has updated notes and checksums. Its four Blood sources and 33 Apple Silicon object files are unchanged from 27 December.

Paste this into the new chat, including the outer ZIP hash supplied separately by the Windows chat if the archive is available.

> Read torus-mesh/MAC-HANDOFF.md and the files it names in order. Continue Torus v3.12 Wave 0 on this Mac. Verify the transfer, check the installed tools, link the Apple Silicon objects and run only the credential-free probe first. Keep Torus independent, all new implementation in Blood, and both persona keys isolated in the network-denied Vault. Use Astra for independent review if available. Report actual evidence and blockers. Do not enroll, provision hardware, download tools or weaken protections.

If the chat only sees this Markdown file, open the extracted folder in a local coding session. A chat attachment alone cannot execute the Mac build.

## Read in this order

1. Verify the outer manifest from the extracted root. Read `REVISION.txt`, [maintenance and safety rules](AGENTS.md) and [project overview](README.md).
2. [Requirements](requirements.md) including REQ-41 AC30–61. Then [design](design.md) including CT-38 through CT-52. Then [tasks](tasks.md) at T0.2.7b.
3. [Wave 0 inventory](wave0/README.md), [original rollback](wave0/evidence/recovery-v3.10.md), [signed decisions](wave0/evidence/recovery-v3.11.md), [Windows witness](wave0/evidence/recovery-v3.12.md) and the evidence linked below.
4. [Mac trial notes](wave0/mac_witness/README.md), [manifest](wave0/mac_witness/package.blood), [commands](wave0/mac_witness/main.blood), [Apple provider](wave0/mac_witness/apple.blood) and [ledger](wave0/mac_witness/store.blood).
5. [Windows observer](wave0/mac_observer/main.blood) and [its manifest](wave0/mac_observer/package.blood) for the later two-device check. The [personal guides](guides/README.md) explain the project in plain language.

## What the owner is building

Torus is a private messaging engine designed to work without IRIS Home, Voice, a cloud account or a particular relay. Home owns the maintained source at `iris-launcher/torus-mesh/` on branch `torus-wave0-mac`. This transfer contains that subtree without Git history. Keep changes reviewable for return to Home. Never treat the extracted copy as a second maintained specification.

Think of the Mac as a separate keeper of numbered receipts. A real signature proves who signed a receipt. An older receipt can still be genuine. The missing proof is that the receipt is the latest authorized decision, even after a restore.

Keep both persona secrets in the original network-denied Vault. Only Core holds the recoverable candidate. The witness holds limited commitments and protocol records with a distinct device credential. Use established providers for cryptography and OS protection. All new Torus implementation stays in Blood. No network service, messages, real grants or production recovery belong in this trial.

## Evidence at departure

- [Windows restart](wave0/evidence/ct38-windows-restart.md) covered 92 launcher calls in the final build. Two disposable participants exchanged encrypted test messages both ways across process exits at epoch 2. Reopening rejected duplicates, mixed halves and incomplete rounds. Both participants ran on one PC. No real unlock, OS reboot, epoch advance or two-device delivery was verified.
- [Locked recovery](wave0/evidence/ct44-windows-locked.md) stops publication before opening the provider. [Storage controls](wave0/evidence/ct46-windows-storage.md) covered 48 calls. The following [receipt build](wave0/evidence/ct45-windows-receipts.md) covered 74 calls and refused local echoes before MLS processing. A genuine receipt proves possession only. Compare builds separately.
- [Decision matching](wave0/evidence/ct47-windows-binding.md), [exact candidate comparison](wave0/evidence/ct47-windows-candidate.md) and [writer contention](wave0/evidence/ct47-windows-contention.md) established local checks. Two previously published copies still matched locally. Do not use a successful diagnostic as permission to retry.
- The [Windows witness](wave0/evidence/ct50-windows-repeat.md) reserved once in each eight-process race. Its [retained comparison](wave0/evidence/ct50-windows-continuity.md) detected either side rewinding alone. [Five replayed answers](wave0/evidence/ct50-windows-replay.md) failed fresh challenges. When both sides rewound together, the old history still matched. Recovery stayed on hold.
- Blood 0.0.21 revision 8cbab21a passed checking for the Mac package. Windows could not link Apple's frameworks. Clang 23.1.7 compiled all 33 emitted modules into arm64 Mach-O objects. The Mac link and runtime remain unverified.
- The [Windows observer for the Mac](wave0/evidence/ct47-windows-hold.md#separate-public-observer) is separate from the Windows witness. It uses TRS50M01, a 60-second input deadline and an operator-supplied expected generation. It has only received synthetic replies. Never transfer the Windows TRS50V02 ledger or fixture key to the Mac.
- The owner reports an M-series Mac with developer tools. Verify the OS, SDK and compiler locally. No app signing profile, dedicated Keychain group, disposable witness credential or independent rollback reference has been verified. Remote access was unreliable. Local execution is sufficient.

## First Mac check

Use the outer folder as the working directory. The Windows D: lab paths stay on Windows. Use a fresh local Mac build directory outside the source tree for the requested native trial. Keep downloads and installs out of this step. Stop on any mismatch or failed command. Inspect errors before retrying. Do not overwrite an earlier build.

Verify the outer ZIP before extraction. Run these checks from the extracted root. Stop on any failure. If macOS offers to install developer tools, stop before accepting.

```sh
shasum -a 256 -c SHA256SUMS
cat REVISION.txt
uname -m
sw_vers -productVersion
xcode-select -p
xcrun --sdk macosx --show-sdk-path
xcrun --sdk macosx --show-sdk-version
xcrun clang --version
shasum -a 256 TorusMac-W0.zip
```

Require arm64 and macOS 15 or newer. The inner ZIP SHA-256 must be
`ea22e2a2438fce4d0c55b4c9c22e607fef9f970f3751c82ecba71106a4eb1a35`.

In the same shell, run the following only after those checks pass. It uses the existing developer tools. The trial README assumes extraction directly into Downloads. This bundle uses a fresh directory instead.

```sh
root="$PWD" &&
lab="$(mktemp -d "${TMPDIR:-/tmp}/torus-probe.XXXXXXXX")" &&
ditto -x -k "$root/TorusMac-W0.zip" "$lab" &&
cd "$lab/TorusMac-W0" &&
shasum -a 256 -c SHA256SUMS &&
cmp source/main.blood "$root/torus-mesh/wave0/mac_witness/main.blood" &&
cmp source/package.blood "$root/torus-mesh/wave0/mac_witness/package.blood" &&
cmp source/apple.blood "$root/torus-mesh/wave0/mac_witness/apple.blood" &&
cmp source/store.blood "$root/torus-mesh/wave0/mac_witness/store.blood" &&
test "$(find arm64 -type f -name '*.o' | wc -l | tr -d ' ')" = 33 &&
test ! -e witness && test ! -e torus-witness &&
xcrun clang -arch arm64 -mmacosx-version-min=15.0 arm64/*.o -framework Security -framework CoreFoundation -o witness &&
file witness &&
shasum -a 256 witness &&
./witness probe &&
test ! -e torus-witness
```

Expected exit 0 and `Apple RNG and SHA-256 available. No credential created.` Report the Home revision, manifest counts, actual probe exit, binary SHA-256, OS, SDK, compiler, time, sanitized output and whether `torus-witness/` appeared. If the probe fails, check that directory separately. Preserve diagnostics if linking fails. Never bypass Gatekeeper or weaken signing, sandbox, Keychain or privacy controls.

## Next gates

1. After the probe, inspect signing prerequisites without provisioning. The proposed Data Protection Keychain path needs a signed bundle with an authorized profile and a dedicated group. See [Apple TN3137](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains). Stop for explicit approval before creating or deleting a credential, provisioning hardware or installing new tools. Prior Windows approvals do not authorize these Mac actions.
2. After approval and verified isolation, follow the Mac trial notes for disposable enrollment, restart, conflict, lost reply, retry and stale-state trials. The Mac ledger has different sizes from the Windows fixture. Check the actual public exchange with the Windows observer. Keep all tests synthetic. Remote control by the same PC cannot establish independent trusted confirmation.
3. The lab still lacks mutual expiring enrollment, live scoped authorization, an independent freshness reference, and proof of effects at their destinations. Secure Enclave key protection alone cannot qualify CT-51. Hold on unknown or conflicting evidence. Do not clear CT-46, CT-50–52, or advance to 7c on a probe or signature alone.
4. Return a sanitized evidence note and reviewed Blood source changes to the Home repo. Keep build objects, keys, profiles, credentials, ledgers, chat data, remote desktop IDs and private logs outside Git. No push or spec change is implied.

## What stays on Windows

The matching observer is `D:\IRIS\Torus-W0\w312\observe-ff04f33d448b47068934b0691f8f5787\bounded\observer.exe`. Its expected SHA-256 is `67B71125194B72C6D848043C9522EB131D1FA4102309093939C98F9246F5C907`. Keep the Windows lab, original Vault, both persona keys, MCM, developer caches and Windows binaries there. Only the single outer ZIP needs to cross to the Mac.

The owner plans a Windows restart. A separate pre-restart check on `ct38closed/preboot-20261228` returned 186 for `jafter` and 0 twice for `jreopen`. The 11 files were unchanged and both processes exited. These three calls are separate from the 92 above. The Windows agent can compare a fresh copy after reboot using the local handoff pin. Preserve the original evidence. To count a formal CT-38 reboot, establish the boot boundary, cold locked state, fresh authorized unlock and continuing traffic. A normal restart alone earns no qualification.
