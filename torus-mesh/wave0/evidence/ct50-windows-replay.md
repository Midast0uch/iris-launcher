# Windows CT-50 · reuse of an earlier reply

**2026-12-28 · Wave 0, 7b remains blocked.** A genuine reply passed
its original challenge. The same reply failed a different random
challenge in all five eligible trials. Rewinding both copies to
generation 1 gave the same result. A fresh reply can describe old
history. Independent continuity remains unproved.

## Read-only control

Run `witness.exe audit replay` on the synthetic [retained
fixture](ct50-windows-continuity.md). The [Blood observer](../witness/main.blood)
verifies its retained public ledger. A child reads the responder ledger
and answers a 16-byte Windows CNG challenge. The observer checks that
answer against its own public pin and requires the generations to match.
It draws a second challenge, checks that it differs and submits the same
64 signature bytes to the same verifier in memory. No second response
is requested. No caller can supply a reply or challenge to this mode.

Exit 67 requires an authenticated first response and Windows CNG
`STATUS_INVALID_SIGNATURE` for both allowed generations on the second
challenge. The printed authenticated generation describes only the
first response. Other provider errors (68), repeated challenge (69)
and unexpected acceptance (70) remain separate failures. Those three
paths were not induced. Every retained and replay result held recovery.

## Reproduction

Windows x64, Blood 0.0.21 revision 8cbab21a. Under
`D:/IRIS/Torus-W0/w312/ct50-repeat-retained-e8414d` the earlier
binary returned 3 for replay and 58 for retained in both completed
stores. SHA-256 verified copies of the Home sources in the new
`replay/build` directory passed `blood check --all-errors` and
`blood build -o witness.exe`. Each new test directory under `replay`
received a verified copy of that executable, the responder's existing
synthetic sealed file, public pin, earlier snapshot and selected ledger,
plus the observer's own public pin and selected ledger. No enrollment
or new credentials were needed.

| Artifact | SHA-256 |
| --- | --- |
| Earlier witness.exe | `7B49EC1E424FC62D35DE54EC2D17519979BD95ED1805F27269449C547FDA08D6` |
| main.blood | `B01D75960EFB2D723DEA32CEE0A9C5E6C71A1AB5780D3AF1FDA2B435B431C48B` |
| package.blood | `10F85B8BFE1159218B7879B0D528C66289927D9451151BD059483CB5577C0D06` |
| New witness.exe | `CFC74F3C9859CDF0A0A917C90A7FA24BF6C5AE70E97917106371BB3FB9E13D2D` |

## Observations

Cells give exit code and elapsed milliseconds including process launch.
Each call ran in a fresh process. The first two rows used each store's
own files twice. Other rows used ASSASAAS with the indicated changes.

| Observer and responder | audit retained | audit replay |
| --- | --- | --- |
| ASSASAAS, both 2 | 58 / 57, 58 / 372 | 67 / 124, 67 / 177 |
| SAASASSA, both 2 | 58 / 60, 58 / 102 | 67 / 81, 67 / 97 |
| Both 1 using observer/older.bin and earlier.bin | 58 / 167 | 67 / 130 |
| Observer 2, responder 1 | 59 / 130 | 59 / 120 |
| Observer 1, responder 2 | 59 / 169 | 59 / 85 |
| Observer 2, responder reserved2.bin | 52 / 470 | 52 / 322 |
| Observer reserved2.bin, responder 2 | 63 / 155 | 63 / 245 |
| SAASASSA observer, ASSASAAS responder, both 2 | 57 / 138 | 57 / 62 |

Both completed stores also returned 59, 0, 58, 59 and 58 for the
historical audits one, two, unknown, stale and joint. Authenticated
generations were 2, 2, 2, 1 and 1. An extra replay argument returned
1 and `sign arbitrary` returned 2 in each store.

File names and SHA-256 values stayed identical around each audit and
the argument checks. Both original store trees still matched their
initial snapshots. No Vault key, network, hardware or independent
device participated. D85 and D94 still require continuity outside the
restored PC and independent restart evidence. No release is authorized.
