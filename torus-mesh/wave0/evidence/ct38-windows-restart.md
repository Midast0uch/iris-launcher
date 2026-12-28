# Windows CT-38 · fresh messages after process exit

**2026-12-28 · 7b still held.** Two disposable participants at epoch 2
exchanged one new encrypted application message each. The worker and
launcher exited. A new worker reopened both participants, checked the
first exchange and sent another message in each direction. Two later
read-only launches verified both rounds and duplicate refusal. All of
this happened on one Windows PC. No user message or recovery effect
left the lab.

## Scope

The [Blood diagnostic](../mls-kmp-170/worker/restart.blood) uses the
same pinned mls-kmp 1.7.0 JVM provider and Windows protection as the
[receipt experiment](ct45-windows-receipts.md). Both participants run
in one AppContainer worker per launch. No relay or IRIS service took
part. A fresh process is required for each command. The five original
files from [base-published](ct47-windows-hold.md) remain unchanged.
The lab reuses only disposable provider snapshots and fixed test data.

The [journal](../mls-kmp-170/worker/journal.blood) requires the existing
decision, verifies the receipt privately and compares the exact saved
sender before entering the experiment. No command creates or repairs
that decision. A matching local decision still cannot establish freshness.

1. Reopen the sender from the decision and the peer from the reply.
   Require epoch 2, no pending commit or proposals, the same group ID,
   two ordered members, matching identities and public signing keys.
2. Claim the round with a new exclusive file before encryption. Refuse an
   existing claim, existing outputs or evidence of a later round. Use the
   provider's public encrypt and decrypt operations and the fixed CT-38
   application tag. Verify the sender index, epoch, type, body, tag and
   duplicate refusal in each direction.
3. Flush each protected participant state with its incoming ciphertext.
   Complete the claim only after both writes. Windows DPAPI protects
   the ordered pair of incoming ciphertexts together inside that file.
   An empty claim cannot authorize a retry or a successful reopen.
4. On reopen require both frames to match the completion record. Verify
   them from the *preceding* states, then require the saved later states
   to reject them as duplicates. A refusal alone could mean an invalid
   message. Round two carries the JVM SHA-256 digest of each participant's
   actual incoming round-one frame as synthetic application data.

The completion record binds the two ciphertexts. It neither attests to
every byte of both snapshots nor survives a rewind of the entire device.
The read verifies observed message progress and public membership.

## Build and comparison

Use separate restricted directories under `D:/IRIS/Torus-W0/w312`
and the [existing launcher procedure](ct47-windows-candidate.md#reproduction).
Keep evidence folders intact. On Windows x64, Blood 0.0.21 revision
8cbab21a passed `blood check --all-errors` and `blood build -o` for both
packages. The final eight worker and twelve launcher files matched Home
by SHA-256. Use kmpstage read and execute access for existing records.
Only the new round experiment required write access in its disposable
state directory. Direct execution of the final worker returned 90.

| Build or file | SHA-256 |
| --- | --- |
| ct38restart worker | `44AA70281C74951BCC49E0198FC65D3A04691F7F7C00053B6A8056BA9DF4D378` |
| ct38restart launcher | `13FC63A5C122CF9D4AA908A1B42BA3402D131FF55CB0E37D2F77DB934C511934` |
| ct38closed worker | `2BBCAA5B9957FEACBEC8249C8FDD5718EA00B498DF7BDBFA624ED6DF2BA501AA` |
| ct38closed launcher | `475822DCFEEA795AD1DF6BC0A333BD5611FA2C816E8C210C1E2E024DFDE23C88` |
| Final restart.blood | `0FC8362F3FE31C8D90B67C1874FC2363C552059E7BBFD8E44C1EAE7F6AAEAE25` |
| Final journal.blood | `7217E97212EFAF9E07E385EEC6A3B1BA69959C16A5849672760520359FC2FABA` |
| Final receipt.blood | `D83614CBB64500979B884B13DA2BBBBE9ECFFB619619B577581C0D4F72B7C2C9` |
| Final isolate.blood | `2FF1F1587E7D540280239BE92D11CBB9037AEA2233A03B07DAC35DC91584F686` |

The earlier ct38restart version accepted both rounds with empty claim
files. It returned 0 twice on `old-no-completion`. The ct38closed build
returned 69 twice on copies of those same inputs. It requires the
completion record and rejects a missing half. Both versions remain in
their own labs. No old record was upgraded in place.

## Final process sequence

Each launcher exit was 0 for worker exit 0, otherwise 59. All calls
printed a recovery hold. The trial waited for exit and checked for no
remaining launcher or worker before each round and after verification.
File names and SHA-256 stayed unchanged on refusals and diagnostics.

| On the same disposable copy | Worker exits in order |
| --- | --- |
| jverify, jreopen, jround2 before round one | 0, 221, 221 |
| jround1, jround1 again, jreopen | 0, 220, 221 |
| jround2, jround2 again, jround1 again | 0, 220, 220 |
| jreopen twice, jverify, jafter | 0, 0, 0, 186 |

Round one wrote protected files of 3,030 and 2,534 bytes and a 598-byte
completion. Round two wrote 3,078 and 2,598 bytes and a 646-byte
completion. The original five files matched after each round. All three
round-one files matched after round two.

| File in ct38closed/closed | SHA-256 |
| --- | --- |
| round1-a.bin | `7D3887245F16DB650AE0D4A25EE9BA00CF4411EEBCB3BE3EA5281056A67F2569` |
| round1-b.bin | `9ACAC7067D6A945F2D85D9E716691D735D01EE986FEE1B9CD632B4FE3EF864C1` |
| round1.lock | `76C2F379C72D791CE1E0F4EFE1FE77FF9419BEC48C99607F50CEAF790EE444DB` |
| round2-a.bin | `4F3C13E7266C3E38C43DD01931373E7791AE0D33404042EE0C0A908B50BF6785` |
| round2-b.bin | `CB3E1A77C63C00399EC6A0AAD7229A642EA02AA19AF229FDD3557FE50875BEE5` |
| round2.lock | `55C6B56EA5E65D77D5BFB3FD1E770C6A1DACFA740B4FB40E5E5C7FABF23A9336` |

## Interrupted and conflicting copies

These are file-level controls. No actual power cut or disk exhaustion
was induced. Use a separate copy for each case.

| Copy | Modes | Worker exits |
| --- | --- | --- |
| Old empty completions | jreopen twice, jround2, jround1 | 69, 69, 69, 220 |
| Replace only round1-a or only round1-b with the other build's copy | jreopen, jround2 | 223, 223 for each |
| Only first claim survives | jround1, jround2, jreopen | 220, 184, 184 |
| First round and second claim only | jround1, jround2, jreopen | 220, 220, 184 |
| Only second round survives | jround1, jround2, jreopen | 220, 221, 221 |
| Missing second participant in round two | jround2, jreopen, jverify | 220, 184, 0 |
| Missing second completion | jround2, jreopen, jafter | 220, 221, 186 |
| First completion copied as second | jreopen | 223 |
| Writer locked | jreopen, jround1 | 185, 185 |
| round2-a locked, then available | jreopen locked, then twice unlocked | 184, 0, 0 |

## Receipt and recovery controls on the final worker

The [receipt build](ct45-windows-receipts.md) did not reach exit 218.
On the final build, a copy of the sender's pending file in the peer slot
carried **the exact expected frame but the wrong participant**. The
receipt diagnostic rejected it twice. This exercises the group check,
without attributing the result to an isolated signing-key mismatch.

| Input | Modes | Worker exits |
| --- | --- | --- |
| Wrong participant | jreceipt twice, jafter | 218, 218, 208 |
| Pending with genuine reply | jinspect, jreceipt, jlock, jrevoke, jreject, jreceipt | 0, 216, 219, 203, 153, 216 |
| Same, no decision | jround1, jround2, jreopen, jafter | 187, 187, 187, 208 |
| Outgoing frame copied as reply, decision present | jverify, jprior, jround1, jround2, jreopen | 217 each |
| Unrelated pending operation | jverify, jprior, jround1, jround2, jreopen | 148 each |
| Decision truncated to 31 bytes on a copy | jround1, jround2, jreopen, jafter | 69, 69, 69, 186 |
| Original complete decision without round records | jverify, jprior, jverify, jreopen, jafter | 0, 209, 0, 221, 186 |

## Fresh group control

Start with only a writer lock in a new writable disposable state folder.
Close each launcher before the next call. No previously saved group
participated in this control. Only jseed and the first successful jreply
wrote files. The result establishes local possession with no new decision.

| Modes | Worker exits |
| --- | --- |
| jinspect, jseed, jinspect, contended jreply, jafter, jreply | 184, 0, 0, 185, 184, 0 |
| jreply, jreject, jrevoke, jlock, jreceipt, jinspect | 191, 153, 203, 219, 216, 0 |
| jbefore, jverify, jinspect, jafter, jverify, jreceipt | 208, 187, 0, 208, 187, 216 |

The final ct38closed build ran 92 launcher calls. The initial sequence
used 13, the interrupted and conflicting copies used 29, the receipt and
recovery controls used 32 and the fresh group used 18. These counts
exclude direct execution and the earlier builds.

**Keep [CT-38 and CT-39](../../tasks.md#L202-L221) open.** Neither the
process restart nor a local match establishes fresh Vault unlock, device
protection, independent continuity, real delivery, epoch advancement or
an OS reboot. A trial marker cannot settle a lost decision. No persona
keys were involved.
