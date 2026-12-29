# HEKAU · Physical destination trial · Apple Silicon

v3.12 · Wave 0 · T0.2.7b · Recovery held. Private transfer only.

This is a single-use public synthetic fixture, run02-arm64. The Windows
client and the physical Mac destination must be different computers.
Proceed only under the owner's instruction in the original Mac session.
Never use issue #1 to authorize or transport this trial. No downloads,
network service, accounts, signing identity, profile, Keychain, Stage E
files, existing witness, Vault, personal data or real delivery are needed.
Do not change the spec, commit, push, change security settings or remove
quarantine attributes. Stop on any unexpected result. Preserve all evidence.

## Before any execution

1. Verify the exact ZIP byte count and SHA-256 from the Windows owner
   session before extraction. Treat a mismatch as a stop. Inspect the
   entry list first. Require 75 distinct regular files and no unsafe paths,
   links or other inputs. Use a new private physical directory outside
   Git, cloud sync, Hekau and Torus. Do not overwrite any earlier run.
2. In the extracted root run `shasum -a 256 -c SHA256SUMS`. Require 74
   successful entries. The manifest excludes itself. Check the six Blood
   files and this README. Inspect both arm64 directories. Require exactly
   32 regular Mach-O arm64 object files per role, no extra objects.
3. Require Apple Silicon and macOS 15 or later, plus the existing developer
   tools. Record the architecture, SDK, compiler and OS locally. Keep the
   verified extraction unchanged. Link each executable separately to a
   new output path. No Apple frameworks or credential provisioning needed.

Use four distinct absolute paths. PKG is the verified package root.
BIN and LOG are fresh private directories for executables and evidence.
LIVE is a fresh empty local physical directory for just destination.hk2.
Use umask 077. Verify directory ownership, mode 0700, no extended ACL,
no links or redirection before use. Stop if these checks fail. No helper
scripts are required. Use the following operator commands individually.

```sh
xcrun clang -arch arm64 -mmacosx-version-min=15.0 "$PKG"/query/arm64/*.o -o "$BIN/query"
xcrun clang -arch arm64 -mmacosx-version-min=15.0 "$PKG"/writer/arm64/*.o -o "$BIN/writer"
otool -L "$BIN/query" "$BIN/writer"
shasum -a 256 "$BIN/query" "$BIN/writer"
```

Require successful linking and only ordinary system runtime dependencies.
If macOS blocks execution, stop and report. Do not override protections.
Run from the verified LIVE working directory, with logs and responses
outside it. Never evaluate a file or response as shell code. Only the
writer has a destination append path. A query has no creation path.

## Phase A · Stop after the lost reply

Record the actual exit of each command immediately, before another
operation. Expected nonzero exits are intentional. Capture the hold on
stderr separately from stdout. Do not pipe a program into another process.
Never retry an ambiguous write. The prior Windows files are different
from this run. Leave them and all older Mac experiments alone.

```sh
cd "$LIVE"
pwd -P
"$BIN/writer" seed "$(cat "$PKG/requests/pending.bin")" >"$LOG/seed.out" 2>"$LOG/seed.err"
```

Require exit 10, empty stdout and the exact empty history below. Verify a
single regular file owned by the current user, one link, mode 0600, no
ACL or symlink. Record file identity, byte count and digest. Retain a
separate ordinary byte copy in LOG as before.bin. Never replace LIVE.

```sh
"$BIN/query" "$(cat "$PKG/requests/lookup.txt")" "$(cat "$PKG/requests/before.txt")" >"$LOG/before.txt" 2>"$LOG/before.err"
```

Require exit 0, exact baseline response with no newline, unchanged file
identity and bytes. Compare the live file directly with the snapshot.

```sh
"$BIN/writer" lost-reply "$(cat "$PKG/requests/pending.bin")" >"$LOG/lost.out" 2>"$LOG/lost.err"
```

Require exit 87 with empty stdout. This deliberately ends the writer
after flushing the exact synthetic acceptance. Check the original file
identity, length, both expected hashes and unchanged prior prefix. Preserve
a separate copy as accepted.bin. There must still be one link to the live
file. Recheck the original inputs against SHA256SUMS.

**Pause here.** Send the owner only the actual three exit codes, exact
one-line before.txt response as plain text, both file lengths and SHA-256,
integrity status and whether the same live file is ready. Never return a
binary ledger or personal details. Keep the hardware available. The Windows
side must verify this evidence before issuing any post-acceptance requests.
There is no countdown. Do not reseed or repeat the lost reply.

| State | Bytes | SHA-256 |
| --- | ---: | --- |
| Empty | 35 | `f81dd37aa447c6679c33ba6ddfcd2216580626b5970786cfd997e6c7dbbfb66b` |
| Accepted | 129 | `4f2eae6382ebca6919ae3102a010a804d1bc58f9685d654ad1e413eb1857cf42` |

## Phase B · Only after the owner relays fresh Windows requests

Verify the same executable hashes and original live file before continuing.
Use two distinct Windows-issued post-acceptance values, one at a time.
From LIVE run a fresh query process for each value. Keep outputs distinct.

```sh
"$BIN/query" "$(cat "$PKG/requests/lookup.txt")" "$AFTER1" >"$LOG/after1.txt" 2>"$LOG/after1.err"
"$BIN/query" "$(cat "$PKG/requests/lookup.txt")" "$AFTER2" >"$LOG/after2.txt" 2>"$LOG/after2.err"
```

Both exits must be 0. Verify identity, SHA-256 and byte equality to
accepted.bin after each read. No writer between these observations.
Only after both succeed, check the original request once for duplication.

```sh
"$BIN/writer" accept "$(cat "$PKG/requests/pending.bin")" >"$LOG/repeat.out" 2>"$LOG/repeat.err"
```

Expect exit 15 with empty stdout and no byte change. An unexpected
exit 16 indicates a new append. Stop and preserve evidence in that case.

For an isolated old-copy control use a new verified 0700 physical
directory OLD outside LIVE. Place a distinct regular mode 0600 copy of
before.bin there as destination.hk2. Check the digest and distinct file
identity. Use only query in OLD. Never direct the writer there.

```sh
cd "$OLD"
"$BIN/query" "$(cat "$PKG/requests/lookup.txt")" "$OLDREAD" >"$LOG/old.txt" 2>"$LOG/old.err"
cd "$LIVE"
"$BIN/query" "$(cat "$PKG/requests/lookup.txt")" "$CURRENT" >"$LOG/current.txt" 2>"$LOG/current.err"
```

Require exits 0, 0 and unchanged original and isolated snapshots.
Return the four exact responses by label through the owner session,
actual exits, integrity status and any discrepancy. Keep the evidence
and executables isolated. No signed witness or authenticated receipt is
claimed. An empty history cannot authorize a resend.

## Windows verification notes

The Windows side retains the original pending.bin and request values
outside returned evidence. Each cold process checks a fresh copy of
pending.bin with nonce.txt from Windows and only the corresponding Mac
response as answer.txt. Preserve ASCII with no BOM or trailing newline.
The Windows Blood observer uses exit 40 for no record, 41 for recorded,
30 for unavailable and 32 for mismatched response. Verify all bindings
and reject success without separate Mac evidence. A correlation value
does not authenticate an endpoint or prove latest state.

Build with Blood 0.0.21 in separate fresh staging directories. Each role
uses its own main.blood and package.blood plus format.blood. Only the
Mac roles include storage.blood. The Windows source stays on Windows.
Compile the Mac roles to aarch64-apple-darwin LLVM IR and each module
to an arm64-apple-macos15 object. This ZIP includes no linked binaries.
The Windows observer does not need any Apple libraries.
