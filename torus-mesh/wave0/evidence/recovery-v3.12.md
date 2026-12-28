# Wave 0 · 7b · Standalone Blood witness

**CT-50 partial, CT-46 still blocked.** A fresh process recognized the
second signed decision after the writer stopped before replying. Repeating
the request did not change the ledger. A valid signature from an older
complete ledger failed the comparison when the observer expected generation
two. No independent source of that expectation was established.

## Scope and measured inputs

2026-12-27, one Windows 10 Pro x64 build 19045 PC. Blood 0.0.21
8cbab21a. The [package](../witness/package.blood) links Windows kernel32,
bcrypt and crypt32. No Home, Voice, MLS runtime, Vault or network connection
was required. No account, chat data or persona keys participated.
The two fixed synthetic approvals are part of the executable.
There is no live caller authentication, remote transport or trusted pairing.

The [witness](../witness/main.blood) creates a disposable CNG P-256
credential and wraps the exported witness key with current-user DPAPI.
The public pin, protected key and ledger are separate files in the same
owner-and-SYSTEM directory. They share a restore boundary. Same-user
processes are not isolated from each other. The verifier path reads only
the public pin and starts a separate reader for a fresh challenge.
The reader can sign only the fixture response format. Both roles use
the same executable. Never use this lab credential in a deployment.

Stage both files from Home under a fresh lab at
`D:/IRIS/Torus-W0/w312/round2/worker`. Keep cache and temporary files
under round2. Verify hashes before running. Build with
`blood build -o witness.exe`. Preserve the current evidence. Use an
isolated disposable environment with the same layout to reproduce.
Each enrollment generates new credentials and signatures.

| Measured item | SHA-256 |
| --- | --- |
| main.blood | `FBD02A69C6D5B3690D082FE94C929CEAE787D5D5FAB141E27C1BE207B90D4999` |
| package.blood | `312464DD79A179B8226965148A202AC3E97BFA28FE7C8206B7564D68EAE89F30` |
| witness.exe | `6CE19091A8198D79CA55EA74A98A860420FA1D138516ACF1D938330C08ABEDCD` |
| Public pin | `27CD2FCB85E9850C537168481A1654220BDF713BAEAEF409AA5B1B534C142099` |
| Generation one, 200 bytes | `52711EDF41ED28D46859A86412EFEA90D22A7BF79FDF292E8926466A04592190` |
| Generation two, 392 bytes | `10329EB8C4DC22A7E9FBAF870ABD7673AE1083CF959CF1A4E51B40336A0BB347` |

## Procedure and results

Each command below is a new invocation of witness.exe. The exclusive file
handle serializes updates. Each 96-byte entry holds a SHA-256 commitment
and a CNG signature. The eight-byte version header precedes alternating
reservations and final decisions. The fixture permits two operations only.

| Operation in order | Observation |
| --- | --- |
| first alpha-A before enrollment, enroll, enroll again | 32 missing, 0 created, 21 refused |
| next beta-B, first substitute, first alpha-A | 43 skipped generation, 41 conflict, 64 missing reservation |
| reserve1 substitute, reserve1 alpha-A twice | 41 refused, 12 reserved, 11 existing reservation |
| read with a 32-character hexadecimal nonce | 63 hold. Reading did not finalize |
| first alpha-A, audit one, first alpha-A | 10 recorded, authenticated 1 with exit 0, 42 existing |
| Copy ledger.bin to earlier.bin once, then reserve2 substitute | 200-byte snapshot, 41 refused |
| Eight overlapping launches of reserve2, alternating substitutes and beta-B in order S B B S B S S B | Exit codes in launch order 41, 12, 11, 41, 11, 41, 41, 11. One reservation, three repeats, four refusals. Ledger 296 bytes |
| next substitute, read during reservation | 41 refused, 63 hold |
| interrupt beta-B | Forced self-termination 85 after FlushFileBuffers, before acknowledgment. Ledger 392 bytes |
| audit two, next beta-B, next substitute | Authenticated 2 with exit 0, 42 existing decision, 41 refused |
| audit stale | Fresh signature from earlier.bin authenticated generation 1. Expected 2, exit 59 |
| audit unknown | Authenticated 2 without an expected generation, exit 58 hold |
| audit joint | Authenticated 1 from earlier.bin. Explicit joint-restore mode returned 58 hold |
| audit one, audit two against current ledger | Authenticated 2 both times. Unexpected newer decision 59, exact match 0 |
| sign arbitrary, enroll again, read with 32 non-hex characters | 2 unsupported, 21 refused, 45 malformed |

The generation two hash was identical immediately after exit 85 and after
the retries and negative controls. A previous lab build without separate
reservation entries also recorded one final write in eight launches.
Its executable SHA-256 was
`A41C4549C8FE8CF467C1762F39E057214321FFEA495D7D668C5175CFD9D622E9`.
The two lab layouts are separate. Only round2 corresponds to current source.

## What remains unproved

The observer receives its expectation from the test plan. Joint mode
explicitly supplies the fact that both copies rolled back. It cannot
discover this unaided. A restored client that incorrectly trusts its own
generation one could still accept an old answer. The experiment exercises
a process exit, not a power loss, device replacement or physical restore.
The earlier CT-46 journal has not been changed. No message, notification
or MLS transition was released.

Keep 7b closed. Repeat with independently enrolled endpoints, one real
authorized writer, current Vault grants and a protected recoverable
candidate. Prove each effect at its actual destination. Test loss of
the observer's reference without telling it when the restore occurred.
The read-only Windows hardware investigation returned 0x800710DF from
tpmtool getdeviceinformation. No TPM provisioning or hardware qualification
took place. Keep CT-51 and CT-52 open.
