# Windows worker identity and post-restart comparison

HEKAU v3.13 · Wave 0 · T0.2.7b · 29 December 2026

The two saved rounds survived a Windows restart. The staged worker also
distinguished its own disposable Windows role from a second isolated role.
Every journal command kept recovery held. CT-38 and CT-47 remain open.

## Same program in two roles

The [worker](../mls-kmp-170/worker/main.blood) reads its process token with
[GetTokenInformation](https://learn.microsoft.com/en-us/windows/win32/api/securitybaseapi/nf-securitybaseapi-gettokeninformation).
It requires AppContainer membership, obtains the AppContainer SID and
compares it with the SID [derived from the fixed role name](https://learn.microsoft.com/en-us/windows/win32/api/userenv/nf-userenv-deriveappcontainersidfromappcontainername)
using [EqualSid](https://learn.microsoft.com/en-us/windows/win32/api/securitybaseapi/nf-securitybaseapi-equalsid).
This runs before argument dispatch, storage access or provider startup.
An unavailable token, failed membership check or indeterminate role
stops processing. The historical role name remains unchanged.

The [launcher](../proof/isolate.blood#L185-L202) passed the same inert
`identity-only 0` arguments to the same image for `check-kmp-role` and
`check-other-role`. They used the disposable kmpstage and bcstage role
names. Neither needed access to a group. The direct run was separate.

**Profile lifetime correction, 30 December.** At the original revision
`cee21598ae76721f538282e6eb7757722991ef79` and at `9e384d5`, the display
path derives a SID and returns without launching a worker. The
[execution path](../proof/isolate.blood#L487-L490) requests profile creation.
After success it schedules deletion on scope exit. A failed creation
stops the launch. A cleanup error is reported separately. There is no
branch here that opens a provisioned profile for a read-only launch.
The original description of existing profiles was inaccurate. The role
comparison and preservation of application files establish neither an
uninterrupted profile lifetime nor successful cleanup after every exit.

| Worker | Ordinary process | kmpstage | bcstage |
| --- | --- | --- | --- |
| [Prior closed build](ct38-windows-restart.md) | 90 | 91 | 91 |
| First guarded build | 90 | 0 twice | 225 twice |
| Final staged journal build | 90 | 0 twice | 225 twice |

Previously both isolated roles reached argument rejection (91). This
does not show that the second role could open any record. Exit 225 now
identifies the wrong role. The indeterminate SID path (224) was not
induced. For all launched checks the parent returned 0 for child 0
and 59 for a nonzero child. Direct launches had no parent wrapper.

## Compare across the OS restart

The retained Windows boot times changed from 11 December 2026 at
15:53:30 UTC to 29 December at 02:55:15 UTC. The pre-restart copy
predated the second boot. All eleven names and SHA-256 values matched
the retained pre-restart digest and the closed reference. The original
worker and launcher matched their [published hashes](ct38-windows-restart.md).

Use a fresh copy per row in the matching lab's empty `state` slot.
Grant only read and execute access to kmpstage on that copy. Retain
the originals. Wait for exit and verify the source and copy after
each call. The following are actual **child** exits in order.

| Input | Commands | Child exits |
| --- | --- | --- |
| Original build, pre-restart snapshot | jafter, jreopen twice | 186, 0, 0 |
| Guarded build, same snapshot | jafter, jreopen twice, jverify twice | 186, 0, 0, 0, 0 |
| Empty completions | jreopen twice | 69, 69 |
| Missing participant | jreopen, jverify | 184, 0 |
| Missing completion | jreopen, jafter | 221, 186 |
| Conflicting completion | jreopen | 223 |
| Pending, no decision | jinspect, jreceipt, jverify, jreopen, jafter | 0, 216, 187, 187, 208 |
| Wrong participant | jreceipt twice, jafter | 218, 218, 208 |

The three original calls matched the pre-restart results. All 23 calls
printed the recovery hold and left file names and bytes unchanged.
The missing participant shows why verifying a decision alone cannot
establish both rounds. No launcher or worker remained between calls.

## Build and limits

Windows x64 Blood check and build passed. The final eight worker and
twelve launcher sources matched the checkout. The earlier build and
its evidence remain separate. The tested journal used the disposable
`ct38role` directory. Other provider modes pointed to the earlier
provider image and receive no credit for these checks. The later
[policy comparison](ct42-policy.md) used a different worker and launcher.

| Final image | SHA-256 |
| --- | --- |
| Journal worker | `5E9E4320157C991495D36FEDE448FA91D5800021733CF4A2A00D5F24F7C9B635` |
| Launcher | `50F90878A20A9A57D9F4A6C7C347329C1366EACA07E1E78405ED0A90D7D9BAC4` |

The token check establishes only the running worker's Windows role.
It cannot authenticate the caller, executable, user, device or latest
decision. This post-login comparison did not observe cold locked startup,
fresh authorized unlock or new traffic across the reboot. The Vault
and both persona keys were outside the experiment. No recovery grant.
