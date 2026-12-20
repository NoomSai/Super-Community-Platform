# Product Requirements: Super Community Platform

Team NoomSai · 261361 Software Engineering, CMU (2/2569) · Client: Panat Kaewlangka (TA, acting as the client)

Product Backlog: [GitHub Projects board, "Product Backlog" view](https://github.com/orgs/NoomSai/projects/3/views/1)

Revised after the client meeting on Sun 20 Dec 2026.

## Problem

The client is a social enterprise that wants tourism communities in Chiang Mai to become better known through their shops and workshops. The communities cannot build or maintain a website of their own. Many shop owners are elderly, so the community's admin often posts and answers for them. Some communities and shops have a Facebook Page or a LINE account, mostly in Thai; others have nothing online. Visitors, including the foreign groups who come in some seasons, cannot easily see what a community offers, where its shops are, or how to ask for a workshop, and shops take requests one chat or phone call at a time.

## Product Goal

By the end of Release 2, our pilot community is easier to discover through its shops and workshops: its Community Admin, helped by shop owners where they can, keeps a distinctive community page, shop pages and a community map up to date, and Thai and foreign visitors can find a workshop, see where it is and send a booking request from their phone, with or without an account.

## Users and rights

| Role | What they can do |
|---|---|
| Super Admin | Verifies that a Community Admin is a real person and that the community is real (public evidence such as news or a Facebook Page), approves or rejects communities, and sees a platform dashboard. |
| Community Admin | Has full rights over every shop in their community: edits the community page, shop pages, products and workshops, and answers booking requests on an owner's behalf. |
| Shop team | One or more people per shop, all with the same full rights in their own shop: edit the shop page, list products and workshops, answer and confirm booking requests. |
| Visitor | Browses without an account. Sends a booking request as a guest (confirmed by an email link) or with an optional account. |

## How booking works

- A booking is a request, not a reserved seat. Each workshop states its booking mode, and the shop manages its own seats and walk-ins; the platform is not a timetable.
- A request records the date, the headcount and a contact. Group members' names are not collected (Later, #64).
- The visitor pays the shop outside the platform. The shop team, or the Community Admin, confirms the booking after payment.
- A guest's request counts only after the guest confirms it from the email link; it stays an expression of interest until the shop changes its status.

## Success metrics

Measured at the Release 2 review (Sun 7 Mar 2027); the team signs the record.

| Metric | Baseline (today) | Target (by Release 2) | How and when measured |
|---|---|---|---|
| Time for a Community Admin to publish a shop page with one workshop and its location | Not possible today: shops have no page outside Facebook | ≤ 15 minutes without help, for 3 of 3 test admins | Timed usability test with 3 people from the pilot community (or stand-ins), in Sprint 4 |
| Time for a first-time visitor to find a workshop and send a booking request on a phone, without an account | Requests by chat or phone call | ≤ 3 minutes; 4 of 5 test users succeed without help, at least 2 of them non-Thai | Timed test with 5 first-time users on their own phones, in Sprint 4 |
| Time from a confirmed booking request to the shop team's alert | No alert: owners find requests in their chats | ≤ 1 minute for 95% of requests (LINE, or email where LINE is not set up) | Request and alert timestamps in the staging logs, reported at the Release 2 review |
| Tested pages a non-Thai reader understands (what, when, how much, where) | Most shop posts are in Thai only | 3 of 3 non-Thai readers answer all four for every tested page | Comprehension test with 3 non-Thai readers in Sprint 4 |
| Published shops with a map location and a directions link | No community map today | 100% of published shops | Database check at the Release 2 review |

## Releases

| Release | Goal | Must items |
|---|---|---|
| Release 1 (end of Sprint 2, tag v1.0.0 by Sun 7 Feb) | A Super Admin verifies and approves a community whose page then goes live; its Community Admin and shop teams publish shop, product and workshop pages; the community page shows its shops and featured products; and a visitor can send a booking request on a phone, with or without an account. | 21 of 27 |
| Release 2 (end of Sprint 4, tag v2.0.0 by Sun 7 Mar) | Shop teams answer booking requests and confirm them after payment; the Super Admin, Community Admins and shop teams each have a simple dashboard; visitors find shops on a community map with directions; communities with a Facebook Page can show its posts; shop teams get LINE alerts; and foreign visitors can read pages in English. | 11 of 21 |

Later: 5 items (no release yet).

## Epics

| Epic | Items (R1 / R2 / Later) |
|---|---|
| E1 Accounts, roles and platform setup | 9 / 0 / 0 |
| E2 Community page publishing | 8 / 1 / 0 |
| E3 Shop and product pages | 5 / 0 / 0 |
| E4 Booking requests | 5 / 0 / 1 |
| E5 Booking management | 0 / 4 / 2 |
| E6 Simple dashboards | 0 / 4 / 0 |
| E7 LINE and Facebook connection | 0 / 5 / 2 |
| E8 English versions of pages | 0 / 3 / 0 |
| E9 Community map | 0 / 4 / 0 |

53 open items in total.

## Out of scope this semester

- Online payment and refunds: visitors pay the shop directly, and the shop team confirms the booking afterwards.
- Seat counts and timetables: each shop manages its own seats and walk-ins.
- A shopping cart or online product orders: products are shown for advertising only.
- Importing or posting through the Facebook Graph API: Release 2 only shows posts from a Page the community or shop already has; importing is a Later spike (#59).
- AI drafting of community pages: paused until the team has written a technical plan.
- Languages other than English, and translations checked by a professional translator.
- A native mobile app: the platform is a website designed for phones.
