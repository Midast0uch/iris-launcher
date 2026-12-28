# 05 · My PC shut down. Should I send it again?

You mail Sam a change of address. Tomorrow a copy of your letter lands
in your own mailbox. **Did Sam update the address book?**

You can recognize every word and still have no idea. The copy is an
**echo**. A reply from Sam saying “I saved your new address” would tell
you much more.

## What happened in the lab?

In a v3.9 test, we saved a proposed change to a chat and closed the test
programs. After reopening, we handed the encryption library its own
proposal again. It treated the echo as a reason to apply the change.
The test used a disposable copy. No real chat changed.

Blood could stop the echo before the library saw it. In a separate test,
a second device identity sent back an encrypted reply about the exact
change. Both identities ran inside one program. We could verify which
one replied. We still needed proof that the change would survive a
shutdown on the other device.

## What should Torus do on restart?

Imagine keeping a notebook beside the outgoing mail. You write down the
letter’s tracking number and destination before handing it over. If the
power fails just then, your note tells you where to start checking.
Torus calls its encrypted notebook a **journal**.

| What the journal and other evidence show | What Torus should do |
| --- | --- |
| The message never left the outbox. | Check that you still have permission and the recipients are still correct. |
| The handoff may have started. | Hold the message and check what happened before trying again. |
| Sam’s device confirmed saving this exact message. | Record that result once. A late reply must not trigger another send. |

An old notebook can be perfectly legible and still be out of date.
Suppose someone removed a lost laptop from the chat while your PC was
off. Torus must check current permissions after you unlock it. If it
can’t verify them, it should pause that chat and explain why. Other chats
can continue if their checks are independent.

## What still needs proof?

In the [Windows experiment](../wave0/evidence/recovery-v3.10.md) we closed
the program just before and just after it recorded a decision. Both times
it reopened correctly. Then we gave it an older copy of the notebook.
It made the same decision again. A missing entry could mean that the
program stopped too soon, or that the notebook is out of date. To tell
the difference, Torus needs a current record kept somewhere independent.
Until it has that evidence, it should wait.

## Why a signature alone cannot settle it

Imagine calling Sam and asking them to read the last page of their notebook.
You recognize Sam’s voice. But if you both restored yesterday’s notebooks,
you can agree and still miss today’s entry.

In the [signed trial](../wave0/evidence/recovery-v3.11.md), one program
remembered today’s entry while we reopened the other program. It spotted
the old copy. When we gave both programs yesterday’s page, they agreed
again. That’s why v3.11 calls for a witness that can keep its place even
when the PC goes back in time. A second device you control could do that.
We still have to prove it works.

## What happens when the answer gets lost?

Imagine Sam writes “reserved” beside a seat, then writes “confirmed”.
The phone disconnects before you hear the answer. You want Sam to check
the same booking. A second booking would waste a seat.

The [v3.12 witness](../wave0/evidence/recovery-v3.12.md) keeps those
two steps separate. Merely asking about a reservation cannot confirm it.
A second device could keep that record when your computer is restored.
A protected chip could help too, if it remembers exactly which booking
was confirmed. A number alone cannot tell you whose seat it was.

If the device is missing, Torus should explain the wait and keep your
draft. A timeout cannot appoint another device to take bookings.

If two copies of “Meet at 6?” arrive, Sam should see one
message and get at most one alert. If you deliberately send it twice,
Sam should see both.

[Guide home](README.md) · [Previous · Inside the lab](04-the-lab.md) · [See the recovery tests](../requirements.md#t027b-v39-follow-up-2026-12-26)
