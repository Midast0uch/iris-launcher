# 02 · How do you know it’s Sam?

Imagine Sam sends you a link to start a private chat. A familiar name and photo appear. Anyone could have copied those. How can your computer tell which device should get your messages?

There are three separate questions.

1. **Identity.** Which account is claiming to be Sam?
2. **Authentication.** Can this laptop prove it controls a key that Sam’s account approved?
3. **Authorization.** What is that laptop allowed to do in this particular conversation?

Even a perfectly genuine device might have no permission to invite other people.

## A signature you can check without copying the stamp

Imagine a special stamp that only Sam keeps. Everyone else can have a matching inspection tool. That tool can tell whether Sam’s stamp marked a particular document. Changing one word breaks the match.

The stamp is a **private signing key**. The inspection tool is a **public key**. The mark on one document is a **digital signature**.

A signature helps prove who controlled a key and what they signed. It does not hide the document. **Encryption** is the separate job of making the contents unreadable to outsiders.

There’s one more limit. A stranger can make a perfectly valid stamp and label it “Sam.” Comparing your contact details with Sam in person, or through a channel you already trust, helps connect the key to the human.

## Why does Torus have two account keys?

Torus plans to require two different kinds of signature on the same device approval. Their technical names are **BIP340**, used for the Nostr identity, and **ML-DSA-44**, a post-quantum signature scheme. You can think of two different seals on a device certificate.

Both seals must describe the same laptop, permissions and approval. A seal from an old approval cannot complete a new one. Both private keys stay inside the main Vault.

They belong to the same person in the same Vault. This is different from two people independently approving an expense. If someone controls the whole Vault, two algorithms alone cannot protect it.

## Three things people call an invitation

| Everyday description | Torus term | What it lets you do |
| --- | --- | --- |
| “Here’s how to reach me.” | Contact invite | Start the process of becoming contacts |
| “This is my new laptop.” | Device pairing | Prove a device holds its own key and request specific rights |
| “Here’s what this device needs to join our conversation.” | MLS Welcome | Establish the proposed group state on that device for inspection |

Pairing your own second laptop happens separately from adding Sam as a contact. In the design, the two devices briefly use a private test conversation. That temporary room has no chat history. Even a successful pairing gives the new device no automatic invitation to every room.

## What happens inside a chat invitation?

Picture a club with a membership book. Every time an approved change takes effect, the club starts a new numbered edition.

- A **KeyPackage** is a device’s public invitation material. The device keeps the matching private part. Treat the public offer like a numbered, one-use return envelope.
- A **proposal** is a requested change, such as adding Sam’s laptop.
- A **commit** applies a set of changes. It moves the group to a new edition, called an **epoch**.
- A **Welcome** lets the new device enter that edition. The device must check who is there and which rules apply before Torus opens the chat.

The book analogy has a limit. Changing the edition also changes the cryptographic material used to protect messages. Removing a lost laptop should prevent it from reading future messages after the change takes effect. It cannot erase anything already copied onto that laptop.

**Quick check.** If a Welcome is genuine, should Torus automatically accept it?

No. A real member can send a genuine invitation that includes an extra rule you never approved. That’s exactly what we investigated in the lab.

[Guide home](README.md) · [Next · One message](03-one-message.md)
