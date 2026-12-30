# Windows policy checks during a locked restore

HEKAU v3.13 · Wave 0 · T0.2.7b · CT-42 D74 · Recovery held

The Windows reader now checks which policy the provider uses during
restore. Both the policy values and the observed interface calls must
match the operation. These are disposable groups. A match gives no right
to send, disclose history, authorize a recovery or promote a group.

## What changed

At `0c2c2bc` the journal accepted an inspection with receipt permissions,
changed ratchet limits, or an unrelated denial object in the comparison.
Each separate control returned worker 0 and launcher 0. The first
instrumented build also returned 0 when a denied getter was called and
its exception consumed between provider return and the trace check.
This last call was injected in the lab. It was never attributed to the
provider. Counting only permitted calls missed it.

The [Blood proxy](../mls-kmp-170/worker/quarantine.blood) records distinct
public methods before dispatch. Java's
[guardWithTest](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/invoke/MethodHandles.html)
selects the same policy gate for new and repeated entries. The probe
requires the proxy's own exception object using
[JNI IsSameObject](https://docs.oracle.com/en/java/javase/21/docs/specs/jni/functions.html).
Both ratchet limits must equal 2. Extension inspection must fail.
Message size must be denied for inspection and equal 8192 for the
receipt profile.

Each [journal restore](../mls-kmp-170/worker/journal.blood) clears and
checks the empty observation set after the probes. It accepts a returned
group for private checks only if the observed set contains exactly
`getMaxForwardRatchetDistance` and `getOutOfOrderTolerance`. Repeated
calls have no extra weight. This also covers the [restart reader](../mls-kmp-170/worker/restart.blood).
No message or merge is used as a restore probe.

## Reproduction and observed results

Use the [Windows role setup](ct38-role.md) with the fixed ct42policy
paths in the launcher and worker. Check and build the 12 launcher and
eight worker Blood files using Blood 0.0.21. Verify the pinned JVM,
four provider jars and side libraries. Use read and execute access for
the disposable kmpstage role. Start a fresh process per command, compare
the input copy and retained source by name and digest after each run,
and preserve the copies separately. Keep the writer lock present.

In separate private worker builds change one input to the proxy or
trace at a time. Use the normal receipt fixture and keep the pinned
provider and expected outcomes fixed. Every row below returned worker
195 and launcher 59. Every command reported recovery held.

| Operation | Single changed input |
| --- | --- |
| jinspect | Supply the receipt profile |
| jreceipt | Supply the inspection profile |
| jinspect | Supply no proxy |
| jinspect | Compare against a different SecurityException instance |
| jinspect | Supply 3 for the shared ratchet limit |
| jinspect | Omit recording while retaining the same policy gate |
| jinspect | Consume the additional extension denial before the trace check |

The unchanged build produced these 27 worker exits. Parent exit was
0 for worker 0 and 59 otherwise. Every command held recovery and all
input comparisons matched.

| Fresh copy | Commands in order | Worker exits |
| --- | --- | --- |
| Retained pre-reboot rounds | jafter, jreopen twice, jverify twice | 186, 0, 0, 0, 0 |
| Uncompleted | jreopen twice | 69, 69 |
| Missing half | jreopen, jverify | 184, 0 |
| Missing claim | jreopen, jafter | 221, 186 |
| Changed completion | jreopen | 223 |
| Pending with reply | jinspect, jreceipt, jverify, jreopen, jafter | 0, 216, 187, 187, 208 |
| Wrong participant | jreceipt twice, jafter | 218, 218, 208 |
| Pending with reply | jinspect twice, jafter | 0, 0, 208 |
| Pending with reply | jbefore, jlock, jrevoke, jafter | 208, 219, 203, 208 |

All 387 indexed files in the private comparison rehashed. The final
worker SHA-256 was `C7FE77EA2FD706F95A5B33830586D0DD8D9E4A65A319BA36A3AE0BDC519D5ED1`.
The launcher SHA-256 was `4FCD5422C01B798779252860CEB7421A3998621FA210177D094E14EE13EAEA56`.

## Expected call order from the Windows artifact

Static review at `f1ce975` explains why a pending sender can make more
calls than a settled peer. The previous run measured distinct methods
only. The following predictions are **not observed callback counts**.

Checked SHA-256 of `mls-jvm.jar` before and after inspection,
`D67853E9140FC7C85AADF7EFBAA496770525B5F9215E771603DCBD43006A4B79`.
Use JDK 21.0.10 `javap -p -c` on
`com.vitorpamplona.mls.group.MlsGroup$Companion` from that artifact.
No provider execution is needed for this inspection.

* In `secretTreeFor`, offsets 7 and 13 call
  `getMaxForwardRatchetDistance` then `getOutOfOrderTolerance`.
* In `restore$mls`, offset 66 calls that helper. Offsets 401 and 405
  check for a pending commit. If present, offsets 434 and 438 retrieve
  its after-state and restore it recursively using the same policy.
  See also `MlsGroup.kt` lines 3261, 4151 and 4179–4181 in the
  [pinned source](recovery-v3.10.md#L14).

| Expected input at this revision | Expected sequence per successful restore |
| --- | --- |
| [Quarantine trial](../mls-kmp-170/worker/quarantine.blood#L148) and [journal sender](../mls-kmp-170/worker/journal.blood#L171) with one pending commit and a settled after-state | Two consecutive pairs |
| [Peer and final decision](../mls-kmp-170/worker/journal.blood#L178), [intended and responding peers](../mls-kmp-170/worker/journal.blood#L233), [restart participants](../mls-kmp-170/worker/restart.blood#L42) and [their saved rounds](../mls-kmp-170/worker/restart.blood#L105) | One pair each |

Use the fixture's independently expected role for each comparison.
Two consecutive pairs on a settled peer would be unexpected even though
the old set would match. Separate policy probes from the restore window
and check each restore before another participant reuses the proxy.

## Open work

The trace shows the distinct requests at restore time only. It cannot
prove later retention, invocation order, enforcement on other provider
paths or freshness of a Blood permission. The separate kmppolicy image
was outside this run. The retained pre-reboot fixture gives no new
OS restart credit. The synthetic receipt grant still needs an independent
current authority, authenticated checkpoint binding and fresh unlock.
Keep CT-38, CT-41, CT-42 and CT-47 open.
