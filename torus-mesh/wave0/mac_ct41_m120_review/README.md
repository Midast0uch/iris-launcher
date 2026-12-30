HEKAU v3.13 · M120 · T0.2.7b · Private source review only

Use LF throughout. Verify the entire SHA256SUMS inventory before staging.
The enclosed source sets are already assembled. Do not apply earlier deltas.
REVISION.txt identifies the Mac source revision, not a remote branch.

* policy contains the separate eight-file callback diagnostic.
  Its only trial entry is inspect-one-callback 0. Review POLICY.md.
* peer contains the integrated ordinary comparison. Verify ordinary.sha256
  from inside that folder. For each alternate build create a new copy of
  peer and replace only main.blood with variants/<name>/main.blood.
  Verify the corresponding 24-file manifest. Review PEER.md. All four
  use inspect-bound-peer 0. Each image needs an independently verified
  route. No existing launcher route is qualified for these images.
* native contains the Mac simulation only. Stage a copy with peer/inbound.blood
  and peer/boundary.blood for the four-file native.sha256 inventory.
  This driver does not launch a JVM.

Retained historical helpers include unreachable journal and storage code.
Check actual entry reachability and compiled output. Do not replace historical
images. No runtime, profile, access changes, keys, replay, transfer onward,
promotion or recovery are authorized by this package.
