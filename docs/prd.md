# Product Requirements: Super Community Platform

Team NoomSai · 261361 Software Engineering, CMU (2/2569) · Client: Panat Kaewlangka (TA, acting as the client)

Product Backlog: [GitHub Projects board, "Product Backlog" view](https://github.com/orgs/NoomSai/projects/3/views/1)

## Problem

Tourism communities in Chiang Mai want visitors to find their workshops, but they cannot build or maintain a website of their own. Each shop advertises on its own Facebook page or LINE account, mostly in Thai, and takes bookings one chat or phone call at a time. Tourists, especially foreign visitors, cannot easily see what is on and when, and shops do not know in advance how many people will come.

## Product Goal

By the end of Release 2, shop owners in our pilot community publish their own shop and workshop pages and manage bookings in one place, and Thai and foreign tourists can find a workshop and book a seat from their phone without a chat or phone call.

## Success metrics

Measured at the Release 2 review (Sun 7 Mar 2027); the team signs the record.

| Metric | Baseline (today) | Target (by Release 2) | How and when measured |
|---|---|---|---|
| Time for a shop owner with no technical background to publish a shop page with one workshop | Not possible today: shops have no page outside Facebook | ≤ 15 minutes without help, for 3 of 3 test owners | Timed usability test with 3 owners from the pilot community (or stand-ins), in Sprint 4 before the Release 2 review |
| Time for a first-time tourist to find a workshop and sign up on a phone | Booking by chat or phone call; reply time to be measured with 3 shops in Sprint 1 | ≤ 3 minutes; 4 of 5 test users succeed without help | Timed test with 5 first-time users on their own phones, in Sprint 4 |
| Time from a tourist's sign-up to the shop owner's alert | No alert: owners find bookings in their chats | ≤ 1 minute for 95% of sign-ups (LINE, or email if Epic 7 is not accepted) | Sign-up and alert timestamps in the system logs on staging, reported at the Release 2 review |
| Workshops with more sign-ups than seats | Not tracked: shops count bookings by hand | 0 overbooked workshops | Database check after the Sprint 4 test sessions and a 20-sign-up load test, reported at the Release 2 review |
| Tested pages a non-Thai reader understands (what, when, price) | Most shop posts are in Thai only | 3 of 3 non-Thai readers answer all three for every tested page | Comprehension test with 3 non-Thai readers in Sprint 4, if Epic 8 is accepted |

## Releases

| Release | Goal | Must items |
|---|---|---|
| Release 1 (end of Sprint 2, tag v1.0.0 by Sun 7 Feb) | A Super Admin approves a community whose page then goes live, its shop owners publish shop, product and workshop pages, and a tourist can sign up for a workshop on a phone and receive a confirmation email. | 24 of 29 |
| Release 2 (end of Sprint 4, tag v2.0.0 by Sun 7 Mar) | Shop owners manage sign-ups, payments, cancellations and reschedules in one place, admins see booking numbers on their dashboards, and, if the client agrees, owners get LINE alerts and foreign visitors can read pages in English. | 5 of 15 |

## Epics

| Epic | Items (R1 / R2 / Later) |
|---|---|
| E1 Accounts, roles and platform setup | 8 / 0 / 0 |
| E2 Community page publishing | 8 / 0 / 0 |
| E3 Shop and product pages | 5 / 1 / 0 |
| E4 Workshop sign-up | 8 / 0 / 0 |
| E5 Booking management | 0 / 4 / 2 |
| E6 Booking dashboards | 0 / 2 / 0 |
| E7 LINE and Facebook connection | 0 / 5 / 1 |
| E8 English versions of pages | 0 / 3 / 0 |

## Out of scope this semester

- Online payment and refunds: tourists pay the shop directly.
- A shopping cart or online product orders: products are shown for advertising only.
- Automatic posting to, or importing from, shops' Facebook pages: Meta must review the app first.
- Languages other than English, and translations checked by a professional translator.
- A native mobile app: the platform is a website designed for phones.
