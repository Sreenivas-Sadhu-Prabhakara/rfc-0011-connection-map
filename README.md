# Connection Map

See why a conversation needs two directions and why extra data channels depend on a primary connection.

[Website](https://sreenivas-sadhu-prabhakara.github.io/rfc-0011-connection-map/) · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0011-connection-map) · [RFC 11](https://www.rfc-editor.org/rfc/rfc11.txt) · [Status](https://www.rfc-editor.org/info/rfc11) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=11)

## Use

Turn an editable list of user pairs and auxiliary counts into a connection inventory and an ordered setup worksheet, grouping shared control connections by remote host.

Audience: Students, teachers and curious network users.

Keep two user pairs on the same remote host, with two and one auxiliary connections. Predict 1 control, 2 primary and 3 auxiliary connections: 6 connections and 12 directional links. Change one host label; explain the extra control connection.

## Run locally

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000. There is no build step and no runtime dependency. Run `node --test` (Node 22 or later).

Assets use relative paths. Once loaded, all interactions and worksheet downloads work in the open tab offline. Offline reload is not guaranteed. Inputs remain in memory and are never sent or persistently saved. No analytics, external fonts or tracking.

## Evidence and limitations

RFC 11 sections 2.2.1, 2.2.2(a)-(c), 2.4.1(a)-(c): directional link pairs, per-host control connection, unique primary per user pair and parallel auxiliaries.

This is an original planning worksheet for one local host. Names are exact, case-sensitive labels after trimming. Control connections are counted once per remote host, separately from user connections. Setup order is a teaching presentation; it does not allocate links, send control messages or implement login. Row and channel limits are interface limits. Missing source figures are not reconstructed.

Official status: UNKNOWN, Legacy stream. UNKNOWN is not the HISTORIC status. This is a historical teaching tool, not a current Internet standard. RFC 33 obsoletes RFC 11 and changes the connection model to simplex. This lab deliberately teaches the older model. Figures 1–11 and Appendix A are absent from the cached RFC 11 text and were not reviewed.

Live official errata searches on 20 December 2026 returned no matching records; this does not establish absence of errors.

## Publication

Prepared for the deterministic daily runner. The runner tests, creates the public repository, pushes files, enables branch-based GitHub Pages and verifies the live URL. This build does not publish. `ci/test.yml` is an inactive optional Actions template; activating it under `.github/workflows/` requires suitable upload permission.

See [PROMOTION.md](PROMOTION.md) for sharing copy and a teaching exercise. Independent project, not affiliated with the IETF or RFC Editor. Project code is MIT licensed. Referenced RFCs retain their notices.
