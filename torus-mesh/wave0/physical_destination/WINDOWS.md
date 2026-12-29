# Windows preflight · HEKAU physical destination

v3.12 · Wave 0 · T0.2.7b · CT-47 remains open. Recovery held.

The [Mac procedure](README.md) and its transfer package are frozen.
The Windows checks below establish preparation only. They do not show
that either Mac program has linked or executed.

## Frozen inputs

Home base `99f62558df6e320efa49f62a9af8552a6a99b79e`. Local evidence
set `hekau-physical-01`. No prior experimental store or keys were used.
The new run label `run02-arm64` differs from the earlier single-PC fixture.

| Item | Value |
| --- | --- |
| Package | HEKAU-Mac-Destination-01.zip |
| Length | 499420 bytes |
| SHA-256 | `6c563a800c4ded62c2336ef156c41689194b0d793248c5a4ae884a4c0e1c00fe` |
| SHA256SUMS digest | `7cc54e4c9a704dd4a580aa1ed58f554c08842556bfa39c874bad369da9fc537d` |
| Windows observer SHA-256 | `5076c74fe4f5fd0ad70950904ca427233c4bd26197bb11c18d22cf3e83cefa09` |
| Preflight inventory SHA-256 | `90d74acca3df9bee2bfc817e1a534513784dc3d0731964bf164226dfbc72e07e` |

Blood 0.0.21 and Clang 23.1.7. The initial Blood check rejected the
unsupported --target option. Build 2 ran blood check for each role and
selected the target at IR generation. All three checks passed. Each Mac
role produced 32 LLVM modules targeting aarch64-apple-darwin. All 64
objects passed the Mach-O arm64 header check. Mac linking remains separate.

The archive contains 75 distinct files including SHA256SUMS. Windows
reopened the archive, compared all extracted files with the input set,
rechecked the 74 listed entries and compared the ZIP digest with CertUtil.
The local preflight inventory covers 60 Windows evidence and package files.
Keep returned data out of the original transfer and retained directories.

## Windows controls

The Windows observer generated the pending input, lookup and initial
correlation value with exits 10, 11 and 12. The eight synthetic checks
used a separate fixed test value. Exact no-record and recorded replies
returned 40 and 41. Wrong correlation, changed output and trailing bytes
returned 32. Missing answer, missing pending input and missing correlation
returned 30, 21 and 23 respectively. No control used the actual Mac answer.

## Decision boundary

Before issuing later requests, verify the Mac's private baseline answer
against the Windows-retained before.txt and pending.bin. Require exit 40
and independently check the Mac's actual exits 10, 0 and 87, file identity,
35-byte and 129-byte digests and preservation of the earlier file prefix.
Stop on any discrepancy. Do not repeat a write to resolve uncertainty.

Only then generate four distinct values for AFTER1, AFTER2, OLDREAD and
CURRENT using new Windows observer processes. Preserve their label mapping
locally. Keep values and answers outside Git, the public issue and the
spec. Cold verification uses only the original pending file, the value
issued by Windows for that label and the exact answer from the Mac.
Expected exits are 41, 41, 40 and 41. A repeat of an identical response
under its original value can match. This public control has no authenticated
origin, persistent replay protection, grant or release path. A matching
response alone proves neither device independence nor current authority.
