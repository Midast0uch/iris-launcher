# HEKAU · Independent destination observation

v3.12 · Wave 0 · T0.2.7b · Recovery held · CT-47 open

**A restarted client could observe an exact surviving acceptance without
performing the action again.** An empty answer could also be stale by the
time it arrived. A restored destination with a complete older history gave
a fresh empty answer after an acceptance had already occurred.

This is a disposable Windows control. The client and destination ran as
separate processes with separate storage on one host. No physical restore,
authenticated remote receipt, independent hardware or power-loss behavior
was established. No Stage E, Keychain, persona key, Vault, network or
production operation participated. The GitHub conversation is outside
the trial and the runtime.

## Roles

- [Client](client/main.blood) reads a fixed pending request, generates a
  16-byte correlation value through Windows CNG, emits the lookup and
  waits for one bounded response. A fresh process reads its own copy of
  the same pre-action bytes each time. The client never sends an action.
- [Writer](writer/main.blood) exclusively creates the initial destination
  file or appends the single permitted synthetic event. It verifies the
  write count and flushes before reporting success. The lost-reply path
  terminates only this process immediately after flush.
- [Query](query/main.blood) opens the existing destination for reading,
  validates its full contents and answers from that snapshot. It cannot
  initialize, append or repair the destination. It never reads client
  storage. Its only output is a public observation and a hold diagnostic.
- [Shared definitions](shared.blood) bind the run, scope, epoch, actor,
  authority, sequence, operation, event, type, destination and exact
  synthetic output. No roles exchange credentials. The unsigned
  correlation value distinguishes requests. It cannot establish who
  responded or whether a later decision exists.

## Observations

The same live destination remained in place for before, after1, after2
and after3. An external read handle denied writes during ordinary queries.
The controller separately captured the query exit, client exit and file
bytes on either side of the read. No query changed the destination.

| Case | Observed result |
| --- | --- |
| Before acceptance | A valid 29-byte empty history gave query 0, client 40 |
| Lost reply | The writer flushed one 117-byte total record and exited 87 with no response |
| Two new clients | Both saw the exact event, query 0 and client 41. No writer ran between these reads |
| Explicit duplicate | Writer exited 15. The record stayed byte-identical. A third observation returned 41 |
| Normal acceptance | A separate destination returned writer 16, then client 41 with the same event bytes |
| Query-only copy | A copy of the accepted record with only query.exe present returned 41 |
| Delayed empty answer | The writer accepted after the query returned and before delivery. The original client still returned 40. A new client returned 41 |
| Rewound destination | A separate copy of the original valid empty history returned 40 with a fresh correlation value |
| Missing or busy destination | Query 24, no response, client 30 |
| Wrong run, scope, destination, output, event or type, truncated, extended or oversized record | Query 24, no response, client 30 |
| Invalid request or correlation value | Query 2 or 3, no response, client 30 |
| Replayed, altered or extended response | Client 32 |
| Double response or 256-byte input | Client 31 |
| Missing or changed pending file | Client 21 before requesting anything |

All 27 relays used distinct correlation values. All 64 process launches
reported recovery held. The count includes 27 client/query pairs, seven
writer invocations, one client fixture generation and two client input
refusals. All 481 local inventory entries were rechecked.

**Interpretation.** Exit 41 means the queried public fixture reported a
matching historical destination event. Exit 40 means its snapshot held
no record. Exit 30 means no observation was available. None of these
allows a resend, a new grant, a group change, an alert or a recovery.
The client starts from a fixed pending file. No live client transaction
or actual loss of a client acknowledgment was simulated. The destination
writer acts on a pre-bound test vector separately from the client.

## Reproduction

Use Blood 0.0.21 on Windows x64. For each role copy its main.blood and
package.blood and the unchanged shared.blood into a separate empty build
directory on D:. Check the source hashes before building. Run
`blood check --all-errors` then `blood build -o client.exe`,
`blood build -o writer.exe` or `blood build -o query.exe` as appropriate.
Keep originals outside every test. Use private physical directories on D:
without links or junctions. Use only disposable public records.

1. Generate pending.bin once by redirecting `client.exe fixture` stdout
   without text conversion. Keep stderr separate. Expect exit 10.
2. Place writer.exe and query.exe together under hk-sink. Run
   `writer.exe seed` once. Preserve the initial event.bin outside that
   directory. Never recreate a missing destination during observation.
3. Place a fresh copy of client.exe and pending.bin under hk-client for
   every observation. Run `client.exe observe` through pipes. Relay its
   two stdout lines as two literal arguments to query.exe. Never evaluate
   them as shell commands. Pass only successful query output to the client
   as exact bytes with no newline. Close stdin on both success and refusal.
   Use finite controller deadlines. The client itself bounds bytes and
   requires EOF. Record both actual exits and preserve all snapshots.
4. After the baseline observation run `writer.exe lost-reply` on that same
   destination. Repeat step 3 twice. Then run `writer.exe accept` once and
   repeat step 3. Compare all three records with the post-flush snapshot.
5. Isolate the restore and malformed controls in fresh directories. For
   the delayed case capture the empty response, commit on that destination
   before forwarding it, and compare a second query. Keep the inventory
   outside the restored states. Quarantine unexpected I/O or close errors.

## Retained evidence

Home base `99f62558df6e320efa49f62a9af8552a6a99b79e`. Local evidence set
`hekau-destination-01` contains build1, run1 and manifest.csv.

| Artifact | SHA-256 |
| --- | --- |
| client.exe | `bbbdf7c4965d89c17ccc3eb58c026d2766931fa7b805bb3e47fc38ddbc9469e4` |
| query.exe | `15d8a233c222b196b902790ded0fba67201e6bf29ed5976c1ba8c792fe24d919` |
| writer.exe | `e0581b92d376496ac88700f0af75d85eb12d8b291cad183d238a3c4b77322093` |
| Pending input | `0a606693037d3415e12630e6fbb6ffc6fd98280bce7520fbe1eb6449adbd955f` |
| Empty history | `7bd41b8fb8a514cb33930c4858c9b40eae681057b355433068af7b97da716b21` |
| Accepted history | `1b76b73fa1e420470fe634ae8d29ac26d256900cd8b581cd6f4f35b0183e4115` |
| Local inventory | `0a9a0ebb053ad5c5b15d803e34b3f0a2a66e872fbc85e246e219c268469fa49c` |

See [D81](../../design.md#L738-L752), [D87](../../design.md#L927-L944)
and the [earlier acceptance trial](../acceptance_lab/README.md). A future
independent trial still needs a separately continuing, authenticated
destination and current authority checks at the point of use.
