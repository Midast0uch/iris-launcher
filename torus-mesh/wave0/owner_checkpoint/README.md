# HEKAU · Owner checkpoint comparison

v3.12 · Wave 0 · T0.2.7b · **Recovery held. CT-47 remains open.**

A separate copy of a receipt fingerprint can flag a disagreement even
when the two supplied files agree. If the owner also presents an old
fingerprint, all three can agree on an old decision. This Windows
experiment varied the supplied fingerprint. Both local copies are on D:.
Independent custody and the Mac reconstruction are still pending.

## What was measured

Blood read only the public synthetic HKC1 records and the
[Mac report](../evidence/mac-checkpoint-lab-v3.12.md#observations) at Home
commit `df44d3d824692f031207b7f078058032f2407de2`. It used Windows CNG
for SHA-256. No network, signing, Keychain access, Vault access, Stage E
operation or release command exists in the trial.

The experiment reconstructed two retrospective receipts from one report.
Each identifies a successful write and two checks in fresh processes.
Both were constructed **after** the original trial. The first is a
historical control. Neither was issued during the original writes.
The report hash binds the reviewed evidence. The program does not parse
prose or verify the Mac observations. Anyone with the public inputs can
reproduce these bytes. The earlier Windows hash of the second fixture
alone carries no observation history.

Each receipt has 230 ASCII bytes. Use literal pipes, lowercase hashes,
no BOM, spaces or terminal newline. Hash the complete fixture including
its original line ending and the exact Git blob of the report.

```text
HKCO1|<run>|lab|<generation>|final|<fixture SHA-256>|<Home commit>|<report SHA-256>|<steps>
```

The run is the second field in the original HKC1 fixture.
Generation 1 uses steps `02,03,05`. Generation 2 uses `06,07,11`.
The changed generation 2 file is only a comparison input. The Mac
reported a refusal for it at step 9.

## Reproduction on Windows

Use a fresh lab outside both repositories. Copy only main.blood and
package.blood to a build directory. Run `blood check --all-errors` and
`blood build -o owner.exe` there. Use a fresh physical directory for
each invocation and keep the original inputs unchanged.

1. Copy the exact report as `mac-checkpoint-lab-v3.12.md` and the chosen
   [fixture](../mac_checkpoint/fixtures/) as `application.record`.
2. Run `owner.exe capture`. Preserve stdout as binary `owner.receipt`,
   stderr separately and the actual process exit. Accept output only after
   exit 0. Use byte-preserving redirection, as in PowerShell 7.6.9.
3. Retain the receipt separately. Before varying the inputs, freeze the
   expected receipt SHA-256. Never derive the owner reference from the
   candidate during comparison. The malformed controls deliberately supply
   their own matching hashes to exercise the format checks.
4. In a fresh directory place the chosen report, file and receipt. Run
   `owner.exe compare <owner SHA-256>` with the lowercase external value.
   Save the output and actual exit. No result permits recovery.

## Recorded Windows results

The first build transposed two report digest characters and stopped at
exit 20 without emitting a receipt. Its output remains in `observations`.
The Git blob and working copy independently agreed. After correction,
Blood 0.0.21 build 2 passed check and build. All four capture cases and
17 comparisons reported recovery held. All 48 comparison inputs matched
their before-run hashes afterward.

| Capture input | Exit |
| --- | ---: |
| Second, first | 0 each |
| Changed decision | 22 |
| Missing report | 20 |

| File / receipt / owner fingerprint generation | Exit | Interpretation |
| --- | ---: | --- |
| 2 / 2 / 2 | 0 | Agreement only |
| 1 / 2 / 2 | 31 | File behind reference |
| Changed 2 / 2 / 2 | 33 | Different decision at same generation |
| 2 / 1 / 1 | 32 | File ahead, authority unknown |
| 1 / 1 / 2 | 24 | Supplied receipt disagrees with external fingerprint |
| 1 / 1 / 1 | 0 | Old inputs agree despite known generation 2 |
| Missing receipt, oversized receipt | 23 each | Unavailable |
| All-zero fingerprint | 24 | Disagreement, cause unknown |
| Missing file, missing report | 21, 20 | Evidence unavailable |
| Fixture hash alone, wrong run, phase or scope | 26 each | Unrecognized receipt even with matching fingerprint |
| Unrecognized file | 27 | Outside the reviewed fixtures |
| Absent fingerprint argument | 2 | Incomplete command |

The comparison is limited to known public fixtures. No live Mac response,
joint physical restore, independent persistence, authenticated owner update
or protection against a later unseen decision was tested. See
[CT-47](../../tasks.md#L283-L292) for the outstanding tests. A real
continuity mechanism must also demonstrate progress after interruptions
with valid authorization. An unconditional hold cannot satisfy that gate.

## Evidence retained locally

The Windows evidence stays in the private owner checkpoint archive. See
`build2`, `run2/observations`, `run2/comparisons`, `retained` and
`evidence.csv`. The inventory covers 176 files, including the initial
refusal. Windows Get-FileHash and CertUtil agreed on both receipt hashes.
Keep the Windows outputs separate from the Mac agent until it reports
its independently computed values.

| Artifact | SHA-256 |
| --- | --- |
| Report | `26e419d3178ebcfb6fdb8046046d985cbe88de3d07d84b19f3fcdbdde8520032` |
| Historical receipt 1 | `4ff696c90d0e22142f7357e1080fa0e0ccbd00d9f34e86982d2c81d3f5f0e195` |
| Receipt 2 | `2cbcb4ed8b8f782e822266f5bb55a25dc67cbf552fc6969e65a2d043067beac3` |
| main.blood | `91210eb73c9225490938872c2ab2b567fdcc05184216af45b929420d77c8f81b` |
| package.blood | `3dea347af0953f4a660a111a91f6098f403dd41f2ce611aeffa1a47085f34116` |
| owner.exe | `557c67b9b8cfb41eb79d3ec0e84d6cc1dfb43e4a46e0d18e852d0ab2d4691baa` |
| evidence.csv | `bb73882873cf24e436a2feba894b71d898099e3d125a7bf22f5b82b08c1f97b4` |
