# HEKAU · Disposable Mac checkpoint comparison

Wave 0 · v3.12 · T0.2.7b · Recovery held. This is a single-use experiment.
It asks whether a current Data Protection Keychain item detects an older
application file. It never uses a witness credential, ledger or Vault.
The only stored value is one of two public synthetic records. There is
no network, trust grant, sign, delete, repair, rollback or release command.

## Boundaries

Use a new private directory on Apple Silicon, macOS 15 or later. Keep the
verified archive and originals intact. Use a physical path outside Git and
outside the Hekau and Torus trees. Use owner-only directories with no
inherited ACL, hard links or symlinks. Verify the working directory and
fixture file before every invocation. Leave all Stage E files, app signing
settings, credentials and historical identifiers untouched.

The new app ID suffix is `org.hekau.wave0.checkpoint.lab`. Its sole
Keychain access group must be its resolved application identifier.
Never add the original witness group. Use only a separately authorized,
valid lab profile and signing identity. Do not download anything, change
security settings, create a certificate, or register or provision an app
without approval for that specific action. Do not disclose account or
team information. No ad hoc Keychain trial.

## Verify and link

Check the ZIP SHA-256 against the separate Windows handoff before extraction.
In the extracted package root, verify all entries and require exactly
33 regular files in arm64, matching the object names in SHA256SUMS.
Reject extra inputs, symlinks or non-arm64 objects. Review main.blood and
package.blood. Inspect the linked executable dependencies before the probe.

```sh
shasum -a 256 -c SHA256SUMS
test ! -e HekauCheckpoint && xcrun clang -arch arm64 -mmacosx-version-min=15.0 arm64/*.o -framework Security -framework CoreFoundation -o HekauCheckpoint
otool -L HekauCheckpoint
./HekauCheckpoint probe
```

Stop on a failed step. The probe checks Apple symbols only and must exit 0.
It performs no Keychain operation. Record compiler, OS, SDK, hashes and exits.
The archive includes Windows-built objects from Blood 0.0.21 revision
`8cbab21a` and Clang 23.1.7. No Mac Blood compiler is needed. The source
package in Home omits build outputs and the transfer manifest.

## Isolated packaging

Work on a separate private copy of the supplied packaging template. Copy
the verified linked executable to `Inputs/HekauCheckpoint` in that copy
only. Verify the copied bytes. The Xcode project copies the executable and
has no source build phase. Check unsigned packaging in a fresh output
directory using the Lab configuration and signing disabled. Use Build,
never Run. The unsigned bundled executable must match the linked file.

For the authorized restricted build, use a fresh output directory and
only the lab identity above. Keep hardened runtime enabled. Verify the
actual app's strict signature, signing identity, effective app identifier,
embedded profile validity on this Mac, exact single access group and absence
of debugger access before any Keychain call. Stop on an unverified property.
A template setting alone proves nothing. Run the restricted binary directly
by absolute path inside the signed app bundle, with the intended fixture
directory as the working directory. Do not move or edit the signed binary.

## Operator procedure

Use one serialized operator. Run each row in a fresh process. The syntax is
`ABSOLUTE_EXECUTABLE OP PREFIX`. PREFIX is the verified ten-character
uppercase alphanumeric App ID prefix before the dot in the effective
access group. Never guess it from the team name. Keep it local. The
program constructs only the disposable group's full name. It addresses
one generic-password item by exact class, group, service, fixed unique
lab account and synchronization setting. The build and run ID are fixed
to this single experiment. Do not repeat the sequence after any write.

Each fixture folder contains the entire synthetic application state,
`application.record`. Selecting an earlier folder simulates restoring just
that file without overwriting evidence. For the missing-file control use
a fresh empty private directory. Check exit status immediately. Keep
stdout and stderr separate, including the recovery hold on stderr.
Expected nonzero exits in this table are controls, not permission to
ignore other failures.

| Step | Directory | OP | Exit | Expected observation |
|---|---|---|---:|---|
| 1 | fixtures/first | check | 21 | lookup=-25300, missing item. Any other result stops the trial. |
| 2 | fixtures/first | create | 0 | add=0, the only initial creation |
| 3 | fixtures/first | check | 0 | lookup=0 and lab_match=1 |
| 4 | fixtures/second | check | 31 | File ahead of retained item, hold |
| 5 | fixtures/first | check | 0 | Still 1 after the mismatch |
| 6 | fixtures/second | advance | 0 | lookup=0 and update=0, the only planned change |
| 7 | fixtures/second | check | 0 | lookup=0 and lab_match=2 |
| 8 | fixtures/first | check | 31 | Older file detected, hold |
| 9 | fixtures/changed | check | 31 | Different decision at sequence 2 detected, hold |
| 10 | Empty directory | check | 20 | No readable record, no Keychain operation |
| 11 | fixtures/second | check | 0 | Fresh process still sees 2 |

After step 7, compare the second file's SHA-256 with the Windows-held
owner receipt supplied separately. Preserve the result before testing the
older file. Compare that older file to the same receipt. Never use a hash
provided by the restored file as its own authority.

Stop on any unexpected result, including an unexpected match, duplicate
item (22), denied interaction (23), entitlement error (24), other OSStatus
(25), unexpected stored bytes (26) or output failure (33). A write may have
completed even if its output failed. Never retry, delete, downgrade, switch
stores or create a replacement. Preserve uncertainty and report it. Leave
the disposable item at 2 after success. Cleanup needs separate authorization.

## Evidence and limits

Report each exit, OSStatus, match or hold, before/after fixture hashes and
confirmation that Stage E was untouched. Keep raw logs and signing material
private on the Mac. Verify the manifest again. No authority follows a
match. There is no compare-and-swap guarantee, power-loss test, physical
restore, authenticated writer protocol, hardware attestation or proof
against joint rollback. The observer cannot prove a newer record never
existed. Keep CT-47 and 7b open.

Apple documents [access group provisioning](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains)
and [same-device restore limits](https://developer.apple.com/documentation/security/restricting-keychain-item-accessibility).
