# Torus Wave 0 sources

These Blood packages are the canonical source for disposable proofs.
Run only the case in the approved task. Some older cases invoke Windows
Hello, change temporary ACLs or require isolated test stores. They are
historical controls and never run as part of the Home application.

| Folder | Role |
| --- | --- |
| [freshness](freshness/) | Historical file comparison and writer race |
| [witness](witness/) | [v3.12 Windows control](evidence/recovery-v3.12.md) with a disposable credential and two signed decisions |
| [continuity](continuity/) | [v3.11 signed recovery trial](evidence/recovery-v3.11.md) with fresh reader processes |
| [proof](proof/) | Windows launcher, isolated Vault and host boundary tests |
| [mls-kmp-170/worker](mls-kmp-170/worker/) | JNI inspection, receipts and [Windows recovery hold](evidence/ct47-windows-hold.md) |
| [mac_observer](mac_observer/) | Windows public challenge verifier. A lab match grants no release authority. |
| [mac_witness](mac_witness/) | Apple Silicon trial. See the [Mac handoff](../MAC-HANDOFF.md) for the original paired build. |
| [bc-187/worker](bc-187/worker/) | Bouncy Castle comparison |
| [up-probe](up-probe/) | Upstream Wire comparison and restart experiments |
| [wire-probe](wire-probe/) | Earlier Wire proofs, including archive7a and native/source snapshots |
| [provider](provider/) and [callbacks](callbacks/) | Earlier signing and binding trials |
| [reference](reference/) | Historical compatibility control using the installed Python C API. Exclude from runtime and independent builds. |

Keep external inputs separate. Several Windows fixtures use absolute paths
on D: to restrict loading. The proof launcher depends on the previously
verified native import libraries, plus wally and nghttp2 DLLs. The current
worker requires the pinned JVM and four JARs. See [provider pins](../requirements.md#t027b-v39-windows-blood-jni-results-and-stop)
and the [v3.10 recovery record](evidence/recovery-v3.10.md) before building.
Stage only source copies from Home in the approved disposable build directory.
Verify hashes against this tree before each run. Never edit a staged copy.

The standalone experiment uses Blood 0.0.21 on Windows x64. Build the
`proof` and `mls-kmp-170/worker` packages separately with `blood build -o`
and their respective output paths in the test record. No Home or Voice
process, account, source directory or backend is needed by those packages.
They do not establish platform qualification or a clean production release.
Keep public vector attribution with the corresponding provider trials.
