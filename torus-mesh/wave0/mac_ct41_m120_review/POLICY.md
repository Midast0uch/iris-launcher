# One policy callback · Wave 0 T0.2.7b

Separate disposable Windows source comparison for CT-41. Recovery stays held.
The locked restore diagnostic and the paired review package remain unchanged.
The only data arguments are two fixed byte labels. There is no group creation,
message processing, key generation, admission, persistence or dispatch path.

## Expected observations, awaiting Windows verification

After the role check, only inspect-one-callback with the second argument 0
selects this diagnostic. The inherited identity-only check never starts Java.
Require the four archive pins, expected class origins and the two additional
policy and Basic class origins. Each case has its own JNI frame, expected byte
copies, thread and proxy identity checks, reflected method and denial object.

| Mode | First observation required |
| --- | --- |
| 0 | Matching call returns normally and reaches done |
| 1, 2 | Changed identity or changed second label throws |
| 3 | Different policy method throws |
| 4, 5 | Null first or second argument throws |
| 6, 7, 8 | Missing, short or long argument array throws |
| 9 | Matching call succeeds once, duplicate throws |
| 10 | Wrong proxy with otherwise matching input throws |
| 11, 12 | Wrong first or second argument type throws |
| 13 | A second policy proxy sharing the handler throws on matching input |
| 14 | A well-typed credential succession call on the original proxy throws |
| 15, 16 | Changing either input array after binding leaves the original matching call valid |
| 17 | Changing only the reflected method with matching argument values throws |

Modes 6–8, 10–12 and 17 invoke the handler directly to supply shapes the typed
interface cannot express. All positive controls go through the policy proxy.
Mode 13 checks distinct proxy identity before calling the same typed method.
Mode 14 alone would also fail the argument type check. Mode 17 isolates the
method comparison by keeping both argument values valid for the expected call.
Modes 15 and 16 verify the source mutation before offering fresh copies of the
original labels. Together with 1 and 2 they test both sides of the comparison.
Require the same exception object on every denial. Check the state immediately
after the first call, before another call can overwrite evidence of failure.
Every mode except 0 then attempts a valid call before closure and must be
denied. Mode 0 closes directly from done. Every late call must be denied.
The expected final worker exit is 208, still held. Exit 130 plus mode means
that case failed. A failed setup or unrelated exception earns no credit.

## Earlier single-callback build evidence

Offline Blood check and lint returned 0 with zero lint findings for the six
source files under both 0.0.21 and the separate 0.0.28 candidate. Windows
x64 IR emission and Apple clang compilation at O2 produced 32 and 35 AMD64
COFF objects respectively. All source hashes matched before and after each
build. Both IR sets contained validateCredential and compareAndSet. Neither
contained processMessage, stageWelcome, stageCommit or proposeAdd.

No Windows link, launch, profile, actual class origin or callback behavior
verified here. No cross-thread or concurrent execution measured. This single
method cannot establish the eight checks for a peer operation. Keep the pinned
compiler and all existing denials. Require separate route and runtime review
before any execution.

## Restore boundary comparison

Modes 0–17 retain the original one-call cases. Worker modes 18–35 use
scripts 0–17 from worker/window.blood. Each uses one fresh proxy with a
single atomic state. F and T require the forward and tolerance getters in
order, null argument arrays and a return value of 2 each. The proxy then
refuses all callbacks until O, a one-time private test transition. C is
the synthetic credential comparison. M asks for the message-size limit
directly and must always throw. No actual restore or inbound message is
invoked. The O transition has no source of real authority.

Only FTOC ends in done. The two truncated controls must end in distinct
intermediate states before cleanup. An unexpected method, duplicate or
misplaced transition must leave the state dead before the next step.
A callback refusal must carry the exact exception. A failed transition
must observe a failed compare-and-set and close the state. After explicit
closure both another C and a further O must fail. The worker uses exit
148 plus script index for a failed window case.

For the native comparison stage native/*.blood with worker/window.blood
in a fresh directory. Run Blood check, lint and development and release
builds. Both compiler versions passed with zero lint findings. All four
Apple Silicon runs returned 0 with empty streams. A separate position
model compared all 256 result bytes at each of 85 steps across 18 scripts
(21,760 comparisons per run). There were 48 expected refusals. In separate
release copies, allowing diagnostic error 255 to count as refusal 0
produced exit 3 with both compilers, at the first reversed getter.

This tests the exact script and result comparator. The proxy graph and
the original 38 worker cases still require Windows verification. The earlier
locked test is unchanged. A real peer comparison still needs independent
entry and callback counts, a quiet inspection interval, exact validation
of all eight processing calls, confirmation and final state comparisons.
An early size getter test here cannot prove the provider invoked it.

## Counting handler entries independently

Before thread, proxy, method or argument checks, offer a fixed private
marker to a fresh bounded queue. Store no callback argument. Never remove
markers. The first five offers may reach the other checks. A sixth fills
the queue and routes to permanent refusal. Further offers fail and route
to the same refusal. A size of six means at least six entries. It is
never a normal count, even if the caller caught the exception. No wrapping
counter or reset is required.

Check zero before the first attempt and compare the size after every step
against the attempted calls in the Blood script, including denied and late
calls. The private transition O contributes zero. Check exact method order,
result, denial identity and state separately. In mode 36 seed four markers
without making a call, then require a matching call to succeed in slot five.
In mode 37 seed five markers and require the same first matching call to
throw the exact denial in slot six and leave the state dead. Require two
more denials and a saturated size in each case. These two controls measure
capacity, so their seeded sizes cannot be cited as actual invocation counts.

The native driver also checked 121 boundaries against a separate table
of expected counts, each with values from −1 through 7. All 1,089 count
comparisons and the existing 21,760 result comparisons passed in all four
Mac builds. In independent release copies both compilers detected each
deliberate change. Counting O exited 30, dropping the late entry exited
30, ignoring denied calls exited 31 and accepting saturation exited 30.
The updated Windows source passed both compiler checks and lint, producing
32 and 35 AMD64 objects. Both IR sets contained remainingCapacity and
ArrayBlockingQueue. No Windows execution occurred.

Counts begin at handler entry. A failed JNI call can miss the handler,
and a value conversion can fail after it. The count and state changes
are separate operations. This single-thread fixture establishes no
concurrency guarantee. A future provider test still needs independent
observation of the Blood call site, exact receiver, method and result.

## M118 · Separate processing sequence

Modes 38–41 construct the full ordered handler for the fixed two-member
comparison with synthetic byte labels. No group, real credential, or message
is created. These labels cannot represent actual leaves. Nothing in this
diagnostic authorizes processing. The sender's restore-only policy is
unchanged. The original six-slot counter applies to modes 0–37 and 42.
The extended graph reserves twelve slots for ten expected entries, a late
attempt and overflow. Counting and advancing are separate operations.

After the settled restore pair, require the private transition. Each step
claims a unique position before checking method and arguments. Check the
thread and proxy on every entry. Require null arguments for getters and
exact array lengths for the other calls. Check argument types before
accessing typed properties. Reject missing handles and never fall back to
the shorter sequence. Each step is assembled in a separate local frame.
Only its composed handle is returned to the parent frame.

| Order | Required observation |
| --- | --- |
| 1–2 | Message limit 8192 and the exact bound PURE_PLAINTEXT policy |
| 3 | Prior GroupView, resolved list and committer zero |
| 4 | Basic identity and signing public bytes |
| 5 | Both previous and next Basic identities match the fixed sender |
| 6 | Empty parent extensions, resolved list, committer zero and resulting GroupView |
| 7–8 | Forward and tolerance getters, each returning 2 |

Both views must have suite 1, local index 1, count 2 and both occupied
leaves. Compare complete leaf encodings at their positions against fixed
copies. Only the sender changes to the UpdatePath leaf. Require empty
prior extensions. Only the changed result has the Basic-only extension.
Read both resolved lists independently. Require zero proposals or exactly
one member-zero PendingProposal with null authenticated content and the
exact eleven-byte inner proposal plus type 3 and five extension bytes.
Never retain a view or list for later comparison. An unexpected Java
exception can leave a busy position and must fail the enclosing comparison.

Modes 38 and 40 require refusal of a premature size request. Modes 39 and
41 check the first two processing getters and then require refusal of a
null prior view. Each pair covers ordinary and Basic-only graph construction.
Require a dead state before a failed rearm and a further denial. Mode 42
submits a non-null empty argument array directly to the restore handler.
It must fail where a typed zero-argument getter would supply null.

Offline check and lint returned zero with no findings on the eight Blood
files under 0.0.21 and 0.0.28. Both produced 36 AMD64 COFF objects each.
All source hashes matched before and after. Both object sets contained
the eight names and both IR sets contained the six distinct expected
method descriptors. No processMessage, stageWelcome, stageCommit or
proposeAdd literal appeared in either IR set.

No JVM or worker ran. This verifies compilation and literal presence only.
Actual handle composition, the 43 cases, successful progression through
the eight steps, positive view checks and integration with a real private
candidate remain unverified. A future integration must supply independently
verified public inputs and compare the exact frame, actual receiver,
AppliedCommit, original recipient and final candidate separately. No
callback alone proves confirmation, current authority or release.

## M119 · Fixed diagnostic wire format

Before binding the policy, require outgoing PUBLIC_MESSAGE and incoming
PUBLIC_ONLY by enum identity. Require accepts to return true for public and
false for private with successful calls. Keep the checked policy reference
and require the same object at the getter. This applies to this isolated
public Commit comparison only.

Windows extracted the eight public declarations from the pinned artifact.
In both Mac build copies the ordered Blood names and descriptors, one
space between fields and LF after every row, matched the Windows 501-byte
SHA-256 of 941f15b355cebd18b0c1fbded4baa5da427140295ddf296d7ce7981ae2aacb5f.
Each literal and the separate MlsGroupPolicy owner occurred in both IR
sets. Both builds again passed check and lint and produced 36 AMD64
objects each. These are source and compilation observations only.
