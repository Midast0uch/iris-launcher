# When does a one-time invitation become spent?

HEKAU v3.13 · Wave 0 · T0.2.7b · Windows source review at `4cde52c`

**Open.** The Windows worker checks a second join on one staged object.
After a restart that object is gone. The worker would need separate
evidence to tell whether a particular KeyPackage had already been used.
This review adds no execution, recovery or admission credit.

## Trace the existing synthetic path

Read [REQ-41 AC26](../../requirements.md#L1643) and
[D65](../../design.md#L407) alongside the pinned mls-kmp 1.7.0 source
at `7f65f0d2ca60d3cb9dab3259d30fd3d6b65ff1ef`.
Provider line numbers below are relative to its common Kotlin MLS package.

| Boundary | What the current path establishes | Missing evidence |
| --- | --- | --- |
| [Create and propose](../mls-kmp-170/worker/welcome.blood#L64) | The worker gets a bundle and supplies the encoded public package to a local proposal. No network offer occurs here. | Durable provider custody before an offer, bound to the exact reference, credential, suite, purpose and expiry. |
| [Stage](../mls-kmp-170/worker/welcome.blood#L80) | In `group/MlsGroup.kt` lines 3694–3714 the provider checks the suite, matches a reference and uses the private bundle during staging. The worker inspects the result afterward. | Exclusive reservation before that call. A later refusal cannot by itself establish that private use never occurred. |
| [Join twice](../mls-kmp-170/worker/welcome.blood#L103) | Both calls use the same stage. `group/StagedWelcome.kt` lines 47 and 66–68 keep the joined flag on that instance. | A durable spent record shared by competing attempts and checked across restart. |
| [Save and restore](../mls-kmp-170/worker/welcome.blood#L149) | The worker restores group state and processes a commit. The [seed path](../mls-kmp-170/worker/welcome.blood#L186) then [writes two participant records](../mls-kmp-170/worker/journal.blood#L41) in sequence. | A recoverable link between consumption, accepted group, retirement and journal checkpoint before dispatch. |
| [Reopen](../mls-kmp-170/worker/journal.blood#L92) | A file handle serializes journal work until it closes. The publication probes return before entering the provider. | A lock alone records no outcome. An absent decision or an older consistent pair cannot certify an unused package. |

## Evidence still needed

Use the existing [CT-36 matrix](../../design.md#L1557). In particular,
compare two attempts for the **same** package while tracking an unrelated
package independently. Record reservation, provider use, durable outcome
and dispatch separately. A public reference alone cannot authorize deletion.
After interruption, distinguish a confirmed refusal before private use from
uncertain use. Keep unresolved state quarantined and dispatch held.

A surviving reservation can reject a retry after one store rolls back.
Restoring every record to its pre-reservation state removes that evidence.
Passing the first comparison leaves the second open. Neither a historical
receipt nor a Git revision establishes present authority.
