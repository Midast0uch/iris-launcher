# HEKAU v3.12 · Wave 0 · T0.2.7b · Retrospective owner receipts

Recovery remains held. CT-47 remains open. Do not repeat the single-use experiment.

Both public receipts refer to the exact [Mac report](../mac-checkpoint-lab-v3.12.md)
at Home revision `df44d3d824692f031207b7f078058032f2407de2`.
SHA-256 of the Git blob content was
`26e419d3178ebcfb6fdb8046046d985cbe88de3d07d84b19f3fcdbdde8520032`.
It matched the retained report byte for byte.

| Receipt | Steps | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| [Generation 1](generation-1.hkco1) | 02,03,05 | 230 | `4ff696c90d0e22142f7357e1080fa0e0ccbd00d9f34e86982d2c81d3f5f0e195` |
| [Generation 2](generation-2.hkco1) | 06,07,11 | 230 | `2cbcb4ed8b8f782e822266f5bb55a25dc67cbf552fc6969e65a2d043067beac3` |

Each HKCO1 file is ASCII with literal pipes and no trailing newline.
The run is the second field of the reconstructed HKC1 records. Both
shasum and OpenSSL agreed on the receipt hashes. No Windows HKCO1
fingerprints were requested before reconstruction.

All 74 selected evidence checks passed. The eleven recorded exits,
OSStatus results and matches agreed with the report. Step 02 added the
first record. Steps 03 and 05 matched generation 1. Step 06 updated it
once. Steps 07 and 11 matched generation 2. All six steps exited 0 and
all their recorded Keychain operations returned 0. Recovery stayed held.

The original fixture files were left unopened. Reconstructing the Blood
literals with their final LF produced 58 and 65 bytes respectively.
Their SHA-256 values matched the transfer manifest and both retained
fixture hash lists. The experiment was not rerun.

These unsigned receipts describe past observations. They cannot establish
owner authorization, independent time of creation, the current Keychain
state or whether a later decision existed. Matching reconstructions alone
cannot establish protection against joint rollback.
