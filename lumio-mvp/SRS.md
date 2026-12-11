# lumio MVP: AI Workflow SRS

Dec 11, 2026 · Saad

## 1. Purpose and scope

The MVP is a clickable web app that looks and behaves like the lumio Android app, so the client can explore it before signing. It runs in a phone frame on desktop and full-screen on a phone, with 6 demo dramas and one long-time demo account. It is the deciding factor in the pitch, so UI and UX quality outrank feature count.

**The client must be able to:**

1. Open the app as Saad, a viewer on a 63-day streak, and see a lived-in home: continue watching, boxes, progress.
2. Watch demo episodes with autoplay, subtitles, a progress meter and the episode-complete moment.
3. Hit a locked episode and unlock it with a key, a short ad, or coins.
4. Use up the day's free limit and see the calm "Back tomorrow" screen.
5. Extend the streak, finish quests, claim rewards and level up.
6. Open the Pass offer, start a demo Pass and watch without ads.
7. Switch between the light theme (ivory and wine) and the dark theme (midnight and champagne).
8. Use demo controls to jump to the next day, use up the free limit, or reset the account.

**Platform:** a single-page web app (HTML, CSS, JavaScript), Android look, 390 × 844 viewport. No backend: all data is seeded and saved in the browser.

**Not in this MVP:** the owner's console, real video streaming, real payments, real ad networks, sign-up and login. Section 8 lists what replaces each demo part in the real app.

## 2. AI build workflow

An AI coding agent builds the MVP in six phases, one phase per working session. Each phase ends at a gate: the agent shows screenshots and test results, and a person at Duoqel approves before the next phase starts.

**Rules for the agent**

1. Read this whole SRS before writing code. When code and SRS disagree, the SRS wins.
2. Build only what a requirement ID (FR-xx, NFR-xx) asks for. Ideas go in a "Proposals" note, not in code.
3. Keep one source of truth for design tokens (section 6) and one for seed data (section 3).
4. After every screen, take screenshots at 390 × 844 in both themes and compare them with the deck screens.
5. Every rule in section 5 gets an automated test before the phase gate.
6. Commit at the end of each phase with the phase name and the requirement IDs covered.
7. Never use real brand names, real people's photos or copyrighted video. Use the generated posters and scenes.

**Phases and gates**

| Phase | What the agent builds | Gate: done when |
|---|---|---|
| P0 Setup | App shell, phone frame, router, state store with save and reset, fonts | App loads with no console errors; reset restores the seed |
| P1 Design system | Tokens and components: glass panel, chip, button, drama box with sticker, meter, nav bar | A component sheet renders correctly in light and dark |
| P2 Data | Drama catalogue, episode scripts, demo account seed | Seed passes schema checks; home shows the right progress |
| P3 Screens | All screens in section 4, with navigation and transitions | Every screen matches its spec and screenshot in both themes |
| P4 Rules | Free path, unlocks, ads, Pass, streak, XP, quests, daily reset | All section 5 tests pass |
| P5 Polish and QA | Motion, feedback, empty and edge states, demo controls, QA checklist | Section 8 checklist passes on Chrome desktop and an Android phone |

**Prompt template for each session**

> You are building the lumio MVP. Read the SRS. Today's phase is [P#]. Build only the requirements listed for this phase. When finished, run the tests, take the screenshots, and report: what was built, requirement IDs covered, test results, open questions.

## 3. Demo account and content

The app opens already signed in as **Saad**, a viewer who has used lumio daily for two months. Nothing about the account should look new: streak, level, history and half-finished series are all in place.

**Demo account (seed)**

| Field | Seed value |
|---|---|
| Name | Saad |
| Member since | 9 October 2026 |
| Level | 14, "Drama Connoisseur", 2,140 of 2,600 XP |
| Streak | 63 days; last watched yesterday, so today's episode extends it to 64 |
| This week | Monday to yesterday done, today pending |
| Episodes watched | 412 |
| Coins | 120 |
| Free keys today | 2 of 2 left |
| Ads used today | 3 of 15 |
| Pass | Not active |
| My List | 4 dramas |
| Today's quests | Watch 3 episodes (0/3), Finish one without skipping (0/1), Come back tomorrow (+1 key) |

**Demo dramas (seed)**

| Drama | Genre | Episodes | Free up to | Saad's progress |
|---|---|---|---|---|
| The CEO's Secret Twin | Romance, twist | 60 | 8 | Watched 1 to 8; episode 9 locked |
| Karachi Nights: The Heir | Family drama | 40 | 8 | Watched 1 to 9 (9 unlocked with a key); episode 10 locked |
| Moonlit Alpha | Fantasy romance | 40 | 8 | Watched 1 to 3 |
| Second Chance Bride | Romance | 52 | 8 | Finished |
| Revenge in Red Silk | Revenge | 48 | 8 | Not started |
| Sold to the Dragon King | Fantasy | 36 | 8 | Not started |

**Demo episodes:** each episode is a short animated scene (about 25 seconds) built from the drama's poster art, with 5 to 7 subtitle lines that end on a cliffhanger. Real episodes are 60 to 90 seconds of video; the demo shortens them so the client can move through the flow quickly. Posters and scenes are generated in code, with no real people or brands.

## 4. Screens and UX

Every screen has one primary action, plain words, and feedback within 100 ms of a tap. The bottom nav has five items: Home, Rewards, a raised Continue button, My List and Me.

| ID | Screen | What it shows | Primary action |
|---|---|---|---|
| S1 | Home | Poster hero of the drama in progress fading into the page; streak and coin chips; Resume and My List buttons; For you / Trending / New tabs; "Your boxes" row with stickers; Top this week card | Resume |
| S2 | Series | Floating boxes behind the drama's big box; title, rating, episode count; Continue button; "Your path" meter and episode circles (done, now, locked) | Continue · Ep N |
| S3 | Player | Full-screen scene, subtitles, top bar with back and +10 XP chip, action rail (like, My List, Episodes, Share), progress meter; tap to pause | Keep watching |
| S4 | Episode complete | Box with check sticker, "Well watched.", streak and XP chips, level meter, 3-second autoplay ring | Play next episode now |
| S5 | Unlock sheet | Locked box, "Episode N awaits", options in order: Use 1 key, Watch a short ad, Use 60 coins; Pass link; price cap note | The first option the viewer can use |
| S6 | Unlock ad | Demo ad (fictional brand), "Episode N unlocks in X s" ring, no skip, Install button | Wait, then auto-unlock |
| S7 | Between-episode ad | Demo ad with "Skip ad" after 5 s and "Up next" chip | Skip ad |
| S8 | Back tomorrow | Moon badge, "That's a great run.", keys and ads used bars, refill note, coins and Pass as quiet options | Notify me when they refill |
| S9 | Rewards | Level card, 7-day streak row, today's quests with progress and Claim | Claim |
| S10 | Me (Saad's box) | Avatar box with level sticker, chips (rank, streak, friends, Pass), favourites, recent activity, settings and demo controls | none |
| S11 | lumio Pass | Benefits, weekly and monthly plans, 2-tap cancel promise | Start Pass |
| S12 | My List | Saved dramas as boxes with progress | Open a drama |

**Key flows**

1. Resume: Home → Player (CEO's Secret Twin ep 9 is locked, so the Unlock sheet opens first) → unlock → Player → Episode complete → autoplay next.
2. Streak: the first completed episode of the day shows "Day 64" with a small celebration and fills today's dot on the Rewards streak row.
3. Limit: keys used up → ads offered → ad limit reached → Back tomorrow.
4. Pass: Unlock sheet or Me → Pass → Start Pass (demo) → all episodes open, no ads.

**Motion:** screens slide in from the right (240 ms), sheets rise from the bottom (280 ms), stickers pop on change, the meter knob glides. Respect the system reduce-motion setting.

## 5. Functional requirements

The numbers below are the Balanced preset from the owner's console. They live in one config object so they can be changed in one place.

| ID | Requirement | Test |
|---|---|---|
| FR-01 | Episodes 1 to 8 of every drama are free. | Ep 8 plays without a prompt; ep 9 opens the Unlock sheet |
| FR-02 | A locked episode can be unlocked once, for good, with 1 key, 1 ad or 60 coins. | Unlocked ep stays open after reload |
| FR-03 | The viewer gets 2 free keys a day. Keys from quests and streaks add to the balance. | Day change sets daily keys to 2; earned keys are kept |
| FR-04 | The Unlock sheet puts the first usable option on top: key, then ad, then coins. | With 0 keys, "Watch a short ad" is the primary button |
| FR-05 | An unlock ad lasts 15 s (demo: 6 s), cannot be skipped, and unlocks the episode when it ends. | Closing early does not unlock |
| FR-06 | Unlock ads are limited to 15 a day. | The 16th attempt is not offered |
| FR-07 | With 0 keys and 15 ads used, the viewer sees Back tomorrow (S8), with coins and Pass as options. No countdown timer. | S8 appears; no timer on screen |
| FR-08 | Keys and ads refill at local midnight. | "Next day" demo control refills both |
| FR-09 | Between-episode ads play after every 3rd completed episode, skippable after 5 s, never for Pass members and never in a drama's last 3 episodes. | Count resets after each ad |
| FR-10 | Ads never interrupt an episode. | No ad starts while the player is playing |
| FR-11 | Coins never expire. An episode costs 60 coins; a series never costs more than the price cap. | Coin balance survives day changes |
| FR-12 | The first completed episode each day extends the streak by 1 and shows a celebration. | Streak 63 to 64 on first episode; no change on the second |
| FR-13 | A day with no completed episode resets the streak to 0, unless a streak freeze is held (Saad holds 1). | Skip a day: freeze used, streak kept; skip again: streak 0 |
| FR-14 | Each completed episode gives 10 XP. Levels follow the level table; a level-up shows a celebration. | 46 episodes from seed reaches level 15 |
| FR-15 | Daily quests: Watch 3 episodes (reward 20 coins), Finish one without skipping (10 coins), Come back tomorrow (1 key, claimable next day). Quests reset at midnight. | Claim adds the reward once |
| FR-16 | lumio Pass (demo): starting it unlocks every episode, removes all ads and doubles XP. Cancel takes 2 taps. | With Pass, ep 9 plays at once |
| FR-17 | Progress, unlocks, My List and settings are saved and survive a reload. | Reload keeps state |
| FR-18 | Demo controls in Me: Next day, Use up today's free limit, Start or end Pass, Reset demo account. | Each control does what it says |
| FR-19 | Theme switch: light (ivory and wine) or dark (midnight and champagne), saved. | Theme survives reload |
| FR-20 | Episode complete autoplays the next episode after 3 s if it is open; otherwise it opens the Unlock sheet. | Both paths work |

## 6. Design system: velvet glass

Frosted glass panels float over soft colour glows. Drama titles use a serif for a mature, cinematic feel; everything else uses a clean sans. The game layer (stickers, meter, streak) stays, but quiet.

| Token | Light: ivory and wine | Dark: midnight and champagne |
|---|---|---|
| Background | #F3EEE7 | #0F0D12 |
| Glow 1 / 2 / 3 | #E7B3B9 rose / #E6CF9E champagne / #BFC3E3 lavender | #7A2846 wine / #1E5363 teal / #7A5A2A amber |
| Glass panel | white at 55% + 1.2px white edge at 90% | white at 7% + 1.2px white edge at 14% |
| Text / quiet text | #1F1A1D / #6E646A | #F3EEE8 / #A9A0A6 |
| Primary action | #7B2D45 wine, white text | #D8B57A champagne, #20180C text |
| Meter gradient | #7B2D45 → #C2697C → #D8B57A | #C2697C → #D69A86 → #E3C48C |
| Success / streak / coins | #4E8B6B / #C8643B / #C9A24F | #78C39C / #E08A5E / #E3C48C |

**Type:** Fraunces (titles, italic for emphasis), Inter (UI), Space Grotesk (wordmark and ad text). Sizes: title 28 to 44, body 13 to 15, labels 10.5 in spaced capitals.

**Components**

- **Glass panel:** radius 24, backdrop blur 18 px where the browser supports it.
- **Drama box:** squircle poster (radius 26% of size), thin white edge, top sheen, a small sticker at the bottom centre showing game state (episode number, flame, lock, check).
- **Meter:** 8 px track, gradient fill, round knob with a number.
- **Buttons:** pill, primary filled with a soft 3 px lip; secondary is glass.
- **Nav bar:** floating glass pill, raised round Continue button in the centre.

**Accessibility:** text contrast at least 4.5:1, touch targets at least 44 px, every icon button has a label.

## 7. Data model and state

All state is one JSON object saved in browser storage under `lumio-mvp-v1`. If storage is unavailable, the app runs from memory and resets on reload.

```json
{
  "config": { "freeUpTo": 8, "dailyKeys": 2, "dailyAds": 15, "coinPrice": 60,
              "adEvery": 3, "unlockAdSeconds": 6, "skipAfter": 5, "xpPerEpisode": 10 },
  "user": { "name": "Saad", "since": "2026-10-09", "level": 14, "xp": 2140,
            "streak": 63, "freezes": 1, "lastWatchDay": "<yesterday>",
            "week": [1,1,1,1,0,0,0],
            "coins": 120, "keys": 2, "adsToday": 3, "episodesWatched": 412,
            "pass": false, "theme": "light", "myList": ["ceo", "heir", "alpha", "silk"] },
  "progress": { "ceo": { "watched": 8, "unlocked": [] }, "heir": { "watched": 9, "unlocked": [9] } },
  "today": { "day": "<today>", "watched": 0, "noSkip": 0, "claimed": [], "sinceAd": 0 },
  "catalog": [ { "id": "ceo", "title": "The CEO's Secret Twin", "genre": "Romance",
                 "episodes": 60, "art": "city", "script": { "9": ["line", "line"] } } ]
}
```

**State rules**

1. On load, if `today.day` is not the current local date, run the day change: refill keys to 2, set ads to 0, reset quests, then check the streak (FR-13).
2. An episode is playable if it is 8 or lower, is in `unlocked`, or Pass is on.
3. Every state change saves at once. The UI reads from state only; no screen keeps its own copy of numbers.
4. The seed is built relative to today's date, so the account always looks freshly used, whatever day the client opens it.

## 8. Quality, QA and the path to the real app

**Non-functional requirements**

| ID | Requirement |
|---|---|
| NFR-01 | First screen visible in under 2 s on a mid-range Android phone over 4G |
| NFR-02 | Animations run at 60 fps; no layout shift after load |
| NFR-03 | Works in current Chrome, Edge, Safari and Samsung Internet |
| NFR-04 | Phone frame on screens wider than 600 px; full-screen app on phones |
| NFR-05 | No console errors; no network calls except fonts |
| NFR-06 | All text in plain English, no jargon; Urdu-ready layout (no fixed text widths) |

**QA checklist (phase P5 gate)**

- [ ] Home shows Saad, 63-day streak, CEO's Secret Twin as the hero, 120 coins
- [ ] Resume opens the Unlock sheet for episode 9 with "Use 1 key" on top
- [ ] Key unlock plays episode 9; completing it shows "Day 64" and +10 XP
- [ ] Autoplay moves to episode 10 after 3 s
- [ ] Third completed episode triggers a skippable between-episode ad
- [ ] With no keys, the ad unlock works and counts toward 15
- [ ] "Use up today's free limit" leads to Back tomorrow on the next locked episode
- [ ] "Next day" refills keys and ads and keeps the streak
- [ ] Quests progress and each Claim pays once
- [ ] Pass removes ads and opens all episodes
- [ ] Light and dark themes both pass a visual check on every screen
- [ ] Reload keeps everything; Reset restores the seed

**From MVP to the real app**

| MVP part | Real app |
|---|---|
| Web app in a phone frame | Native Android and iOS apps (Kotlin and Swift, or one cross-platform codebase) |
| Animated demo scenes | Streamed vertical video (HLS) from the owner's uploads, auto-split into episodes |
| Seeded browser storage | Accounts, sync and a server rules engine |
| Demo ads | Google AdMob plus partner networks, and direct campaigns from the owner's console |
| Demo coins and Pass | Google Play and App Store billing |
| Fixed Balanced numbers | Values set by the owner in the console |
