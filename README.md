# MalPop Vietnamese — vi.malpop.com (v2.0 · 16,000 items)

Real Vietnamese one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · th · fr · de · id · pt`).

> Status: **v2.0 — 🏆 16,000-item global search** · 🔊 free-sample native MP3 394 clips (194 first-exposure + 200 core Survival/Patterns, 2026-12-30) · ☁️ PRO MP3 6,570 clips on Backblaze B2 (`vietnamese/audio/b2/<id>.mp3` · wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 PRO 1,000 + wave 4 PRO 1,000 + wave 5 PRO 1,000 + wave 6 PRO 1,000 + **wave 7 PRO 1,000** · vi-VN-HoaiMyNeural · 2026-12-31) · home 「💘 Rizz · 100」 quick-open CTA · https://vi.malpop.com/ · GitHub Pages (`main`, `/` root)

## Tabs (9)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — 6 tones · special vowels & đ · finals | 45 | 5 groups × 9: six tones (ngang · huyền · sắc · hỏi · ngã · nặng) · ă · â · đ · ê · ô · ơ · ư · tricky consonants · final sounds · North vs South sounds · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | 7,000 | 500 core words (10 × 50) + 15 themed packs × 300 (lazy `data-vocab-ext.js`) + 10 new packs × 100 (lazy `data-vocab-ext2.js`: 🩺 health · ⚖️ law · 🌾 farm · 🛠️ tools · 🧸 kids · 📰 media · 💍 wedding · 🛕 temple · 💥 onoma · 🧮 counting) + 10 new packs × 100 (lazy `data-vocab-ext3.js`: 💼 office · 🏘️ renting · 🍜 dishes · 🚦 traffic · 🧧 tet · 🐉 idioms · 🏛️ history · 🏖️ seaside · 📦 delivery · 📲 online) · 225 SAMPLE / 6,775 PRO · 10-language meanings |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 100 | 20 categories × 5 temperature trios (lazy `data-vibe-ext.js`) · 💘 Rizz 100 (cute 34 · smooth 33 · classy 33 · lazy `data-rizz-ext.js` · **+70 B2 MP3** on the 70 extension lines `rz-cute-11` … `rz-classy-33` · 6 SAMPLE / 94 PRO) · home 「💘 Rizz · 100」 quick-open CTA |
| 4 | 🧩 Core Patterns | 4,000 | 16 levels · 160 SAMPLE / 3,840 PRO · 8,000 examples · 9 new levels (lazy `data-patterns-ext.js`): questions · opinion · storytelling · social · work · feelings · shopping · health · phone + 4 new levels (lazy `data-patterns-ext2.js`): ⚖️ comparisons · 🔀 conditions · 💡 advice · ⏳ sequence |
| 5 | 🧳 Travel Survival | 4,000 | 51 situations — 9 base + 22 × 80 (lazy `data-survival-ext.js`: train · metro · directions · pharmacy · police · bank · phone · outdoors · sights · errands · clothes · doctor · hotelstay · cardrive · security · friends · work · school · weather · time · culture · sports) + 10 × 100 (lazy `data-survival-ext2.js`: 🍸 nightlife · 📦 post · 🏠 rent · 💇 salon · 🚤 boat · 🛕 temple · 🛵 delivery · 🚨 accident · 🧾 paperwork · 💒 wedding) + 10 × 100 (lazy `data-survival-ext3.js`: 💼 business · 🧑‍💼 interview · 🏋️ gym · 🎬 cinema · 🧺 market · 🏘️ neighbor · 🛵 motorbike · 🎏 festival · 😠 complaint · 🐕 pet) · top 🚨 `tel:` bar 113 · 114 · 115 · 9:16 emergency wallpaper |
| 6 | 🌍 Hanoi (North) vs Saigon (South) · Da Nang (Central) | 400 | North 134 · South 133 · Central 133 (lazy `data-regional-ext.js` +300) |
| 7 | 📚 Textbook vs Real | 155 | 12 SAMPLE / 143 PRO (lazy `data-textbook-ext.js` +95) |
| 8 | 🔗 Glue Words | 200 | lazy `data-connectors-100.js` + `data-connectors-ext.js` · connectors · adverbs · fillers · North↔South pairs (nhé↔nha · vừng↔mè…) · linking phrases (5 × 40) · easy meaning in 10 languages |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → North vs South vs Central → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**16,000** items) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

### 16,000 = 45 + 7,000 + 100 + 100 + 4,000 + 4,000 + 400 + 155 + 200

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only, smart `vi-VN` voice picker + free-sample MP3 map `SAMPLE_AUDIO_MAP` for the first SAMPLE cards)
- `data-pron.js` (45) · `data-vocab.js` (500) · `data-vibe.js` (50) · `data-vibe-ext.js` (lazy +50 → 100) · `data-rizz.js` (30) · `data-patterns.js` (300) · `data-survival.js` (240) · `data-regional.js` (100) · `data-textbook.js` (60) · `data-connectors-100.js` (100, lazy)
- lazy extension packs (never on initial load): `data-vocab-ext.js` (4,500) · `data-vocab-ext2.js` (1,000) · `data-vocab-ext3.js` (1,000) · `data-patterns-ext.js` (2,700) · `data-patterns-ext2.js` (1,000) · `data-survival-ext.js` (1,760) · `data-survival-ext2.js` (1,000) · `data-survival-ext3.js` (1,000) · `data-regional-ext.js` (300) · `data-connectors-ext.js` (100) · `data-vibe-ext.js` (50) · `data-rizz-ext.js` (70) · `data-textbook-ext.js` (95)
- `audio/sample/*.mp3` — **394 native free-sample MP3s** (Kore · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim · 4.45 MB = 194 legacy 1.88 MB + 200 core 2.56 MB): **194 first-exposure** — Sounds 6 tones × (head + example) · Vocab 45 categories × (first word + example) · Survival 41 situations × first phrase · Patterns 12 levels × first pattern example · Vibe first set × 3 temperatures · Rizz all 6 · Regional 3 regions × first card × (standard + regional) · Textbook first 2 × (textbook + real) · Glue Words 5 categories word + example (gw-001…083 × word/example) + **core-200 (2026-12-30, +200)** — Survival **+100**: one next SAMPLE phrase for all 51 situations + ext3 10 new situations 2nd/3rd + base 9 3rd + ext 22 3rd + ext2 8 3rd → every situation (9 base · 22 ext · 10 ext2 · 10 ext3) now has 2–3 clips (`sv-airport-01..03` … `sv-pet-01..02`) · Patterns **+100**: round-robin over all 16 levels #01–#04 — `pt-b/t/p-01..04` and `pt-qu-001..004` (both examples) · `pt-op/st/so/wo/em/sh/he/ph-001..004` (#001–#003 both + #004-ex1) · `pt-cmp/cond/adv/seq-001..003` (both examples) — 60 patterns / 100 examples — mapped by exact Vietnamese text in `app.js` `SAMPLE_AUDIO_MAP` (**394 keys**, one per file). Mapped text always plays `<audio>` first at 1.0x / 0.8x (playbackRate, also 0.75x), 🔁 3x loop 1.0→0.8→1.0 and MP3-paced handsfree; unmapped text and load failures fall back to the existing smart-voice TTS.
- ☁️ **Backblaze B2 PRO MP3 — 6,570 clips** (`vietnamese/audio/b2/<id>.mp3`, public bucket `malpop-audio`, bucket prefix `vietnamese/`, NOT shipped in the repo) · `B2_AUDIO_MAP` in `app.js` + mirror `audio/b2_map.json` (6,570 keys · survival 3,250 · rizz 70) · voice **vi-VN-HoaiMyNeural** (edge-tts · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim) · wave 1 (2026-12-30) 500 = Survival 250 (`sv-airport-07` … `sv-train-69`) + Patterns 250 (125 PRO patterns #11–#18) · wave 2 (2026-12-30) 1,000 = Patterns 500 (250 complete PRO patterns, cursors continue: beginner `pt-b-19…34` · travel `pt-t-19…35` · polite `pt-p-19…34` · `pt-{qu,op,st,so,wo,em,sh}-019…034` · `pt-{he,ph,cmp}-019…033` · `pt-{cond,adv,seq}-018…032` · `pt-t-23` skipped) + Survival 500 (`sv-train-70` … `sv-outdoor-44`) · wave 3 Rizz (2026-12-30) 70 = 💘 Rizz extension lines (`rz-cute-11` … `rz-classy-33` — 100-line Rizz · 34 cute · 33 smooth · 33 classy · all PRO) · wave 3 PRO (2026-12-31) 1,000 = Patterns 500 (250 complete PRO patterns, cursors continue: beginner `pt-b-35…50` · travel `pt-t-36…52` · polite `pt-p-35…50` · `pt-{qu,op,st,so,wo,em,sh}-035…050` · `pt-{he,ph,cmp}-034…048` · `pt-{cond,adv,seq}-033…047` · `pt-t-51` skipped) + Survival 500 (`sv-outdoor-45` … `sv-security-21` · outdoor 36 · sights 74 · errands 75 · clothes 75 · doctor 75 · hotelstay 74 · cardrive 75 · security 16) · wave 4 PRO (2026-12-31) 1,000 = Patterns 500 (250 complete PRO patterns, cursors continue: beginner `pt-b-51…66` · travel `pt-t-53…70` · polite `pt-p-51…66` · `pt-{qu,op,st,so,wo,em,sh}-051…066` · `pt-{he,ph,cmp}-049…063` · `pt-{cond,adv,seq}-048…062` · `pt-t-59` and `pt-t-65` skipped) + Survival 500 (`sv-security-22` … `sv-culture-71` · security 59 · friends 75 · work 75 · school 75 · weather 75 · time 75 · culture 66) · wave 5 PRO (2026-12-31) 1,000 = Patterns 500 (250 complete PRO patterns, cursors continue: beginner `pt-b-67…82` · travel `pt-t-71…86` · polite `pt-p-67…82` · `pt-{qu,op,st,so,wo,em,sh}-067…082` · `pt-{he,ph,cmp}-064…078` · `pt-{cond,adv,seq}-063…077` · 0 skipped) + Survival 500 (`sv-culture-72` … `sv-boat-41` · culture 9 · nightlife 95 · post 95 · rent 95 · salon 95 · sports 75 · boat 36) · wave 6 PRO (2026-12-31) 1,000 = Patterns 500 (250 complete PRO patterns, cursors continue: beginner `pt-b-83…99` · travel `pt-t-88…100` · polite `pt-p-83…98` · `pt-{qu,op,st,so,wo,em,sh}-083…098` · `pt-{he,ph,cmp}-079…094` · `pt-{cond,adv,seq}-078…093` · 4 skipped) + Survival 500 (`sv-boat-42` … `sv-wedding-66` · boat 59 · accident 95 · delivery 95 · paperwork 95 · temple 95 · wedding 61) · wave 7 PRO (2026-12-31) 1,000 = Patterns 500 (250 complete PRO patterns, cursors continue: beginner `pt-b-100` · travel level finished · polite `pt-p-99…100` · `pt-{qu,op,st,so,wo,em,sh}-099…117` · `pt-{he,ph,cmp}-095…113` · `pt-{cond,adv}-094…112` · `pt-seq-093…111` · 0 skipped) + Survival 500 (`sv-wedding-67` … `sv-market-91` · wedding 34 · business 95 · interview 95 · gym 95 · cinema 95 · market 86) · playback: repo-local `audio/sample/<id>.mp3` FIRST → B2 stream → smart vi-VN TTS · QA `qa/verify_b2pro6570.py` (Class-B-safe).
- `assets/` — 3D Vietnamese-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630 · 16,000 · v2.0)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpopvietnamese`) · `CNAME` (`vi.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_16000.py` — self-contained Playwright QA for the 16,000-item edition (390×844 + 1280×900, 16,000-item integrity, 10-language translations, lazy loading, live check)
- `qa/verify_13000.py` — previous-edition 13,000 QA archived (kept for reference)
- `qa/verify_b2pro2570.py` — ☁️ B2 PRO MP3 QA (2,570 clips = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 · `vietnamese/audio/b2/<id>.mp3`) — Class-B-safe: every B2 URL intercepted + aborted
- `qa/verify_b2pro6570.py` — ☁️ B2 PRO MP3 QA · wave 7 (6,570 clips = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 · `vietnamese/audio/b2/<id>.mp3`) — Class-B-safe: every B2 URL intercepted + aborted
- `qa/verify_smart_voice.py` — smart voice picker QA (20 checks, local + `--live`)
- `qa/verify_v2.py` — previous-edition v2.0 QA archived (kept for reference)
- `qa/verify_site.py` — v1.0 QA archived (kept for reference)

## Local run & QA

```bash
python3 -m http.server 8790            # http://127.0.0.1:8790/
python3 qa/verify_16000.py             # 16,000 QA → qa/out/report-16000.txt
python3 qa/verify_16000.py --live      # live QA → qa/out/report-live-16000.txt
python3 qa/verify_rizz100.py           # 💘 Rizz 100 + home CTA + B2 +70 Rizz QA (local, B2 URLs aborted)
python3 qa/verify_b2pro2570.py          # ☁️ B2 PRO MP3 QA (2,570 · wave 3 · local · B2 URLs aborted → 0 Class B)
python3 qa/verify_b2pro3570.py          # ☁️ B2 PRO MP3 QA (3,570 · wave 4 · local · B2 URLs aborted → 0 Class B)
python3 qa/verify_b2pro4570.py          # ☁️ B2 PRO MP3 QA (4,570 · wave 5 · local · B2 URLs aborted → 0 Class B)
python3 qa/verify_b2pro5570.py          # ☁️ B2 PRO MP3 QA (5,570 · wave 6 · local · B2 URLs aborted → 0 Class B)
python3 qa/verify_b2pro6570.py          # ☁️ B2 PRO MP3 QA (6,570 · wave 7 · local · B2 URLs aborted → 0 Class B)
python3 qa/verify_rizz100.py --b2 --play   # + S3 ListObjectsV2 + real <audio> B2 playback
python3 qa/verify_rizz100.py --live --play --b2   # LIVE QA (app.js?v=20261230rizz100)
```

Deploy target: GitHub Pages + custom domain `vi.malpop.com` (CNAME included).
