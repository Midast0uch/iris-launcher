# HEKAU v3.12 · Wave 0 · T0.2.7b · Disposable checkpoint lab

29 December 2026, 15:24:26–15:24:33 UTC. All eleven observations matched.
Recovery held throughout. CT-47 remains open. Do not repeat this single-use run.

The current Data Protection Keychain item detected an older application
file and a different decision at the current sequence. The item stayed at
generation 2. The Windows receipt independently matched the second file
and differed from the older file. Receipt comparison was external to Blood.

## Transfer and build

The rejected ZIP was retained without execution. HEKAU-Mac-Lab-02.zip
was 430662 bytes. SHA-256 values matched the handoff before extraction.

| Input or result | SHA-256 |
| --- | --- |
| Replacement ZIP | 55c3227178d06f41258b54e17b750662b8580f6042b7b86355863b199152fe3d |
| SHA256SUMS | a34185b990a80e5d7eb06c4e6506f3e721845e525887a0aa2343f6cd49bb0d77 |
| Linked executable and unsigned packaging copy | b50e8b8aac7d052c1e58e868db79b324f2c4b9ee41fe093bbb08869ec67fbed5 |
| Restricted executable | 1ab6ad00224070514d154033c27568f19d01f9a6fb5dbe465f96a12a71167395 |

After reading the README, the fresh extraction was moved from the Hekau
root to a private physical directory outside both trees before linking.
All 42 entries passed before and after the run. Exact input list and all
33 arm64 Mach-O objects verified. Reviewed both Blood files and template.
No local source rebuild or independent Astra review. Astra was unavailable.

Apple Silicon, macOS 27.3.1, Xcode 27.3, Apple clang 21.0.0, SDK 27.3,
deployment target 15.0. Dependencies were Security, CoreFoundation and
libSystem. Link, credential-free symbol probe, unsigned build and restricted
build each exited 0. Unsigned packaged bytes matched the linked file.

The new org.hekau.wave0.checkpoint.lab app used the existing Apple Development
certificate. The signing identity inventory was unchanged. The new profile
covered this Mac from 2026-12-29 15:23:37 to 2027-01-05 15:23:37 UTC.
Strict signature verification passed. The leaf certificate matched the
profile and existing identity. Hardened runtime enabled, no debugger grant.
The sole effective access group matched the prefixed lab application ID.

## Observations

Each row used a fresh signed process with a verified working directory.
All eleven stderr captures reported recovery held. The public synthetic
item was scoped to this lab, non-synchronizing and requested unlocked,
device-only accessibility. No Stage E resources were used or changed.

| Step | File and operation | Exit | OSStatus | Observation |
| --- | --- | ---: | --- | --- |
| 1 | First check | 21 | lookup=-25300 | Missing item |
| 2 | First create | 0 | add=0 | Created once |
| 3 | First check | 0 | lookup=0 | lab_match=1 |
| 4 | Second check | 31 | lookup=0 | File ahead, held |
| 5 | First check | 0 | lookup=0 | lab_match=1 |
| 6 | Second advance | 0 | lookup=0, update=0 | Updated once |
| 7 | Second check | 0 | lookup=0 | lab_match=2, Windows receipt matched |
| 8 | First check | 31 | lookup=0 | Older file held, Windows receipt differed |
| 9 | Changed check | 31 | lookup=0 | Same sequence, changed decision held |
| 10 | Empty check | 20 | No Keychain call | Missing file held |
| 11 | Second check | 0 | lookup=0 | lab_match=2 |

Fixture SHA-256 values were identical before and after all steps.

| File | SHA-256 |
| --- | --- |
| First | e4fd6e48e5a876544f5a2eb016e6e91b3f657fee0244d4184d553b6759240ade |
| Second and independent Windows receipt | ad17f61bcc10791c1851a7da07bb5d7dff02e4eeca37aa06ef8112a63976c555 |
| Changed | 2a1e221658e8c58615ef8fde3cf5b9527f58a62f2c9b04d50ae6365ea0181bd2 |

No retry, deletion, downgrade or replacement. Leave the item at 2.
Selecting a different fixture simulated restoring only the application
file. No physical restore, simultaneous rollback, hardware attestation,
power-loss durability, atomic compare-and-swap or authenticated writer
protocol was tested. Agreement cannot rule out a newer decision. No
recovery authority follows from this trial. Remain at T0.2.7b.
