# Torus Wave 0 · Mac witness trial

This is a standalone CT-50 lab for Apple Silicon on macOS 15 or newer.
It cannot authorize recovery. It has no network, MLS, Home or Vault client.
The only identity it creates is a disposable Mac witness key. Neither
persona key belongs on the witness. Never copy a Vault or chat store here.

## First check on a Mac with developer tools

Use a fresh Downloads directory named TorusMac-W0 from the verified ZIP.
Check the archive SHA-256 against the separate handoff before opening.
The package contains Blood sources and 33 arm64 object files. The command
below links them with the Mac SDK and checks the Apple RNG and SHA-256.
It refuses to overwrite an existing output. It creates no credential or
ledger. Stop on any error. Do not change Gatekeeper or privacy settings.

```sh
cd "$HOME/Downloads/TorusMac-W0" && shasum -a 256 -c SHA256SUMS && test ! -e witness && xcrun clang -arch arm64 -mmacosx-version-min=15.0 arm64/*.o -framework Security -framework CoreFoundation -o witness && ./witness probe
```

Expected output after verification is
`Apple RNG and SHA-256 available. No credential created.`
Alternatively, build the four source files together using the verified
Blood 0.0.21 toolchain on Apple Silicon with `blood build -o witness`.
The Windows verifier is a separate package in the source snapshot at
`torus-mesh/wave0/mac_observer/`. The Mac probe needs no Windows process.

## Stop before creating a key

This first build does not include a provisioning profile. An ad hoc
signature cannot establish access to the intended Keychain group.
Follow [Apple TN3137](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains)
for the signed app bundle and its dedicated group. Verify the profile,
restricted identity and entitlement on the actual Mac first. Obtain explicit
approval before creating a disposable credential. No fallback to a file key.
The Secure Enclave protects a signing credential. It does not attest to
the current ledger or fulfill CT-51.

## Lab plan after approval

Use an isolated local working directory with no inherited ACL. All calls
use the same directory. The ledger uses owner-only modes, no symlinks,
one link, advisory locking, bounded reads and F_FULLFSYNC. A hostile writer
with the same user identity is outside this trial. Keep independent copies
of the public identity and the expected generation on the observer side.

1. `enroll-lab` creates a fresh directory and prints a 194-character public
   identity containing a random tag and uncompressed public point. Record it
   separately. Never accept a replacement identity from a recovery request.
   If enrollment stops, preserve the directory and inspect the Keychain.
   Do not retry as enrollment. A crash can leave an orphaned credential.
2. Use `reserve1 ID alpha-A` and then `first ID alpha-A`. Run each as a new
   process. Expect 12 then 10. A repeat reservation while pending returns
   11. A changed candidate returns 41. A competing lock returns 32.
3. Run `observer.exe audit ID 1` on Windows. Give the displayed challenge to
   `read ID CHALLENGE` on the Mac. Return only the hex signature to the same
   waiting process. The current Windows observer starts a 60-second input
   timer before displaying the challenge. After timeout or interruption,
   keep the records and start a fresh challenge. A pending read returns 63.
4. Repeat with `reserve2 ID beta-B` then `interrupt ID beta-B` to force exit
   85 after sync. Retry `next ID beta-B` and expect 42, no added bytes.
   The expected sizes are 178, 251, 324, 397 and 470 bytes. Check the
   independent observer for generation 2. An unknown expectation must hold
   with 58 and an older signed answer with 59. A successful signature alone
   cannot clear a hold. Keep restored copies separate from the live trial.
5. Only after separate cleanup authorization, `dispose-lab ID confirm`
   selects the matching lab key and checks its absence. This leaves the
   public ledger intact. Do not remove it before confirming disposal.

## Evidence and limits

On 2026-12-27 the Wave 0 team used Blood 0.0.21 and clang 23.1.7 on Windows.
The first check rejected service wiring and string types. The corrected
package passed checking. The Windows host could not link Apple frameworks
or embed them in a static archive. Blood emitted 33 LLVM modules for
aarch64-apple-darwin. Clang compiled all 33 to Mach-O arm64 objects.
The object set defines main and has no unresolved Blood symbols.
No Mac execution or device qualification is claimed by this record.

The current Windows observer has SHA-256
`67B71125194B72C6D848043C9522EB131D1FA4102309093939C98F9246F5C907`.
It reports a hold even when the supplied generation matches. The
original Windows observer used for the December 27 tests had SHA-256
`14AAC579D9CAB41911940E5365F0FE217EBD3270F20E08FF96D99F2800A267A5`.
Synthetic Windows signatures for both generations passed, including
25 additional trials. Altered identities and stale challenges failed.
The observer depends on a separately trusted public identity and reference.
The lab uses fixed synthetic decisions, local command access and manual
public exchange. It lacks mutual enrollment, real scoped authorization,
independent rollback evidence, and actual recovery effects. CT-46 and
CT-50 through CT-52 remain open at 7b. Retest on each signing, storage,
runtime or platform change.
