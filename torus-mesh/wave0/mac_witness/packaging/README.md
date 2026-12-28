# Packaging the Wave 0 Mac witness

This macOS lab target packages a prebuilt Blood executable. It has no
compiler step or host dependency. See the [Mac evidence](../../evidence/mac-wave0-7b.md)
for the measured builds and the [trial limits](../README.md) before any use.

1. Copy this directory to a fresh private lab outside Git. Keep all generated
   files there. Do not select a team in the maintained project. Xcode saves
   account-specific settings in the project file.
2. Place the verified, executable Stage A file at `Inputs/TorusWitness` in the
   lab copy. Check its SHA-256 against the measured input. A new build needs
   separate evidence. The binary is deliberately absent from Git.
3. For a packaging check without developer signing, run the following from
   that lab copy. Build only. Do not use Run.

```sh
xcodebuild -project TorusWitness.xcodeproj -scheme TorusWitness \
  -configuration Lab -destination 'generic/platform=macOS' \
  -derivedDataPath "$PWD/Packaging" ALWAYS_SEARCH_USER_PATHS=NO \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build &&
cmp Inputs/TorusWitness Packaging/Build/Products/Lab/TorusWitness.app/Contents/MacOS/TorusWitness
```

## Signing boundary

The template requests one Keychain group using the app ID prefix and
bundle identifier. Xcode must expand these values. A packaging check
does not authorize access. Only use owner-approved signing and provisioning.

The first automatically signed Lab build included debugger access. Preserve
that control separately. For the restricted build, the Mac operator used
a private, resolved copy of the signed entitlements with
`com.apple.security.get-task-allow` removed, retaining the application ID,
team and single Keychain group. The build used a separate output directory,
`CODE_SIGN_INJECT_BASE_ENTITLEMENTS=NO` and `CODE_SIGN_ENTITLEMENTS` pointing
to that private file. Never commit the resolved file.

Verify the strict signature, hardened runtime, absence of debugger access,
exact group and app identity, certificate, device and profile expiry before
use. Keep signing assets, private logs, binaries, identities and stores on
the Mac. Signing or rebuilding never authorizes enrollment or recovery.
