# Windows history permission at reply time

HEKAU v3.13 · Wave 0 · T0.2.7b · CT-54 D104 AC66 subset · Recovery held

Restoring an earlier permission file made the historical reader reveal
the answer again. The new isolated caller cannot retrieve either answer.
The positive control can answer once while the original reader is alive.
Neither establishes independent freshness after both machines rewind.

## Three distinct programs

Use separate empty build directories on D: with Blood 0.0.21 (8cbab21a).
Run `blood check --all-errors` and `blood build -o lab.exe` in each.
The initial combined build failed service wiring because two functions
provided Host. Each standalone build has one entry and one Host provider.

1. **Cold caller**. Use only [main.blood](../history_hold/main.blood)
   and [package.blood](../history_hold/package.blood) from history_hold.
   Entry `history_hold.main` accepts no authority. It returns the same
   refusal without dispatching on arguments. It contains no application
   storage, counters, provisioning or live test functions.
2. **Historical reader**. Use the [original recipe](../acceptance_order/README.md#reproduction)
   with the now separate entry. Joining the body with that entry, omitting
   the second namespace, reproduced the original source byte for byte.
3. **Live control**. Use [main.blood](main.blood) and [package.blood](package.blood)
   here, the acceptance_order body as order.blood, authorization_lab/main.blood
   as local.blood and physical_destination/format.blood as format.blood.
   Omit both other entries. The historical and live programs each use
   `physical_destination.main`. Keep both outside the caller package.

| SHA-256 | Artifact |
| --- | --- |
| `3B75EB8397B055AB52DF2A83523B6B7107A7361F80BAE48647F378F0485C7A1A` | Cold source |
| `C953944D10804D81F9106B3E46961DDB4553C4A8900042A33C0A332A24907A59` | Cold package manifest |
| `7A00AA35CC6794A9F9723FDEB62BE61AB685A210B11E5C40643725C9E4BFE626` | Cold executable |
| `D875FE3BEC622D623E752B3D5E8AB508A5D4CC736B99005B457697CD8A546E36` | Historical executable |
| `12A79F69AE9A57CC49263919FF0D4B2BFF8B597D9764EFCD7843BC956FCE0D3E` | Live executable |

## Observations

Use the six original synthetic client inputs in state in a fresh
hk-permission directory. Stage one executable per case. Compare the
actual exit, stdout, stderr and fixture hashes outside the process.

- Historical reader, eight launches. For both recorded and absent
  orders, read returned 0, hide returned 18 and read then returned 33.
  Independent earlier copies disclosed the original answer again with
  exit 0. Both original and rebuilt historical readers showed this.
- Cold caller, 84 launches. For each event state use allowed, withdrawn
  and restored copies. Repeat read twice, paused, send twice, retry,
  fresh-present, fresh-absent, hide, stop-veto, go, seed, lookup and count.
  Every exit was 33, stdout was empty and all stderr hashes matched.
  All file names and contents matched after each launch.
- Live control, 38 launches including barriers, withdrawals and retries.
  Start with no owner-order directory. Run fresh-present or fresh-absent.
  Only present appends one acceptance during setup. Wait for READY with
  the reader alive. Apply the change below and release with go. Verify
  the exact final order against the original single-acceptance or empty
  reference. Repeat the setup request and read against that directory.
  Both returned 33 in every case with unchanged files.

| Change while paused | Withdrawal exit | Present reply | Absent reply |
| --- | --- | --- | --- |
| None | No request | 0, recorded | 0, absent |
| hide | 18 | 33, empty | 33, empty |
| stop-veto before writing | 89 | 33, empty | 33, empty |
| hide then restore only the earlier visibility file | 18 | 33, empty | 33, empty |

The live program holds the original exclusive order handle from creation
through output. It [rewinds the handle](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setfilepointerex)
to recognize the order again. Withdrawal locks visibility before signaling
the [manual-reset event](https://learn.microsoft.com/en-us/windows/win32/api/synchapi/nf-synchapi-createeventw)
and appending the denial. Final release holds visibility and access while
checking the signal and emitting a reply. The event can veto only. Its name
uses the exact disposable directory spelling and the trial limits that path
to 110 bytes. A stopped writer gives no confirmation of durable withdrawal.

All 650 indexed files rehashed. This includes prior controls and build
inputs. No production operation, persona key or Vault participated.

## File access and visible metadata

The same Windows identity could distinguish an accepted order from an
empty one by file length even with both data reads denied. The separate
test observer made that measurement. It is not an observation of the
cold program inspecting files. Keep the store outside the caller's
accessible namespace and test the actual deployed roles separately.

This follow-up used the two pinned executables from revision `7456baf`.
For each row, make fresh copies for both event states and each reader.
Keep original inputs and the earlier evidence separate. Use only temporary
denials on the new fixture copies. Verify listing and both direct opens
independently under the same test identity. Run a baseline, two reads
under the condition and one read after releasing it. For the missing
directory keep it absent through all four reads. Verify restored permissions
after each temporary access rule and compare all names and hashes.

| Condition during the two reads | Listing | Order data | Visibility data | Historical reader |
| --- | --- | --- | --- | --- |
| Directory listing denied only | 5 | 0 | 0 | Returned the correct answer |
| Inherited data denial on both files | 0 | 5 | 5 | Held |
| Order data denied only | 0 | 5 | 0 | Held |
| Visibility data denied only | 0 | 0 | 5 | Held |
| Exclusive order handle | 0 | 32 | 0 | Held |
| Exclusive visibility handle | 0 | 0 | 32 | Held |
| Directory absent | 3 | 3 | 3 | Held |

The probe recorded 0 for success, 5 for access denial, 32 for a sharing
conflict and 3 for a missing path. A busy handle gives no evidence of a
policy decision. The historical reader opens known paths directly, so
blocking enumeration alone left both answers available.

All 56 cold launches returned 33. The historical reader returned 0
on 28 launches and 33 on 28. All refusals had empty stdout. All 112
stderr streams were byte-identical. All 608 follow-up files rehashed.
The order length remained observable for every present directory.

## What a Windows launch must still prove

Source review at `9e384d5`. The caller has no command that opens a
history record. The 56 launches above checked its replies. A separate
observer with ordinary user access inspected the files. These results
leave two different questions open.

1. **What can the deployed caller see?** The existing
   [launcher](../proof/isolate.blood#L221-L253) has no history role.
   A candidate is a distinct [AppContainer](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation)
   with no network capabilities, no worker storage access and only the
   required private channel. Verify the actual image, token and
   [profile lifetime](../evidence/ct38-role.md#same-program-in-two-roles).
   Test a visible control and protected copy under the same role.
2. **What can another program under the same user see?** Confining
   only the caller cannot remove that program's ordinary access.
   Require separate protection of worker storage, parent directories,
   temporary files and sidecars. Observe enumeration, known-path opens,
   existence, size and timestamps under each identity. Keep the target
   unqualified if the observer can distinguish the two histories.

The [pipe setup](../proof/isolate.blood#L144-L156) creates inheritable
ends. The launcher supplies a [handle list](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-updateprocthreadattribute)
with two endpoints for ordinary roles and three or four for paired work.
Its [fresh process access checks](../proof/isolate.blood#L275-L290)
cannot establish what a child inherited at creation. Compare explicit
inclusion and omission of the same harmless, readable fixture handle.
Observe the child directly and keep launcher output separate. The
existing startup structure assigns stdin and stdout but leaves the
stderr slot zero. The launcher's own status lines and bounded pipe
preview cannot establish equality of the child's two output streams.

## Limits

The separate [child handle comparison](../history_launch/README.md)
tested two known objects with an ordinary Windows identity. The deployed
caller and worker boundary remains unverified.

The cold program deliberately has no allowed operation. It cannot qualify
availability. The separate live setup assumes a fresh synthetic directory.
It does not authorize recreating an old event. The historical reader is
still executable separately. No deployment or service isolation follows
from package separation. Inherited process handles, direct observation
of caller file access, timing, UI, logs and notifications need separate
evidence. No second event, fresh grant, independent owner checkpoint or
cross-device restore was tested here. CT-54 remains open.
