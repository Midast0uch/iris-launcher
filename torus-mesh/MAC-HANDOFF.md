# Torus Mesh Wave 0 handoff for Apple Silicon

**27 December 2026 · v3.12 · T0.2.7b remains blocked.** The first Mac task is to link the existing Blood objects and run the credential-free probe. A successful probe establishes that the Mac can load the program and call two Apple services. It does not make the Mac an enrolled recovery device.

## Start the new chat

Open the extracted **Torus-Wave0-Mac** folder as a local Codex workspace on the Mac. The folder contains this document under `torus-mesh/`, a checksum manifest and the original `TorusMac-W0.zip`. Keep the inner ZIP closed until verification. The Mac needs no Windows drive, MCM database, remote desktop session, Git credentials or Blood download for this first check.

Paste this into the new chat, including the outer ZIP hash supplied separately by the Windows chat if the archive is available.

> Read torus-mesh/MAC-HANDOFF.md and the files it names in order. Continue Torus v3.12 Wave 0 on this Mac. Verify the transfer, check the installed tools, link the Apple Silicon objects and run only the credential-free probe first. Keep Torus independent, all new implementation in Blood, and both persona keys isolated in the network-denied Vault. Use Astra for independent review if available. Report actual evidence and blockers. Do not enroll, provision hardware, download tools or weaken protections.

If the chat only sees this Markdown file, open the extracted folder in a local coding session. A chat attachment alone cannot execute the Mac build.

## Read in this order

1. [Maintenance and safety rules](AGENTS.md) and [project overview](README.md).
2. [Requirements](requirements.md) including D85–99 and REQ-41 AC47–61. Then [design](design.md) including CT-46 through CT-52. Then [tasks](tasks.md) at T0.2.7b.
3. [Wave 0 inventory](wave0/README.md), [rollback evidence](wave0/evidence/recovery-v3.11.md) and [Windows witness evidence](wave0/evidence/recovery-v3.12.md).
4. [Mac trial notes](wave0/mac_witness/README.md), [manifest](wave0/mac_witness/package.blood), [commands](wave0/mac_witness/main.blood), [Apple provider](wave0/mac_witness/apple.blood) and [ledger](wave0/mac_witness/store.blood).
5. [Windows observer](wave0/mac_observer/main.blood) and [its manifest](wave0/mac_observer/package.blood) for the later two-device check. The [personal guides](guides/README.md) explain the project in plain language.

## What the owner is building

Torus is a private messaging engine that can operate without IRIS Home, Voice, a cloud account or a particular relay. Home owns the maintained source at `iris-launcher/torus-mesh/`. The PC snapshot was staged locally. This transfer contains the Torus subtree without Git history. Keep changes reviewable for return to Home. Never treat the extracted copy as a second maintained specification.

Think of the Mac as a separate keeper of numbered receipts. A real signature proves who signed a receipt. An older receipt can still be genuine. The missing proof is that the receipt is the latest authorized decision, even after a restore.

Keep both persona secrets in the original network-denied Vault. Only Core holds the recoverable candidate. The witness holds limited commitments and protocol records with a distinct device credential. Use established providers for cryptography and OS protection. All new Torus implementation stays in Blood. No network service, messages, real grants or production recovery belong in this trial.

## Evidence at departure

- Windows reproduced rollback at CT-46. The Windows-only CT-50 fixture tested two signed decisions, eight reservation attempts with one write, and forced exit 85 after flush. Retry returned 42 with an unchanged 392-byte ledger. A scripted expectation detected a stale answer. Joint rollback was also scripted.
- Blood 0.0.21 revision 8cbab21a passed checking for the Mac package. Windows could not link Apple's frameworks. Clang 23.1.7 compiled all 33 emitted modules into arm64 Mach-O objects. The Mac link and runtime remain unverified.
- The separate Windows Blood observer accepted synthetic signatures for both generations and 25 additional trials. It rejected stale challenges and changed identities. Its expected generation is supplied by the operator. The Mac has not yet answered a Windows challenge.
- The owner reports an M-series Mac with developer tools. Verify the OS, SDK and compiler locally. No app signing profile, dedicated Keychain group, disposable witness credential or independent rollback reference has been verified. Remote access was unreliable. Local execution is sufficient.

## First Mac check

Use the outer folder as the working directory. The Windows D: lab paths stay on Windows. Use a fresh local Mac build directory outside the source tree for the requested native trial. Keep downloads and installs out of this step. Stop on any mismatch or failed command. Inspect errors before retrying. Do not overwrite an earlier build.

First verify the outer ZIP against the hash in the original chat. Then check the extracted files and installed tools. If macOS offers to install developer tools, stop before accepting.

```sh
shasum -a 256 -c SHA256SUMS
uname -m
sw_vers -productVersion
xcode-select -p
xcrun --sdk macosx --show-sdk-path
xcrun clang --version
shasum -a 256 TorusMac-W0.zip
```

Require arm64 and macOS 15 or newer. The inner ZIP SHA-256 must be
`d2f87e28d0f93cef602543324a7eba3a9e346ad3ee03a1bca1e5c5f9b09c4988`.

In the same shell, run the following only after those checks pass. It uses the existing developer tools. The trial README assumes extraction directly into Downloads. This bundle uses a fresh directory instead.

```sh
root="$PWD" &&
lab="$(mktemp -d "$root/mac-probe.XXXXXXXX")" &&
ditto -x -k "$root/TorusMac-W0.zip" "$lab" &&
cd "$lab/TorusMac-W0" &&
shasum -a 256 -c SHA256SUMS &&
cmp source/main.blood "$root/torus-mesh/wave0/mac_witness/main.blood" &&
cmp source/package.blood "$root/torus-mesh/wave0/mac_witness/package.blood" &&
cmp source/apple.blood "$root/torus-mesh/wave0/mac_witness/apple.blood" &&
cmp source/store.blood "$root/torus-mesh/wave0/mac_witness/store.blood" &&
test "$(find arm64 -type f -name '*.o' | wc -l | tr -d ' ')" = 33 &&
test ! -e witness &&
xcrun clang -arch arm64 -mmacosx-version-min=15.0 arm64/*.o -framework Security -framework CoreFoundation -o witness &&
file witness &&
shasum -a 256 witness &&
./witness probe
```

Expected exit 0 and `Apple RNG and SHA-256 available. No credential created.` Record the actual exit, binary SHA-256, OS, SDK, compiler, time and sanitized output. Verify no ledger was created. Preserve diagnostics if linking fails. Never bypass Gatekeeper or weaken signing, sandbox, Keychain or privacy controls.

## Next gates

1. After the probe, inspect signing prerequisites without provisioning. The proposed Data Protection Keychain path needs a signed bundle with an authorized profile and a dedicated group. See [Apple TN3137](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains). Stop for explicit approval before creating or deleting a credential, provisioning hardware or installing new tools. Prior Windows approvals do not authorize these Mac actions.
2. After approval and verified isolation, follow the Mac trial notes for disposable enrollment, restart, conflict, lost reply, retry and stale-state trials. The Mac ledger has different sizes from the Windows fixture. Check the actual public exchange with the Windows observer. Keep all tests synthetic. Remote control by the same PC cannot establish independent trusted confirmation.
3. The lab still lacks mutual expiring enrollment, live scoped authorization, an independent freshness reference, and proof of effects at their destinations. Secure Enclave key protection alone cannot qualify CT-51. Hold on unknown or conflicting evidence. Do not clear CT-46, CT-50–52, or advance to 7c on a probe or signature alone.
4. Return a sanitized evidence note and reviewed Blood source changes to the Home repo. Keep build objects, keys, profiles, credentials, ledgers, chat data, remote desktop IDs and private logs outside Git. No push or spec change is implied.

## What stays on Windows

The matching observer remains at `D:\IRIS\Torus-W0\w312\mac-observer-win\worker\observer.exe`. Its expected SHA-256 is `14AAC579D9CAB41911940E5365F0FE217EBD3270F20E08FF96D99F2800A267A5`. Keep the Windows lab, original Vault, both persona keys, MCM, developer caches and Windows binaries there. Only the single outer ZIP needs to cross to the Mac.
