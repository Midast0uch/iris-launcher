# HEKAU · When a delayed decision reaches the destination

v3.12 · Wave 0 · T0.2.7b · Recovery held · CT-47 open

A reservation that won before the final check prevented the older action.
A reservation attempted after that check encountered a locked file. It
succeeded on retry after the action finished. One Windows host and two
cooperating processes established this order. The trial did not establish
remote acceptance or freshness after a complete restore.

## Question and limits

This follows the [prior control](../owner_commit_lab/README.md#cross-device-review--proposed-control-only)
and the [Mac review](https://github.com/Midast0uch/iris-launcher/issues/1#issuecomment-8191652570).
A reply generated when decision 1 was current may arrive after reservation
2. The last final decision is still 1. Does an old reply permit acceptance?

Every schedule used the same public synthetic binding, event1, outputA,
policy1 and sink1. The reply is an unsigned literal issued at initialization
after observing the baseline. The fixture is fixed. No real grants,
identities, transport, Keychain, Vault, or chat delivery participate.
The local destination is an append to a file. All four files can rewind
together. No production recovery path is present.

## What ran

Blood 0.0.21 on Windows x64. Home base
`99f62558df6e320efa49f62a9af8552a6a99b79e`. The connected development
workspace retained the evidence outside Git in `hekau-order-01/run1`.
All 20 executable copies matched the build. All 68 process exits matched
the expected observations. All 68 stderr records reported recovery held.
Those counts include initialization, synchronization, negative cases and
inspections. They are not 68 independent rollback tests.

All seven paused runs started with byte-identical owner, grant, reply
and destination files. The controller checked READY, awaited the competing
process exit where applicable, verified the reader was still running,
then issued GO except in the timeout case. It captured the actual reader
exit and the files after the reader exited. Each later command started a
new process. A GO result cannot establish acceptance.

| Directory | Pause location | Reserve exit before GO | Reader exit | New acceptances | After restart |
| --- | --- | --- | --- | ---: | --- |
| current | Before consuming the saved reply | — | 16 | 1 | 44, retry 15 |
| early | Before consuming the saved reply | 12 | 31 | 0 | 41, retry 31, repeat reservation 11 |
| unchanged | After preliminary check and unlock | — | 16 | 1 | 44, retry 15 |
| checked | After preliminary check and unlock | 12 | 31 | 0 | 41, retry 31 |
| unchangedLocked | After final check with locks held | — | 16 | 1 | 44, retry 15 |
| ordered | After final check with locks held | 36 | 16 | 1 | 44, then reserve 12, inspect 45, retry 15 |
| timeout | After final check with locks held | 36 | 35, no GO | 0 | 40, then reserve 12, apply 31 |

The reservation in ordered failed to open the exclusive owner handle with
Windows sharing violation 32. The new process returned 36. It did not wait
in a queue. The next explicit attempt succeeded. The application holds
all state handles through the claim, destination flush and owner completion.
The preliminary check alone holds no such exclusion after it returns.
The test exercises the recheck. It does not include an unsafe mode that
acts directly on cached approval.

## Restarts and restores

The owner suffix records claim C, completion D and a pending reservation R.
The destination starts at 61 bytes. A single accepted event appends A and
produces 62 bytes. The headers bind the exact fixed event. The observations
below preserve both the reader result and the destination change.

| Case | Result |
| --- | --- |
| Stop after claim | Exit 86. Claim alone returned 42 on inspection, retry and reservation. No A |
| Stop after acceptance | Exit 87. C and A returned 43 on inspection, retry and reservation. No second append or automatic repair |
| Restore owner only or destination only | Exit 27 on inspection and retry. The surviving file stayed intact |
| Restore the incomplete claim with the exact surviving destination | Exit 43. The trial preserved both records |
| Preserve R while other inputs rewind | Inspect 41, apply 31. No acceptance |
| Change output under the same event ID | Altered reply, owner, grant and destination refused with exits 23, 24, 25 and 26 respectively |
| Restore every file to before acceptance | Inspect 40, apply 16, retry 15. The same action ran again |

**Joint rollback remains a failing control.** After current completed,
jointRestore used its retained pre-action snapshot. All four initial files
matched. The two separate 61-to-62 byte transitions each returned 16.
All four resulting files then matched byte for byte. Only the separately
retained observations revealed that the action ran twice across histories.
The trial cannot establish what a remote endpoint accepted. The independent
evidence required by [D87](../../design.md#L927-L944) remains outstanding.

## Reproduce with synthetic files only

1. Copy both Blood sources into a fresh Windows build directory on D:.
   Run `blood check --all-errors` and `blood build -o lab.exe`.
2. Create a private physical directory named `hk-order` in a fresh parent
   per case on D:. Exclude links and junctions. Copy the executable there.
   Use `lab.exe seed` once in the baseline. Preserve the resulting state
   directory. Copy only that state and the executable into each fresh case.
3. Launch `lab.exe delayed`, `lab.exe checked` or `lab.exe locked` as the
   reader. Wait for its new ready.hk-lab marker. Require a live reader and
   no go.hk-lab. Where indicated, run `lab.exe reserve` to completion in
   another process beside the same files. Run `lab.exe go` within ten
   seconds, or omit it for timeout. Never reuse a barrier directory.
4. Record the actual exits and output. Preserve the files after the reader
   exits. Run `lab.exe inspect` and `lab.exe apply` in fresh processes.
   For ordered, reserve again after inspect and inspect again before apply.
   To reproduce interruptions, use `lab.exe stop-claim` or
   `lab.exe stop-accept` on a fresh baseline. These terminate only the
   disposable process itself. Preserve failures without reseeding.
5. For restore controls, assemble fresh copies using the recorded pre-action
   and completed states. Preserve the sources. Compare the files directly
   before and after each operation. Keep the observation history outside
   every restored directory. Quarantine any I/O or close failure.

## Retained SHA-256 values

| Artifact | SHA-256 |
| --- | --- |
| main.blood | `9a83017b8c6aa2c177e9effb9eac97b1950f7c9e0d4e12203799248229d09753` |
| package.blood | `c4e014272a9f080968933f55255952a9c4f94f3b5b2d601da5b640807f200f67` |
| lab.exe | `543c19f97c322efb1576ea2d37cdbde3c5aec33978eb35389e096b2b266837db` |
| Saved reply | `6e6ba512fd873071c617fdd2715adbe3cf8fb8f02caf355ef83863f9be45ef9a` |
| Destination before | `b0eeca9ef1d504cef4707b4bd30aa4c6fe8a0974be7271ae02af3420df1ca466` |
| Destination after | `f2130ace346651cf32229e9abd3dcbb40fbec3baaa7464fa2a149201452d2695` |
| Local manifest.csv, 699 entries rechecked | `983681b23a7eb8552ff78b88a3579a8dfdbcfb93ec6685f6fe7861e60f7d2dbf` |
