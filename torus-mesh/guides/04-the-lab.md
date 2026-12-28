# 04 · Why we’re testing invitations before building a chat screen

Imagine two invitations to the same club. Both list the same people. One also adds a rule about which identity documents members must support.

If you can see only the guest list, you can’t tell which invitation you received. That was our engineering problem in Wave 0.

## What changed in the v3.6 and v3.7 experiments?

We made separate, disposable groups. In one case the sponsor added a member. In the other, the sponsor also changed a group rule. We tried a similar change after the new member had joined.

The rule has a technical name, **RequiredCapabilities**. Our test required support for a basic type of identity document. The rule itself was harmless. We picked it because we knew exactly what changed and could check whether the recipient noticed.

| Question | Wire trial in v3.6 | Bouncy Castle trial in v3.7 |
| --- | --- | --- |
| Could the recipient’s encryption library open both kinds of invitation? | Yes | Yes |
| Could Blood see the complete list of group rules through the interface we tested after joining? | No | Yes, for the cases tested |
| Could Blood distinguish the extra rule in the resulting state after a later update? | The reported update alone lacked the detail | Yes |
| Is this enough to select the engine for real chats? | No | No |

These were separate experiments using the same idea. We haven’t proved that these two libraries can exchange live messages in both directions.

## How can a library know something that Torus can’t see?

Think of the dashboard in a car. The engine may track a temperature that the dashboard never displays. You can know the engine started without knowing whether it is running too hot.

The **API** is the set of controls and readings a library offers to a program. A **binding** lets one programming language use those controls. An important reading can exist inside the engine and still be missing from the binding.

Wire uses an encryption implementation called OpenMLS. OpenMLS has a way to [inspect a proposed membership before joining](https://book.openmls.tech/user_manual/join_from_welcome.html). The Wire interface we tested gives Blood less information.

Bouncy Castle is a different implementation. Blood calls it through **JNI**, the Java Native Interface. A **JVM**, or Java Virtual Machine, runs the existing Java library. We wrote the Torus test in Blood. It could read the group rules from the recipient’s own result.

## Why we keep talking about restarts

Imagine booking the last seat on a flight. Your payment goes through. Before your ticket appears, the computer shuts down.

On restart, the airline needs to know whether it sold you the seat. Charging you again could be wrong. Selling someone else the same seat could also be wrong.

A chat invitation has a similar problem. Torus needs to remember three connected facts.

1. Which one-use invitation material did the device use?
2. Which exact group state did it verify and approve?
3. Was that decision saved before anything went out to the network?

A **transaction** lets related changes succeed or fail together. A **journal** records the steps so Torus can investigate an interrupted operation. If a message may already have left the computer, undoing a local change cannot pull it back.

In the v3.7 trial, Bouncy Castle 1.87 let us inspect a running group. We found no supported way to save that whole group and reopen it after shutdown. Saving the visible member list would lose private information the devices need to continue the conversation.

In [v3.8](../requirements.md#t027b-v38-windows-process-restart-and-stop), a separate Wire test reopened a chat after all the test programs exited. That still left a question. What if a message had already left the computer when it shut down?

## How to read our progress reports

| Term | Plain meaning |
| --- | --- |
| Wave 0 | Prove the risky parts before inviting anyone to depend on them |
| 7b | The current step for identity, device and group safety |
| CT-36 | Check the exact invitation or update, including what survives an interruption |
| CT-37 | Compare providers and prove that independent implementations can work together |
| Passed locally | A specific experiment worked on this PC |
| Blocked | Evidence needed for the next decision is still missing |

**Try this thought experiment.** Your laptop shuts down after it opens the invitation but before it saves the group. Would you trust a green “Joined” button when it restarts?

I’d want Torus to show that it recovered the exact approved group and accounted for the one-use invitation. If it can’t do that, it should pause that conversation and explain what needs attention.

[Guide home](README.md) · [See the v3.7 experiments](../requirements.md#t027b-v37-windows-trial-and-stop) · [Next · Recovery](05-recovery.md)
