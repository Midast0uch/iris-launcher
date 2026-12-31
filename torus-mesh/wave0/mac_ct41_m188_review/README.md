# HEKAU CT-41 · M188 cumulative Windows source review

Wave 0 T0.2.7b. Recovery held. Offline review only. No launcher,
runtime approval, key generation, profile changes or installation.
This is a standalone source set. Do not apply it to the M120 tree.
The fixed Windows dependency paths are historical fixture inputs.

## Verify before review

Preserve raw LF bytes. Verify the independent digest of SHA256SUMS,
then the 42 entries and the exact file list. Use fresh separate
directories. Copy policy/*.blood for policy. For each peer copy
peer/*.blood except main.blood. Add peer/main.blood for ordinary
or variants/NAME.blood as main.blood for the other three peers.
Require the exact file list and every digest in NAME.sha256 for
each directory. Policy has 10 inputs and each peer has 23.
Use pinned Blood 0.0.21. Do not execute any linked image.

## Review targets

| NAME | Fixed slot | Identity only | Held diagnostic |
| --- | ---: | ---: | ---: |
| policy | 0 | 240 | 230 |
| ordinary | 1 | 241 | 231 |
| ordinary-early | 2 | 242 | 232 |
| basic | 3 | 243 | 233 |
| basic-early | 4 | 244 | 234 |

Each package enters main.blood. Check worker_role before dispatch.
The three arguments are hold-ct41-NAME, literal 0 and a fresh nonzero
32-character lowercase hexadecimal launch label. The separate
check-ct41-NAME identity control returns before provider startup.
No caller selects a variant. Inspect route.blood and marker.blood.
Expected stdout is exactly 41 bytes, HKT1|<label>|<three-digit status>
without a newline. Require empty stderr and the exact raw child exit.
Legacy 68, 137, 208 and launcher 59 cannot establish completion.
In particular, policy case seven can fail with 137.

A future dedicated parent must bind one fixed path, verified image,
role, command, label and expected result. Reject caller arguments.
Independently verify the suspended image and loaded origins, retain
image custody through termination, bound the wait and both streams,
consume the observation once and require successful cleanup. A marker
alone proves no identity. No historical launcher or setup fallback.
These are review requirements. No Windows execution is claimed.
