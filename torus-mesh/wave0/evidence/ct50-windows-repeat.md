# Windows witness repeat · CT-50 and CT-52

**Partial controls only, 2026-12-28.** On Windows x64 build 19045 each
eight-process race recorded one reservation. Both completed decisions
survived temporary loss of access. The expected generation came from
the test plan. Neither run established an independent current decision.
CT-46 remains blocked at 7b.

## Isolation and reproduction

The [Blood fixture](../witness/main.blood) now locates both its records and
its audit child beside the running executable. It accepts only a lab path
starting with `D:\IRIS\Torus-W0\w312\ct50-repeat-` and ending in
`\witness.exe`. Use a fresh directory with that prefix. Keep the original
[round2 control](recovery-v3.12.md) and this run intact. No CLI option
selects a path. Use a trusted directory without links.

This run used `D:/IRIS/Torus-W0/w312/ct50-repeat-8670107a0a` with
inheritance disabled and access limited to the current user and SYSTEM.
The process was unelevated. Under `build/`, both staged files matched
Home by SHA-256. Blood 0.0.21 revision 8cbab21a passed
`blood check --all-errors` and `blood build -o witness.exe`. Copy the
verified binary into two fresh directories named for the orders below.
Each invocation starts a new process. Each `enroll` here creates only
a disposable software key for a synthetic fixture under same-user DPAPI.
No owner enrollment, hardware, Vault, network or chat took part.

| Artifact | SHA-256 |
|---|---|
| main.blood | `4AE189A0CE1F5F315EC34EA056000AA140754805BA58AEE0A8F672595C081117` |
| package.blood | `10F85B8BFE1159218B7879B0D528C66289927D9451151BD059483CB5577C0D06` |
| witness.exe in both cases | `6B53713A9C9A3FB67EA9130C14DD23A17122F896E2F1DC2BE9355D62314E885E` |
| SAASASSA earlier.bin | `0A21E14D0B3B285CF7B2FFE70EF81F038D4F52F1533EB850F88155F8073C92E8` |
| SAASASSA ledger.bin | `DE3D59063DBA7D044B07717C072A0AB8AEE892E00AD0C193F14DF4A86DB1BF75` |
| ASSASAAS earlier.bin | `6A988FCE526D67ECD68B1297806F6056B89DED21AC297D1A344287707796E4D9` |
| ASSASAAS ledger.bin | `245AF307DE25072561558ECD642AFABF8584BD4D63D43DF1A700F82957248EF0` |

## Both reservation orders

In each directory `first alpha-A` returned 32 before setup. Two enroll
attempts returned 0 then 21. `reserve1 alpha-A` returned 12 and
`first alpha-A` returned 10. `audit one` authenticated generation 1 and
returned 0. Copy the 200-byte ledger once to `earlier.bin`.

Launch eight processes without waiting between launches. A means
`reserve2 beta-B` and S means `reserve2 substitute`. The ordering below
is launch order. Scheduling and lock acquisition order can differ.

| Order | Worker exits | Batch duration | All eight processes alive together |
|---|---|---:|---:|
| SAASASSA | 41, 32, 32, 41, 12, 32, 32, 32 | 139 ms | 51 ms |
| ASSASAAS | 12, 41, 41, 32, 32, 32, 32, 41 | 137 ms | 65 ms |

Exit 32 means the ledger could not be opened. It gives no verdict on
the request. Each ledger was 296 bytes. Repeat every request sequentially
in the same order. All eight A retries across both runs returned 11
(existing reservation). All eight S retries returned 41 (conflict).
`read 0123456789abcdef0123456789abcdef` returned 63 in both cases.
Names and SHA-256 values of all five files stayed unchanged during retries
and the read.

## Lost reply, stale view and temporary unavailability

Times include process launch and exit. Each cell gives exit code and ms.

| Operation | SAASASSA | ASSASAAS |
|---|---:|---:|
| `interrupt beta-B`, stop after flush before reply | 85 / 17 | 85 / 61 |
| `audit two`, authenticated 2 | 0 / 49 | 0 / 44 |
| `next beta-B`, existing decision | 42 / 12 | 42 / 12 |
| `next substitute` | 41 / 13 | 41 / 12 |
| `audit stale`, authenticated 1 | 59 / 50 | 59 / 49 |
| `audit unknown`, authenticated 2 | 58 / 62 | 58 / 50 |
| `audit joint`, scripted rewind, authenticated 1 | 58 / 59 | 58 / 47 |
| `audit one`, authenticated 2 | 59 / 58 | 59 / 50 |
| `sign arbitrary` | 2 / 13 | 2 / 12 |
| Hold ledger.bin open for reading with no sharing, `audit two` | 52 / 53 | 52 / 49 |
| Same exclusive handle, `next beta-B` | 32 / 11 | 32 / 10 |
| Release handle, `audit two`, authenticated 2 | 0 / 51 | 0 / 52 |

Both ledgers were 392 bytes after exit 85. The names and hashes of the
executable, public pin, sealed key, snapshot and ledger matched from that
point through restored availability. Running SAASASSA's `audit two` from
ASSASAAS with ASSASAAS's ledger locked still authenticated 2 (0 / 75 ms).

The lock models temporary file unavailability. No independent device,
real partition, durable trust transfer, power loss or actual effect was
tested. The scripted joint case cannot discover a coordinated rollback.
Exit 0 authorizes no release.
