# HEKAU · Physical order comparison

v3.13 · Wave 0 · T0.2.7b · Disposable copies only · Recovery held

The Mac retains one acceptance while Windows restores its own three
client records. The only effect is the Mac file append. This trial has
no real delivery, credential operation, Keychain, provisioning, network
service or recovery operation. Keep the original witness, Vault and all
previous trials untouched. Keep the entire exchange private.

## Preparation

Verify the owner-supplied byte count and SHA-256 of HEKAU-Mac-Order-01-verified.zip
before extraction. Inspect the entry list first. Require 42 distinct
regular files. Reject absolute paths, parent components, links, duplicate
names or unexpected files. Extract to a fresh private local directory.
From that directory run `shasum -a 256 -c SHA256SUMS`. Require 41 passes.
Review this document and all four Blood files. Inspect all 33 objects
with `file arm64/*.o`. Require arm64 Mach-O objects. Retain the three
reference files unchanged. Stop on any discrepancy.

Use Apple Silicon, macOS 15 or newer and the existing command line tools.
Use umask 077. Use separate, new physical directories outside Git,
project trees and cloud sync. Check ownership, mode 0700 for directories,
0600 for trial data, one link per file and no extended ACLs, symlinks or
redirection. Never weaken host checks. Set PKG to the verified extraction
root and BIN and LOG to new private directories. Link to a new path.

```sh
test -d "$BIN" && test ! -e "$BIN/Order" &&
  xcrun clang -arch arm64 -mmacosx-version-min=15.0 "$PKG"/arm64/*.o -o "$BIN/Order"
```

Record the link exit, executable SHA-256 and dependencies. Require the
Apple system runtime only. Prepare LIVE, PENDING, OLD and MISSING as
four separate private directories. In each place a new regular copy of
reference/origin.bin named origin.hk-lab. In each except MISSING also
place a separate regular copy of origin.bin named order.hk-lab. Compare
each copy byte for byte and record its file identity. Never install the
pending or accepted reference as a live record. The program checks only
the shape of the origin. Verify its exact bytes externally at each step.

Run each command in its designated working directory as a fresh process,
for example `"$BIN/Order" read-east`. Save both streams to unique files
under LOG and capture the actual exit immediately. Expect empty stdout
and a recovery hold on stderr. Check file identities, origin and order
bytes against the indicated reference after every operation. Stop on any
discrepancy and retain all evidence. These are expected results until run.

## Phase A · Stop after the last row

| Directory | Argument | Exit | Expected order |
| --- | --- | ---: | --- |
| MISSING | read-east | 42 | Absent |
| LIVE | read-east | 41 | origin.bin |
| PENDING | stop-east | 86 | pending.bin |
| PENDING | read-east | 27 | pending.bin |
| PENDING | submit-east | 27 | pending.bin |
| PENDING | read-west | 27 | pending.bin |
| LIVE | lost-east | 87 | accepted.bin |
| LIVE | read-east | 46 | accepted.bin |

Preserve the exact live file. Report the actual exits, byte counts,
SHA-256 comparisons, hold and integrity checks through the owner session.
Wait for Windows to confirm its restore before Phase B. No extra retries.

## Phase B · Only after Windows confirms its restore

Recheck the manifest, executable hash, original identities and all bytes.
Confirm LIVE still matches accepted.bin before the submission. Use OLD
only for the single read. No file may change in this phase.

| Directory | Argument | Exit | Expected order |
| --- | --- | ---: | --- |
| LIVE | read-east | 46 | accepted.bin |
| LIVE | submit-east | 15 | accepted.bin |
| LIVE | read-west | 45 | accepted.bin |
| OLD | read-east | 41 | origin.bin |
| LIVE | read-east | 46 | accepted.bin |

Exit 16 would indicate another acceptance. Stop immediately on any
unexpected result. Recheck the package and all retained evidence.
Report privately. Never publish trial inputs or outputs to GitHub.

This is a fixed request under manual coordination. A separate machine
can still restore an old file. This comparison cannot establish verified
enrollment, authenticated freshness, complete writer exclusion, hardware
rollback resistance or safe recovery.
