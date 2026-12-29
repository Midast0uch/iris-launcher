# HEKAU · Windows to Apple Silicon terminal evidence

Wave 0 · T0.2.7b · v3.13 · Recovery held

The owner supplied the Mac results from the [read-only reader](../mac_terminal/README.md).
Windows independently rechecked the retained archive, all 64 manifest
entries and the 26 case inputs against the original Windows inventory.
Every Mac exit agreed with both Windows reader roles. Where a Windows
role ran more than once, each matching run was compared.

| Evidence presented | Windows | Mac, as reported |
| --- | ---: | ---: |
| Accepted | 46 | 46 |
| Closed | 47 | 47 |
| Interrupted after acceptance | 41 | 41 |
| Interrupted after closure | 41 | 41 |
| Absent proof | 42 | 42 |
| Different signer | 43 | 43 |
| Earlier order | 44 | 44 |
| Opposite order | 44 | 44 |
| Restored pending | 41 | 41 |

The Mac reported 65 archive files, five reviewed Blood files, 32 ARM64
objects and a successful link. Each fresh process returned empty stdout,
53 bytes on stderr and the recovery hold. The Mac reported unchanged
inputs, all 64 original manifest entries verified again and 46 retained
evidence checks. Windows has no direct access to those Mac-only records
or the linked executable. Their verification remains local to the Mac.

The original manifest contains 64 CRLF endings. The Mac checked a
separate LF copy. Windows reproduced that comparison against the ZIP
entries without changing the archive. Use LF for future Mac manifests.

Apple Security verified the Windows test signatures on the supplied
records. The interrupted cases remained unresolved despite a terminal
append. This establishes historical interoperability for these fixtures.
The archive supplied both evidence and public verification data. It
cannot establish current authority, independent custody, rollback
protection or exclusion of a former writer. No recovery gate advanced.
