# Windows withdrawal while an offer is queued

HEKAU v3.13 · Wave 0 · T0.2.7b · CT-54 D103–104 · Recovery held

Restoring both the policy and the destination order did not revive
the withdrawn request while its original issuer stayed alive. A second
issuer also refused to start with the signed pending proof still present.
This is a Windows application-file comparison. It does not qualify
recovery after loss of all independent evidence.

## What failed before the change

At revision `30ba515` the issuer checked six files before taking the
claim. After a proposal, changing the grant to revoked, missing,
substituted or regranted still led to acceptance. Changing the lock,
clock, candidate, approval or decision separately also led to acceptance.
Each returned 16 and both fresh readers saw 46. An explicit close
proposal after which permission changed still led to a signed closure.

An intermediate build checked authorization at commit but restoring
only the prior policy after withdrawal again allowed acceptance. The
next build stopped that effect but a late proposal could still enter
the temporary slot. It also allowed a policy update over an interrupted
terminal record without a matching signature. The final build checks
the offer and the issuer separately and requires the corresponding proof
before advancing a policy history.

## What the Windows program does

1. The [issuer](main.blood#L230) creates one local Windows
   [manual-reset event](https://learn.microsoft.com/en-us/windows/win32/api/synchapi/nf-synchapi-createeventw)
   before reserving. The public fixture key names the event. This
   correlates cooperating processes in one logon session. The name
   carries no authority.
2. Hold the destination order exclusively. Acquire policy, access,
   clock, candidate, approval and decision in that order. Keep the
   handles through each write and flush. Release the snapshot before
   waiting for an offer. Acquire a new one for the final decision.
3. [Withdrawal](main.blood#L108) takes the same order and policy locks.
   For an initial pending claim it [signals the issuer](https://learn.microsoft.com/en-us/windows/win32/api/synchapi/nf-synchapi-setevent)
   before any append. It checks the signed evidence, appends and flushes
   the change to the order first, then to the policy. A mismatch holds.
   No command resets the event. Regrant cannot repurpose the old claim.
4. [An offer](main.blood#L88) can only open the existing event.
   The original issuer checks its own handle again under the final
   lock. Only a successful zero-time check showing an unsignaled
   event passes this condition. All other prerequisites still apply.
5. A terminal signature authenticates the original outcome. Later
   local permission entries have no independent signature. The two
   historical reads and proposal diagnostics are internal. They grant
   no history disclosure, delivery or recovery rights.

## Reproduce in fresh disposable folders

Follow the [build and fixture procedure](README.md#reproduction).
Use the same fixed initial state and the same ten-second barriers.
Preserve each original. Do not run copies sharing a verification key
as independent live owners. Compare the exact pending proof and order,
inspect the number of accepted entries and capture both process streams.

| Ordered steps | Observed result |
| --- | --- |
| Change one of the nine inputs above before issue or after the proposal | 33. No new terminal result. Initial refusal created no proof |
| Hold any one of the six input handles at finalization | 36. Pending proof and order preserved |
| Withdraw before proposal, during a delayed proposal or after a proposal | Revocation 12. No acceptance or invented closure. Both reads 41 |
| Use release-locked after the proposal, attempt revoke while the issuer waits, then resume | Revoker 36. All six inputs busy. Issuer 16 or 17. Explicit retry of revoke 12. Original outcome 46 or 47 retained |
| Withdraw then regrant, varying approval and decision independently | Regrant 13. All four combinations held for the old claim |
| Stop withdrawal immediately after signaling or after the order flush | 89 or 90. Issuer 33, no terminal append, no completed withdrawal claim |
| Restore policy, order, or both after withdrawal, keeping the issuer alive | Finalization 33. Both reads 41. Signed pending proof unchanged |
| Restore both before offering, or stop after signaling before offering | Proposal 33. Temporary slot still contained only its initial marker |
| Start another issuer after restoring both files, then retry after original issuer exits | 19 both times with the retained proof present |
| Pending copy and an empty offer slot with no live event | Both proposal types refused with 33 |
| Interrupt after terminal append before proof, then request withdrawal | 41. No added policy position. No inferred terminal outcome |

For the restore cases snapshot the pending order and policy before
`revoke`. Wait for the recorded exit before selecting those old copies.
Use `stop-veto` and `stop-order` on separate runs. A busy or interrupted
withdrawal is unresolved. A caller must not infer that cancellation has
reached all writers.

## Build and verification

Blood 0.0.21 on Windows x64 passed check and build for both packages.
All five staged sources per executable matched Home. The terminal run
verified 432 exits across 83 completed folders, including the paired
historical inputs and interrupted writers. The separate restart program
verified 30 exits across 11 folders, covering four writer outcomes, seven
signed prefixes and refusal of the terminal-only revoke command.
All counted launches had empty stdout and the required recovery hold.
All 4,077 indexed files in the private inventory rehashed successfully.

One preliminary controller read could not share the temporary offer
handle. That run was excluded. The complete rerun allowed the issuer's
existing read, write and delete sharing without changing the program.
A duplicate staging of the terminal source received no restart credit.
The actual restart package required adding the shared service imports
to its manifest before the separate build succeeded.

| Executable | SHA-256 |
| --- | --- |
| Terminal | `FD2A033E162C68240032731C05288F01AA893A71EF21DD07E68B547AEE9A4A68` |
| Restart | `AE69D48F69E223B526D77D7239698509ACFB1C60EF6B2B7262F98F60C5E7D60C` |

The cancellation event disappears when its last handle closes. The
trial kept the original verification binding and signed claim. A fresh
test fixture is not a recovery path. No independent continuity follows
if both devices and every retained record rewind together. This fixed
Windows event cannot establish permission for a new event after regrant,
remote writer exclusion or a history-disclosure decision. The Mac agent
reported separate native controls for those local permission cases.
Neither experiment establishes a shared cross-device authority.
Keep CT-47 and CT-54 open. No persona key or Vault operation participated.
