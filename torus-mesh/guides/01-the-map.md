# 01 · What runs on my PC?

Picture two houses. You live in one. Sam lives in the other. Each house has a desk, a safe, and a little mailroom by the door. You can send letters to each other without handing the post office the combination to your safe.

That’s a useful way to picture Torus. **Each person controls their own home. Torus gives those homes a way to communicate.** On the first version, each home is a PC.

## Start with three everyday actions

| What you do | What the computer does | Technical term |
| --- | --- | --- |
| Type “Meet at 6?” | Represents the letters as numbers | Data encoding |
| Save a draft and close the app | Keeps those numbers somewhere that survives a restart | Persistent storage |
| Send the message | Moves a protected copy between computers | Networking |

There’s a fourth question hiding in all three. **Who is allowed to do that?** Sam might have permission to read your message. Your assistant might have permission to help write a reply. Neither needs the power to add a new laptop to your account.

## Walk through your house

```text
              YOUR PC                                  OUTSIDE
┌───────────────────────────────────────┐
│ Screen · where you give instructions  │
│                   ↕                   │
│ Vault · checks permission and holds   │
│         both account signing keys     │
│       ↕                     ↕         │
│ Optional IRIS         Mesh            │
│ assistant             ├─ Torus Core   │      encrypted
│                       ├─ MLS library  │ ←── records ──→ relays
│                       └─ Chat history │                    ↕
└───────────────────────────────────────┘                 Sam’s PC
```

**The desk is the client.** It displays a conversation and takes your instructions. A button can ask the Vault for an action. Drawing that button gives the screen no authority to approve the action.

**The safe is the Vault.** It protects the two long-lived keys that establish your account identity. The Vault has no internet access in the design. It can still speak to specific programs on your own computer through a private channel. Engineers call this *inter-process communication*, or **IPC**.

**The mailroom is Mesh.** It can contact other computers. Inside Mesh, **Torus Core** decides which group changes and messages to accept. It keeps track of what is waiting, what was sent and what needs another check.

**The lock maker supplies the MLS library.** A library is a package of code another program can call. MLS means *Messaging Layer Security*. The library handles the mathematics that protect a conversation. Core supplies the rules specific to Torus, such as who may invite a new member.

**IRIS is an optional guest.** Imagine asking someone at your desk to help draft one reply. You can show them the question without giving them your entire filing cabinet. Torus uses permissions called *grants* to limit what IRIS can see and do. Chat history and IRIS memory stay separate.

## Why put walls between programs?

A running program is called a **process**. A **sandbox** is a set of restrictions the operating system puts around a process. For example, Windows can let the mailroom contact the internet while denying it access to the safe’s files.

These walls limit the damage if something goes wrong. There is an important limit. Mesh must handle readable chat text so your device can display it. An attacker who controls that endpoint may see messages. Keeping account keys separate still matters because reading a chat and authorizing a replacement device have very different consequences.

## What does “built in Blood” mean?

Blood is the programming language we use to write Torus. The language is a tool for describing what the computer should do. A protocol is an agreement between computers about what their messages mean. Two programs written in different languages can follow the same protocol.

That’s why we can write Torus in Blood, call an existing encryption library and later replace that library. A replacement still has to understand existing conversations and preserve your decisions. Chapter 4 explains why that last part is difficult.

**Try explaining it back.** If the mailroom needs internet access, why give the safe its own process?

Because the part that receives strangers’ messages needs fewer powers than the part that approves a new device.

[Guide home](README.md) · [Next · One invitation](02-one-invitation.md)
