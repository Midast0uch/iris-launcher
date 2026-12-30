# Which work can continue during a hold?

HEKAU v3.13 · Wave 0 · T0.2.7b · CT-55 · Windows local comparison

A has a pending claim. B has a separate, explicitly approved action.
The comparison varied whether B depended on the same writer authority,
grant history or accepting store as A. In each comparison the controller
either withheld the exact file or held it exclusively.

| Dependency unavailable to A | B uses all its own records | B requires that same record |
| --- | --- | --- |
| Writer authority | One acceptance | Held |
| Grant history | One acceptance | Held |
| Accepting store | One acceptance | Held |

Across both modes, all six independent cases accepted once (16), returned
duplicate (15) and read back the historical acceptance (46). All six
dependent cases held every request while the record was absent (42) or
busy (36). No fallback selected the other record, even though it was
available. The comparison rechecked the original after releasing the lock
or supplying the exact withheld file.

A reopened read-only as pending (27) in every case. B reopened as 46
where previously accepted and as unknown (41) where held. For the latter
six cases a separate explicit B submission after the dependency returned
accepted once. A stayed pending. The pending A prefix and both unsent
drafts survived. The reader never submitted A.

Changed authority, grant and store inputs held with 33, 34 and 43
respectively. An unknown dependency binding held B with 31 and left
A readable as pending. All 99 exits across 16 cases matched the expected
observations. Each process had empty stdout and reported the recovery
hold. All 1,164 retained files passed recheck.

## Reproduction and limits

Stage [scopes.blood](scopes.blood) as the **only** main.blood using
the [Windows setup](README.md), omitting receipt.blood. Keep the two
executables and their inputs in separate directories. The controller
prepares synthetic files with the exact initial strings in
`dependency_check`. Prefix the shared owner, grant and store names
with `a-` and the independent ones with `b-`. Use the .hk-lab suffix
throughout, ASCII without a newline. Keep binding fixed at `none`,
`owner`, `grant` or `store` for the run. Preserve draft-a and draft-b
outside the decision inputs.

Use fresh processes for `read-a`, two `submit-b` requests and `read-b`.
After reconnect read A and B before any further B operation. Count the
actual acceptance across both stores, including a final comparison of
the previously unavailable file. Compare draft bytes after every process.

This is a local dependency check with fixed, trusted input assignments.
A full network partition, live grants, authenticated scope registration,
independent storage custody, draft editing and actual message delivery
remain untested. The local binding file cannot establish independence
after a restore. This comparison grants no recovery credit.
