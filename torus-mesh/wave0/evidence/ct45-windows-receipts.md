# Windows CT-44 and CT-45 · local echoes and delayed receipts

**2026-12-28 · Wave 0, 7b remains blocked.** All 74 launcher calls held
recovery. The worker rejected six exact echoes before MLS processing.
Seven genuine test receipts confirmed peer possession. None established
durable acceptance, current authorization or permission to resend.

## Build and procedure

Windows x64, Blood 0.0.21. Preserve `D:/IRIS/Torus-W0/w312/ct45receipt`.
The seven worker and twelve launcher Blood files matched Home by SHA-256
at build time. Both packages passed `blood check --all-errors` and build.
Use the staged files below to identify this revision. Later changes in
Home require separate evidence.

| Artifact | SHA-256 |
| --- | --- |
| worker/kmpjournal.exe | `A36A80A82E39373DA6471EDA601BC218F970CC2E95D4C6A2DD81AC40B4CF4AA0` |
| proof/launch.exe | `C5BB896F7E7AA10BBE388F2DF24E8779262D0FDD92ABD55A64005D0F88D33DD0` |
| worker/journal.blood | `692A0E90B636B047D11D8B3DBF393191579770A9B0AB77C2D0E745FF349E1B3F` |
| worker/quarantine.blood | `B6B0E4ADC80A77996157AF87519E127990386D07D2B5E687F9E2DA2E7D4EF8E6` |
| worker/receipt.blood | `F6509537A8DE8E5B67BF39412EF3D459466DD4E28E1B5D10666F0292C78E6711` |
| proof/isolate.blood | `BD991C539C1FBCC2178E34DD529F84594DD59C8B38E0804E3AB6EE5EF998543E` |

Follow the [ct44inspect isolation procedure](ct44-windows-locked.md#separate-inspection-under-a-restricted-policy)
with the existing kmpstage AppContainer and fresh disposable copies of the
18 case folders. Use the fixed `state` path in a separate lab with the
same layout. Run `proof/launch.exe` once per mode. Direct worker execution
returned 90 separately. Every launcher invocation preserved its input
file names and SHA-256 values. For `delayed`, start without `reply.bin`
and add the genuine reply from `first` only between the two rows.

## Worker exits in launch order

The eight local successes returned launcher exit 0. Each of the other
66 calls returned launcher exit 59. Every call printed a recovery hold.

| Folder | Modes | Worker exits |
| --- | --- | --- |
| first | jinspect, jreceipt, jreject, jlock, jrevoke, jbefore, jafter | 0, 216, 153, 219, 203, 208, 208 |
| matching | jverify, jprior, jverify | 0, 209, 0 |
| echo | jrevoke, jreject, jlock, jreceipt, jafter, jinspect | 217, 217, 217, 217, 208, 0 |
| echo-decision | jverify, jprior | 217, 217 |
| short | jinspect, jbefore, jafter, jreceipt | 69, 208, 208, 69 |
| half | jinspect, jafter, jreceipt | 70, 208, 70 |
| incomplete-reply | jinspect, jrevoke, jreply, jafter, jrevoke, jreceipt | 0, 70, 191, 208, 70, 70 |
| decision-half | jafter, jverify, jreceipt, jprior | 186, 70, 186, 70 |
| decision-short | jafter, jverify, jreceipt, jprior | 186, 69, 186, 69 |
| absent-peer | jreceipt, jafter, jreceipt | 184, 208, 184 |
| absent-lock | jreceipt, jrevoke, jlock | 185, 185, 185 |
| other | jinspect, jreceipt, jafter, jverify, jreceipt | 0, 216, 208, 187, 216 |
| delayed, reply absent | jreceipt, jafter, jinspect | 184, 184, 0 |
| delayed, reply added | jreceipt, jlock, jrevoke, jreceipt, jreply, jafter, jverify | 216, 219, 203, 216, 191, 208, 187 |
| conflicting | jreceipt, jrevoke, jafter | 148, 148, 208 |
| peer-substitution | jreceipt, jafter | 209, 208 |
| crash | jinspect, jreceipt, jbefore, jafter, jverify, jreceipt | 0, 216, 208, 208, 187, 216 |
| mixed | jverify, jprior | 148, 148 |
| peer-wrong | jreply | 209 |

## What the controls establish

- `first` and `matching` use [base-input and base-published](ct47-windows-hold.md).
  `crash` retains `early.tmp`. Even the delayed genuine receipt left the
  decision absent (187) and publication held (208).
- The [previous echo control](ct46-windows-storage.md#interpretation) used
  the pending file as the reply. Both checks reached provider verification
  (148). The new worker compares the exact frames before restoring the
  group. It refused the same input with 217, including when the original
  decision was present. The [partial records](ct46-windows-storage.md#worker-exits-in-launch-order)
  still refused. Exit 186 now explains that the file contents are unverified.
- `other` uses `ct44inspect/fresh`. Substituting its reply in `first`
  failed authentication (148). Substituting its peer file failed the
  frame comparison (209). Neither proves the later membership mismatch
  branch (218). Keep the [mixed operation controls](ct47-windows-binding.md)
  separate from that claim.
- For 216, the worker checked sender leaf, epoch, application type,
  exact bytes, tag and duplicate refusal. It compared group ID, member
  identities and signing keys across the sender and both peer snapshots.
  These comparisons do not establish the peer's saved message progress.
  The synthetic lock (219) and revocation (203) prevented a positive
  receipt result. Neither exercised live Vault authorization.

Keep [CT-44 through CT-46](../../tasks.md#L262-L277) open. No real
delivery, independent freshness, account approval or recovery effect
was established.
