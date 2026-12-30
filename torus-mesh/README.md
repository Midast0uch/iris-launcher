# HEKAU

HEKAU is a private messaging project in the IRIS Home repository. Home and
IRIS Voice are clients. Neither host owns the messaging engine or either
persona key. The network-denied Vault keeps both keys.

**v3.13 · Wave 0 · T0.2.7b · Recovery held.** A receipt tells us what
happened. A separate, current permission determines what may happen next.
[Restoring a policy file](wave0/authorization_lab/README.md) revived an
old approval in a disposable trial. [The new contracts](design.md#owner-checkpoints)
require independent evidence of the latest decision, permission and effect.
The [Mac comparison](wave0/acceptor_lab/README.md#physical-comparison-with-the-mac)
suppressed a duplicate while the accepting order survived. During the
[joint rewind](wave0/joint_guard/README.md) Windows still saw the later
state until its copy of the Mac measurement changed. No qualified source
of current state survives a full restore of both computers. Dependent
operations stay paused. CT-46, CT-47 and CT-53–55 remain open. No live use.

HEKAU retains the historical Torus names for the project directory, Core,
protocols, signed identities, fixtures and historical evidence. A branding
change never moves credentials or resets authority.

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
