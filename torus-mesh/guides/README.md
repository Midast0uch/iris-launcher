# How Torus works

A personal reading guide for the person building Torus. No programming background needed.

Start with a question. **If Sam’s laptop is switched off, where does your message go?**
That question takes you through most of the engineering behind Torus.

A short answer is that your computer can leave an encrypted copy with a service called a relay. Sam’s laptop can collect it later. The hard part is making sure only the right devices can open it, even if someone loses a laptop or changes the rules of the chat.

## Pick a chapter

| Read | Question it answers | Time |
| --- | --- | --- |
| [1 · The map](01-the-map.md) | What is Torus, and what runs on my PC? | 3 min |
| [2 · One invitation](02-one-invitation.md) | How can I recognize Sam and decide which device can join? | 3 min |
| [3 · One message](03-one-message.md) | How does “Meet at 6?” reach Sam while the laptop is off? | 3 min |
| [4 · Inside the lab](04-the-lab.md) | Why are we testing group rules and shutting programs down on purpose? | 3 min |
| [5 · Recovery](05-recovery.md) | My PC shut down during a send. Is it safe to try again? | 2 min |

If you only have a few minutes, read chapters 1 and 4. Each chapter explains technical words where they first matter.

## Where the project stands

This guide follows **v3.12**. Chapters 1–3 describe the planned experience. Chapter 4 revisits the v3.6 and v3.7 invitation trials. Chapter 5 explains what later tests taught us about recovery. Wave 0 is still at step 7b. No encryption library has passed all the checks for real chats.

The Torus source lives in the Home repository. Home is one way to use Torus. The design requires Torus to work independently, even when Home and IRIS are absent.

The first practical milestone is small. Two people, on two different home networks, should be able to start a private chat with one invite. A message must arrive even if the recipient was offline. Later, each person could invite their own AI into a conversation or share an app they made. Those features depend on the same decisions about identity, permission and delivery.

These notes are for learning. The [requirements](../requirements.md), [design](../design.md) and [task list](../tasks.md) govern the build.
