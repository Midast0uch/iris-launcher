# Torus Mesh

Torus is a private messaging project in the IRIS Home repository. Home and
IRIS Voice are clients. Neither host owns the messaging engine or either
persona key. The network-denied Vault keeps both keys.

**v3.12 · Wave 0 · 7b stopped.** A signed reply can still describe an
older decision. Torus needs independent evidence of the latest decision
before it can safely resume. No live use.
See the [standalone witness trial](wave0/evidence/recovery-v3.12.md).

| Start here | Purpose |
| --- | --- |
| [Personal guide](guides/README.md) | Learn how a message moves and what can go wrong. |
| [Requirements](requirements.md) | Owner decisions and acceptance criteria |
| [Design](design.md) | Trust boundaries and contract tests |
| [Tasks](tasks.md) | Work order and gates |
| [Maintenance rules](AGENTS.md) | Required checks for future changes |
| [Wave 0 source](wave0/README.md) | Standalone Blood experiments and external inputs |
| [Original brief](brief-2026-10-22.md) | Historical vision |

This subtree is the source of truth. Keep build tools, third-party libraries,
compiled binaries, stores, test credentials and account material outside Git.
The proof packages are experimental. A production application is still pending.
