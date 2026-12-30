# Windows child handle comparison

HEKAU v3.13 · Wave 0 · T0.2.7b · AC66 · Recovery held

The diagnostic child saw exactly the two disposable objects selected for
each launch. Both controls were inheritable in every case. With only the
three standard streams on the list, neither test handle was valid in the
diagnostic child. The unchanged [cold caller](../history_hold/main.blood)
produced the expected refusal under the same restricted list.

This is a private launcher comparison. The caller itself has no diagnostic
code. The observations do not establish which other handles or paths it
could access. The [same-user metadata result](../history_lab/README.md#file-access-and-visible-metadata)
remains open.

## Reproduce on the approved Windows x64 lab

Build only [main.blood](main.blood) and [package.blood](package.blood)
with Blood 0.0.21 at 8cbab21a. Run `blood check --all-errors` then
`blood build -o launch.exe`. The first check rejected an aliased loop
source. The tested build registers cleanup after collecting all handles.

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `79C3306779BE6C95A6944E0C40BA3E0519970F9538A3F2D825E5DEA9E2A696BB` |
| package.blood | `3DC03FCE87CB02448896101863E039546F0CD703142FA95ECBDBA48AEE8FE624` |
| launch.exe | `87FFBD576363B4EDD427123D854FB371C911367C9AFA5BB3717C01F0590D01E4` |
| Cold lab.exe | `7A00AA35CC6794A9F9723FDEB62BE61AB685A210B11E5C40643725C9E4BFE626` |

1. Use a new directory per invocation under the fixed ct54history lab
   root ending in hk-permission. Place the two verified executables there.
   Use the six synthetic client inputs from the allowed recorded fixture,
   no owner order, an empty input file named `input`, a file named `marker`
   containing the ASCII word `disposable` and an empty directory named
   `container`. Keep the two child output paths absent.
2. Run launch.exe with one mode below. Capture parent stdout, stderr and
   exit separately. The launcher creates child.out and child.err exclusively.
   It passes those and input in a Windows
   [handle list](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-updateprocthreadattribute).
   The first four modes run a diagnostic copy of the launcher. Only the
   caller case starts lab.exe with the single argument `read`.
3. Compare the expected physical objects using the
   [volume serial number and file index](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/ns-fileapi-by_handle_file_information)
   and check file versus directory. A handle number by itself is ambiguous.
   Only an invalid handle counts as absent. A mismatch, unexpected error,
   missing result or timeout earns no credit. Compare the input hashes again.

| Mode | Diagnostic expectation | Three actual launcher exits |
| --- | --- | --- |
| both | Both objects | 43, 43, 43 |
| file | Marker only | 41, 41, 41 |
| directory | Directory only | 42, 42, 42 |
| none | Neither object | 40, 40, 40 |
| caller | Fixed refusal, no diagnostic | 33, 33, 33 |

All 15 launches returned the child's expected status. Both launcher
streams and child stdout were empty in each case. Diagnostic stderr was
empty. The three caller stderr captures matched the original fixed hold
message byte for byte. All inputs remained unchanged. The launcher
returns status only. The external comparison checked the captured bytes.
Exit 33 alone cannot confirm delivery of the hold message.

## Timeout control

In two additional isolated directories, use a separate disposable Blood
delay program in the child slot. It sleeps for 14 seconds and returns
33 without output. It has no history role. Observe the exact child
process independently before the 10-second launcher limit. Check whether
it remains alive when the parent exits, then collect its actual exit.

The earlier launcher returned 66 with the child still running. The child
later exited 33. The final launcher stops only the child it created and
waits up to two more seconds. It returned 66 with the child already
stopped at 68. A failure to confirm termination returns 69 and requires
separate cleanup verification. That branch was not induced.

All 15 ordinary comparisons were repeated on the final build.
The final inventory rehashed 243 files including the timeout comparisons.
The initial 225-file comparison stays separate.

The harness used the ordinary test identity and no profile operations.
It supplied the two expected identifiers only to the diagnostic child.
The named fixtures and executables share a test directory. No deployed
identity, filesystem exclusion, protected store, IPC service, timing
equivalence or independent permission was tested. No recovery credit.
