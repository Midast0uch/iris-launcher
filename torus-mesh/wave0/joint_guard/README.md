# What survives when both histories go back?

HEKAU v3.13 · Wave 0 · 7b · CT-46/47 and CT-53–55 remain open

A Windows Blood process saw two later records, then saw two earlier
ones during the same run. **It could not see the Mac change until
the local copy of the Mac result was updated.** Returning to the
expected bytes did not clear a discrepancy in that process. A new
process could compare bytes but could not continue the first session.

## Two physical machines, two different histories

1. Windows staged copies of the original [CT-46 sealed inputs](../evidence/recovery-v3.10.md).
   The [Mac comparison](../acceptor_lab/MAC.md) supplied a separate
   synthetic order. These events test different things. Neither one
   authenticates the other. No decryption or signing was required.
2. The Mac agent reported 46 on a disposable later view. Windows verified
   the reported length and digest against its retained reference and
   started [the observer](main.blood) with the corresponding copy.
   Its first query returned 46.
3. The Mac agent preserved that view and restored only the disposable
   client file to the older backup. Two fresh Mac readers returned 41
   (unknown). The original live order stayed separate. The Mac agent
   reported all 22 restore evidence checks passed.
4. After that report, **before** the Windows copy changed, the same
   observer still returned 46. Windows matched both reported fingerprints
   to its references. It installed the older Mac comparison bytes and the
   earlier sealed Windows set, preserving the later files separately.
   The same observer returned 53 twice and again at close.
5. A cold observer also returned 53 before opening a session. That exit
   is a static mismatch against the supplied comparison records. Only
   the continuous run established a change between samples.

The direct Codex exchange coordinated operators. It supplied neither an
authenticated runtime channel nor authority to HEKAU. The test used
restored application files, not a system backup, power loss or a rewind
of process memory. No real delivery, membership change, grant or recovery
took place. No Vault, Keychain or persona key was used.

The [Mac report](../evidence/mac-joint-continuity.md) matches Git blob
`cc772f138a6ef90ee2275daffd61ade7a5345662` from the separate Mac branch.

## Windows controls

Each cell gives the observed read result twice after the indicated file
replacement. The observer first saw the original decision and accepted
Mac order. A separate final read reinstalled the original pair.

| Sealed Windows decision | Accepted | Pending | Older | Missing |
| --- | ---: | ---: | ---: | ---: |
| Original | 46 | 27 | 52 | 42 |
| Earlier set without decision | 51 | 27 | 53 | 42 |
| Second CT-46 publication | 44 | 44 | 44 | 42 |

The second publication has different sealed bytes. This observation alone
does not distinguish the underlying logical decisions. The observer
reports one discrepancy at a time. A missing file blocks comparison,
a changed Windows decision blocks further classification and a pending
Mac position stays unresolved. After a discrepancy, an exact match
returned 61 (hold) in all eleven cases. The unchanged case returned 46.

| Additional condition | Observation |
| --- | --- |
| Replace a supporting file or supply an unknown Mac record | 43 or 45 |
| Exclusive lock on the decision | 36, then 61 after unlock |
| Kill the observer and send its previous session label to a replacement | 60 even with identical files |
| End input without closing the observation | 60 |
| Change both histories and put them back between reads | 46. Sampling missed the change |
| Restore the Mac view immediately before closing | Build 2 returned 46. Build 3 sampled on close and returned 52 |
| Swap earlier and accepted references with a matching older view | Build 2 returned 46. Build 3 refused startup with 40 |
| Change the controller's expected digests to agree with those swapped references too | Build 3 returned 46. No independent distinction survived |

The session label correlates requests. It is public and proves neither
identity nor authority. A new observer can start a new historical
comparison if the supplied bytes agree. It cannot restore lost memory.
A controller restored with all its evidence has no independent reference.
No exit, including 46, permits use, publication, disclosure or retry.

## Reproduction

Build main.blood and package.blood with Blood 0.0.21 on Windows x64.
Run `blood check --all-errors` and `blood build -o observe.exe`.
Work only on separate private disposable copies. Keep the directory
quiescent during each sample. The open files are held exclusively during
measurement. The comparison does not lock a missing path.

- Put pending.bin, peer.bin, reply.bin and, if present, decision.bin from
  the [measured Windows cases](../freshness/README.md) under views.
  Put the operator-verified Mac position in views/mac.bin.
- Precheck the verified Mac package. Copy its reference directory.
  Start `observe.exe watch` with that working directory. Supply one line
  of lowercase SHA-256 hex digests in origin, pending, accepted order
  without separators, obtained independently from the retained inventory.
- Require the 32-character session label. Send a line with `r` followed
  immediately by the original label for each sample. Use `q` with the
  same label for a final sample and process exit. Never adopt a new label
  for an existing observation. Keep all values private.
- Preserve per-run input inventories, read results, termination status
  and hold messages. Distinguish no baseline from a loss after startup.

Windows build 3 ran 24 processes including one deliberate termination
and 65 read comparisons. The private recheck covered 827 files across
both builds and controls. The original measurements remained unchanged.
These results add evidence for mandatory suspension on uncertainty.
They do not qualify freshness or independent owner custody.
