# Windows CT-50 · compare retained and responding decisions

**2026-12-28 · 7b remains blocked.** The Windows observer detected either
side returning to an older signed decision without an operator naming the
expected generation. Restoring both sides together produced a genuine
match on old history. Even a match leaves recovery on hold.

## What the result means

The new `witness.exe audit retained` mode in the [Blood
fixture](../witness/main.blood) takes no generation argument. It opens
the observer's own public pin and signed ledger, checks each reservation
and final decision, and holds the ledger open while a fresh child answers
a random challenge. Both sides use the same bounded TRS50V02 reader and
Windows CNG. The retained mode never selects the historical `old` route.
It cannot enroll a witness, append a record or finish a reservation.

These two generations have fixed commitments. Each binds the entire
synthetic operation sequence. The fixture stages the observer's public
copies separately from the responder. No trusted enrollment or independent
update path was exercised. Only the responder uses a disposable software
key under current-user DPAPI. Neither Vault key participated. No Home or
Voice service, MLS runtime, network, hardware provisioning or reboot was
required.

## Older build and the same restored files

Use a new restricted directory below `D:/IRIS/Torus-W0/w312` with the
[repeat trial](ct50-windows-repeat.md) prefix. Keep all previous controls.
In this run the directory was `ct50-repeat-retained-e8414d`, accessible
to the current user and SYSTEM. The `baseline` folder used the earlier
binary to enroll, reserve and complete generation 1, reserve generation 2,
then stop after flushing its final decision (85). A retry returned 42.
Preserve copies of each ledger before advancing. Stage generation 2 and
the public pin as `observer/ledger.bin` and `observer/public.bin`.

Restore only the responder's ledger to completed generation 1. The old
`audit one` authenticated 1 and returned 0. The same records gave 59
under `audit two`. The operator supplied the distinction. The old build
had no retained check (3). Archive its executable and run the new binary
on the very same files. Change only the indicated ledger copies between
cases. Launch a new process for each read.

| Retained decision | Responder | Observed result |
| --- | --- | --- |
| 2 | 1 | 59 twice, signed conflict |
| 1 | 1 after both rewound | 58, local agreement only |
| 1 | 2 | 59, signed conflict |
| 2 | 2 | 58 twice, local agreement only |
| 2 | Reservation for 2 | 52, child refused to answer. Direct read returned 63 |
| Reservation for 1 or 2 | 2 | 63 before challenge |
| 2 after restoration | 2 | 58, still held |

Missing observer pin and missing ledger returned 50 and 32 respectively.
A wrong-sized ledger returned 34. Another test store's signed ledger
under the retained pin returned 38. Substituting the other store's ledger
and pin together returned 57 when the responder's signature failed to
verify. Restoring the original files returned 58 each time. Extra generation
arguments returned 1. File names and SHA-256 hashes matched before and
after each read. No read produced a decision.

## Repeat after changing the shared ledger reader

Both fresh stores completed generation 1. In each eight-process race,
A requested `reserve2 beta-B` and S requested `reserve2 substitute`.
The times measure the interval when all eight processes were alive.

| Launch order | Worker exits in launch order | Overlap |
| --- | --- | ---: |
| SAASASSA | 41, 32, 12, 41, 32, 32, 32, 32 | 47 ms |
| ASSASAAS | 12, 32, 32, 32, 41, 32, 11, 32 | 55 ms |

Each 296-byte ledger contained one new reservation (12). Lock refusals
(32) gave no verdict. All eight A retries returned 11 and all eight S
retries returned 41. In both stores the interrupted completion returned
85, the identical retry returned 42 and substitution returned 41.
Historical checks two, stale, unknown, joint and one returned 0, 59,
58, 58 and 59. Unsupported sign, decrypt and grant requests returned 2.
Holding an exclusive handle on the responder ledger gave 52 for both
audits and 32 for a write request. After release the retained check gave
58 and the historical generation-two control gave 0. No file changed.

Separate incomplete stores with an existing empty ledger, sealed file
or public pin stopped enrollment with 21, 22 or 23. In every case retry
returned 21 and reservation returned 33 without changing files. These
are partial file controls. They do not test a power loss during enrollment.

## Revisions and limits

Blood 0.0.21 revision 8cbab21a on Windows x64. Both staged Blood files
matched Home. `blood check --all-errors` and `blood build -o witness.exe`
passed in the separate build directory.

| Artifact | SHA-256 |
| --- | --- |
| Earlier witness.exe | `6B53713A9C9A3FB67EA9130C14DD23A17122F896E2F1DC2BE9355D62314E885E` |
| main.blood | `6E0C2A8B233EB2735FB6D14A40CFABE78756A07DB5270CE998D5D640DF0A88D6` |
| package.blood | `10F85B8BFE1159218B7879B0D528C66289927D9451151BD059483CB5577C0D06` |
| Current witness.exe | `7B49EC1E424FC62D35DE54EC2D17519979BD95ED1805F27269449C547FDA08D6` |
| Baseline decision 1 | `4EE6DD7BEE13E5662A40128192B39CFBBA0B5D4A595FBA2A64988E10F268D70C` |
| Baseline reservation 2 | `49F6698C502D01F952A684E69320BE0541C89CC2978074D7117002C786D1A4FF` |
| Baseline decision 2 | `96E87A6994E9AB92B7665059F3B7D7D939F2155FE92AA613038E256788861D59` |
| SAASASSA decision 2 | `D3997F57D470F833FA7A4C8B657D5B2B7441FB84F2C5025A30C27E5062839237` |
| ASSASAAS decision 2 | `6C3D5F03D83FE9EC2FE8E64EF3775C551DF05DEE20489883A946FAD09DC002D8` |

Keep [CT-47 through CT-52](../../tasks.md#L283-L331) open. A second
Windows folder can rewind with its host. A separate, enrolled device
must demonstrate continuity beyond that restore. Current Vault approval,
authorized recovery of the exact candidate and verification of each
actual effect remain separate requirements.
