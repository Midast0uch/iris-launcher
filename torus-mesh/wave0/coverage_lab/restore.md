# Which records remember an action after restore?

HEKAU v3.13 · Wave 0 · T0.2.7b · CT-51, CT-52 and CT-55 remain open

**Keeping one record helped only when that record changed during the
action.** The former writer checked both destinations but wrote to just
one. The other destination looked exactly the same before and after the
action. Restoring the coordinator and the selected destination erased
all local evidence of that action.

## Windows comparison

Use the [coverage lab](README.md) build 2 and a fresh directory per row
and operation. For each former writer, take a snapshot before cutoff
and another immediately after its flushed effect, still before cutoff.
For the successor, use the activated position before the new action and
the position after its effect. Keep the matching approval and historical
inputs fixed. Run the same operation again in a fresh process on copies.

Each digit selects the **before** (0) or **after** (1) copy in coordinator,
east, west order. Entries are observed process exits from [decide](main.blood).
The two former columns use different completed actions.

| Copies | Former east | Former west | Successor |
| --- | ---: | ---: | ---: |
| 000 | 16 | 16 | 16 |
| 001 | 16 | 33 | 27 |
| 010 | 33 | 16 | 27 |
| 011 | 33 | 33 | 27 |
| 100 | 27 | 27 | 43 |
| 101 | 27 | 27 | 27 |
| 110 | 27 | 27 | 27 |
| 111 | 27 | 27 | 15 |

- **16** appended one effect in the copy. The separate record of the
  first completed action establishes that this was a repeat.
- **27** held on a reservation. **33** refused a former writer.
  **43** reported inconsistent state. None resolved the prior outcome.
- **15** recognized the complete successor record as a duplicate.

The former path reserved at the coordinator and recorded acceptance at
the selected destination. The successor reserved at both destinations
and recorded acceptance at the coordinator. All three paths consulted
all three records. The 24 runs represent 15 distinct triples of input
bytes and 16 distinct combinations of those bytes and the requested
operation. Five runs repeated an action. The repeated labels reflect
unchanged destination bytes and do not estimate a probability.

## Additional controls

For each former writer, repeat rows 001 and 010 with the opposite
destination requested. Keeping only the original accepting destination
refused both attempts (33). Keeping only the unchanged destination
allowed both attempts (16).

| Same copied inputs, former west request | Historical build 1 | Revised build 2 |
| --- | --- | --- |
| Successor effect retained, west restored before cutoff | 16, one effect became two | 33, one remained |
| Before cutoff, coordinator absent | 16, zero became one | 42, zero remained |

The last comparison used separate copies for each binary. It demonstrates
the difference between the two clients. An accepting store independent of
those clients has yet to enforce retirement. An absent file also cannot
establish how separate scopes behave during a network outage.

All 32 processes matched the recorded expectations, with empty stdout
and the recovery hold on stderr. The comparison counted effects before
and after each process and checked unchanged records on every refusal,
hold and duplicate. All 726 retained files passed recheck. The snapshots
outside the restored directories served only as measurement evidence.
They supplied no authority to the writer. Recovery remains held.

## Can the remaining files tell whether the append happened?

Four pairs gave identical inputs after different histories. In one history
the process stopped after reserving and before appending. In the other it
appended once and the comparison restored selected records. Each pair
used the same original approval, signer and historical inputs. Earlier
successor interruption fixtures had a different signer, so these controls
repeated both interruptions from the matching activated position.

| Stop before effect | Stop exit | Completed action after partial restore |
| --- | ---: | --- |
| Former east reservation | 86 | Former east 100 |
| Former west reservation | 86 | Former west 100 |
| Successor after east reservation | 91 | Successor 010 |
| Successor after both reservations | 92 | Successor 011 |

All ten input files matched by SHA-256 in each pair. The three records,
approval and six historical inputs therefore gave the reader the same
view after zero or one prior effects. Each fresh retry returned 27 with
the same hold message and no change to the three records. The four stops
and four retries added eight processes. All 124 additional files passed
recheck. A surviving reservation can prevent another append while the
original outcome remains unknown.
