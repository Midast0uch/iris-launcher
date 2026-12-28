# 03 · Where does “Meet at 6?” go?

Imagine it’s 4:30. You and Sam already have a private chat. Your PC is
online, but Sam’s laptop is shut. You type **Meet at 6?** and press Send.
Where can those words go while the other computer is asleep?

Think of a sealed letter waiting at a post office. You can drop it off
while Sam is away. The clerk can give you a slip to prove you left it
there. You still need an answer from Sam before you set the table for two.

This is how Torus v3.12 plans to handle that trip. The team is still testing
the security needed for it in Wave 0.

## 4:30 · Your PC keeps a copy

The words you typed are **data**. Your computer represents them as a
series of numbers called bytes. Torus also needs a way to tell this send
apart from every other send. Think of a tracking number printed on your
slip. Torus calls it a message ID.

**Local storage** means keeping data on your own device. Before Torus
shows **Queued**, it must save an encrypted copy of the pending message
and its ID on your PC. That way, a restart won’t empty your outbox.
If your own internet connection goes down, the message can wait there.
You can cancel while the first attempt to send it has yet to start.

## 4:31 · Several post offices take the letter

**Networking** is how your PC moves bytes to other computers. For those
computers to understand each other, they need shared rules. A set of rules
like that is called a **protocol**. Two protocols have different jobs here.

- **Messaging Layer Security (MLS)** protects the letter. It lets the
  devices in your chat encrypt messages and check who sent them.
- **Nostr** gives your PC a way to post a record to a server and gives
  Sam’s laptop a way to ask for records later. That server is called a
  **relay**. It plays the part of the post office.

Torus plans to send the sealed message to several Nostr relays. If one
closes or deletes its copy, another might still have it. There’s no
guarantee any relay will keep it forever.

During **Sending**, your Wi-Fi might cut out just as a relay takes the
message. Did the relay miss the letter, or did you miss the slip?
Torus must keep the original ID and check what happened before retrying.

## 5:15 · Sam opens the laptop

Suppose two relays return copies. Sam’s Torus checks the chat, the
verified sender and the message ID. Sam should see one message and get
at most one notification. If you deliberately send “Meet at 6?” twice,
each send gets its own ID. Sam should see both.

Here’s how to read the evidence on your end.

| What you see | What you know |
| --- | --- |
| Accepted | At least one relay took the message. Sam could still be offline. |
| Delivered | Where supported, Torus verified that Sam’s device confirmed saving this exact message. |

Neither tells you whether Sam read it. Torus plans no read receipts.
Only Sam can tell you whether six works.

## Could you hand it straight to Sam?

A later phase plans to use **iroh** to try a direct connection when both
devices are online. If that fails, an iroh relay can forward live traffic.
The Nostr post offices still have a job when Sam’s laptop is off.

One last limit of the envelope matters. A relay can see when you connect,
your internet address and the size of the message. Those clues are called
**metadata**. Sealing the letter protects the words inside. It can’t hide
every detail of the trip.

[Next · Inside the lab](04-the-lab.md)
