# HEKAU · Apple Silicon terminal reader

v3.13 · Wave 0 · T0.2.7b · Private owner transfer only · Recovery held

This disposable reader checks whether Apple Security can verify the
synthetic signatures from the Windows terminal experiment. It checks
historical evidence only. The copied public verification blobs are test
inputs. They do not establish enrollment, latest state, writer exclusion
or device-independent custody. No send, enrollment or recovery operation
is permitted. No Keychain, Stage E, persona keys or Vault are needed.

## Preparation

Use the separate HEKAU-Mac-Terminal-01.zip supplied privately by the
owner. Verify its byte size and SHA-256 against the private Windows
message before extraction. A mismatch stops the trial. Review the ZIP
names, types and sizes first. Require only the 32 regular arm64 object
files, five Blood source files under source, this README, SHA256SUMS
and the fixed cases below. Reject absolute paths, duplicate names,
links, unexpected files and parent components. Use a fresh local folder.

From the extracted root check `shasum -a 256 -c SHA256SUMS` and compare
the full inventory. Keep the verified extraction unchanged. Review the
five Blood files, including the public verification adapter and the
read-only file flags. Use `file arm64/*.o` to check each object.
The package requires Apple Silicon, macOS 15 or newer and the existing
Apple command line tools. Stop if the prerequisites are missing.
No downloads, account login or signing identity are requested.

## Run from a fresh private working copy

Make a separate private work directory with an absolute path and no
links or inherited ACL. Copy the cases there as ordinary files. Verify
each copy against the corresponding original. Each case directory must
be owned by the current user, mode 0700. Files must be single-link,
owned by that user, mode 0600. Set these permissions only on new copies.
If the metadata check fails, preserve the failure. Never weaken the check.

From the verified extraction root set WORK to the fresh work directory.
Check that the target executable does not exist, then link once.

```sh
test -n "$WORK" && test -d "$WORK" && test ! -e "$WORK/TerminalRead" &&
xcrun clang -arch arm64 -mmacosx-version-min=15.0 arm64/*.o -framework Security -framework CoreFoundation -o "$WORK/TerminalRead"
otool -L "$WORK/TerminalRead"
```

Inspect the dependencies. Require only the expected Apple system libraries
and frameworks. Launch one new process per case from its copied case
directory, with no arguments. For example, with the accepted case copied
to `$WORK/cases/accepted`, use the following in a shell without errexit.
Keep all logs outside the case. Choose fresh names on any rerun.

```sh
( cd "$WORK/cases/accepted" && "$WORK/TerminalRead" ) >"$WORK/accepted.out" 2>"$WORK/accepted.err"
rc=$?
printf '%s\n' "$rc"
```

| Case directory | Expected exit | Interpretation |
| --- | ---: | --- |
| accepted | 46 | Signature and accepted record agree |
| closed | 47 | Signature and closed record agree |
| interrupted-accepted | 41 | Only a pending proof survived |
| interrupted-closed | 41 | Only a pending proof survived |
| absent-proof | 42 | Missing proof leaves the outcome unresolved |
| other-signer | 43 | Different issuer. Refuse |
| earlier-order | 44 | Valid result disagrees with earlier order |
| opposite-order | 44 | Valid result disagrees with opposite order |
| restored-pending | 41 | No evidence for a terminal outcome |

All exits are diagnostic. Zero is never the success code. Expect empty
stdout and a recovery hold on stderr. The reader checks the fixed
pending signature before a terminal signature. It does not derive
acceptance from the order alone. The absence case intentionally has
no proof file. In a pending-only case the program does not decide what
subsequently happened. Directory or public blob errors return 20 or 25.

Record all actual exits, output lengths, the hold, linked executable
digest and whether each original and copied input stayed byte-identical.
Verify the full original manifest again. Share only a sanitized outcome
summary through the private owner session. Do not post trial values,
files or device details to the public issue. Keep the original witness,
its stores and credentials untouched. Remain at 7b.
