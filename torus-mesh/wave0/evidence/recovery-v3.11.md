# Wave 0 · 7b · Signed recovery evidence

**CT-47 remains open.** A current record in one live Blood process
distinguished a missing decision before finalization from the same missing
decision after finalization. When the verifier also went back to the old
record, the same fresh signed statement matched again. The old record
was a reservation, so the only safe result was hold. No effect ran.
The [CT-46 journal failure](recovery-v3.10.md) remains reproducible by
the prior procedure. This probe does not patch that journal.

## Reproduce the observation

Windows x64, 2026-12-27. Blood 0.0.21 build 8cbab21a. One PC. In an
owner-and-SYSTEM directory at `D:/IRIS/Torus-W0/w311`, use clean copies
of the [prior sealed fixtures](../freshness/README.md) named current,
earlier, second, altered, stale and witness. Preserve the originals.
Compare each file by SHA-256 with the corresponding fixture. The probe
uses the exact measured inputs. New ciphertext requires a new experiment.
Stage the three [Blood sources](../continuity/) into worker, verify their
hashes and build there with `blood build -o live.exe`. Use separate
cache and temp directories. Run `live.exe exercise` in that directory.
No JVM, IRIS process, account, network, installation or hardware change.

| Item | SHA-256 |
| --- | --- |
| main.blood | `0ABAFB05C2752B71DB247F84B4BFDF8F314EA74795072F65CC4A98667A610090` |
| signed.blood | `2224EA8311F07CE177805DD64C933CDE85183CF297354C01B6C5CC656BF0C6F4` |
| package.blood | `305FED2C15C15D5BC36CA1065DB1C45E981144661F7045AFE45BF34D0906C23E` |
| live.exe | `2F354A00C48C1343B71D757F657B2084D75C1A8444E98F12FF114DCE2E10C92D` |

The [parent](../continuity/main.blood) runs eight fresh reader processes.
Each hashes sealed input without decrypting it. The child echoes a public
nonce and returns fixed commitments and file status. Only the witness
statement is signed. The child runs under the same Windows user. Its
output is a fixture measurement with no independent identity guarantee.

The [signing control](../continuity/signed.blood) uses Windows CNG
[signing](https://learn.microsoft.com/en-us/windows/win32/api/bcrypt/nf-bcrypt-bcryptsignhash)
and [verification](https://learn.microsoft.com/en-us/windows/win32/api/bcrypt/nf-bcrypt-bcryptverifysignature).
Each parent generates a disposable P-256 key and imports only its public
part for verification. It signs the SHA-256 digest of an eight-byte
version, 32 hexadecimal challenge characters, two phase and generation
characters and 64 hexadecimal record digest characters. The pinned
records commit to one synthetic operation. No persona key is involved.

## Results

Two independent invocations exited zero with the same eight observations
each. The transition after step 2 is a scripted selection of the previously
measured final record. The reader cannot trigger a write.

| Step | Local state | Retained evidence | Read result |
| --- | --- | --- | --- |
| 0 | Missing decision | Reserved | 43, hold |
| 1 | Alternate decision | Reserved | 41, refuse |
| 2 | Original decision | Reserved | 43, hold |
| 3 | Same files as step 0 | Final | 40, seek original only |
| 4 | Changed receipt | Final | 41, refuse |
| 5 | Alternate decision | Final | 41, refuse |
| 6 | Original decision | Final | 42, already recorded |
| 7 | Same files as step 0 | Final | 40, seek original only |

Each run rejected previous reader replies. An incorrect challenge failed
signature verification. Missing verifier memory returned 3, hold.
At steps 3–7 the signer also answered the current challenge against
the old reservation. That signature verified. Comparing with the retained
final record returned 3. Substituting the old reservation for the retained
record in the negative control returned 0, a match. This models joint
rewind in memory. It does not simulate a full OS restore or an older
complete generation.

## Remaining gate

Signer and verifier share the parent process. The disposable key, pinned
case data and scripted transition cannot establish enrollment, lasting
authority or continuity across parent loss. No stored candidate was
restored, no effect was authorized and no independent platform qualified.
Reject any recovery design that treats the match alone as permission.

Repeat with a previously enrolled independent owner device or qualified
hardware that retains the exact latest decision when the PC rolls back.
Use a second complete generation and a stale responsive signer. Test loss
of the witness itself. Require the exact protected candidate, current Vault
grants, one authorized writer and evidence at each effect destination
before opening CT-46 or advancing past 7b.
