/* MalPop Vietnamese v2.0 — app logic (16,000-item edition: Vocab 7,000 · Patterns 4,000 · Survival 4,000)
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45 · 6 tones, special vowels, final sounds) · data-vocab.js (500 · 10 categories) · data-vibe.js (50) + lazy data-vibe-ext.js (+50 → 100) · data-rizz.js (100) ·
   data-patterns.js (300 = 3 levels × 100 · 600 examples) · data-survival.js (240, 9 situations + Klook affiliate banner) ·
   data-regional.js (100, Hanoi (North) vs Saigon (South) · Da Nang (Central)) · data-textbook.js (60) · data-connectors-100.js lazy (100) ·
   TTS: 2026-12-30 MP3-first — 394 free-sample clips (194 first-exposure + 200 core 2026-12-30: Survival 51 situations × 2–3 · Patterns 16 levels #01–#04 (60 patterns) · audio/sample/*.mp3 · 24 kHz mono 48 kbps · loudnorm −16 LUFS · Kore) for
   Sounds 6 tones / Vocab 45 cats / Survival 51 situations / Patterns 16 levels / Vibe · Rizz · Regional · Textbook · Glue first-exposure
   cards (playbackRate 1.0x / 0.8x / 0.75x) → Web Speech API smart-voice fallback (vi-VN + 10 UI-locale voices for hands-free meanings).
   +500 PRO clips (2026-12-30) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS).
   +1,000 PRO clips wave 2 (2026-12-30) live on Backblaze B2 → B2_AUDIO_MAP 500 → 1,500 (Survival 500 + Patterns 500 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 3 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 1,570 → 2,570 (Survival 500 + Patterns 500 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 4 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 2,570 → 3,570 (Survival 500 + Patterns 500 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 5 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 3,570 → 4,570 (Survival 500 + Patterns 500 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 6 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 4,570 → 5,570 (Survival 500 + Patterns 500 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 7 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 5,570 → 6,570 (Survival 500 + Patterns 500 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 8 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 6,570 → 7,570 (Survival 484 = Survival PRO 100% · Patterns 516 · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS.
   +1,000 PRO clips wave 9 (2026-12-31) live on Backblaze B2 → B2_AUDIO_MAP 7,570 → 8,570 (Patterns 1,000 = 500 complete PRO patterns · vi-VN-HoaiMyNeural) · playback unchanged: local audio/sample first → B2 stream → TTS. */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: en · ko · ja · zh · es · th · fr · de · id · pt ═══════════════ */
  var I18N = {
    "en": {"wpText": "vi.malpop.com · v2.0", "langAria": "Learner language", "searchBtn": "Search", "searchAria": "Search all tabs", "streakOne": "🔥 Day 1 streak", "streakMany": "🔥 {n}-day streak", "heroTitle": "Speak real Vietnamese,<br>one pop at a time.", "heroSub": "{pron} sounds · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} survival · {rg} Hanoi vs Saigon vs Da Nang · {tb} textbook vs real · {gw} glue words · {all} in all", "phonTitle": "Easy Phonetic", "phonSample": "« sin CHOW » style", "phonAria": "Easy Phonetic", "tabPron": "🔤 Sounds ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patterns ({pat})", "tabSurvival": "🧳 Survival ({surv})", "tabRegional": "🌍 North · South · Central ({rg})", "tabTextbook": "📚 Textbook vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 LV", "tabAria": "Modes", "pronTitle": "Pronunciation, 6 tones & special vowels — {pron} sounds", "pronSub": "6 tones (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · tricky consonants · final sounds · North vs South sounds — with 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "All · {n}", "pronIpa": "IPA", "pronSay": "Say it", "pronTip": "How to make the sound", "pronEx": "Example sentences", "pronPick": "Tap a sound tile to hear it.", "pronFoot": "Tip: don't try to say every word perfectly — link the words together like a native. Tap any tile to hear it at 1.0x or 0.8x, or loop it 3 times.", "pronG": "Sound group", "vocTitle": "Vocab — {voc} essential words", "vocSub": "45 categories — {voc} essential words, from 500 core words to 35 themed packs. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves for later.", "vocSearch": "Search Vietnamese or your language…", "vocAll": "All · {n}", "vocSaved": "⭐ Saved · {n}", "vocCount": "{n} words", "vocCountOne": "1 word", "vocExLabel": "EXAMPLE", "vocEmptySearch": "No words match your search. Try another word.", "vocEmptySaved": "No saved words yet — tap ⭐ on any word to keep it here.", "vocEmptyCat": "No words in this category yet.", "metaHint": "{s} SAMPLE · {p} PRO · tap 🔊 to hear it", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Listen 1.0x", "slow": "Slow 0.8x", "survLock": "🔒 Unlock with MalPop Pro", "survSavedOn": "Saved to your list ⭐", "survSavedOff": "Removed from saved", "survMore": "Show more · {n} left", "starAria": "Save", "starAriaOn": "Remove from saved", "catAllDesc": "Every category in one list — filter by situation or search in your language.", "catSavedDesc": "Your starred items stay on this device (localStorage).", "vibeTitle": "Vibe Slider — {vb} temperature trios", "vibeSub": "One situation at three temperatures: casual → polite → formal. Drag the slider and hear the difference.", "vibeSegAria": "Vibe section", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Sweet & flirty compliments — tap to open", "rizzCtaAria": "Open Rizz lines", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "No situations in this category yet.", "vibeLvCasual": "Lv 1 · Casual", "vibeLvPolite": "Lv 2 · Polite", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "friends · relaxed", "vibeLvPoliteSub": "polite · everyday", "vibeLvFormalSub": "formal · business", "vibeSliderAria": "Temperature: casual, polite or formal", "rizzTitle": "💘 Compliments & Openers — {rz} lines", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Each card tells you when to use it.", "rizzAll": "All · {n}", "rizzSaved": "⭐ Saved · {n}", "rizzCount": "{n} lines", "rizzCountOne": "1 line", "rizzTip": "WHEN TO USE", "rizzEmpty": "No lines in this vibe yet.", "vibeLabBtn": "🌡️ Vibe Lab Quiz", "patTitle": "Core Patterns — {pat} formulas", "patSub": "16 levels — beginner, travel, polite, questions, opinion, storytelling, social, work, feelings, shopping, health, phone, comparisons, conditions, advice, sequence ({pat} formulas). Swap the slots and speak — every pattern comes with two plug-and-play examples.", "patPillAll": "All · {n}", "patSearch": "Search patterns or examples…", "patCount": "{n} patterns", "patCountOne": "1 pattern", "patSlotTag": "SLOT", "patNuanceTag": "NUANCE", "patAllDesc": "All three levels in one list — filter by level, or search in Vietnamese or your language.", "patEmptySearch": "No patterns match your search. Try another word.", "survTitle": "Travel Survival — {surv} phrases", "survSub": "51 real-life situations — airport, immigration, hotel, restaurant, taxi, café, shopping, hospital, emergency, train, metro, directions, pharmacy, police, bank, phone, outdoors, sights, errands, clothes, doctor, work, school, weather, time, culture, sports, nightlife, post office, renting, salon, boats, temples, delivery, accidents, paperwork, weddings, clients, interviews, gym, cinema, markets, neighbours, motorbikes, festivals, complaints, pets and more. Tap 🔊 to listen, 🐢 for slow, ⭐ to save.", "survAll": "All · {n}", "survSaved": "⭐ Saved · {n}", "survSearch": "Search Vietnamese or your language…", "survClear": "Clear search", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "No phrases match your search. Try another word.", "survEmptySaved": "No saved phrases yet — tap ⭐ on any phrase to keep it here.", "survEmptyCat": "No phrases in this category yet.", "dialTitle": "Hanoi (North) vs Saigon (South) · Da Nang (Central) — {rg} comparisons", "dialSub": "Standard Vietnamese vs the North · South · Central dialects. Same meaning, different words — and sounds.", "dialAll": "All · {n}", "dialMeaning": "What it means", "dialEmpty": "No comparisons in this region yet.", "dialUs": "Standard Vietnamese", "textbookTitle": "Textbook vs Real Vietnamese — {tb} cards", "textbookSub": "What the textbook teaches… and what native speakers actually say. Original lines only.", "textbookTextbook": "Textbook", "textbookReal": "Real life", "quizTitle": "5-Level Survival Quiz", "quizSub": "Five levels, 8 questions each: vocab → café & shopping → travel & hotel → North vs South vs Central → textbook vs real. Instant feedback and a shareable result card.", "quizLvBadge": "LV {n}", "quizLv1Name": "Vocabulary", "quizLv2Name": "Café & Shopping", "quizLv3Name": "Travel & Hotels", "quizLv4Name": "North vs South vs Central", "quizLv5Name": "Textbook vs Real", "quizLv1Desc": "8 questions · what does this word mean?", "quizLv2Desc": "8 questions · order, pay and shop", "quizLv3Desc": "8 questions · airports, hotels and Grab rides", "quizLv4Desc": "8 questions · what would a Hanoian or Saigonese speaker say?", "quizLv5Desc": "8 questions · what would a native really say?", "quizStart": "Start", "quizBest": "Best {s}/{n}", "quizNoBest": "Not played yet", "quizBack": "Back to levels", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "What does this mean?", "quizPromptPhrase": "Which phrase do you use here?", "quizPromptWord": "Which word means “{m}”?", "quizPromptRegional": "How would a {r} speaker say this?", "quizPromptTextbook": "What would a native speaker really say?", "quizCorrect": "Correct! 🎉", "quizWrong": "Not quite — the answer is highlighted.", "quizNext": "Next →", "quizSeeResult": "See result →", "quizResultTitle": "Level complete!", "quizResultScore": "{s} / {n} correct", "quizResultPerfect": "Flawless! You speak like a local.", "quizResultGreat": "Great — your Vietnamese is really growing.", "quizResultGood": "Nice work — review the SAMPLE cards and try again.", "quizResultTry": "Good start — browse the tab and come back stronger.", "quizShare": "Share result", "quizShareCopied": "Copied to clipboard!", "quizPlayAgain": "Play again", "quizNextLevel": "Next level →", "quizAllLevels": "← All levels", "quizShareTitle": "MalPop Vietnamese — Survival Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfect Score", "quizRankGreat": "Almost Perfect", "quizRankGood": "Travel Ready", "quizRankLow": "Rookie Explorer", "proTitle": "MalPop Pro", "proSub": "Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.", "priceMonthly": "Monthly", "priceMonthlySub": "Cancel anytime", "priceYearly": "Yearly", "priceYearlySub": "7-day trial at launch · $4.17/mo", "saveBadge": "SAVE 40%", "priceLifetime": "Launch Lifetime", "priceLifetimeSub": "Launch price · keep forever", "perMo": "/mo", "perYr": "/yr", "once": "once", "proCta": "Pro opens at Google Play launch", "proFine": "This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.", "proNoteGeneric": "PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.", "qaUnlock": "QA preview: unlock everything on this device", "qaLock": "QA preview: lock again", "proUnlockedToast": "Pro preview is on — every PRO item is unlocked.", "proLockedToast": "Pro preview off — SAMPLE limits restored.", "soonToast": "Pro opens at launch — enjoy the SAMPLE items for now.", "close": "Close", "footTerms": "Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.", "footPrivacy": "Privacy Policy", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "Speech is not available on this browser — read the phonetic guide aloud instead.", "ttsNoVoice": "🔈 No voice for this language on this device yet — using the default. Add voices in your device's text-to-speech settings.", "loop3": "🔁 3x", "loop3Aria": "Play 3 times: 1.0x, 0.8x, 1.0x", "loopStopAria": "Stop repeat", "gsearchTitle": "🔍 Search everything", "gsearchPh": "Search Vietnamese or your language…", "gsearchHint": "{n} matches across all tabs", "gsearchEmpty": "No matches — try another word.", "gsTotal": "🔎 {n} items searchable across all tabs", "gsearchStart": "Type a word in Vietnamese or your language to search every tab at once.", "gsearchGo": "Open tab", "gsPron": "🔤 Sounds", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patterns", "gsSurvival": "🧳 Survival", "gsRegional": "🌍 North · South · Central", "gsTextbook": "📚 Textbook vs Real", "srcPron": "Sounds", "srcVocab": "Vocab", "srcSurvival": "Survival", "srcPatterns": "Patterns", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "North · South · Central", "srcTextbook": "Textbook vs Real", "srcQuiz": "Quiz", "proNoteVocab": "PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.", "proNoteVibe": "PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.", "proNoteRizz": "PRO rizz lines ({rzP} of {rz}) open with MalPop Pro. The {rzS} SAMPLE lines (2 per group) are open right now.", "proNotePatterns": "PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.", "proNoteSurvival": "PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 5–6 in every category — are open now.", "proNoteRegional": "PRO regional cards ({rgP} of {rg}) unlock with MalPop Pro. The {rgS} SAMPLE cards — 6 in every region — are open now.", "proNoteTextbook": "PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.", "proF8t": "Vocabulary · Patterns · Survival · Regional · Textbook vs Real — every PRO card", "proF8s": "SAMPLE items are open now", "emgTitle": "Emergency numbers — tap to call", "emg911": "US · Police · Fire · Ambulance", "emg999": "UK · Emergency (Police · Fire · Ambulance)", "emg112": "Europe & UK · Emergency", "emgNote": "Tap to call from your phone. If you are in danger right now, call the local emergency number first.", "ewTitle": "9:16 travel emergency wallpaper", "ewSub": "Lock-screen size (1080×1920) with the emergency numbers, your allergies and your hotel address — saved as a PNG.", "ewPeanut": "No peanuts", "ewPork": "No pork", "ewShellfish": "No shellfish", "ewMild": "Mild · not spicy", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel or address (optional)", "ewGen": "Generate wallpaper · save PNG", "ewPreviewAlt": "Emergency wallpaper preview", "ewSavedToast": "Emergency wallpaper PNG saved.", "ewDownload": "Download PNG", "ewShare": "Share", "ewShareTitle": "Share travel emergency wallpaper", "pronCount": "{n} sounds", "pronCountOne": "1 sound", "questAria": "Daily 3-minute quest", "questTitle": "🔥 Daily 3-Min Quest", "questProgress": "{n} / 3 done", "questListen": "Listen 3 times", "questSave": "Save 1 bookmark", "questQuiz": "Finish 1 quiz", "questDoneMsg": "🎉 Malpopi: today's 3-minute course is done! See you tomorrow.", "questStreak": "🔥 {n}-day streak", "questStreakZero": "🔥 Start today", "questFreezeTitle": "Weekly flame freeze — refills every Monday, used automatically if you miss a day", "questWeekAria": "This week's flame calendar", "questDays": "Mon,Tue,Wed,Thu,Fri,Sat,Sun", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Review", "questSrsDue": "Due today: {n}", "questNoDue": "Nothing due today", "srsKicker": "🔁 REVIEW NOTEBOOK · 1 · 3 · 7 · 14 DAYS", "srsTitle": "Meet it again", "srsSub": "Cards you miss or save come back on the right day — 1, 3, 7 and 14 days later.", "srsEmptyTitle": "No cards to review yet", "srsEmptyBody": "Tap ＋ Review on a card or miss a quiz question and it lands here automatically.", "srsDue": "Due today: {n}", "srsTotal": "{n} in your notebook", "srsProgress": "{i} / {n}", "srsShow": "Show meaning", "srsGood": "I remembered ✓", "srsForgot": "Still fuzzy ✗", "srsNext": "Next review in {n} days", "srsWrongNote": "It's okay — see you again tomorrow.", "srsDoneTitle": "Review complete!", "srsDoneBody": "You reviewed {n} cards today.", "srsClose": "Done", "srsMore": "Review more", "srsLimit": "Today's {n} reviews are done — Pro is unlimited.", "srsAdd": "＋ Review", "srsAdded": "✓ Review", "srsAddAria": "Add to Review Notebook", "srsToast": "Added to your Review Notebook — first review in 1 day.", "srsAlready": "Already in your Review Notebook.", "srsStep": "Step {b}/4 · next in {d} days", "srsFront": "Try to recall the meaning", "proNoteSrs": "Review Notebook: try 10 cards a day — Pro is unlimited.", "proF9t": "Review Notebook (1 · 3 · 7 · 14 days) — unlimited", "proF9s": "10 reviews a day to try · Pro unlimited", "tqLaunch": "🌡️ Vibe Lab Quiz", "tqKicker": "🌡️ VIBE LAB · TEMPERATURE QUIZ", "tqTitle": "Which temperature is right?", "tqSub": "Read the situation, pick the right Vietnamese — misses go straight to your Review Notebook.", "tqQTemp": "What temperature is this line?", "tqQPick": "Pick the Vietnamese line that fits this temperature", "tqSituation": "Situation", "tqCorrect": "Correct!", "tqWrong": "Not quite — the answer is highlighted.", "tqWhy": "👃 Vibe note", "tqCompare": "Compare the three temperatures", "tqSaveSet": "⭐ Save this set", "tqSavedSet": "✓ Saved to review", "tqNext": "Next →", "tqSeeResult": "See result", "tqDoneTitle": "Vibe Lab complete!", "tqDoneScore": "{s} of {n} correct", "tqDoneBest": "Today's best: {n} / 5", "tqPractice": "5 more questions (Pro)", "tqClose": "Done", "tqDaily": "Today: {n} / 5 answered · Pro unlimited", "tqLimitTitle": "You've finished today's 5 questions", "tqLimitBody": "Pro lets you practise unlimited on all {vb} situations.", "tqWrongAdded": "Added to your Review Notebook.", "tqSayIn": "How would you say it {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Saved to your Review Notebook.", "proNoteToneQuiz": "Vibe Lab: 5 questions a day to try — Pro is unlimited across all {vb} sets.", "proF10t": "Vibe Lab Quiz — unlimited", "proF10s": "5 questions a day · {vb} situations · Pro unlimited", "micAria": "Voice search", "micStopAria": "Stop the mic", "micHint": "🎙️ Tap the mic and say a word", "micListening": "Listening…", "micUnsupported": "Voice search is not supported on this browser — type your search instead.", "micDenied": "Microphone access was blocked — allow the mic or type your search.", "micError": "Couldn’t hear that — please try again or type your search.", "micNoSpeech": "Didn't catch that — try again.", "micResultToast": "Voice search: “{q}”", "handsfreeBtn": "🎧 Handsfree listening", "handsfreeStop": "Stop handsfree", "handsfreeNow": "Now playing · {i}/{n}", "handsfreeNextAria": "Next line", "handsfreeCloseAria": "Close player", "handsfreeDone": "Handsfree done! Nice work.", "handsfreeEmpty": "No lines to listen to in this list.", "handsfreeTrialToast": "You've heard the 3-line handsfree taste — Pro is unlimited.", "proNoteMic": "🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.", "proNoteHandsfree": "🎧 Handsfree listening is unlimited with Pro — without Pro, a 3-line taste opens the Pro note.", "klookTitle": "🎟️ Travel tickets & tours · Klook", "klookSub": "Airport transfers, train & bus tickets, attraction tickets, day tours and eSIM — book ahead on Klook.", "klookBtn": "🎟️ Book on Klook ↗", "klookNote": "Affiliate link: we may earn a small commission at no extra cost to you.", "vocLoading": "Loading words…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Glue Words ({gw})", "bizTitle": "Business Vietnamese — {bz} lines", "bizSub": "Email & messages, meetings & presentations, scheduling & requests, negotiation & titles — 5 categories × 28. Listen, save and review.", "bizTipTag": "How to use it", "proNoteBusiness": "PRO business lines ({bzP} of {bz}) open with MalPop Pro. The {bzS} SAMPLE lines (4 per category) are open right now.", "humTitle": "Humor & Hidden Meaning — {hm}", "humSub": "What they say vs what they really mean — soft no, understatement, irony, banter, idioms and social subtext, with a nunchi tip.", "humSaid": "What they say", "humLiteral": "Literal", "humReal": "Real meaning", "humNunchi": "Nunchi tip", "proNoteHumor": "PRO humor cards ({hmP} of {hm}) open with MalPop Pro. The {hmS} SAMPLE cards (5 per category) are open right now.", "litTitle": "Literal → Natural — {lt} pairs", "litSub": "❌ literal or textbook Vietnamese → ✅ the natural Vietnamese natives actually use, with a one-line reason.", "litWrong": "Literal (awkward)", "litRight": "Natural Vietnamese", "litWhy": "Why", "litCount": "{n} pairs", "litCountOne": "1 pair", "proNoteLiteral": "PRO natural pairs ({ltP} of {lt}) open with MalPop Pro. The {ltS} SAMPLE pairs (4 per category) are open right now.", "connTitle": "Glue Words — {gw} pack", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw} Vietnamese sentence glue words with a beginner one-line meaning and one example.", "connGuideTitle": "🔗 What are glue words?", "connGuideBody": "They're the « glue » words that join sentences together. Learn just one and your speech sounds far more natural.", "connEasy": "Easy meaning", "connExample": "Example", "gwCount": "{n} words", "gwCountOne": "1 word", "proNoteConnectors": "PRO glue words ({gwP} of {gw}) open with MalPop Pro. The {gwS} SAMPLE words (3 per category) are open right now.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natural", "gsConnectors": "🔗 Glue Words", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natural", "srcConnectors": "Glue words", "emg113": "Police (113)", "emg114": "Fire (114)", "emg115": "Ambulance (115)"},
    "ko": {"wpText": "vi.malpop.com · v2.0", "langAria": "학습자 언어", "searchBtn": "검색", "searchAria": "전체 탭 검색", "streakOne": "🔥 1일 연속", "streakMany": "🔥 {n}일 연속", "heroTitle": "진짜 베트남어로 말해요,<br>한 입씩 팝처럼.", "heroSub": "{pron} 발음 · {voc} 단어 · {vb} 바이브 · {rz} 리즈 · {pat} 패턴 · {surv} 생존 · {rg} 하노이 vs 사이공 vs 다낭 · {tb} 교과서 vs 현실 · {gw} 연결어 · 모두 {all}개", "phonTitle": "이지 포네틱", "phonSample": "« 신 차우 » 스타일", "phonAria": "이지 포네틱", "tabPron": "🔤 발음 ({pron})", "tabVocab": "📚 단어 ({voc})", "tabVibe": "🌡️ 바이브 ({vb})", "tabPatterns": "🧩 패턴 ({pat})", "tabSurvival": "🧳 생존 ({surv})", "tabRegional": "🌍 북부 · 남부 · 중부 ({rg})", "tabTextbook": "📚 교과서 vs 현실 ({tb})", "tabQuiz": "🎮 퀴즈 · 5단계", "tabAria": "모드", "pronTitle": "발음·6성조·특수모음 가이드 — {pron}개 소리", "pronSub": "6개 성조(ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô SON EAR · 까다로운 자음 · 최종 소리 · 북 대 남 소리 — 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "전체 · {n}", "pronIpa": "IPA", "pronSay": "이렇게 발음", "pronTip": "소리 내는 법", "pronEx": "예문", "pronPick": "소리 타일을 눌러 들어 보세요.", "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.", "pronG": "소리 그룹", "vocTitle": "Vocab — {voc} 필수 단어", "vocSub": "45개 카테고리 — 핵심 500단어부터 주제별 35개 팩까지, 필수 {voc}개. 🔊로 단어를 듣고 예문을 1.0x/0.8x로 들어 보세요. ⭐는 나중에 볼 저장.", "vocSearch": "베트남어 또는 귀하의 언어를 검색하세요…", "vocAll": "전체 · {n}", "vocSaved": "⭐ 저장됨 · {n}", "vocCount": "{n}개 단어", "vocCountOne": "1개 단어", "vocExLabel": "예문", "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.", "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.", "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기", "sample": "SAMPLE", "pro": "PRO", "tipTag": "팁", "noteTag": "노트", "vibeTag": "바이브", "listen": "듣기 1.0x", "slow": "천천히 0.8x", "survLock": "🔒 MalPop Pro로 열기", "survSavedOn": "내 목록에 저장 ⭐", "survSavedOff": "저장을 취소했어요", "survMore": "더 보기 · {n}개 남음", "starAria": "저장", "starAriaOn": "저장 취소", "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.", "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).", "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트", "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.", "vibeSegAria": "바이브 구역", "vibeSegSlider": "🌡️ 슬라이더 · {vb}", "vibeSegRizz": "💘 리즈 · {rz}", "rizzCtaSub": "달콤하고 설레는 칭찬 한마디 — 눌러서 바로 열기", "rizzCtaAria": "리즈 문장 바로 열기", "vibeCount": "{n}개 상황", "vibeCountOne": "1개 상황", "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.", "vibeLvCasual": "1단계 · 캐주얼", "vibeLvPolite": "2단계 · 공손", "vibeLvFormal": "3단계 · 포멀", "vibeLvCasualSub": "친구 · 편하게", "vibeLvPoliteSub": "공손 · 일상", "vibeLvFormalSub": "격식 · 비즈니스", "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀", "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장", "rizzSub": "건전한 칭찬과 3가지 느낌의 오프닝: 귀엽고 부드러우며 고급스럽습니다. 각 카드는 언제 사용해야 하는지 알려줍니다.", "rizzAll": "전체 · {n}", "rizzSaved": "⭐ 저장됨 · {n}", "rizzCount": "{n}문장", "rizzCountOne": "1문장", "rizzTip": "이럴 때 사용", "rizzEmpty": "이 바이브에는 아직 문장이 없어요.", "vibeLabBtn": "🌡️ Vibe Lab 퀴즈", "patTitle": "핵심 패턴 — {pat}개 공식", "patSub": "16단계 — 입문, 여행, 공손, 질문, 의견, 이야기, 사교, 업무, 감정, 쇼핑, 건강, 전화, 비교, 조건, 조언, 순서 ({pat}개 공식). 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.", "patPillAll": "전체 · {n}", "patSearch": "패턴이나 예문 검색…", "patCount": "{n}개 패턴", "patCountOne": "1개 패턴", "patSlotTag": "빈칸", "patNuanceTag": "뉘앙스", "patAllDesc": "하나의 목록에 세 가지 레벨이 모두 포함되어 있습니다. 레벨별로 필터링하거나 베트남어 또는 귀하의 언어로 검색하세요.", "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.", "survTitle": "여행 생존 회화 — {surv}문장", "survSub": "51가지 실제 상황 — 공항, 입국심사, 호텔, 식당, 택시, 카페, 쇼핑, 병원, 긴급, 기차, 지하철, 길 묻기, 약국, 경찰, 은행, 전화, 야외, 관광, 심부름, 옷, 의사, 업무, 학교, 날씨, 시간, 문화, 스포츠, 나이트라이프, 우체국, 임대, 미용실, 배, 사찰, 배달, 사고, 행정, 결혼식, 고객·영업, 면접, 헬스, 영화관, 재래시장, 이웃, 오토바이, 축제, 불만·환불, 반려동물 등. 🔊 듣기, 🐢 천천히, ⭐ 저장.", "survAll": "전체 · {n}", "survSaved": "⭐ 저장됨 · {n}", "survSearch": "베트남어 또는 귀하의 언어를 검색하세요…", "survClear": "검색 지우기", "survCount": "{n}문장", "survCountOne": "1문장", "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.", "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.", "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.", "dialTitle": "하노이(북부) 대 사이공(남부) · 다낭(중부) — {rg} 비교", "dialSub": "표준 베트남어 대 북부·남부·중부 방언. 같은 의미, 다른 단어, 그리고 소리.", "dialAll": "전체 · {n}", "dialMeaning": "뜻", "dialEmpty": "이 지역에는 아직 비교가 없어요.", "dialUs": "표준 베트남어", "textbookTitle": "교과서 대 실제 베트남어 — {tb} 카드", "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.", "textbookTextbook": "교과서", "textbookReal": "현실", "quizTitle": "5단계 생존 퀴즈", "quizSub": "5개 레벨, 각 8개 질문: 어휘 → 카페 및 쇼핑 → 여행 및 호텔 → 북부 vs 남부 vs 중부 → 교과서 vs 실제. 즉각적인 피드백과 공유 가능한 결과 카드.", "quizLvBadge": "LV {n}", "quizLv1Name": "단어", "quizLv2Name": "카페 & 쇼핑", "quizLv3Name": "여행 & 호텔", "quizLv4Name": "북부 vs 남부 vs 중부", "quizLv5Name": "교과서 vs 현실", "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?", "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑", "quizLv3Desc": "8가지 질문 · 공항, 호텔 및 그랩 차량", "quizLv4Desc": "8가지 질문 · 하노이 사람이나 사이공 사람은 뭐라고 말할까요?", "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?", "quizStart": "시작", "quizBest": "최고 {s}/{n}", "quizNoBest": "아직 안 풀었어요", "quizBack": "단계로 돌아가기", "quizQof": "{i} / {n}", "quizScore": "점수 {s}", "quizPromptMeaning": "무슨 뜻일까요?", "quizPromptPhrase": "이 상황에서 쓰는 문장은?", "quizPromptWord": "“{m}”에 해당하는 단어는?", "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?", "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?", "quizCorrect": "정답! 🎉", "quizWrong": "아쉬워요 — 정답을 표시했어요.", "quizNext": "다음 →", "quizSeeResult": "결과 보기 →", "quizResultTitle": "단계 완료!", "quizResultScore": "{s} / {n} 정답", "quizResultPerfect": "완벽해요! 원어민 같아요.", "quizResultGreat": "좋습니다. 귀하의 베트남인이 정말 성장하고 있습니다.", "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.", "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.", "quizShare": "결과 공유", "quizShareCopied": "클립보드에 복사했어요!", "quizPlayAgain": "다시 풀기", "quizNextLevel": "다음 단계 →", "quizAllLevels": "← 전체 단계", "quizShareTitle": "MalPop Vietnamese — 생존 퀴즈", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "퍼펙트 스코어", "quizRankGreat": "거의 완벽", "quizRankGood": "여행 준비 완료", "quizRankLow": "루키 탐험가", "proTitle": "MalPop Pro", "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.", "priceMonthly": "월간", "priceMonthlySub": "언제든 해지", "priceYearly": "연간", "priceYearlySub": "출시 시 7일 체험 · 월 $4.17", "saveBadge": "40% 할인", "priceLifetime": "출시 평생권", "priceLifetimeSub": "출시 가격 · 영구 보관", "perMo": "/월", "perYr": "/년", "once": "1회", "proCta": "Pro는 Google Play 출시 때 열려요", "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.", "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.", "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기", "qaLock": "QA 미리보기: 다시 잠그기", "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.", "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.", "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.", "close": "닫기", "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.", "footPrivacy": "개인정보처리방침", "footContact": "문의", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.", "ttsNoVoice": "🔈 이 기기에 이 언어의 음성이 아직 없어요 — 기본 음성으로 재생해요. 기기 설정의 텍스트 읽어주기에서 음성을 추가할 수 있어요.", "loop3": "🔁 3회", "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x", "loopStopAria": "반복 멈추기", "gsearchTitle": "🔍 전부 검색", "gsearchPh": "베트남어 또는 귀하의 언어를 검색하세요…", "gsearchHint": "전체 탭에서 {n}개 일치", "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.", "gsTotal": "🔎 전체 탭 합쳐 {n}개 검색 가능", "gsearchStart": "모든 탭을 한 번에 검색하려면 베트남어 또는 해당 언어로 단어를 입력하세요.", "gsearchGo": "탭 열기", "gsPron": "🔤 발음", "gsVocab": "📚 단어", "gsVibe": "🌡️ 바이브", "gsRizz": "💘 리즈", "gsPatterns": "🧩 패턴", "gsSurvival": "🧳 생존", "gsRegional": "🌍 북부·남부·중부", "gsTextbook": "📚 교과서 vs 현실", "srcPron": "발음", "srcVocab": "단어", "srcSurvival": "생존", "srcPatterns": "패턴", "srcVibe": "바이브", "srcRizz": "리즈", "srcRegional": "북부·남부·중부", "srcTextbook": "교과서 vs 현실", "srcQuiz": "퀴즈", "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.", "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.", "proNoteRizz": "PRO 리즈 라인({rzP}/{rz})은 MalPop Pro에서 열립니다. 현재 {rzS} SAMPLE 라인(그룹당 2개)이 열려 있습니다.", "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.", "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 5~6개)는 지금 바로 볼 수 있어요.", "proNoteRegional": "PRO 지역 카드({rg} 중 {rgP})는 MalPop Pro로 잠금 해제됩니다. 이제 모든 지역에 6개의 {rgS} 샘플 카드가 공개되었습니다.", "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.", "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드", "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요", "emgTitle": "긴급 전화번호 — 누르면 바로 연결", "emg911": "미국 · 경찰 · 소방 · 구급", "emg999": "영국 · 긴급 (경찰 · 소방 · 구급)", "emg112": "유럽·영국 · 통합 긴급", "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.", "ewTitle": "9:16 여행 비상 배경화면", "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.", "ewPeanut": "땅콩 없음", "ewPork": "돼지고기 없음", "ewShellfish": "갑각류 없음", "ewMild": "덜 맵게", "ewVeg": "채식", "ewPlacePh": "호텔·주소 (선택)", "ewGen": "배경화면 만들기 · PNG 저장", "ewPreviewAlt": "긴급 배경화면 미리보기", "ewSavedToast": "비상 배경화면 PNG를 저장했어요.", "ewDownload": "PNG 저장", "ewShare": "공유", "ewShareTitle": "여행 비상 배경화면 공유", "pronCount": "{n}개 소리", "pronCountOne": "1개 소리", "questAria": "매일 3분 코스", "questTitle": "🔥 오늘의 3분 코스", "questProgress": "{n} / 3 완료", "questListen": "3번 듣기", "questSave": "북마크 또는 복습 1회", "questQuiz": "퀴즈 1회", "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.", "questStreak": "🔥 {n}일 연속", "questStreakZero": "🔥 오늘 시작", "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용", "questWeekAria": "이번 주 불꽃 달력", "questDays": "월,화,수,목,금,토,일", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 복습", "questSrsDue": "오늘 복습: {n}개", "questNoDue": "오늘 복습 없음", "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일", "srsTitle": "또 만나요", "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.", "srsEmptyTitle": "아직 복습할 카드가 없어요", "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.", "srsDue": "오늘 복습: {n}개", "srsTotal": "노트에 {n}개", "srsProgress": "{i} / {n}", "srsShow": "뜻 보기", "srsGood": "기억했어요 ✓", "srsForgot": "아직 헷갈려요 ✗", "srsNext": "다음 복습: {n}일 뒤", "srsWrongNote": "괜찮아요 — 내일 다시 만나요.", "srsDoneTitle": "복습 완료!", "srsDoneBody": "오늘 {n}장 복습했어요.", "srsClose": "완료", "srsMore": "더 복습하기", "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.", "srsAdd": "＋ 복습", "srsAdded": "✓ 복습", "srsAddAria": "복습 노트에 담기", "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.", "srsAlready": "이미 복습 노트에 있어요.", "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤", "srsFront": "뜻을 떠올려 보세요", "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.", "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한", "proF9s": "하루 10장 복습 체험 · Pro는 무제한", "tqLaunch": "🌡️ Vibe Lab 퀴즈", "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈", "tqTitle": "이 표현, 몇 도일까요?", "tqSub": "상황을 읽고 올바른 베트남어를 선택하세요. 놓친 부분은 리뷰 노트로 바로 이동됩니다.", "tqQTemp": "이 문장은 어떤 온도일까요?", "tqQPick": "이 온도에 맞는 베트남어 문장을 고르세요", "tqSituation": "상황", "tqCorrect": "정답!", "tqWrong": "아쉬워요 — 정답을 표시했어요.", "tqWhy": "👃 뉘앙스 포인트", "tqCompare": "세 가지 온도 비교", "tqSaveSet": "⭐ 이 세트 담기", "tqSavedSet": "✓ 복습에 담김", "tqNext": "다음 →", "tqSeeResult": "결과 보기", "tqDoneTitle": "Vibe Lab 완료!", "tqDoneScore": "{n}문제 중 {s}문제 정답", "tqDoneBest": "오늘 최고: {n} / 5", "tqPractice": "5문제 더 풀기 (Pro)", "tqClose": "완료", "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한", "tqLimitTitle": "오늘의 5문제를 다 풀었어요", "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.", "tqWrongAdded": "복습 노트에 담았어요.", "tqSayIn": "{level}로 말하면?", "tqProgress": "{i} / {n}", "tqSaveToast": "복습 노트에 저장했어요.", "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.", "proF10t": "Vibe Lab 퀴즈 — 무제한", "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한", "micAria": "마이크로 찾기", "micStopAria": "마이크 끄기", "micHint": "🎙️ 마이크로 말해 보세요", "micListening": "듣는 중… 말해 보세요", "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.", "micDenied": "마이크 권한이 거부됐어요.", "micError": "마이크 오류 — 다시 해 보세요.", "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.", "micResultToast": "음성 검색: “{q}”", "handsfreeBtn": "🎧 핸즈프리 연속 듣기", "handsfreeStop": "핸즈프리 멈추기", "handsfreeNow": "지금 듣는 중 · {i}/{n}", "handsfreeNextAria": "다음 문장", "handsfreeCloseAria": "플레이어 닫기", "handsfreeDone": "연속 듣기 끝! 수고했어요.", "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.", "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.", "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.", "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro 무제한이에요 — 비Pro는 3문장 맛보기 후 Pro 안내가 열려요.", "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)", "klookSub": "공항 교통편, 기차 및 버스 티켓, 명소 티켓, 일일 투어, eSIM 등을 클룩에서 미리 예약하세요.", "klookBtn": "🎟️ 클룩에서 예약 ↗", "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.", "vocLoading": "단어를 불러오는 중…", "tabBusiness": "💼 비즈니스 ({bz})", "tabHumor": "😂 유머·속뜻 ({hm})", "tabLiteral": "🔄 직역→자연 ({lt})", "tabConnectors": "🔗 연결어 ({gw})", "bizTitle": "비즈니스 영어 — {bz}문장", "bizSub": "이메일·메시지, 회의·발표, 일정·거절, 협상·요청, 호칭·매너 5가지 × 28. 🔊 듣기, ⭐ 저장, 🔁 복습.", "bizTipTag": "이렇게 쓰세요", "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.", "humTitle": "유머 & 속뜻 — {hm}개", "humSub": "겉뜻과 진짜 뜻이 다른 표현 — 완곡한 거절, 절제된 표현, 반어, 농담, 관용구, 상황별 속뜻. 눈치 팁까지.", "humSaid": "이렇게 말해요", "humLiteral": "겉뜻", "humReal": "진짜 뜻", "humNunchi": "눈치 팁", "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.", "litTitle": "직역 → 자연스러운 영어 — {lt}쌍", "litSub": "❌ 직역·콩글리시·교과서식 표현을 ✅ 원어민이 실제로 쓰는 자연스러운 영어로. 한 줄 이유까지.", "litWrong": "직역 (어색해요)", "litRight": "자연스러운 영어", "litWhy": "이유", "litCount": "{n}쌍", "litCountOne": "1쌍", "proNoteLiteral": "PRO 자연 영어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.", "connTitle": "접착 단어 — {gw} 팩", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… 초보자용 한 줄 뜻풀이와 예문이 붙은 베트남어 연결어 {gw}개.", "connGuideTitle": "🔗 접착 단어란 무엇인가요?", "connGuideBody": "이는 문장을 서로 연결하는 '접착제' 단어입니다. 하나만 배우면 말하는 것이 훨씬 더 자연스럽게 들립니다.", "connEasy": "쉬운 뜻", "connExample": "예문", "gwCount": "{n}개", "gwCountOne": "1개", "proNoteConnectors": "PRO 글루 단어({gwP}/{gw})는 MalPop Pro로 열립니다. 현재 {gwS} SAMPLE 단어(카테고리당 3개)가 열려 있습니다.", "gsBusiness": "💼 비즈니스", "gsHumor": "😂 유머·속뜻", "gsLiteral": "🔄 자연 영어", "gsConnectors": "🔗 연결어", "srcBusiness": "비즈니스", "srcHumor": "유머·속뜻", "srcLiteral": "자연 영어", "srcConnectors": "연결어", "emg113": "경찰 (113)", "emg114": "소방 (114)", "emg115": "구급 (115)"},
    "ja": {"wpText": "vi.malpop.com · v2.0", "langAria": "学習者の言語", "searchBtn": "検索", "searchAria": "全タブを検索", "streakOne": "🔥 1日連続", "streakMany": "🔥 {n}日連続", "heroTitle": "本物のベトナム語を、<br>ポップにひと口ずつ。", "heroSub": "{pron} 音 · {voc} 単語 · {vb} バイブ · {rz} リズ · {pat} パターン · {surv} サバイバル · {rg} ハノイ vs サイゴン vs ダナン · {tb} 教科書 vs リアル · {gw} つなぎ言葉 · 合計 {all}", "phonTitle": "イージー・フォネティック", "phonSample": "« シン・チョウ » スタイル", "phonAria": "イージー・フォネティック", "tabPron": "🔤 発音 ({pron})", "tabVocab": "📚 単語 ({voc})", "tabVibe": "🌡️ バイブ ({vb})", "tabPatterns": "🧩 パターン ({pat})", "tabSurvival": "🧳 サバイバル ({surv})", "tabRegional": "🌍 北・南・中部 ({rg})", "tabTextbook": "📚 教科書 vs リアル ({tb})", "tabQuiz": "🎮 クイズ · 5段", "tabAria": "モード", "pronTitle": "発音・6つの声調・特殊母音 — {pron}音", "pronSub": "6 つの音 (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · トリッキーな子音 · 終止音 · 北と南の音 — 1.0x / 0.8x / 🔁 3x TTS。", "pronAll": "すべて · {n}", "pronIpa": "IPA", "pronSay": "こう言う", "pronTip": "音の出し方", "pronEx": "例文", "pronPick": "音のタイルをタップして聞いてみましょう。", "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。", "pronG": "音のグループ", "vocTitle": "語彙 — {voc} 必須の単語", "vocSub": "45カテゴリー — 必須単語{voc}語（基本500語＋35テーマパック）。🔊で単語を聞き、例文を1.0x/0.8xで聞きましょう。⭐は後で見る保存。", "vocSearch": "ベトナム語またはあなたの言語を検索してください…", "vocAll": "すべて · {n}", "vocSaved": "⭐ 保存済み · {n}", "vocCount": "{n}語", "vocCountOne": "1語", "vocExLabel": "例文", "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。", "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。", "vocEmptyCat": "このカテゴリーにはまだ単語がありません。", "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ヒント", "noteTag": "メモ", "vibeTag": "バイブ", "listen": "1.0xで聞く", "slow": "ゆっくり 0.8x", "survLock": "🔒 MalPop Proで解放", "survSavedOn": "リストに保存 ⭐", "survSavedOff": "保存を解除しました", "survMore": "もっと見る · 残り{n}", "starAria": "保存", "starAriaOn": "保存を解除", "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。", "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。", "vibeTitle": "Vibeスライダー — {vb}セット", "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。", "vibeSegAria": "バイブのセクション", "vibeSegSlider": "🌡️ スライダー · {vb}", "vibeSegRizz": "💘 リズ · {rz}", "rizzCtaSub": "甘くときめく褒め言葉 — タップで開く", "rizzCtaAria": "リズを開く", "vibeCount": "{n}場面", "vibeCountOne": "1場面", "vibeEmpty": "このカテゴリーにはまだ場面がありません。", "vibeLvCasual": "Lv 1 · カジュアル", "vibeLvPolite": "Lv 2 · 丁寧", "vibeLvFormal": "Lv 3 · フォーマル", "vibeLvCasualSub": "友達 · くだけた", "vibeLvPoliteSub": "丁寧 · 日常", "vibeLvFormalSub": "フォーマル · ビジネス", "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル", "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ", "rizzSub": "キュート、スムーズ、上品の 3 つの雰囲気で、健全な褒め言葉とオープナーを与えます。各カードには、それをいつ使用するかを示します。", "rizzAll": "すべて · {n}", "rizzSaved": "⭐ 保存済み · {n}", "rizzCount": "{n}フレーズ", "rizzCountOne": "1フレーズ", "rizzTip": "使う場面", "rizzEmpty": "このバイブにはまだフレーズがありません。", "vibeLabBtn": "🌡️ Vibe Lab クイズ", "patTitle": "コアパターン — {pat}公式", "patSub": "16レベル — 入門、旅行、丁寧、質問、意見、ストーリー、社交、仕事、感情、買い物、健康、電話、比較、条件、助言、順序（{pat}個の公式）。空欄に語を当てはめて話しましょう — 各パターンに例文が2つ。", "patPillAll": "すべて · {n}", "patSearch": "パターンや例文を検索…", "patCount": "{n}パターン", "patCountOne": "1パターン", "patSlotTag": "空欄", "patNuanceTag": "ニュアンス", "patAllDesc": "3 つのレベルすべてを 1 つのリストにまとめています。レベルでフィルターするか、ベトナム語またはあなたの言語で検索します。", "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。", "survTitle": "旅のサバイバル — {surv}フレーズ", "survSub": "51のリアルな場面 — 空港、入国審査、ホテル、レストラン、タクシー、カフェ、買い物、病院、緊急、電車、地下鉄、道案内、薬局、警察、銀行、電話、アウトドア、観光、用事、服、医者、仕事、学校、天気、時間、文化、スポーツ、ナイトライフ、郵便局、賃貸、美容室、船、寺、デリバリー、事故、役所、結婚式、顧客営業、面接、ジム、映画館、市場、近所、バイク、祭り、クレーム、ペットなど。🔊で聞く、🐢でゆっくり、⭐で保存。", "survAll": "すべて · {n}", "survSaved": "⭐ 保存済み · {n}", "survSearch": "ベトナム語またはあなたの言語を検索してください…", "survClear": "検索を消す", "survCount": "{n}フレーズ", "survCountOne": "1フレーズ", "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。", "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。", "survEmptyCat": "このカテゴリーにはまだフレーズがありません。", "dialTitle": "ハノイ (北部) vs サイゴン (南部) · ダナン (中部) — {rg} の比較", "dialSub": "標準ベトナム語 vs 北部・南部・中部の方言。同じ意味、異なる言葉、そして音。", "dialAll": "すべて · {n}", "dialMeaning": "意味", "dialEmpty": "この地域にはまだ比較がありません。", "dialUs": "標準ベトナム語", "textbookTitle": "教科書 vs 本物のベトナム語 — {tb} カード", "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。", "textbookTextbook": "教科書", "textbookReal": "リアル", "quizTitle": "5段階サバイバルクイズ", "quizSub": "5 レベル、各 8 問: 語彙 → カフェとショッピング → 旅行とホテル → 北 vs 南 vs 中部 → 教科書 vs 本物。即時フィードバックと共有可能な結果カード。", "quizLvBadge": "LV {n}", "quizLv1Name": "単語", "quizLv2Name": "カフェ＆買い物", "quizLv3Name": "旅行＆ホテル", "quizLv4Name": "北 vs 南 vs 中部", "quizLv5Name": "教科書 vs リアル", "quizLv1Desc": "8問 · この単語の意味は？", "quizLv2Desc": "8問 · 注文・支払い・買い物", "quizLv3Desc": "8 つの質問 · 空港、ホテル、Grab の乗り物について", "quizLv4Desc": "8 つの質問 · ハノイ人またはサイゴン人は何と言うでしょうか?", "quizLv5Desc": "8問 · ネイティブは本当に何と言う？", "quizStart": "スタート", "quizBest": "ベスト {s}/{n}", "quizNoBest": "まだ未挑戦", "quizBack": "レベルへ戻る", "quizQof": "{i} / {n}", "quizScore": "スコア {s}", "quizPromptMeaning": "どういう意味？", "quizPromptPhrase": "この場面で使うフレーズは？", "quizPromptWord": "“{m}”を表す単語は？", "quizPromptRegional": "{r}の人はこれを何と言う？", "quizPromptTextbook": "ネイティブは本当に何と言う？", "quizCorrect": "正解！🎉", "quizWrong": "おしい — 正解をハイライトしました。", "quizNext": "次へ →", "quizSeeResult": "結果を見る →", "quizResultTitle": "レベルクリア！", "quizResultScore": "{s} / {n} 正解", "quizResultPerfect": "完璧！ネイティブみたいです。", "quizResultGreat": "素晴らしいです。あなたのベトナム語は本当に成長しています。", "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。", "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。", "quizShare": "結果をシェア", "quizShareCopied": "クリップボードにコピーしました！", "quizPlayAgain": "もう一度", "quizNextLevel": "次のレベル →", "quizAllLevels": "← 全レベル", "quizShareTitle": "MalPop Vietnamese — サバイバルクイズ", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "パーフェクト", "quizRankGreat": "ほぼ完璧", "quizRankGood": "旅の準備OK", "quizRankLow": "ルーキー探検家", "proTitle": "MalPop Pro", "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。", "priceMonthly": "月額", "priceMonthlySub": "いつでも解約", "priceYearly": "年額", "priceYearlySub": "リリース時7日間トライアル · 月$4.17", "saveBadge": "40% OFF", "priceLifetime": "リリース限定 生涯版", "priceLifetimeSub": "リリース価格 · ずっと使える", "perMo": "/月", "perYr": "/年", "once": "一回", "proCta": "ProはGoogle Play公開時に解放", "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。", "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。", "qaUnlock": "QAプレビュー: この端末ですべて解放", "qaLock": "QAプレビュー: もう一度ロック", "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。", "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。", "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。", "close": "閉じる", "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。", "footPrivacy": "プライバシーポリシー", "footContact": "お問い合わせ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。", "ttsNoVoice": "🔈 この端末にはこの言語の音声がまだありません — 既定の音声で再生します。端末の設定で音声を追加できます。", "loop3": "🔁 3回", "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x", "loopStopAria": "リピート停止", "gsearchTitle": "🔍 ぜんぶ検索", "gsearchPh": "ベトナム語またはあなたの言語を検索してください…", "gsearchHint": "全タブで{n}件一致", "gsearchEmpty": "一致なし — 別の単語で試してください。", "gsTotal": "🔎 全タブ合わせて {n} 件を検索できます", "gsearchStart": "ベトナム語またはあなたの言語で単語を入力すると、すべてのタブを一度に検索できます。", "gsearchGo": "タブを開く", "gsPron": "🔤 発音", "gsVocab": "📚 単語", "gsVibe": "🌡️ バイブ", "gsRizz": "💘 リズ", "gsPatterns": "🧩 パターン", "gsSurvival": "🧳 サバイバル", "gsRegional": "🌍 北・南・中部", "gsTextbook": "📚 教科書 vs リアル", "srcPron": "発音", "srcVocab": "単語", "srcSurvival": "サバイバル", "srcPatterns": "パターン", "srcVibe": "バイブ", "srcRizz": "リズ", "srcRegional": "北・南・中部", "srcTextbook": "教科書 vs リアル", "srcQuiz": "クイズ", "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。", "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。", "proNoteRizz": "PRO リズ ライン ({rz} の {rzP}) は MalPop Pro で開きます。 {rzS} のサンプル ライン (グループごとに 2 つ) は現在オープン中です。", "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。", "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー5〜6つ）は今すぐ見られます。", "proNoteRegional": "PRO 地域カード ({rg} の {rgP}) は、MalPop Pro でロックを解除します。 {rgS} サンプル カード (各地域に 6 枚) が現在公開されています。", "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。", "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード", "proF8s": "SAMPLE項目は今すぐ見られます", "emgTitle": "緊急電話番号 — タップで発信", "emg911": "アメリカ · 警察 · 消防 · 救急", "emg999": "イギリス · 緊急（警察・消防・救急）", "emg112": "ヨーロッパ・イギリス · 統合緊急", "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。", "ewTitle": "9:16 旅行緊急壁紙", "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。", "ewPeanut": "ピーナッツなし", "ewPork": "豚肉なし", "ewShellfish": "甲殻類なし", "ewMild": "辛くしないで", "ewVeg": "ベジタリアン", "ewPlacePh": "ホテル・住所（任意）", "ewGen": "壁紙を作成・PNG保存", "ewPreviewAlt": "緊急壁紙のプレビュー", "ewSavedToast": "緊急壁紙のPNGを保存しました。", "ewDownload": "PNG保存", "ewShare": "シェア", "ewShareTitle": "旅行緊急壁紙をシェア", "pronCount": "{n}音", "pronCountOne": "1音", "questAria": "毎日3分コース", "questTitle": "🔥 今日の3分コース", "questProgress": "{n} / 3 完了", "questListen": "3回聞く", "questSave": "ブックマーク・復習 1回", "questQuiz": "クイズ1回", "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。", "questStreak": "🔥 {n}日連続", "questStreakZero": "🔥 今日からスタート", "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます", "questWeekAria": "今週のフレームカレンダー", "questDays": "月,火,水,木,金,土,日", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 復習", "questSrsDue": "今日の復習：{n}枚", "questNoDue": "今日の復習なし", "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日", "srsTitle": "また会いましょう", "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。", "srsEmptyTitle": "復習するカードはまだありません", "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。", "srsDue": "今日の復習：{n}枚", "srsTotal": "ノートに{n}枚", "srsProgress": "{i} / {n}", "srsShow": "意味を見る", "srsGood": "覚えてた ✓", "srsForgot": "あいまい ✗", "srsNext": "次の復習：{n}日後", "srsWrongNote": "大丈夫 — 明日また会いましょう。", "srsDoneTitle": "復習完了！", "srsDoneBody": "今日は{n}枚復習しました。", "srsClose": "完了", "srsMore": "もっと復習する", "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。", "srsAdd": "＋復習", "srsAdded": "✓復習", "srsAddAria": "復習ノートに追加", "srsToast": "復習ノートに追加 — 初回の復習は1日後です。", "srsAlready": "すでに復習ノートに入っています。", "srsStep": "ステップ {b}/4 · 次は{d}日後", "srsFront": "意味を思い出してみましょう", "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。", "proF9t": "復習ノート（1・3・7・14日）— 無制限", "proF9s": "1日10枚の復習がお試し · Proで無制限", "tqLaunch": "🌡️ Vibe Lab クイズ", "tqKicker": "🌡️ Vibe Lab · 温度クイズ", "tqTitle": "この温度、どれ？", "tqSub": "状況を読んで、適切なベトナム語を選択してください。ミスした場合は、レビュー ノートブックに直接記入されます。", "tqQTemp": "この文はどの温度？", "tqQPick": "この温度に合うベトナム語の文を選んでください", "tqSituation": "場面", "tqCorrect": "正解！", "tqWrong": "おしい — 正解をハイライトしました。", "tqWhy": "👃 バイブのポイント", "tqCompare": "3つの温度をくらべる", "tqSaveSet": "⭐ このセットを保存", "tqSavedSet": "✓ 復習に保存済み", "tqNext": "次へ →", "tqSeeResult": "結果を見る", "tqDoneTitle": "Vibe Lab完了！", "tqDoneScore": "{n}問中 {s}問正解", "tqDoneBest": "今日のベスト：{n} / 5", "tqPractice": "もう5問（Pro）", "tqClose": "完了", "tqDaily": "今日：{n} / 5 回答済み · Proは無制限", "tqLimitTitle": "今日の5問が終わりました", "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。", "tqWrongAdded": "復習ノートに追加しました。", "tqSayIn": "{level}で言うと？", "tqProgress": "{i} / {n}", "tqSaveToast": "復習ノートに保存しました。", "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。", "proF10t": "Vibe Lab クイズ — 無制限", "proF10s": "1日5問・{vb}場面 · Proで無制限", "micAria": "マイクで検索", "micStopAria": "マイクを止める", "micHint": "🎙️ マイクに向かって話してね", "micListening": "聞いています…話してください", "micUnsupported": "このブラウザは音声検索に対応していません。", "micDenied": "マイクの許可が拒否されました。", "micError": "マイクのエラー — もう一度お試しください。", "micNoSpeech": "聞き取れませんでした — もう一度話してください。", "micResultToast": "音声検索: “{q}”", "handsfreeBtn": "🎧 ハンズフリー連続再生", "handsfreeStop": "ハンズフリー停止", "handsfreeNow": "再生中 · {i}/{n}", "handsfreeNextAria": "次のフレーズ", "handsfreeCloseAria": "プレーヤーを閉じる", "handsfreeDone": "連続再生おわり！お疲れさま。", "handsfreeEmpty": "このリストに再生できるフレーズがありません。", "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。", "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。", "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — 無料では3フレーズのお試し後にProのご案内が開きます。", "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook", "klookSub": "空港送迎、電車とバスのチケット、観光スポットのチケット、日帰りツアー、eSIM — KLOOKで事前予約してください。", "klookBtn": "🎟️ Klookで予約 ↗", "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。", "vocLoading": "単語を読み込み中…", "tabBusiness": "💼 ビジネス ({bz})", "tabHumor": "😂 ユーモア・本音 ({hm})", "tabLiteral": "🔄 直訳→自然 ({lt})", "tabConnectors": "🔗 つなぎ言葉 ({gw})", "bizTitle": "ビジネス英語 — {bz}フレーズ", "bizSub": "メール・メッセージ、会議・発表、日程・断り、交渉・依頼、敬称・マナーの5カテゴリー × 28。🔊 聞く、⭐ 保存、🔁 復習。", "bizTipTag": "使い方", "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。", "humTitle": "ユーモア＆本音 — {hm}本", "humSub": "建前と本音が違う表現——やわらかい断り・控えめな表現・皮肉・冗談・慣用句・場面の本音。空気の読み方つき。", "humSaid": "こう言う", "humLiteral": "建前・表面の意味", "humReal": "本音・本当の意味", "humNunchi": "空気を読むヒント", "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。", "litTitle": "直訳→自然な英語 — {lt}組", "litSub": "❌ 直訳・コングリッシュ・教科書式を ✅ ネイティブが本当に使う自然な英語へ。理由もひとこと。", "litWrong": "直訳（不自然）", "litRight": "自然な英語", "litWhy": "理由", "litCount": "{n}組", "litCountOne": "1組", "proNoteLiteral": "PRO自然英語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。", "connTitle": "接着剤の言葉 — {gw} パック", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… 初心者向けの一行の意味と例文つき、ベトナム語のつなぎ言葉 {gw}語。", "connGuideTitle": "🔗接着言葉とは何ですか?", "connGuideBody": "これらは文を繋ぐ「接着剤」のような単語です。 1 つだけ学習すれば、あなたのスピーチはより自然に聞こえます。", "connEasy": "やさしい意味", "connExample": "例文", "gwCount": "{n}個", "gwCountOne": "1個", "proNoteConnectors": "PRO グルーワード ({gw} の {gwP}) は MalPop Pro で開きます。現在、{gwS} のサンプル単語 (カテゴリごとに 3 つ) が公開されています。", "gsBusiness": "💼 ビジネス", "gsHumor": "😂 ユーモア・本音", "gsLiteral": "🔄 自然な英語", "gsConnectors": "🔗 つなぎ言葉", "srcBusiness": "ビジネス", "srcHumor": "ユーモア・本音", "srcLiteral": "自然な英語", "srcConnectors": "つなぎ言葉", "emg113": "警察 (113)", "emg114": "消防 (114)", "emg115": "救急 (115)"},
    "zh": {"wpText": "vi.malpop.com · v2.0", "langAria": "学习者语言", "searchBtn": "搜索", "searchAria": "搜索所有标签页", "streakOne": "🔥 连续 1 天", "streakMany": "🔥 连续 {n} 天", "heroTitle": "说真正的越南语，<br>像汽水一样一口一个。", "heroSub": "{pron} 发音 · {voc} 单词 · {vb} 语气 · {rz} 撩人句 · {pat} 句型 · {surv} 生存 · {rg} 河内 vs 西贡 vs 岘港 · {tb} 课本 vs 现实 · {gw} 连接词 · 共 {all} 条", "phonTitle": "简易音标", "phonSample": "« sin CHOW » 风格", "phonAria": "简易音标", "tabPron": "🔤 发音 ({pron})", "tabVocab": "📚 单词 ({voc})", "tabVibe": "🌡️ 语气 ({vb})", "tabPatterns": "🧩 句型 ({pat})", "tabSurvival": "🧳 生存 ({surv})", "tabRegional": "🌍 北·南·中 ({rg})", "tabTextbook": "📚 课本 vs 现实 ({tb})", "tabQuiz": "🎮 测验 · 5 级", "tabAria": "模式", "pronTitle": "发音、6 个声调与特殊元音 — {pron} 个音", "pronSub": "6 个音调（ngang · huyền · sắc · hỏi · ngã · nặng） · ă â đ ê ô ơ ư · 棘手的辅音 · 结尾的声音 · 北与南的声音 - 具有 1.0x / 0.8x / 🔁 3x TTS。", "pronAll": "全部 · {n}", "pronIpa": "IPA", "pronSay": "这样读", "pronTip": "怎么发音", "pronEx": "例句", "pronPick": "点一下音块就能听。", "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。", "pronG": "发音组", "vocTitle": "词汇 — {voc} 基本词汇", "vocSub": "45个分类——从500个核心词到35个主题词包，共{voc}个必学词。点🔊听单词，再用1.0x/0.8x听例句。⭐保存以后看。", "vocSearch": "搜索越南语或您的语言...", "vocAll": "全部 · {n}", "vocSaved": "⭐ 已收藏 · {n}", "vocCount": "{n} 个词", "vocCountOne": "1 个词", "vocExLabel": "例句", "vocEmptySearch": "没有匹配的单词，换一个词试试。", "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。", "vocEmptyCat": "这个类别还没有单词。", "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听", "sample": "SAMPLE", "pro": "PRO", "tipTag": "提示", "noteTag": "注释", "vibeTag": "语气", "listen": "听 1.0x", "slow": "慢速 0.8x", "survLock": "🔒 用 MalPop Pro 解锁", "survSavedOn": "已加入收藏 ⭐", "survSavedOff": "已取消收藏", "survMore": "再看 · 还剩 {n} 个", "starAria": "收藏", "starAriaOn": "取消收藏", "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。", "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。", "vibeTitle": "Vibe 滑杆 — {vb} 组温度", "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。", "vibeSegAria": "语气分区", "vibeSegSlider": "🌡️ 滑杆 · {vb}", "vibeSegRizz": "💘 撩人句 · {rz}", "rizzCtaSub": "甜美撩人的夸赞 — 点击即开", "rizzCtaAria": "打开撩人金句", "vibeCount": "{n} 个情境", "vibeCountOne": "1 个情境", "vibeEmpty": "这个类别还没有情境。", "vibeLvCasual": "Lv 1 · 随意", "vibeLvPolite": "Lv 2 · 礼貌", "vibeLvFormal": "Lv 3 · 正式", "vibeLvCasualSub": "朋友 · 放松", "vibeLvPoliteSub": "礼貌 · 日常", "vibeLvFormalSub": "正式 · 商务", "vibeSliderAria": "温度：随意、礼貌或正式", "rizzTitle": "💘 夸人与开场 — {rz} 句", "rizzSub": "有益健康的赞美和开场白有 3 种氛围：可爱·流畅·优雅。 Each card tells you when to use it..", "rizzAll": "全部 · {n}", "rizzSaved": "⭐ 已收藏 · {n}", "rizzCount": "{n} 句", "rizzCountOne": "1 句", "rizzTip": "什么时候用", "rizzEmpty": "这种气质还没有句子。", "vibeLabBtn": "🌡️ Vibe Lab 测验", "patTitle": "核心句型 — {pat} 个公式", "patSub": "16个级别——入门、旅行、礼貌、提问、观点、讲故事、社交、工作、情感、购物、健康、电话、比较、条件、建议、顺序（{pat}个公式）。换上词语就能说——每个句型配两个例句。", "patPillAll": "全部 · {n}", "patSearch": "搜句型或例句…", "patCount": "{n} 个句型", "patCountOne": "1 个句型", "patSlotTag": "空格", "patNuanceTag": "语气", "patAllDesc": "一个列表中的所有三个级别 - 按级别过滤，或用越南语或您的语言进行搜索。", "patEmptySearch": "没有匹配的句型，换一个词试试。", "survTitle": "旅行生存 — {surv} 句", "survSub": "51个真实场景——机场、入境、酒店、餐厅、出租车、咖啡、购物、医院、紧急、火车、地铁、问路、药房、警察、银行、电话、户外、观光、办事、衣服、医生、工作、学校、天气、时间、文化、体育、夜生活、邮局、租房、美发、乘船、寺庙、外卖、事故、办事、婚礼、客户销售、面试、健身、影院、菜市场、邻居、摩托车、节日、投诉退款、宠物等。点🔊听，🐢慢速，⭐保存。", "survAll": "全部 · {n}", "survSaved": "⭐ 已收藏 · {n}", "survSearch": "搜索越南语或您的语言...", "survClear": "清除搜索", "survCount": "{n} 句", "survCountOne": "1 句", "survEmptySearch": "没有匹配的句子，换一个词试试。", "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。", "survEmptyCat": "这个类别还没有句子。", "dialTitle": "河内（北） vs 西贡（南） · 岘港（中部） — {rg} 比较", "dialSub": "标准越南语与北·南·中部方言。相同的含义，不同的词语和声音。", "dialAll": "全部 · {n}", "dialMeaning": "意思", "dialEmpty": "这个地区还没有对比。", "dialUs": "标准越南语", "textbookTitle": "教科书与真正的越南语 — {tb} 卡", "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。", "textbookTextbook": "课本", "textbookReal": "现实", "quizTitle": "5 级生存测验", "quizSub": "五个级别，每个级别 8 个问题：词汇 → 咖啡馆和购物 → 旅行和酒店 → 北、南、中→ 教科书与现实。即时反馈和可共享的结果卡。", "quizLvBadge": "LV {n}", "quizLv1Name": "单词", "quizLv2Name": "咖啡与购物", "quizLv3Name": "旅行与酒店", "quizLv4Name": "北部、南部、中部", "quizLv5Name": "课本 vs 现实", "quizLv1Desc": "8 题 · 这个词什么意思？", "quizLv2Desc": "8 题 · 点单、付款、购物", "quizLv3Desc": "8 个问题 · 机场、酒店和 Grab 乘车", "quizLv4Desc": "8 个问题 · 说河内语或西贡语的人会说什么？", "quizLv5Desc": "8 题 · 母语者真的怎么说？", "quizStart": "开始", "quizBest": "最好 {s}/{n}", "quizNoBest": "还没玩过", "quizBack": "回到级别", "quizQof": "{i} / {n}", "quizScore": "得分 {s}", "quizPromptMeaning": "这是什么意思？", "quizPromptPhrase": "这个情境用哪一句？", "quizPromptWord": "“{m}”对应哪个单词？", "quizPromptRegional": "{r} 人这句话怎么说？", "quizPromptTextbook": "母语者真的会怎么说？", "quizCorrect": "答对了！🎉", "quizWrong": "差一点 — 已高亮正确答案。", "quizNext": "下一题 →", "quizSeeResult": "看结果 →", "quizResultTitle": "过关！", "quizResultScore": "{s} / {n} 正确", "quizResultPerfect": "完美！你说得像本地人。", "quizResultGreat": "太棒了——你的越南语真的在成长。", "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。", "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。", "quizShare": "分享结果", "quizShareCopied": "已复制到剪贴板！", "quizPlayAgain": "再玩一次", "quizNextLevel": "下一级 →", "quizAllLevels": "← 全部级别", "quizShareTitle": "MalPop Vietnamese — 生存测验", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "满分", "quizRankGreat": "近乎完美", "quizRankGood": "旅行就绪", "quizRankLow": "新手探险家", "proTitle": "MalPop Pro", "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。", "priceMonthly": "月付", "priceMonthlySub": "随时取消", "priceYearly": "年付", "priceYearlySub": "发布时 7 天试用 · 每月 $4.17", "saveBadge": "省 40%", "priceLifetime": "发布期终身版", "priceLifetimeSub": "发布价 · 永久使用", "perMo": "/月", "perYr": "/年", "once": "一次", "proCta": "Pro 将在 Google Play 发布时开放", "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。", "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。", "qaUnlock": "QA 预览：在这台设备上全部解锁", "qaLock": "QA 预览：重新锁定", "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。", "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。", "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。", "close": "关闭", "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。", "footPrivacy": "隐私政策", "footContact": "联系", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。", "ttsNoVoice": "🔈 此设备还没有该语言的语音 — 使用默认语音播放。可在系统设置中添加语音。", "loop3": "🔁 3 次", "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x", "loopStopAria": "停止重复", "gsearchTitle": "🔍 搜索全部", "gsearchPh": "搜索越南语或您的语言...", "gsearchHint": "所有标签页共 {n} 个匹配", "gsearchEmpty": "没有匹配 — 换一个词试试。", "gsTotal": "🔎 全部标签共 {n} 条可搜索", "gsearchStart": "用越南语或您的语言输入一个单词，即可一次搜索每个选项卡。", "gsearchGo": "打开标签页", "gsPron": "🔤 发音", "gsVocab": "📚 单词", "gsVibe": "🌡️ 语气", "gsRizz": "💘 撩人句", "gsPatterns": "🧩 句型", "gsSurvival": "🧳 生存", "gsRegional": "🌍 北·南·中", "gsTextbook": "📚 课本 vs 现实", "srcPron": "发音", "srcVocab": "单词", "srcSurvival": "生存", "srcPatterns": "句型", "srcVibe": "语气", "srcRizz": "撩人句", "srcRegional": "北·南·中", "srcTextbook": "课本 vs 现实", "srcQuiz": "测验", "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。", "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。", "proNoteRizz": "PRO rizz 线（{rz} 的 {rzP}）用 MalPop Pro 打开。 {rzS} SAMPLE 线路（每组 2 条）现已开放。", "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。", "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 5–6 句）现在可看。", "proNoteRegional": "PRO 区域卡（{rgP} 共 {rg}）使用 MalPop Pro 解锁。 {rgS} 样本卡（每个地区 6 张）现已开放。", "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。", "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡", "proF8s": "SAMPLE 内容现在可看", "emgTitle": "紧急电话 — 点击直接拨打", "emg911": "美国 · 警察 · 消防 · 救护车", "emg999": "英国 · 紧急（警察 · 消防 · 救护车）", "emg112": "欧洲与英国 · 统一紧急电话", "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。", "ewTitle": "9:16 旅行紧急壁纸", "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。", "ewPeanut": "不要花生", "ewPork": "不要猪肉", "ewShellfish": "不要贝类", "ewMild": "不辣", "ewVeg": "素食", "ewPlacePh": "酒店或地址（选填）", "ewGen": "生成壁纸 · 保存 PNG", "ewPreviewAlt": "紧急壁纸预览", "ewSavedToast": "已保存紧急壁纸 PNG。", "ewDownload": "保存 PNG", "ewShare": "分享", "ewShareTitle": "分享旅行紧急壁纸", "pronCount": "{n} 个音", "pronCountOne": "1 个音", "questAria": "每日3分钟课程", "questTitle": "🔥 今日3分钟课程", "questProgress": "{n} / 3 完成", "questListen": "听3次", "questSave": "收藏或复习 1次", "questQuiz": "完成1次测验", "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。", "questStreak": "🔥 连续 {n} 天", "questStreakZero": "🔥 今天开始", "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用", "questWeekAria": "本周火焰日历", "questDays": "一,二,三,四,五,六,日", "questToneBtn": "🌡️ 语气实验室", "questSrsBtn": "🔁 复习", "questSrsDue": "今日复习：{n} 张", "questNoDue": "今日无需复习", "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天", "srsTitle": "再次相见", "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。", "srsEmptyTitle": "还没有要复习的卡片", "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。", "srsDue": "今日复习：{n} 张", "srsTotal": "笔记本共 {n} 张", "srsProgress": "{i} / {n}", "srsShow": "显示意思", "srsGood": "记住了 ✓", "srsForgot": "有点模糊 ✗", "srsNext": "下次复习：{n} 天后", "srsWrongNote": "没关系 — 明天再见一次。", "srsDoneTitle": "复习完成！", "srsDoneBody": "今天复习了 {n} 张卡片。", "srsClose": "完成", "srsMore": "继续复习", "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。", "srsAdd": "＋复习", "srsAdded": "✓复习", "srsAddAria": "加入复习笔记本", "srsToast": "已加入复习笔记本 — 1 天后第一次复习。", "srsAlready": "已经在复习笔记本里了。", "srsStep": "阶段 {b}/4 · 下次 {d} 天后", "srsFront": "回想一下意思", "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。", "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限", "proF9s": "每天可试 10 张 · Pro 无限", "tqLaunch": "🌡️ 语气实验室测验", "tqKicker": "🌡️ 语气实验室 · 温度测验", "tqTitle": "这句话是几度？", "tqSub": "阅读情况，选择正确的越南语 - 错过的内容会直接进入您的评论笔记本。", "tqQTemp": "这句话是什么温度？", "tqQPick": "选出符合这个温度的越南语句子", "tqSituation": "情境", "tqCorrect": "答对了！", "tqWrong": "差一点 — 已高亮正确答案。", "tqWhy": "👃 语感要点", "tqCompare": "三种温度对比", "tqSaveSet": "⭐ 收藏这一组", "tqSavedSet": "✓ 已存到复习", "tqNext": "下一题 →", "tqSeeResult": "查看结果", "tqDoneTitle": "语气实验室完成！", "tqDoneScore": "{n} 题答对 {s} 题", "tqDoneBest": "今日最佳：{n} / 5", "tqPractice": "再练 5 题（Pro）", "tqClose": "完成", "tqDaily": "今天：{n} / 5 已答 · Pro 无限", "tqLimitTitle": "今天的 5 题已完成", "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。", "tqWrongAdded": "已加入复习笔记本。", "tqSayIn": "用「{level}」怎么说？", "tqProgress": "{i} / {n}", "tqSaveToast": "已保存到复习笔记本。", "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。", "proF10t": "语气实验室测验 — 无限", "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限", "micAria": "语音搜索", "micStopAria": "停止语音", "micHint": "🎙️ 对着麦克风说", "micListening": "正在听…请说", "micUnsupported": "此浏览器不支持语音搜索。", "micDenied": "麦克风权限被拒绝。", "micError": "麦克风出错 — 请重试。", "micNoSpeech": "没听清 — 请再说一次。", "micResultToast": "语音搜索：“{q}”", "handsfreeBtn": "🎧 免提连续听", "handsfreeStop": "停止免提播放", "handsfreeNow": "正在播放 · {i}/{n}", "handsfreeNextAria": "下一句", "handsfreeCloseAria": "关闭播放器", "handsfreeDone": "连续听结束！辛苦了。", "handsfreeEmpty": "这个列表里没有可播放的句子。", "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。", "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。", "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 免费用户试听 3 句后会弹出 Pro 提示。", "klookTitle": "🎟️ 旅行门票与一日游 · Klook", "klookSub": "机场接送、火车票和巴士票、景点门票、一日游和 eSIM 卡 — 在 Klook客路 上提前预订。", "klookBtn": "🎟️ 在 Klook 预订 ↗", "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。", "vocLoading": "正在加载单词…", "tabBusiness": "💼 商务 ({bz})", "tabHumor": "😂 幽默·潜台词 ({hm})", "tabLiteral": "🔄 直译→自然 ({lt})", "tabConnectors": "🔗 连接词 ({gw})", "bizTitle": "商务英语 — {bz} 句", "bizSub": "邮件与消息、会议与汇报、日程与婉拒、谈判与请求、称呼与礼仪 5 类 × 28。🔊 听、⭐ 收藏、🔁 复习。", "bizTipTag": "用法", "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。", "humTitle": "幽默与潜台词 — {hm} 条", "humSub": "字面意思和真实含义不同的话——委婉拒绝、低调说法、反讽、玩笑、习语、场合潜台词，还有察言观色小贴士。", "humSaid": "他们会说", "humLiteral": "字面意思", "humReal": "真实含义", "humNunchi": "察言观色小贴士", "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。", "litTitle": "直译→自然英语 — {lt} 对", "litSub": "❌ 直译、中式英语、课本式表达 → ✅ 母语者真正在用的自然英语，附一句话理由。", "litWrong": "直译（别扭）", "litRight": "自然英语", "litWhy": "原因", "litCount": "{n} 对", "litCountOne": "1 对", "proNoteLiteral": "PRO 自然英语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。", "connTitle": "胶水词 — {gw} 包", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw}个越南语连接词，附初学者一句话释义和例句。", "connGuideTitle": "🔗 什么是胶水词？", "connGuideBody": "它们是将句子连接在一起的“胶水”词。只要学一门，你的演讲就会听起来更加自然。", "connEasy": "简单解释", "connExample": "例句", "gwCount": "{n} 个", "gwCountOne": "1 个", "proNoteConnectors": "PRO 胶水字（{gwP} of {gw}）使用 MalPop Pro 打开。 {gwS} 示例单词（每个类别 3 个）现已开放。", "gsBusiness": "💼 商务", "gsHumor": "😂 幽默·潜台词", "gsLiteral": "🔄 自然英语", "gsConnectors": "🔗 连接词", "srcBusiness": "商务", "srcHumor": "幽默·潜台词", "srcLiteral": "自然英语", "srcConnectors": "连接词", "emg113": "警察 (113)", "emg114": "消防 (114)", "emg115": "救护车 (115)"},
    "es": {"wpText": "vi.malpop.com · v2.0", "langAria": "Idioma del aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar en todas las pestañas", "streakOne": "🔥 Racha de 1 día", "streakMany": "🔥 Racha de {n} días", "heroTitle": "Habla vietnamita de verdad,<br>un sorbo a la vez.", "heroSub": "{pron} sonidos · {voc} vocabulario · {vb} vibra · {rz} rizz · {pat} patrones · {surv} supervivencia · {rg} Hanói vs Saigón vs Da Nang · {tb} libro vs real · {gw} palabras de enlace · {all} en total", "phonTitle": "Fonética fácil", "phonSample": "Estilo « sin CHOW »", "phonAria": "Fonética fácil", "tabPron": "🔤 Sonidos ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patrones ({pat})", "tabSurvival": "🧳 Supervivencia ({surv})", "tabRegional": "🌍 Norte · Sur · Centro ({rg})", "tabTextbook": "📚 Libro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronunciación, 6 tonos y vocales especiales — {pron} sonidos", "pronSub": "6 tonos (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · consonantes complicadas · sonidos finales · Sonidos Norte vs Sur - con 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "IPA", "pronSay": "Dilo así", "pronTip": "Cómo hacer el sonido", "pronEx": "Frases de ejemplo", "pronPick": "Toca un azulejo de sonido para oírlo.", "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.", "pronG": "Grupo de sonidos", "vocTitle": "Vocab — {voc} palabras esenciales", "vocSub": "45 categorías — {voc} palabras esenciales, de 500 básicas a 35 paquetes temáticos. Pulsa 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda para después.", "vocSearch": "Busque vietnamita o su idioma...", "vocAll": "Todas · {n}", "vocSaved": "⭐ Guardadas · {n}", "vocCount": "{n} palabras", "vocCountOne": "1 palabra", "vocExLabel": "EJEMPLO", "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.", "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.", "vocEmptyCat": "Aún no hay palabras en esta categoría.", "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Escuchar 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloquea con MalPop Pro", "survSavedOn": "Guardado en tu lista ⭐", "survSavedOff": "Quitado de guardados", "survMore": "Ver más · quedan {n}", "starAria": "Guardar", "starAriaOn": "Quitar de guardados", "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.", "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).", "vibeTitle": "Vibe Slider — {vb} tríos de temperatura", "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.", "vibeSegAria": "Sección Vibe", "vibeSegSlider": "🌡️ Deslizador · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Halagos dulces y coquetos — toca para abrir", "rizzCtaAria": "Abrir frases de Rizz", "vibeCount": "{n} situaciones", "vibeCountOne": "1 situación", "vibeEmpty": "Aún no hay situaciones en esta categoría.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relajado", "vibeLvPoliteSub": "educado · diario", "vibeLvFormalSub": "formal · negocios", "vibeSliderAria": "Temperatura: casual, educado o formal", "rizzTitle": "💘 Halagos y aperturas — {rz} frases", "rizzSub": "Elogios y abridores saludables en 3 vibraciones: lindo · suave · elegante. Cada tarjeta te indica cuándo usarla.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Guardadas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "CUÁNDO USARLO", "rizzEmpty": "Aún no hay frases en este vibe.", "vibeLabBtn": "🌡️ Quiz de Vibe Lab", "patTitle": "Patrones clave — {pat} fórmulas", "patSub": "16 niveles — principiante, viaje, cortesía, preguntas, opinión, historias, social, trabajo, emociones, compras, salud, teléfono, comparaciones, condiciones, consejos, secuencia ({pat} fórmulas). Cambia los huecos y habla: cada patrón trae dos ejemplos listos.", "patPillAll": "Todos · {n}", "patSearch": "Busca patrones o ejemplos…", "patCount": "{n} patrones", "patCountOne": "1 patrón", "patSlotTag": "HUECO", "patNuanceTag": "MATIZ", "patAllDesc": "Los tres niveles en una lista: filtre por nivel o busque en vietnamita o en su idioma.", "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.", "survTitle": "Supervivencia viajera — {surv} frases", "survSub": "51 situaciones reales — aeropuerto, inmigración, hotel, restaurante, taxi, café, compras, hospital, emergencia, tren, metro, direcciones, farmacia, policía, banco, teléfono, exteriores, turismo, recados, ropa, médico, trabajo, escuela, tiempo, cultura, deportes, vida nocturna, correos, alquiler, peluquería, barcos, templos, delivery, accidentes, trámites, bodas, clientes, entrevistas, gimnasio, cine, mercados, vecinos, motos, festivales, quejas, mascotas y más. Pulsa 🔊 para oír, 🐢 para lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Guardadas · {n}", "survSearch": "Busque vietnamita o su idioma...", "survClear": "Borrar búsqueda", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.", "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.", "survEmptyCat": "Aún no hay frases en esta categoría.", "dialTitle": "Hanoi (Norte) vs Saigón (Sur) · Da Nang (Central) — {rg} comparaciones", "dialSub": "Vietnamita estándar versus dialectos del Norte · Sur · Central. Mismo significado, diferentes palabras y sonidos.", "dialAll": "Todas · {n}", "dialMeaning": "Qué significa", "dialEmpty": "Aún no hay comparaciones en esta región.", "dialUs": "vietnamita estándar", "textbookTitle": "Libro de texto vs vietnamita real: tarjetas {tb}", "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.", "textbookTextbook": "Libro", "textbookReal": "Vida real", "quizTitle": "Quiz de supervivencia · 5 niveles", "quizSub": "Cinco niveles, 8 preguntas cada uno: vocabulario → café y compras → viajes y hotel → Norte vs Sur vs Central → libro de texto vs real. Comentarios instantáneos y una tarjeta de resultados que se puede compartir.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulario", "quizLv2Name": "Café y compras", "quizLv3Name": "Viaje y hoteles", "quizLv4Name": "Norte vs Sur vs Centro", "quizLv5Name": "Libro vs Real", "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?", "quizLv2Desc": "8 preguntas · pedir, pagar y comprar", "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y viajes en Grab", "quizLv4Desc": "8 preguntas · ¿Qué diría un hablante de Hanoi o Saigón?", "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?", "quizStart": "Empezar", "quizBest": "Mejor {s}/{n}", "quizNoBest": "Sin jugar aún", "quizBack": "Volver a niveles", "quizQof": "{i} / {n}", "quizScore": "Puntos {s}", "quizPromptMeaning": "¿Qué significa?", "quizPromptPhrase": "¿Qué frase usas aquí?", "quizPromptWord": "¿Qué palabra significa “{m}”?", "quizPromptRegional": "¿Cómo diría esto alguien de {r}?", "quizPromptTextbook": "¿Qué diría realmente un nativo?", "quizCorrect": "¡Correcto! 🎉", "quizWrong": "Casi — la respuesta correcta está resaltada.", "quizNext": "Siguiente →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "¡Nivel completado!", "quizResultScore": "{s} / {n} correctas", "quizResultPerfect": "¡Perfecto! Hablas como un local.", "quizResultGreat": "Genial, tu vietnamita está realmente creciendo.", "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.", "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.", "quizShare": "Compartir resultado", "quizShareCopied": "¡Copiado al portapapeles!", "quizPlayAgain": "Jugar otra vez", "quizNextLevel": "Siguiente nivel →", "quizAllLevels": "← Todos los niveles", "quizShareTitle": "MalPop Vietnamese — Prueba de supervivencia", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Puntuación perfecta", "quizRankGreat": "Casi perfecto", "quizRankGood": "Listo para viajar", "quizRankLow": "Explorador novato", "proTitle": "MalPop Pro", "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.", "priceMonthly": "Mensual", "priceMonthlySub": "Cancela cuando quieras", "priceYearly": "Anual", "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes", "saveBadge": "AHORRA 40%", "priceLifetime": "Lanzamiento vitalicio", "priceLifetimeSub": "Precio de lanzamiento · para siempre", "perMo": "/mes", "perYr": "/año", "once": "una vez", "proCta": "Pro se abre en el lanzamiento en Google Play", "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.", "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.", "qaUnlock": "Vista QA: desbloquear todo en este dispositivo", "qaLock": "Vista QA: bloquear de nuevo", "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.", "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.", "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.", "close": "Cerrar", "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.", "footPrivacy": "Política de privacidad", "footContact": "Contacto", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.", "ttsNoVoice": "🔈 Aún no hay voz para este idioma en este dispositivo — se usa la voz predeterminada. Puedes añadir voces en los ajustes del dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x", "loopStopAria": "Detener repetición", "gsearchTitle": "🔍 Buscar todo", "gsearchPh": "Busque vietnamita o su idioma...", "gsearchHint": "{n} coincidencias en todas las pestañas", "gsearchEmpty": "Sin coincidencias — prueba otra palabra.", "gsTotal": "🔎 {n} elementos buscables en todas las pestañas", "gsearchStart": "Escriba una palabra en vietnamita o en su idioma para buscar en todas las pestañas a la vez.", "gsearchGo": "Abrir pestaña", "gsPron": "🔤 Sonidos", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patrones", "gsSurvival": "🧳 Supervivencia", "gsRegional": "🌍 Norte · Sur · Centro", "gsTextbook": "📚 Libro vs Real", "srcPron": "Sonidos", "srcVocab": "Vocab", "srcSurvival": "Supervivencia", "srcPatterns": "Patrones", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Norte · Sur · Centro", "srcTextbook": "Libro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.", "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.", "proNoteRizz": "Las líneas PRO rizz ({rzP} de {rz}) se abren con MalPop Pro. Las líneas {rzS} SAMPLE (2 por grupo) están abiertas ahora mismo.", "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.", "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 5–6 por categoría — están abiertas ahora.", "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. Las tarjetas de MUESTRA {rgS} (6 en cada región) ya están abiertas.", "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.", "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO", "proF8s": "Los elementos SAMPLE están abiertos ahora", "emgTitle": "Números de emergencia — toca para llamar", "emg911": "EE. UU. · Policía · Bomberos · Ambulancia", "emg999": "Reino Unido · Emergencias (Policía · Bomberos · Ambulancia)", "emg112": "Europa y Reino Unido · Emergencias", "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.", "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16", "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.", "ewPeanut": "Sin cacahuetes", "ewPork": "Sin cerdo", "ewShellfish": "Sin mariscos", "ewMild": "Poco picante", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel o dirección (opcional)", "ewGen": "Crear fondo · guardar PNG", "ewPreviewAlt": "Vista previa del fondo de emergencia", "ewSavedToast": "Fondo de emergencia PNG guardado.", "ewDownload": "Guardar PNG", "ewShare": "Compartir", "ewShareTitle": "Compartir fondo de emergencia de viaje", "pronCount": "{n} sonidos", "pronCountOne": "1 sonido", "questAria": "Curso diario de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoy", "questProgress": "{n} / 3 hechas", "questListen": "Escuchar 3 veces", "questSave": "Guardar o repasar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.", "questStreak": "🔥 Racha de {n} días", "questStreakZero": "🔥 Empieza hoy", "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día", "questWeekAria": "Calendario de llamas de esta semana", "questDays": "L,M,X,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Repaso", "questSrsDue": "Repaso de hoy: {n}", "questNoDue": "Sin repasos pendientes", "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS", "srsTitle": "Nos vemos otra vez", "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.", "srsEmptyTitle": "Aún no hay nada para repasar", "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.", "srsDue": "Repaso de hoy: {n}", "srsTotal": "{n} en tu cuaderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lo recordé ✓", "srsForgot": "Aún no ✗", "srsNext": "Próximo repaso: en {n} día(s)", "srsWrongNote": "Sin problema — la veremos otra vez mañana.", "srsDoneTitle": "¡Repaso completo!", "srsDoneBody": "{n} tarjetas repasadas hoy.", "srsClose": "Listo", "srsMore": "Repasar más", "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.", "srsAdd": "＋ Repaso", "srsAdded": "✓ Repaso", "srsAddAria": "Añadir al cuaderno de repaso", "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.", "srsAlready": "Ya está en tu cuaderno de repaso.", "srsStep": "Etapa {b}/4 · próximo en {d} días", "srsFront": "Recuerda el significado", "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.", "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado", "proF9s": "10 repasos al día de prueba · ilimitado con Pro", "tqLaunch": "🌡️ Quiz de Vibe Lab", "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA", "tqTitle": "¿A qué temperatura va?", "tqSub": "Lea la situación, elija al vietnamita correcto; los errores van directamente a su Cuaderno de revisión.", "tqQTemp": "¿Qué temperatura tiene esta frase?", "tqQPick": "Elige la frase vietnamita que encaja con esta temperatura", "tqSituation": "Situación", "tqCorrect": "¡Correcto!", "tqWrong": "Casi — la respuesta correcta está resaltada.", "tqWhy": "👃 Punto de matiz", "tqCompare": "Las 3 temperaturas", "tqSaveSet": "⭐ Guardar este set", "tqSavedSet": "✓ Guardado en Repaso", "tqNext": "Siguiente →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "¡Vibe Lab completo!", "tqDoneScore": "{s} de {n} correctas", "tqDoneBest": "Mejor de hoy: {n} / 5", "tqPractice": "Practicar 5 más (Pro)", "tqClose": "Listo", "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Has terminado las 5 preguntas de hoy", "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.", "tqWrongAdded": "Añadida a tu cuaderno de repaso.", "tqSayIn": "¿Cómo se dice en {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Guardada en tu cuaderno de repaso.", "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.", "proF10t": "Tone Lab Quiz — práctica ilimitada", "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro", "micAria": "Buscar con micrófono", "micStopAria": "Detener micrófono", "micHint": "🎙️ Habla al micrófono", "micListening": "Escuchando… habla ahora", "micUnsupported": "Este navegador no admite búsqueda por voz.", "micDenied": "Se denegó el permiso del micrófono.", "micError": "Error de micrófono: inténtalo de nuevo.", "micNoSpeech": "No te escuché — intenta otra vez.", "micResultToast": "Búsqueda por voz: «{q}»", "handsfreeBtn": "🎧 Escucha manos libres", "handsfreeStop": "Detener manos libres", "handsfreeNow": "Reproduciendo · {i}/{n}", "handsfreeNextAria": "Siguiente", "handsfreeCloseAria": "Cerrar reproductor", "handsfreeDone": "¡Fin de la escucha! Buen trabajo.", "handsfreeEmpty": "No hay frases para reproducir en esta lista.", "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.", "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.", "proNoteHandsfree": "🎧 La escucha manos libres es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.", "klookTitle": "🎟️ Boletos de viaje y tours · Klook", "klookSub": "Traslados al aeropuerto, billetes de tren y autobús, entradas para atracciones, excursiones de un día y eSIM: reserve con antelación en Klook.", "klookBtn": "🎟️ Reserva en Klook ↗", "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.", "vocLoading": "Cargando palabras…", "tabBusiness": "💼 Negocios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Pegar palabras ({gw})", "bizTitle": "Inglés de negocios — {bz} frases", "bizSub": "Correo, reuniones, agenda, negociación y tratamiento: 5 categorías × 28. 🔊 escuchar, ⭐ guardar, 🔁 repasar.", "bizTipTag": "Cómo usarlo", "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.", "humTitle": "Humor y doble sentido — {hm}", "humSub": "Lo que se dice y lo que se quiere decir: negativas suaves, subestimación, ironía, bromas, modismos y subtexto, con su clave de lectura.", "humSaid": "Así lo dicen", "humLiteral": "Literal", "humReal": "Lo que de verdad significa", "humNunchi": "Clave para leerlo", "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Traducción literal o de libro → ✅ inglés natural, con el motivo en una línea.", "litWrong": "Literal (suena raro)", "litRight": "Inglés natural", "litWhy": "Por qué", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.", "connTitle": "Palabras adhesivas — paquete {gw}", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw} palabras de enlace del vietnamita con una explicación de una línea y un ejemplo.", "connGuideTitle": "🔗 ¿Qué son las palabras adhesivas?", "connGuideBody": "Son las palabras que «pegan» las frases. Aprenda solo uno y su discurso sonará mucho más natural.", "connEasy": "En simple", "connExample": "Ejemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Las palabras adhesivas PRO ({gwP} de {gw}) se abren con MalPop Pro. Las palabras de MUESTRA {gwS} (3 por categoría) están abiertas ahora mismo.", "gsBusiness": "💼 Negocios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Inglés natural", "gsConnectors": "🔗 Pegar palabras", "srcBusiness": "Negocios", "srcHumor": "Humor", "srcLiteral": "Inglés natural", "srcConnectors": "Pegar palabras", "emg113": "Policía (113)", "emg114": "Bomberos (114)", "emg115": "Ambulancia (115)"},
    "th": {"wpText": "vi.malpop.com · v2.0", "langAria": "ภาษาของผู้เรียน", "searchBtn": "ค้นหา", "searchAria": "ค้นหาทุกแท็บ", "streakOne": "🔥 ต่อเนื่อง 1 วัน", "streakMany": "🔥 ต่อเนื่อง {n} วัน", "heroTitle": "พูดภาษาเวียดนามจริง ๆ<br>ทีละป๊อป", "heroSub": "{pron} เสียง · {voc} คำศัพท์ · {vb} Vibe · {rz} Rizz · {pat} รูปแบบ · {surv} เอาตัวรอด · {rg} ฮานอย vs ไซ่ง่อน vs ดานัง · {tb} ตำรา vs ของจริง · {gw} คำเชื่อม · รวม {all}", "phonTitle": "ออกเสียงแบบง่าย", "phonSample": "« ซินเชาว์ » สไตล์", "phonAria": "ออกเสียงแบบง่าย", "tabPron": "🔤 เสียง ({pron})", "tabVocab": "📚 คำศัพท์ ({voc})", "tabVibe": "🌡️ โทน ({vb})", "tabPatterns": "🧩 แพตเทิร์น ({pat})", "tabSurvival": "🧳 เอาตัวรอด ({surv})", "tabRegional": "🌍 เหนือ · ใต้ · กลาง ({rg})", "tabTextbook": "📚 ตำรา vs จริง ({tb})", "tabQuiz": "🎮 ควิซ · 5 ระดับ", "tabAria": "โหมด", "pronTitle": "การออกเสียง 6 วรรณยุกต์และสระพิเศษ — {pron} เสียง", "pronSub": "6 โทนเสียง (งัง · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ius · พยัญชนะหากิน · เสียงสุดท้าย · เสียงเหนือกับเสียงใต้ — โดยมี 1.0x / 0.8x / 🔁 3x TTS", "pronAll": "ทั้งหมด · {n}", "pronIpa": "IPA", "pronSay": "ออกเสียงแบบนี้", "pronTip": "วิธีออกเสียง", "pronEx": "ประโยคตัวอย่าง", "pronPick": "แตะช่องเสียงเพื่อฟัง", "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ", "pronG": "กลุ่มเสียง", "vocTitle": "คำศัพท์ — {voc} คำสำคัญ", "vocSub": "45 หมวดหมู่ — {voc} คำจำเป็น ตั้งแต่ 500 คำแกนจนถึง 35 ชุดตามหัวข้อ แตะ 🔊 เพื่อฟังคำและฟังตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ดูภายหลัง", "vocSearch": "ค้นหาภาษาเวียดนามหรือภาษาของคุณ...", "vocAll": "ทั้งหมด · {n}", "vocSaved": "⭐ บันทึกแล้ว · {n}", "vocCount": "{n} คำ", "vocCountOne": "1 คำ", "vocExLabel": "ตัวอย่าง", "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู", "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้", "vocEmptyCat": "หมวดนี้ยังไม่มีคำ", "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง", "sample": "SAMPLE", "pro": "PRO", "tipTag": "เคล็ดลับ", "noteTag": "หมายเหตุ", "vibeTag": "โทน", "listen": "ฟัง 1.0x", "slow": "ช้า 0.8x", "survLock": "🔒 ปลดล็อกด้วย MalPop Pro", "survSavedOn": "บันทึกในรายการแล้ว ⭐", "survSavedOff": "ยกเลิกการบันทึก", "survMore": "ดูเพิ่ม · เหลือ {n}", "starAria": "บันทึก", "starAriaOn": "ยกเลิกบันทึก", "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ", "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)", "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ", "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง", "vibeSegAria": "ส่วนโทน", "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}", "vibeSegRizz": "💘 ริซ · {rz}", "rizzCtaSub": "คำชมหวาน ๆ จีบ ๆ — แตะเพื่อเปิด", "rizzCtaAria": "เปิดประโยคจีบ", "vibeCount": "{n} สถานการณ์", "vibeCountOne": "1 สถานการณ์", "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์", "vibeLvCasual": "Lv 1 · สบายๆ", "vibeLvPolite": "Lv 2 · สุภาพ", "vibeLvFormal": "Lv 3 · เป็นทางการ", "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย", "vibeLvPoliteSub": "สุภาพ · ทั่วไป", "vibeLvFormalSub": "ทางการ · ธุรกิจ", "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ", "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค", "rizzSub": "คำชมและคำเปิดที่ดีต่อสุขภาพใน 3 ความรู้สึก: น่ารัก · นุ่มนวล · มีระดับ การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด", "rizzAll": "ทั้งหมด · {n}", "rizzSaved": "⭐ บันทึกแล้ว · {n}", "rizzCount": "{n} ประโยค", "rizzCountOne": "1 ประโยค", "rizzTip": "ใช้เมื่อไหร่", "rizzEmpty": "โทนนี้ยังไม่มีประโยค", "vibeLabBtn": "🌡️ ควิซ Vibe Lab", "patTitle": "แพตเทิร์นหลัก — {pat} สูตร", "patSub": "16 ระดับ — เริ่มต้น ท่องเที่ยว สุภาพ คำถาม ความคิดเห็น เล่าเรื่อง สังคม งาน ความรู้สึก ช้อปปิ้ง สุขภาพ โทรศัพท์ การเปรียบเทียบ เงื่อนไข คำแนะนำ ลำดับ ({pat} สูตร) เติมคำในช่องแล้วพูด — ทุกแบบมีตัวอย่าง 2 ประโยค", "patPillAll": "ทั้งหมด · {n}", "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…", "patCount": "{n} แพตเทิร์น", "patCountOne": "1 แพตเทิร์น", "patSlotTag": "ช่องว่าง", "patNuanceTag": "ความหมายแฝง", "patAllDesc": "ทั้งสามระดับในรายการเดียว — กรองตามระดับ หรือค้นหาในภาษาเวียดนามหรือภาษาของคุณ", "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู", "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค", "survSub": "51 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล ฉุกเฉิน รถไฟ รถไฟใต้ดิน ถามทาง ร้านขายยา ตำรวจ ธนาคาร โทรศัพท์ กลางแจ้ง ท่องเที่ยว ธุระ เสื้อผ้า หมอ งาน โรงเรียน อากาศ เวลา วัฒนธรรม กีฬา ไนต์ไลฟ์ ไปรษณีย์ เช่าบ้าน ร้านเสริมสวย เรือ วัด สั่งอาหาร อุบัติเหตุ เอกสาร งานแต่ง ลูกค้า สัมภาษณ์งาน ฟิตเนส โรงหนัง ตลาดสด เพื่อนบ้าน มอเตอร์ไซค์ เทศกาล ร้องเรียน สัตว์เลี้ยง และอีกมาก แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึก", "survAll": "ทั้งหมด · {n}", "survSaved": "⭐ บันทึกแล้ว · {n}", "survSearch": "ค้นหาภาษาเวียดนามหรือภาษาของคุณ...", "survClear": "ล้างการค้นหา", "survCount": "{n} ประโยค", "survCountOne": "1 ประโยค", "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู", "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้", "survEmptyCat": "หมวดนี้ยังไม่มีประโยค", "dialTitle": "ฮานอย (เหนือ) กับ ไซ่ง่อน (ใต้) · ดานัง (กลาง) — การเปรียบเทียบ {rg}", "dialSub": "เวียดนามมาตรฐานกับภาคเหนือ · ใต้ · ภาษาถิ่นภาคกลาง ความหมายเดียวกัน คำพูดและเสียงต่างกัน", "dialAll": "ทั้งหมด · {n}", "dialMeaning": "ความหมาย", "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ", "dialUs": "ภาษาเวียดนามมาตรฐาน", "textbookTitle": "หนังสือเรียนเทียบกับภาษาเวียดนามแท้ — การ์ด {tb}", "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ", "textbookTextbook": "ตำรา", "textbookReal": "ชีวิตจริง", "quizTitle": "ควิซเอาตัวรอด 5 ระดับ", "quizSub": "ห้าระดับ แต่ละคำถามมี 8 ข้อ: คำศัพท์ → ร้านกาแฟ & ช้อปปิ้ง → การเดินทางและโรงแรม → เหนือ vs ใต้ vs กลาง → หนังสือเรียน vs ของจริง ข้อเสนอแนะทันทีและการ์ดผลลัพธ์ที่แชร์ได้", "quizLvBadge": "LV {n}", "quizLv1Name": "คำศัพท์", "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง", "quizLv3Name": "ท่องเที่ยว & โรงแรม", "quizLv4Name": "เหนือ vs ใต้ vs กลาง", "quizLv5Name": "ตำรา vs จริง", "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?", "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง", "quizLv3Desc": "8 คำถาม · สนามบิน โรงแรม และการเดินทางด้วย Grab", "quizLv4Desc": "คำถาม 8 ข้อ · คนที่พูดภาษาฮานอยหรือไซ่ง่อนจะว่าอย่างไร?", "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?", "quizStart": "เริ่ม", "quizBest": "ดีที่สุด {s}/{n}", "quizNoBest": "ยังไม่ได้เล่น", "quizBack": "กลับไปหน้าระดับ", "quizQof": "{i} / {n}", "quizScore": "คะแนน {s}", "quizPromptMeaning": "แปลว่าอะไร?", "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?", "quizPromptWord": "คำใดหมายถึง “{m}”?", "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?", "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?", "quizCorrect": "ถูกต้อง! 🎉", "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "quizNext": "ถัดไป →", "quizSeeResult": "ดูผลลัพธ์ →", "quizResultTitle": "ผ่านระดับแล้ว!", "quizResultScore": "ถูก {s} / {n}", "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น", "quizResultGreat": "เยี่ยมมาก — ภาษาเวียดนามของคุณกำลังเติบโตจริงๆ", "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง", "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น", "quizShare": "แชร์ผลลัพธ์", "quizShareCopied": "คัดลอกแล้ว!", "quizPlayAgain": "เล่นอีกครั้ง", "quizNextLevel": "ระดับถัดไป →", "quizAllLevels": "← ทุกระดับ", "quizShareTitle": "MalPop Vietnamese — แบบทดสอบเอาตัวรอด", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "คะแนนเต็ม", "quizRankGreat": "เกือบสมบูรณ์แบบ", "quizRankGood": "พร้อมเที่ยว", "quizRankLow": "นักสำรวจมือใหม่", "proTitle": "MalPop Pro", "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO", "priceMonthly": "รายเดือน", "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ", "priceYearly": "รายปี", "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน", "saveBadge": "ประหยัด 40%", "priceLifetime": "ตลอดชีพตอนเปิดตัว", "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด", "perMo": "/เดือน", "perYr": "/ปี", "once": "ครั้งเดียว", "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play", "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว", "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้", "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้", "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง", "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก", "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE", "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ", "close": "ปิด", "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด", "footPrivacy": "นโยบายความเป็นส่วนตัว", "footContact": "ติดต่อ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ", "ttsNoVoice": "🔈 อุปกรณ์นี้ยังไม่มีเสียงสำหรับภาษานี้ — ใช้เสียงเริ่มต้นแทน เพิ่มเสียงได้ในการตั้งค่าอุปกรณ์", "loop3": "🔁 3 รอบ", "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x", "loopStopAria": "หยุดเล่นซ้ำ", "gsearchTitle": "🔍 ค้นหาทั้งหมด", "gsearchPh": "ค้นหาภาษาเวียดนามหรือภาษาของคุณ...", "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ", "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู", "gsTotal": "🔎 ค้นหาได้ทั้งหมด {n} รายการในทุกแท็บ", "gsearchStart": "พิมพ์คำเป็นภาษาเวียดนามหรือภาษาของคุณเพื่อค้นหาทุกแท็บในคราวเดียว", "gsearchGo": "เปิดแท็บ", "gsPron": "🔤 เสียง", "gsVocab": "📚 คำศัพท์", "gsVibe": "🌡️ โทน", "gsRizz": "💘 ริซ", "gsPatterns": "🧩 แพตเทิร์น", "gsSurvival": "🧳 เอาตัวรอด", "gsRegional": "🌍 เหนือ · ใต้ · กลาง", "gsTextbook": "📚 ตำรา vs จริง", "srcPron": "เสียง", "srcVocab": "คำศัพท์", "srcSurvival": "เอาตัวรอด", "srcPatterns": "แพตเทิร์น", "srcVibe": "โทน", "srcRizz": "ริซ", "srcRegional": "เหนือ · ใต้ · กลาง", "srcTextbook": "ตำรา vs จริง", "srcQuiz": "ควิซ", "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย", "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย", "proNoteRizz": "เส้น Rizz PRO ({rzP} จาก {rz}) เปิดด้วย MalPop Pro {rzS} SAMPLE บรรทัด (2 ต่อกลุ่ม) เปิดอยู่ในขณะนี้", "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย", "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (5–6 ต่อหมวด) เปิดดูได้เลย", "proNoteRegional": "การ์ดระดับภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อคด้วย MalPop Pro การ์ดตัวอย่าง {rgS} — 6 ใบในทุกภูมิภาค — เปิดให้บริการแล้ว", "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย", "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO", "proF8s": "รายการ SAMPLE เปิดดูได้เลย", "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร", "emg911": "สหรัฐฯ · ตำรวจ · ดับเพลิง · รถพยาบาล", "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)", "emg112": "ยุโรปและสหราชอาณาจักร · เหตุฉุกเฉิน", "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน", "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16", "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG", "ewPeanut": "ไม่ใส่ถั่วลิสง", "ewPork": "ไม่ใส่หมู", "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก", "ewMild": "ไม่เผ็ด", "ewVeg": "มังสวิรัติ", "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)", "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG", "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน", "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว", "ewDownload": "บันทึก PNG", "ewShare": "แชร์", "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว", "pronCount": "{n} เสียง", "pronCountOne": "1 เสียง", "questAria": "คอร์สวันละ 3 นาที", "questTitle": "🔥 คอร์ส 3 นาทีวันนี้", "questProgress": "{n} / 3 เสร็จแล้ว", "questListen": "ฟัง 3 ครั้ง", "questSave": "บุ๊กมาร์กหรือทบทวน 1", "questQuiz": "ทำควิซ 1 ชุด", "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้", "questStreak": "🔥 ต่อเนื่อง {n} วัน", "questStreakZero": "🔥 เริ่มวันนี้", "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน", "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้", "questDays": "จ,อ,พ,พฤ,ศ,ส,อา", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 ทบทวน", "questSrsDue": "ทบทวนวันนี้: {n}", "questNoDue": "ไม่มีทบทวนวันนี้", "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน", "srsTitle": "เจอกันอีกครั้ง", "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป", "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน", "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ", "srsDue": "ทบทวนวันนี้: {n}", "srsTotal": "ในสมุดมี {n} ใบ", "srsProgress": "{i} / {n}", "srsShow": "ดูความหมาย", "srsGood": "จำได้ ✓", "srsForgot": "ยังไม่แน่ใจ ✗", "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน", "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก", "srsDoneTitle": "ทบทวนครบแล้ว!", "srsDoneBody": "วันนี้ทบทวน {n} ใบ", "srsClose": "เสร็จ", "srsMore": "ทบทวนต่อ", "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด", "srsAdd": "＋ ทบทวน", "srsAdded": "✓ ทบทวน", "srsAddAria": "เพิ่มในสมุดทบทวน", "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน", "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว", "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน", "srsFront": "นึกถึงความหมาย", "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด", "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด", "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro", "tqLaunch": "🌡️ ควิซ Vibe Lab", "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ", "tqTitle": "ประโยคนี้อยู่ระดับไหน?", "tqSub": "อ่านสถานการณ์ เลือกภาษาเวียดนามที่เหมาะสม — ผู้พลาดไปที่สมุดบันทึกของคุณโดยตรง", "tqQTemp": "ประโยคนี้เป็นระดับไหน?", "tqQPick": "เลือกประโยคภาษาเวียดนามที่เหมาะกับอุณหภูมินี้", "tqSituation": "สถานการณ์", "tqCorrect": "ถูกต้อง!", "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "tqWhy": "👃 จุดน้ำเสียง", "tqCompare": "ทั้ง 3 ระดับ", "tqSaveSet": "⭐ บันทึกชุดนี้", "tqSavedSet": "✓ บันทึกในทบทวนแล้ว", "tqNext": "ถัดไป →", "tqSeeResult": "ดูผลลัพธ์", "tqDoneTitle": "จบVibe Lab!", "tqDoneScore": "ถูก {s} จาก {n}", "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5", "tqPractice": "ฝึกอีก 5 ข้อ (Pro)", "tqClose": "เสร็จ", "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด", "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว", "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์", "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว", "tqSayIn": "พูดแบบ{level}ยังไง?", "tqProgress": "{i} / {n}", "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว", "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด", "proF10t": "ควิซ Vibe Lab — ไม่จำกัด", "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro", "micAria": "ค้นหาด้วยไมโครโฟน", "micStopAria": "หยุดไมโครโฟน", "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย", "micListening": "กำลังฟัง… พูดได้เลย", "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง", "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ", "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง", "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง", "micResultToast": "ค้นหาด้วยเสียง: “{q}”", "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี", "handsfreeStop": "หยุดโหมดแฮนด์ฟรี", "handsfreeNow": "กำลังเล่น · {i}/{n}", "handsfreeNextAria": "ประโยคถัดไป", "handsfreeCloseAria": "ปิดเครื่องเล่น", "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก", "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้", "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด", "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที", "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro", "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook", "klookSub": "บริการรับส่งสนามบิน ตั๋วรถไฟและรถบัส ตั๋วสถานที่ท่องเที่ยว ทัวร์แบบไปเช้าเย็นกลับ และ eSIM — จองล่วงหน้ากับ Klook", "klookBtn": "🎟️ จองผ่าน Klook ↗", "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม", "vocLoading": "กำลังโหลดคำศัพท์…", "tabBusiness": "💼 ธุรกิจ ({bz})", "tabHumor": "😂 อารมณ์ขัน ({hm})", "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})", "tabConnectors": "🔗 คำกาว ({gw})", "bizTitle": "ภาษาอังกฤษเพื่อธุรกิจ — {bz} ประโยค", "bizSub": "อีเมล การประชุม กำหนดการ การเจรจา คำเรียก: 5 หมวด × 28 🔊 ฟัง ⭐ บันทึก 🔁 ทบทวน", "bizTipTag": "วิธีใช้", "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย", "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}", "humSub": "พูดอย่าง หมายอีกอย่าง: ปฏิเสธนุ่มนวล พูดถ่อมตัว ประชด หยอกล้อ สำนวน และความหมายแฝง พร้อมทิปอ่านใจ", "humSaid": "เขาพูดแบบนี้", "humLiteral": "ความหมายตรงตัว", "humReal": "ความหมายจริง", "humNunchi": "ทิปอ่านใจ", "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย", "litTitle": "แปลตรง→ภาษาอังกฤษธรรมชาติ — {lt} คู่", "litSub": "❌ แปลตรงตัว คงก์ลิช แบบตำรา → ✅ ภาษาอังกฤษธรรมชาติที่เจ้าของภาษาพูดจริง พร้อมเหตุผลสั้น ๆ", "litWrong": "แปลตรงตัว (ฟังดูแปลก)", "litRight": "ภาษาอังกฤษธรรมชาติ", "litWhy": "เหตุผล", "litCount": "{n} คู่", "litCountOne": "1 คู่", "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย", "connTitle": "คำกาว — {gw} แพ็ค", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… คำเชื่อมภาษาเวียดนาม {gw} คำ พร้อมคำอธิบายสั้น ๆ สำหรับผู้เริ่มต้นและตัวอย่างหนึ่งประโยค", "connGuideTitle": "🔗 คำกาวคืออะไร?", "connGuideBody": "เป็นคำ \"กาว\" ที่เชื่อมประโยคเข้าด้วยกัน เรียนรู้เพียงอย่างเดียวและคำพูดของคุณฟังดูเป็นธรรมชาติมากขึ้น", "connEasy": "ความหมายง่าย ๆ", "connExample": "ตัวอย่าง", "gwCount": "{n} คำ", "gwCountOne": "1 คำ", "proNoteConnectors": "คำกาว PRO ({gwP} จาก {gw}) เปิดด้วย MalPop Pro {gwS} คำตัวอย่าง (3 คำต่อหมวดหมู่) เปิดอยู่ในขณะนี้", "gsBusiness": "💼 ธุรกิจ", "gsHumor": "😂 อารมณ์ขัน", "gsLiteral": "🔄 ภาษาอังกฤษธรรมชาติ", "gsConnectors": "🔗 คำกาว", "srcBusiness": "ธุรกิจ", "srcHumor": "อารมณ์ขัน", "srcLiteral": "ภาษาอังกฤษธรรมชาติ", "srcConnectors": "กาวคำ", "emg113": "ตำรวจ (113)", "emg114": "ดับเพลิง (114)", "emg115": "รถพยาบาล (115)"},
    "fr": {"wpText": "vi.malpop.com · v2.0", "langAria": "Langue de l'apprenant", "searchBtn": "Rechercher", "searchAria": "Rechercher dans tous les onglets", "streakOne": "🔥 Série de 1 jour", "streakMany": "🔥 Série de {n} jours", "heroTitle": "Parlez un vrai vietnamien,<br>une bulle à la fois.", "heroSub": "{pron} sons · {voc} vocabulaire · {vb} ambiance · {rz} rizz · {pat} modèles · {surv} survie · {rg} Hanoï vs Saigon vs Da Nang · {tb} manuel vs réel · {gw} mots de liaison · {all} au total", "phonTitle": "Phonétique facile", "phonSample": "style « sin CHOW »", "phonAria": "Phonétique facile", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Structures ({pat})", "tabSurvival": "🧳 Survie ({surv})", "tabRegional": "🌍 Nord · Sud · Centre ({rg})", "tabTextbook": "📚 Manuel vs Réel ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modes", "pronTitle": "Prononciation, 6 tons et voyelles spéciales — {pron} sons", "pronSub": "6 tons (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · consonnes délicates · sons finaux · Sons Nord vs Sud — avec 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Tous · {n}", "pronIpa": "API", "pronSay": "Dis-le ainsi", "pronTip": "Comment faire le son", "pronEx": "Phrases d'exemple", "pronPick": "Touche une tuile de son pour l'entendre.", "pronFoot": "Astuce : n'essaie pas de dire chaque mot parfaitement — lie les mots comme un natif. Touche une tuile pour l'entendre à 1.0x ou 0.8x, ou en boucle 3 fois.", "pronG": "Groupe de sons", "vocTitle": "Vocabulaire - {voc} mots essentiels", "vocSub": "45 catégories — {voc} mots essentiels, de 500 mots de base à 35 packs thématiques. Appuyez sur 🔊 pour entendre le mot, puis l’exemple à 1.0x ou 0.8x. ⭐ enregistre pour plus tard.", "vocSearch": "Recherchez le vietnamien ou votre langue…", "vocAll": "Tous · {n}", "vocSaved": "⭐ Enregistrés · {n}", "vocCount": "{n} mots", "vocCountOne": "1 mot", "vocExLabel": "EXEMPLE", "vocEmptySearch": "Aucun mot ne correspond. Essaie un autre mot.", "vocEmptySaved": "Pas encore de mots enregistrés — touche ⭐ sur n'importe quel mot.", "vocEmptyCat": "Pas encore de mots dans cette catégorie.", "metaHint": "{s} SAMPLE · {p} PRO · touche 🔊 pour entendre", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ASTUCE", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Écouter 1.0x", "slow": "Lent 0.8x", "survLock": "🔒 Débloque avec MalPop Pro", "survSavedOn": "Enregistré dans ta liste ⭐", "survSavedOff": "Retiré des enregistrés", "survMore": "Voir plus · {n} restants", "starAria": "Enregistrer", "starAriaOn": "Retirer des enregistrés", "catAllDesc": "Toutes les catégories en une liste — filtre par situation ou cherche dans ta langue.", "catSavedDesc": "Tes éléments ⭐ restent sur cet appareil (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de température", "vibeSub": "Une situation à trois températures : décontracté → poli → formel. Fais glisser le curseur et écoute la différence.", "vibeSegAria": "Section Vibe", "vibeSegSlider": "🌡️ Curseur · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Compliments doux et charmants — appuyez pour ouvrir", "rizzCtaAria": "Ouvrir les phrases Rizz", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "Pas encore de situations dans cette catégorie.", "vibeLvCasual": "Nv 1 · Décontracté", "vibeLvPolite": "Nv 2 · Poli", "vibeLvFormal": "Nv 3 · Formel", "vibeLvCasualSub": "amis · détendu", "vibeLvPoliteSub": "poli · quotidien", "vibeLvFormalSub": "formel · affaires", "vibeSliderAria": "Température : décontracté, poli ou formel", "rizzTitle": "💘 Compliments & ouvertures — {rz} phrases", "rizzSub": "Des compliments sains et des ouvertures en 3 ambiances : mignon · doux · chic. Chaque carte vous indique quand l'utiliser.", "rizzAll": "Toutes · {n}", "rizzSaved": "⭐ Enregistrées · {n}", "rizzCount": "{n} phrases", "rizzCountOne": "1 phrase", "rizzTip": "QUAND L'UTILISER", "rizzEmpty": "Pas encore de phrases dans cette vibe.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Structures clés — {pat} formules", "patSub": "16 niveaux — débutant, voyage, poli, questions, opinion, récit, social, travail, émotions, achats, santé, téléphone, comparaisons, conditions, conseils, séquence ({pat} formules). Changez les cases et parlez — chaque modèle vient avec deux exemples prêts à l’emploi.", "patPillAll": "Toutes · {n}", "patSearch": "Cherche une structure ou un exemple…", "patCount": "{n} structures", "patCountOne": "1 structure", "patSlotTag": "CASE", "patNuanceTag": "NUANCE", "patAllDesc": "Les trois niveaux dans une seule liste : filtrez par niveau ou effectuez une recherche en vietnamien ou dans votre langue.", "patEmptySearch": "Aucune structure ne correspond. Essaie un autre mot.", "survTitle": "Survie en voyage — {surv} phrases", "survSub": "51 situations réelles — aéroport, immigration, hôtel, restaurant, taxi, café, achats, hôpital, urgence, train, métro, itinéraire, pharmacie, police, banque, téléphone, plein air, visites, courses, vêtements, médecin, travail, école, météo, heure, culture, sport, vie nocturne, poste, location, salon, bateaux, temples, livraison, accidents, démarches, mariages, clients, entretiens, salle de sport, cinéma, marchés, voisins, motos, festivals, réclamations, animaux et plus. Appuyez sur 🔊 pour écouter, 🐢 pour lent, ⭐ pour enregistrer.", "survAll": "Toutes · {n}", "survSaved": "⭐ Enregistrées · {n}", "survSearch": "Recherchez le vietnamien ou votre langue…", "survClear": "Effacer la recherche", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "Aucune phrase ne correspond. Essaie un autre mot.", "survEmptySaved": "Pas encore de phrases enregistrées — touche ⭐ sur n'importe quelle phrase.", "survEmptyCat": "Pas encore de phrases dans cette catégorie.", "dialTitle": "Hanoï (Nord) vs Saigon (Sud) · Da Nang (Centre) — comparaisons {rg}", "dialSub": "Vietnamien standard contre dialectes du Nord · Sud · Centre. Même sens, mots et sons différents.", "dialAll": "Toutes · {n}", "dialMeaning": "Ce que ça veut dire", "dialEmpty": "Pas encore de comparaisons dans cette région.", "dialUs": "Vietnamien standard", "textbookTitle": "Manuel vs vrai vietnamien — cartes {tb}", "textbookSub": "Ce que le manuel enseigne… et ce que disent vraiment les natifs. Uniquement des phrases originales.", "textbookTextbook": "Manuel", "textbookReal": "Vie réelle", "quizTitle": "Quiz de survie · 5 niveaux", "quizSub": "Cinq niveaux, 8 questions chacun : vocabulaire → café et shopping → voyage et hôtel → Nord vs Sud vs Central → manuel vs réel. Commentaires instantanés et carte de résultats partageable.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulaire", "quizLv2Name": "Café et achats", "quizLv3Name": "Voyage et hôtels", "quizLv4Name": "Nord contre Sud contre Centre", "quizLv5Name": "Manuel vs Réel", "quizLv1Desc": "8 questions · que veut dire ce mot ?", "quizLv2Desc": "8 questions · commander, payer, acheter", "quizLv3Desc": "8 questions · aéroports, hôtels et transports Grab", "quizLv4Desc": "8 questions · que dirait un locuteur hanoïen ou saigonais ?", "quizLv5Desc": "8 questions · que dirait vraiment un natif ?", "quizStart": "Commencer", "quizBest": "Meilleur {s}/{n}", "quizNoBest": "Pas encore joué", "quizBack": "Retour aux niveaux", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "Qu'est-ce que ça veut dire ?", "quizPromptPhrase": "Quelle phrase utilises-tu ici ?", "quizPromptWord": "Quel mot veut dire « {m} » ?", "quizPromptRegional": "Comment dirait quelqu'un de {r} ?", "quizPromptTextbook": "Que dirait vraiment un natif ?", "quizCorrect": "Correct ! 🎉", "quizWrong": "Presque — la bonne réponse est surlignée.", "quizNext": "Suivant →", "quizSeeResult": "Voir le résultat →", "quizResultTitle": "Niveau terminé !", "quizResultScore": "{s} / {n} correctes", "quizResultPerfect": "Parfait ! Tu parles comme un local.", "quizResultGreat": "Super, votre vietnamien grandit vraiment.", "quizResultGood": "Bien joué — revois les cartes SAMPLE et réessaie.", "quizResultTry": "Bon début — explore l'onglet et reviens plus fort.", "quizShare": "Partager le résultat", "quizShareCopied": "Copié dans le presse-papiers !", "quizPlayAgain": "Rejouer", "quizNextLevel": "Niveau suivant →", "quizAllLevels": "← Tous les niveaux", "quizShareTitle": "MalPop Vietnamese — Quiz de survie", "quizShareLine": "{lv} {name} : {s}/{n}", "quizRankPerfect": "Score parfait", "quizRankGreat": "Presque parfait", "quizRankGood": "Prêt pour le voyage", "quizRankLow": "Explorateur débutant", "proTitle": "MalPop Pro", "proSub": "Débloque chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, set de vibe et phrase rizz PRO.", "priceMonthly": "Mensuel", "priceMonthlySub": "Résiliable à tout moment", "priceYearly": "Annuel", "priceYearlySub": "Essai 7 jours au lancement · 4,17 $/mois", "saveBadge": "ÉCONOMISE 40 %", "priceLifetime": "À vie au lancement", "priceLifetimeSub": "Prix de lancement · pour toujours", "perMo": "/mois", "perYr": "/an", "once": "une fois", "proCta": "Pro s'ouvre au lancement sur Google Play", "proFine": "Cet aperçu web est ouvert à la navigation. Pro se débloque avec le paiement Google Play au lancement de l'app.", "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui est marqué SAMPLE est à explorer dès maintenant.", "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil", "qaLock": "Aperçu QA : verrouiller à nouveau", "proUnlockedToast": "Aperçu Pro activé — tous les éléments PRO sont débloqués.", "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.", "soonToast": "Pro s'ouvre au lancement — profite des SAMPLE pour l'instant.", "close": "Fermer", "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les PRO se débloquent avec MalPop Pro. Toutes les phrases sont originales, non copiées de manuels, d'émissions ou d'éditeurs.", "footPrivacy": "Politique de confidentialité", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "La voix n'est pas disponible sur ce navigateur — lis le guide de prononciation à voix haute.", "ttsNoVoice": "🔈 Aucune voix pour cette langue sur cet appareil pour l'instant — la voix par défaut est utilisée. Tu peux ajouter des voix dans les réglages de l'appareil.", "loop3": "🔁 3x", "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x", "loopStopAria": "Arrêter la répétition", "gsearchTitle": "🔍 Chercher partout", "gsearchPh": "Recherchez le vietnamien ou votre langue…", "gsearchHint": "{n} résultats dans tous les onglets", "gsearchEmpty": "Aucun résultat — essaie un autre mot.", "gsTotal": "🔎 {n} éléments recherchables dans tous les onglets", "gsearchStart": "Tapez un mot en vietnamien ou dans votre langue pour rechercher dans tous les onglets en même temps.", "gsearchGo": "Ouvrir l'onglet", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Structures", "gsSurvival": "🧳 Survie", "gsRegional": "🌍 Nord · Sud · Centre", "gsTextbook": "📚 Manuel vs Réel", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Survie", "srcPatterns": "Structures", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Nord · Sud · Centre", "srcTextbook": "Manuel vs Réel", "srcQuiz": "Quiz", "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts maintenant.", "proNoteVibe": "Les sets de vibe PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} sets SAMPLE — le premier de chaque catégorie — sont ouverts maintenant.", "proNoteRizz": "Les lignes PRO rizz ({rzP} de {rz}) s'ouvrent avec MalPop Pro. Les lignes d'échantillons {rzS} (2 par groupe) sont ouvertes en ce moment.", "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes maintenant.", "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 5–6 par catégorie — sont ouvertes maintenant.", "proNoteRegional": "Les cartes régionales PRO ({rgP} sur {rg}) se débloquent avec MalPop Pro. Les cartes SAMPLE {rgS} – 6 dans chaque région – sont maintenant ouvertes.", "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes maintenant.", "proF8t": "Vocab · Structures · Survie · Régions · Manuel vs Réel — chaque carte PRO", "proF8s": "Les éléments SAMPLE sont ouverts maintenant", "emgTitle": "Numéros d'urgence — touchez pour appeler", "emg911": "États-Unis · Police · Pompiers · Ambulance", "emg999": "Royaume-Uni · Urgences (Police · Pompiers · Ambulance)", "emg112": "Europe et Royaume-Uni · Urgences", "emgNote": "Touchez pour appeler depuis votre téléphone. Si vous êtes en danger maintenant, appelez d'abord le numéro d'urgence local.", "ewTitle": "Fond d'écran d'urgence de voyage 9:16", "ewSub": "Format écran de verrouillage (1080×1920) avec les numéros d'urgence, vos allergies et l'adresse de l'hôtel — enregistré en PNG.", "ewPeanut": "Sans arachides", "ewPork": "Sans porc", "ewShellfish": "Sans crustacés", "ewMild": "Peu épicé", "ewVeg": "Végétarien", "ewPlacePh": "Hôtel ou adresse (facultatif)", "ewGen": "Créer le fond · enregistrer PNG", "ewPreviewAlt": "Aperçu du fond d'urgence", "ewSavedToast": "Fond d'urgence PNG enregistré.", "ewDownload": "Enregistrer PNG", "ewShare": "Partager", "ewShareTitle": "Partager le fond d'urgence de voyage", "pronCount": "{n} sons", "pronCountOne": "1 son", "questAria": "Cours quotidien de 3 minutes", "questTitle": "🔥 Cours de 3 minutes du jour", "questProgress": "{n} / 3 terminés", "questListen": "Écouter 3×", "questSave": "Favori ou révision 1", "questQuiz": "Terminer 1 quiz", "questDoneMsg": "🎉 Malpopi : cours de 3 minutes terminé ! À demain.", "questStreak": "🔥 Série de {n} jours", "questStreakZero": "🔥 Commence aujourd'hui", "questFreezeTitle": "Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour", "questWeekAria": "Calendrier des flammes de la semaine", "questDays": "L,M,M,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Révision", "questSrsDue": "Révision du jour : {n}", "questNoDue": "Rien à réviser", "srsKicker": "🔁 CARNET DE RÉVISION · 1 · 3 · 7 · 14 JOURS", "srsTitle": "On se revoit", "srsSub": "Les cartes ratées ou enregistrées reviennent le bon jour — 1, 3, 7 et 14 jours après.", "srsEmptyTitle": "Rien à réviser pour l'instant", "srsEmptyBody": "Appuie sur ＋ Révision sur une carte, ou rate une question de quiz — ça arrive ici tout seul.", "srsDue": "Révision du jour : {n}", "srsTotal": "{n} dans ton carnet", "srsProgress": "{i} / {n}", "srsShow": "Voir le sens", "srsGood": "Je m'en souviens ✓", "srsForgot": "Pas encore ✗", "srsNext": "Prochaine révision : dans {n} jour(s)", "srsWrongNote": "Pas grave — on se revoit demain.", "srsDoneTitle": "Révision terminée !", "srsDoneBody": "{n} cartes révisées aujourd'hui.", "srsClose": "Terminé", "srsMore": "Réviser encore", "srsLimit": "Tu as révisé {n} cartes aujourd'hui — avec Pro, c'est illimité.", "srsAdd": "＋ Révision", "srsAdded": "✓ Révision", "srsAddAria": "Ajouter au carnet de révision", "srsToast": "Ajouté au carnet de révision — première révision dans 1 jour.", "srsAlready": "Cette carte est déjà dans ton carnet de révision.", "srsStep": "Étape {b}/4 · prochaine dans {d} jours", "srsFront": "Rappelle-toi le sens", "proNoteSrs": "Carnet de révision : jusqu'à 10 révisions par jour — illimité avec Pro.", "proF9t": "Carnet de révision (1 · 3 · 7 · 14 jours) — illimité", "proF9s": "10 révisions par jour à essayer · illimité avec Pro", "tqLaunch": "🌡️ Quiz du Vibe Lab", "tqKicker": "🌡️ LABO TON · QUIZ DE TEMPÉRATURE", "tqTitle": "À quelle température ?", "tqSub": "Lisez la situation, choisissez le bon vietnamien – les échecs vont directement dans votre carnet de notes.", "tqQTemp": "Quelle est la température de cette phrase ?", "tqQPick": "Choisissez la phrase vietnamienne qui correspond à cette température", "tqSituation": "Situation", "tqCorrect": "Correct !", "tqWrong": "Presque — la bonne réponse est surlignée.", "tqWhy": "👃 Point nuance", "tqCompare": "Les 3 températures", "tqSaveSet": "⭐ Enregistrer ce trio", "tqSavedSet": "✓ Enregistré en révision", "tqNext": "Suivant →", "tqSeeResult": "Voir le résultat", "tqDoneTitle": "Vibe Lab terminé !", "tqDoneScore": "{s} / {n} correctes", "tqDoneBest": "Meilleur du jour : {n} / 5", "tqPractice": "S'entraîner sur 5 de plus (Pro)", "tqClose": "Terminé", "tqDaily": "Aujourd'hui : {n} / 5 répondues · Pro illimité", "tqLimitTitle": "Tu as terminé les 5 questions du jour", "tqLimitBody": "Pro débloque des séries illimitées sur les {vb} situations.", "tqWrongAdded": "Ajouté à ton carnet de révision.", "tqSayIn": "On le dit comment en {level} ?", "tqProgress": "{i} / {n}", "tqSaveToast": "Enregistré dans le carnet de révision.", "proNoteToneQuiz": "Tone Lab : 5 questions par jour — Pro ajoute un entraînement illimité sur les {vb} séries.", "proF10t": "Quiz du Vibe Lab — entraînement illimité", "proF10s": "5 questions par jour · {vb} situations · illimité avec Pro", "micAria": "Rechercher au micro", "micStopAria": "Arrêter le micro", "micHint": "🎙️ Parlez au micro", "micListening": "J'écoute… parlez", "micUnsupported": "Ce navigateur ne prend pas en charge la recherche vocale.", "micDenied": "L'accès au micro a été refusé.", "micError": "Erreur de micro — réessayez.", "micNoSpeech": "Je n'ai rien entendu — réessayez.", "micResultToast": "Recherche vocale : « {q} »", "handsfreeBtn": "🎧 Écoute mains libres", "handsfreeStop": "Arrêter mains libres", "handsfreeNow": "Lecture en cours · {i}/{n}", "handsfreeNextAria": "Suivant", "handsfreeCloseAria": "Fermer le lecteur", "handsfreeDone": "Écoute terminée ! Bravo.", "handsfreeEmpty": "Aucune phrase à écouter dans cette liste.", "handsfreeTrialToast": "Les 3 phrases d'essai sont finies — Pro, c'est illimité.", "proNoteMic": "🎙️ La recherche vocale est réservée à MalPop Pro — la reconnaissance vocale en 10 langues remplit le champ de recherche.", "proNoteHandsfree": "🎧 L'écoute mains libres est illimitée avec Pro — sans Pro, 3 phrases d'essai puis l'annonce Pro s'ouvre.", "klookTitle": "🎟️ Billets de voyage et circuits · Klook", "klookSub": "Transferts aéroport, billets de train et de bus, billets d'attractions, excursions d'une journée et eSIM — réservez à l'avance sur Klook.", "klookBtn": "🎟️ Réservez sur Klook ↗", "klookNote": "Lien d'affiliation : nous pouvons percevoir une petite commission sans surcoût pour vous.", "vocLoading": "Chargement des mots…", "tabBusiness": "💼 Affaires ({bz})", "tabHumor": "😂 Humour ({hm})", "tabLiteral": "🔄 Littéral→Naturel ({lt})", "tabConnectors": "🔗 Mots collés ({gw})", "bizTitle": "Anglais professionnel — {bz} phrases", "bizSub": "E-mail, réunions, agenda, négociation et titres : 5 catégories × 28. 🔊 écouter, ⭐ garder, 🔁 réviser.", "bizTipTag": "Mode d'emploi", "proNoteBusiness": "Les phrases PRO ({bzP} sur {bz}) s'ouvrent avec MalPop Pro. Les {bzS} SAMPLE (4 par catégorie) sont visibles.", "humTitle": "Humour et sous-entendus — {hm}", "humSub": "Ce qui est dit et ce qui est voulu : refus doux, litote, ironie, taquineries, idiomes et sous-entendus, avec la clé de lecture.", "humSaid": "Ils disent", "humLiteral": "Sens littéral", "humReal": "Vrai sens", "humNunchi": "Clé de lecture", "proNoteHumor": "Les fiches PRO ({hmP} sur {hm}) s'ouvrent avec MalPop Pro. Les {hmS} SAMPLE (5 par catégorie) sont visibles.", "litTitle": "Littéral → naturel — {lt} paires", "litSub": "❌ Traduction littérale ou de manuel → ✅ anglais naturel, avec la raison en une ligne.", "litWrong": "Littéral (bizarre)", "litRight": "Anglais naturel", "litWhy": "Pourquoi", "litCount": "{n} paires", "litCountOne": "1 paire", "proNoteLiteral": "Les paires PRO ({ltP} sur {lt}) s'ouvrent avec MalPop Pro. Les {ltS} SAMPLE (4 par catégorie) sont visibles.", "connTitle": "Mots à coller — pack {gw}", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw} mots de liaison vietnamiens avec une explication d’une ligne pour débutant et un exemple.", "connGuideTitle": "🔗 Que sont les mots collants ?", "connGuideBody": "Ce sont les mots « colles » qui relient les phrases entre elles. Apprenez-en un seul et votre discours semble beaucoup plus naturel.", "connEasy": "En clair", "connExample": "Exemple", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Les mots de colle PRO ({gwP} sur {gw}) s'ouvrent avec MalPop Pro. Les exemples de mots {gwS} (3 par catégorie) sont ouverts en ce moment.", "gsBusiness": "💼 Affaires", "gsHumor": "😂 Humour", "gsLiteral": "🔄 Anglais naturel", "gsConnectors": "🔗 Coller des mots", "srcBusiness": "Affaires", "srcHumor": "Humour", "srcLiteral": "Anglais naturel", "srcConnectors": "Coller des mots", "emg113": "Police (113)", "emg114": "Pompiers (114)", "emg115": "Ambulance (115)"},
    "de": {"wpText": "vi.malpop.com · v2.0", "langAria": "Lernsprache", "searchBtn": "Suchen", "searchAria": "Alle Tabs durchsuchen", "streakOne": "🔥 1 Tag in Folge", "streakMany": "🔥 {n} Tage in Folge", "heroTitle": "Sprich echtes Vietnamesisch,<br>Pop für Pop.", "heroSub": "{pron} Laute · {voc} Vokabeln · {vb} Vibe · {rz} Rizz · {pat} Muster · {surv} Survival · {rg} Hanoi vs Saigon vs Da Nang · {tb} Lehrbuch vs real · {gw} Klebewörter · insgesamt {all}", "phonTitle": "Einfache Lautschrift", "phonSample": "Stil « sin CHOW »", "phonAria": "Einfache Lautschrift", "tabPron": "🔤 Laute ({pron})", "tabVocab": "📚 Vokabeln ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Muster ({pat})", "tabSurvival": "🧳 Überleben ({surv})", "tabRegional": "🌍 Norden · Süden · Mitte ({rg})", "tabTextbook": "📚 Lehrbuch vs Realität ({tb})", "tabQuiz": "🎮 Quiz · 5 Stufen", "tabAria": "Modi", "pronTitle": "Aussprache, 6 Töne & Sonderbuchstaben — {pron} Laute", "pronSub": "6 Töne (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · knifflige Konsonanten · Endlaute · Nord- gegen-Süd-Töne – mit 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Alle · {n}", "pronIpa": "IPA", "pronSay": "So sprichst du es", "pronTip": "Wie der Laut entsteht", "pronEx": "Beispielsätze", "pronPick": "Tippe auf eine Lautkachel, um sie zu hören.", "pronFoot": "Tipp: Versuche nicht jedes Wort perfekt zu sagen — verbinde die Wörter wie ein Muttersprachler. Tippe eine Kachel an, um sie bei 1.0x oder 0.8x zu hören, oder 3× in Schleife.", "pronG": "Lautgruppe", "vocTitle": "Vokabeln – {voc} wesentliche Wörter", "vocSub": "45 Kategorien — {voc} wichtige Wörter, von 500 Kernwörtern bis zu 35 Themenpaketen. Tippe 🔊 für das Wort und das Beispiel bei 1.0x oder 0.8x. ⭐ speichert für später.", "vocSearch": "Suchen Sie Vietnamesisch oder Ihre Sprache…", "vocAll": "Alle · {n}", "vocSaved": "⭐ Gespeichert · {n}", "vocCount": "{n} Wörter", "vocCountOne": "1 Wort", "vocExLabel": "BEISPIEL", "vocEmptySearch": "Keine Wörter gefunden. Versuche ein anderes Wort.", "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.", "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 antippen zum Hören", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPP", "noteTag": "NOTIZ", "vibeTag": "VIBE", "listen": "Hören 1.0x", "slow": "Langsam 0.8x", "survLock": "🔒 Mit MalPop Pro freischalten", "survSavedOn": "In deiner Liste gespeichert ⭐", "survSavedOff": "Aus Gespeichertem entfernt", "survMore": "Mehr zeigen · {n} übrig", "starAria": "Speichern", "starAriaOn": "Aus Gespeichertem entfernen", "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.", "catSavedDesc": "Deine ⭐-Einträge bleiben auf diesem Gerät (localStorage).", "vibeTitle": "Vibe Slider — {vb} Temperatur-Trios", "vibeSub": "Eine Situation in drei Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.", "vibeSegAria": "Vibe-Bereich", "vibeSegSlider": "🌡️ Regler · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Süße, charmante Komplimente — tippen zum Öffnen", "rizzCtaAria": "Rizz-Sprüche öffnen", "vibeCount": "{n} Situationen", "vibeCountOne": "1 Situation", "vibeEmpty": "Noch keine Situationen in dieser Kategorie.", "vibeLvCasual": "Stufe 1 · Locker", "vibeLvPolite": "Stufe 2 · Höflich", "vibeLvFormal": "Stufe 3 · Formell", "vibeLvCasualSub": "Freunde · entspannt", "vibeLvPoliteSub": "höflich · Alltag", "vibeLvFormalSub": "formell · Business", "vibeSliderAria": "Temperatur: locker, höflich oder formell", "rizzTitle": "💘 Komplimente & Opener — {rz} Zeilen", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Auf jeder Karte erfahren Sie, wann Sie sie verwenden müssen.", "rizzAll": "Alle · {n}", "rizzSaved": "⭐ Gespeichert · {n}", "rizzCount": "{n} Zeilen", "rizzCountOne": "1 Zeile", "rizzTip": "WANN NUTZEN", "rizzEmpty": "Noch keine Zeilen in diesem Vibe.", "vibeLabBtn": "🌡️ Vibe-Lab-Quiz", "patTitle": "Kernmuster — {pat} Formeln", "patSub": "16 Stufen — Anfänger, Reise, Höflich, Fragen, Meinung, Erzählen, Gesellschaft, Arbeit, Gefühle, Einkaufen, Gesundheit, Telefon, Vergleiche, Bedingungen, Ratschläge, Reihenfolge ({pat} Formeln). Setze die Lücken und sprich — jede Formel hat zwei Beispiele.", "patPillAll": "Alle · {n}", "patSearch": "Muster oder Beispiele suchen…", "patCount": "{n} Muster", "patCountOne": "1 Muster", "patSlotTag": "LÜCKE", "patNuanceTag": "NUANCE", "patAllDesc": "Alle drei Ebenen in einer Liste – filtern Sie nach Ebene oder suchen Sie auf Vietnamesisch oder Ihrer Sprache.", "patEmptySearch": "Keine Muster gefunden. Versuche ein anderes Wort.", "survTitle": "Reise-Überleben — {surv} Sätze", "survSub": "51 Alltagssituationen — Flughafen, Einreise, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Zug, U-Bahn, Weg fragen, Apotheke, Polizei, Bank, Telefon, Outdoor, Sehenswürdigkeiten, Besorgungen, Kleidung, Arzt, Arbeit, Schule, Wetter, Zeit, Kultur, Sport, Nachtleben, Post, Miete, Salon, Boote, Tempel, Lieferung, Unfälle, Behörden, Hochzeiten, Kunden, Vorstellungsgespräche, Fitness, Kino, Märkte, Nachbarn, Motorräder, Feste, Reklamationen, Haustiere und mehr. Tippe 🔊 zum Hören, 🐢 für langsam, ⭐ zum Speichern.", "survAll": "Alle · {n}", "survSaved": "⭐ Gespeichert · {n}", "survSearch": "Suchen Sie Vietnamesisch oder Ihre Sprache…", "survClear": "Suche löschen", "survCount": "{n} Sätze", "survCountOne": "1 Satz", "survEmptySearch": "Keine Sätze gefunden. Versuche ein anderes Wort.", "survEmptySaved": "Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.", "survEmptyCat": "Noch keine Sätze in dieser Kategorie.", "dialTitle": "Hanoi (Nord) vs. Saigon (Süd) · Da Nang (Zentral) – {rg} Vergleiche", "dialSub": "Standardvietnamesisch vs. Nord-, Süd- und Zentraldialekte. Gleiche Bedeutung, unterschiedliche Wörter – und Klänge.", "dialAll": "Alle · {n}", "dialMeaning": "Was es bedeutet", "dialEmpty": "Noch keine Vergleiche in dieser Region.", "dialUs": "Standard-Vietnamesisch", "textbookTitle": "Lehrbuch vs. echtes Vietnamesisch – {tb} Karten", "textbookSub": "Was das Lehrbuch lehrt… und was Muttersprachler wirklich sagen. Nur eigene Sätze.", "textbookTextbook": "Lehrbuch", "textbookReal": "Echte Welt", "quizTitle": "Überlebens-Quiz · 5 Stufen", "quizSub": "Fünf Niveaus, jeweils 8 Fragen: Vokabeln → Café & Einkaufen → Reisen & Hotel → Nord vs. Süd vs. Mitte → Lehrbuch vs. real. Sofortiges Feedback und eine gemeinsam nutzbare Ergebniskarte.", "quizLvBadge": "STUFE {n}", "quizLv1Name": "Wortschatz", "quizLv2Name": "Café & Einkaufen", "quizLv3Name": "Reise & Hotels", "quizLv4Name": "Norden gegen Süden gegen Mitte", "quizLv5Name": "Lehrbuch vs Realität", "quizLv1Desc": "8 Fragen · was bedeutet dieses Wort?", "quizLv2Desc": "8 Fragen · bestellen, zahlen, einkaufen", "quizLv3Desc": "8 Fragen · Flughäfen, Hotels und Mitfahrgelegenheiten", "quizLv4Desc": "8 Fragen · Was würde ein hanoischer oder saigonesischer Sprecher sagen?", "quizLv5Desc": "8 Fragen · was würde ein Muttersprachler wirklich sagen?", "quizStart": "Start", "quizBest": "Bestes {s}/{n}", "quizNoBest": "Noch nicht gespielt", "quizBack": "Zurück zu den Stufen", "quizQof": "{i} / {n}", "quizScore": "Punkte {s}", "quizPromptMeaning": "Was bedeutet das?", "quizPromptPhrase": "Welchen Satz nutzt du hier?", "quizPromptWord": "Welches Wort bedeutet „{m}“?", "quizPromptRegional": "Wie würde jemand aus {r} das sagen?", "quizPromptTextbook": "Was würde ein Muttersprachler wirklich sagen?", "quizCorrect": "Richtig! 🎉", "quizWrong": "Fast — die richtige Antwort ist markiert.", "quizNext": "Weiter →", "quizSeeResult": "Ergebnis ansehen →", "quizResultTitle": "Stufe geschafft!", "quizResultScore": "{s} / {n} richtig", "quizResultPerfect": "Perfekt! Du sprichst wie ein Einheimischer.", "quizResultGreat": "Großartig – Ihr Vietnamesisch wächst wirklich.", "quizResultGood": "Gut gemacht — schau dir die SAMPLE-Karten an und versuche es noch einmal.", "quizResultTry": "Guter Start — schau dich im Tab um und komm stärker zurück.", "quizShare": "Ergebnis teilen", "quizShareCopied": "In die Zwischenablage kopiert!", "quizPlayAgain": "Nochmal spielen", "quizNextLevel": "Nächste Stufe →", "quizAllLevels": "← Alle Stufen", "quizShareTitle": "MalPop Vietnamese — Überlebensquiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfekte Punktzahl", "quizRankGreat": "Fast perfekt", "quizRankGood": "Reisebereit", "quizRankLow": "Neuling-Entdecker", "proTitle": "MalPop Pro", "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionskarte, Lehrbuch-vs-Realität-Karte, jedes Vibe-Set und jede Rizz-Zeile frei.", "priceMonthly": "Monatlich", "priceMonthlySub": "Jederzeit kündbar", "priceYearly": "Jährlich", "priceYearlySub": "7 Tage Test zum Start · 4,17 $/Monat", "saveBadge": "40 % SPAREN", "priceLifetime": "Start-Lebenslang", "priceLifetimeSub": "Startpreis · für immer behalten", "perMo": "/Monat", "perYr": "/Jahr", "once": "einmalig", "proCta": "Pro öffnet zum Start auf Google Play", "proFine": "Diese Web-Vorschau ist zum Stöbern offen. Pro wird beim App-Start über Google Play bezahlt freigeschaltet.", "proNoteGeneric": "PRO-Elemente werden zum Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE ist jetzt für dich offen.", "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten", "qaLock": "QA-Vorschau: wieder sperren", "proUnlockedToast": "Pro-Vorschau an — alle PRO-Elemente sind frei.", "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.", "soonToast": "Pro öffnet zum Start — genieße bis dahin die SAMPLE-Elemente.", "close": "Schließen", "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder Verlagen kopiert.", "footPrivacy": "Datenschutzerklärung", "footContact": "Kontakt", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies den Aussprache-Guide laut vor.", "ttsNoVoice": "🔈 Auf diesem Gerät gibt es noch keine Stimme für diese Sprache — die Standardstimme wird verwendet. Stimmen kannst du in den Geräteeinstellungen hinzufügen.", "loop3": "🔁 3×", "loop3Aria": "3× abspielen: 1.0x, 0.8x, 1.0x", "loopStopAria": "Wiederholung stoppen", "gsearchTitle": "🔍 Alles durchsuchen", "gsearchPh": "Suchen Sie Vietnamesisch oder Ihre Sprache…", "gsearchHint": "{n} Treffer in allen Tabs", "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.", "gsTotal": "🔎 {n} Einträge über alle Tabs durchsuchbar", "gsearchStart": "Geben Sie ein Wort auf Vietnamesisch oder in Ihrer Sprache ein, um alle Registerkarten gleichzeitig zu durchsuchen.", "gsearchGo": "Tab öffnen", "gsPron": "🔤 Laute", "gsVocab": "📚 Vokabeln", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Muster", "gsSurvival": "🧳 Überleben", "gsRegional": "🌍 Norden · Süden · Mitte", "gsTextbook": "📚 Lehrbuch vs Realität", "srcPron": "Laute", "srcVocab": "Vokabeln", "srcSurvival": "Überleben", "srcPatterns": "Muster", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Norden · Süden · Mitte", "srcTextbook": "Lehrbuch vs Realität", "srcQuiz": "Quiz", "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.", "proNoteVibe": "PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste pro Kategorie — sind jetzt offen.", "proNoteRizz": "PRO-Rizz-Linien ({rzP} von {rz}) werden mit MalPop Pro geöffnet. Die {rzS} SAMPLE-Zeilen (2 pro Gruppe) sind derzeit geöffnet.", "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.", "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 5–6 pro Kategorie — sind jetzt offen.", "proNoteRegional": "PRO-Regionalkarten ({rgP} von {rg}) werden mit MalPop Pro freigeschaltet. Die {rgS} SAMPLE-Karten – 6 in jeder Region – sind jetzt geöffnet.", "proNoteTextbook": "PRO-Lehrbuch-vs-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.", "proF8t": "Vokabeln · Muster · Überleben · Regionen · Lehrbuch vs Realität — jede PRO-Karte", "proF8s": "SAMPLE-Elemente sind jetzt offen", "emgTitle": "Notrufnummern — tippen zum Anrufen", "emg911": "USA · Polizei · Feuerwehr · Rettungsdienst", "emg999": "UK · Notruf (Polizei · Feuerwehr · Rettungsdienst)", "emg112": "Europa & UK · Notruf", "emgNote": "Tippen zum direkten Anrufen auf dem Handy. Wenn du gerade in Gefahr bist, rufe zuerst die örtliche Notrufnummer an.", "ewTitle": "9:16-Reise-Notfall-Hintergrund", "ewSub": "Sperrbildschirm-Größe (1080×1920) mit Notrufnummern, deinen Allergien und deiner Hoteladresse — als PNG gespeichert.", "ewPeanut": "Keine Erdnüsse", "ewPork": "Kein Schweinefleisch", "ewShellfish": "Keine Krustentiere", "ewMild": "Nicht scharf", "ewVeg": "Vegetarisch", "ewPlacePh": "Hotel oder Adresse (optional)", "ewGen": "Hintergrund erstellen · PNG speichern", "ewPreviewAlt": "Vorschau des Notfall-Hintergrunds", "ewSavedToast": "Notfall-Hintergrund als PNG gespeichert.", "ewDownload": "PNG speichern", "ewShare": "Teilen", "ewShareTitle": "Reise-Notfall-Hintergrund teilen", "pronCount": "{n} Laute", "pronCountOne": "1 Laut", "questAria": "Täglicher 3-Minuten-Kurs", "questTitle": "🔥 Heutiger 3-Minuten-Kurs", "questProgress": "{n} / 3 erledigt", "questListen": "3× hören", "questSave": "Lesezeichen oder Wiederholung 1", "questQuiz": "1 Quiz abschließen", "questDoneMsg": "🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.", "questStreak": "🔥 {n} Tage in Folge", "questStreakZero": "🔥 Heute starten", "questFreezeTitle": "Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt", "questWeekAria": "Flammenkalender dieser Woche", "questDays": "M,D,M,D,F,S,S", "questToneBtn": "🌡️ Vibe-Labor", "questSrsBtn": "🔁 Wiederholung", "questSrsDue": "Heute zu wiederholen: {n}", "questNoDue": "Nichts zu wiederholen", "srsKicker": "🔁 WIEDERHOLUNGSHEFT · 1 · 3 · 7 · 14 TAGE", "srsTitle": "Wir sehen uns wieder", "srsSub": "Karten, die du verpasst oder speicherst, kommen am richtigen Tag zurück — nach 1, 3, 7 und 14 Tagen.", "srsEmptyTitle": "Noch nichts zu wiederholen", "srsEmptyBody": "Tippe auf ＋ Wiederholung bei einer Karte oder verpasse eine Quizfrage — sie landet automatisch hier.", "srsDue": "Heute zu wiederholen: {n}", "srsTotal": "{n} in deinem Heft", "srsProgress": "{i} / {n}", "srsShow": "Bedeutung zeigen", "srsGood": "Gemerkt ✓", "srsForgot": "Noch nicht ✗", "srsNext": "Nächste Wiederholung: in {n} Tag(en)", "srsWrongNote": "Kein Problem — wir sehen uns morgen wieder.", "srsDoneTitle": "Wiederholung fertig!", "srsDoneBody": "Heute {n} Karten wiederholt.", "srsClose": "Fertig", "srsMore": "Mehr wiederholen", "srsLimit": "Heute hast du {n} Karten wiederholt — mit Pro unbegrenzt.", "srsAdd": "＋ Wiederholung", "srsAdded": "✓ Wiederholung", "srsAddAria": "Zum Wiederholungsheft hinzufügen", "srsToast": "Zum Wiederholungsheft hinzugefügt — erste Wiederholung in 1 Tag.", "srsAlready": "Diese Karte ist schon im Wiederholungsheft.", "srsStep": "Stufe {b}/4 · nächste in {d} Tagen", "srsFront": "Erinnere dich an die Bedeutung", "proNoteSrs": "Wiederholungsheft: bis zu 10 Wiederholungen pro Tag — mit Pro unbegrenzt.", "proF9t": "Wiederholungsheft (1 · 3 · 7 · 14 Tage) — unbegrenzt", "proF9s": "10 Karten-Wiederholungen pro Tag zum Testen · mit Pro unbegrenzt", "tqLaunch": "🌡️ Vibe-Lab-Quiz", "tqKicker": "🌡️ TON-LABOR · TEMPERATUR-QUIZ", "tqTitle": "Welche Temperatur passt?", "tqSub": "Lesen Sie die Situation, wählen Sie den richtigen Vietnamesen aus – Fehlschläge landen direkt in Ihrem Bewertungsnotizbuch.", "tqQTemp": "Welche Temperatur hat dieser Satz?", "tqQPick": "Wähle den vietnamesischen Satz, der zu dieser Temperatur passt", "tqSituation": "Situation", "tqCorrect": "Richtig!", "tqWrong": "Fast — die richtige Antwort ist markiert.", "tqWhy": "👃 Gefühl-Punkt", "tqCompare": "Alle 3 Temperaturen", "tqSaveSet": "⭐ Dieses Set speichern", "tqSavedSet": "✓ In Wiederholung gespeichert", "tqNext": "Weiter →", "tqSeeResult": "Ergebnis ansehen", "tqDoneTitle": "Vibe-Labor geschafft!", "tqDoneScore": "{s} von {n} richtig", "tqDoneBest": "Bestes heute: {n} / 5", "tqPractice": "5 weitere üben (Pro)", "tqClose": "Fertig", "tqDaily": "Heute: {n} / 5 beantwortet · Pro unbegrenzt", "tqLimitTitle": "Du hast die 5 Fragen von heute geschafft", "tqLimitBody": "Pro öffnet unbegrenzte Runden in allen {vb} Situationen.", "tqWrongAdded": "Zum Wiederholungsheft hinzugefügt.", "tqSayIn": "Wie sagt man das in {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Im Wiederholungsheft gespeichert.", "proNoteToneQuiz": "Tone Lab: 5 Fragen pro Tag — Pro ergänzt unbegrenztes Üben in allen {vb} Sets.", "proF10t": "Vibe-Lab-Quiz — unbegrenzt üben", "proF10s": "5 Fragen pro Tag · {vb} Situationen · mit Pro unbegrenzt", "micAria": "Mit Mikrofon suchen", "micStopAria": "Mikrofon stoppen", "micHint": "🎙️ Sprich ins Mikrofon", "micListening": "Ich höre zu… sprich", "micUnsupported": "Dieser Browser unterstützt keine Sprachsuche.", "micDenied": "Mikrofon-Berechtigung wurde abgelehnt.", "micError": "Mikrofonfehler — versuche es erneut.", "micNoSpeech": "Nichts gehört — versuch es noch einmal.", "micResultToast": "Sprachsuche: „{q}“", "handsfreeBtn": "🎧 Freihändig hören", "handsfreeStop": "Freihändig stoppen", "handsfreeNow": "Läuft gerade · {i}/{n}", "handsfreeNextAria": "Weiter", "handsfreeCloseAria": "Player schließen", "handsfreeDone": "Durchgehört! Gut gemacht.", "handsfreeEmpty": "In dieser Liste gibt es nichts zum Anhören.", "handsfreeTrialToast": "Die 3 Probefragen sind durch — mit Pro unbegrenzt.", "proNoteMic": "🎙️ Die Sprachsuche per Mikrofon gibt es nur mit MalPop Pro – Spracherkennung in 10 Sprachen trägt deine Worte direkt ins Suchfeld ein.", "proNoteHandsfree": "🎧 Freihändiges Dauerhören ist mit Pro unbegrenzt – ohne Pro gibt es 3 Probefragen, danach öffnet sich der Pro-Hinweis.", "klookTitle": "🎟️ Reisetickets und Touren · Klook", "klookSub": "Flughafentransfers, Bahn- und Bustickets, Eintrittskarten für Sehenswürdigkeiten, Tagestouren und eSIM – buchen Sie im Voraus auf Klook.", "klookBtn": "🎟️ Auf Klook buchen ↗", "klookNote": "Affiliate-Link: Wir erhalten ggf. eine kleine Provision – ohne Mehrkosten für dich.", "vocLoading": "Wörter werden geladen…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Wörtlich→Natürlich ({lt})", "tabConnectors": "🔗 Klebewörter ({gw})", "bizTitle": "Business-Englisch — {bz} Sätze", "bizSub": "E-Mail, Meetings, Termine, Verhandlung, Anrede: 5 Kategorien × 28. 🔊 hören, ⭐ speichern, 🔁 wiederholen.", "bizTipTag": "So geht's", "proNoteBusiness": "PRO-Sätze ({bzP} von {bz}) öffnen mit MalPop Pro. {bzS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "humTitle": "Humor & Zwischentöne — {hm}", "humSub": "Was gesagt wird und was gemeint ist: sanftes Nein, Untertreibung, Ironie, Neckerei, Idiome und Zwischentöne — mit Lese-Tipp.", "humSaid": "So sagen sie es", "humLiteral": "Wörtlich", "humReal": "Eigentlich gemeint", "humNunchi": "Lese-Tipp", "proNoteHumor": "PRO-Einträge ({hmP} von {hm}) öffnen mit MalPop Pro. {hmS} SAMPLE (5 je Kategorie) sind sofort sichtbar.", "litTitle": "Wörtlich → natürlich — {lt} Paare", "litSub": "❌ Wörtlich, Konglisch, Lehrbuchdeutsch → ✅ natürliches Englisch, mit Grund in einer Zeile.", "litWrong": "Wörtlich (klingt komisch)", "litRight": "Natürliches Englisch", "litWhy": "Warum", "litCount": "{n} Paare", "litCountOne": "1 Paar", "proNoteLiteral": "PRO-Paare ({ltP} von {lt}) öffnen mit MalPop Pro. {ltS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "connTitle": "Klebewörter – {gw}-Paket", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw} vietnamesische Satz-Verbindungswörter mit einer einfachen Erklärung und einem Beispiel.", "connGuideTitle": "🔗 Was sind Klebewörter?", "connGuideBody": "Sie sind die „Kleber“-Wörter, die Sätze zusammenhalten. Lernen Sie nur eine davon und Ihre Sprache klingt viel natürlicher.", "connEasy": "Einfach erklärt", "connExample": "Beispiel", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "PRO-Klebewörter ({gwP} von {gw}) werden mit MalPop Pro geöffnet. Die {gwS} SAMPLE-Wörter (3 pro Kategorie) sind derzeit geöffnet.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natürliches Englisch", "gsConnectors": "🔗 Klebewörter", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natürliches Englisch", "srcConnectors": "Kleben Sie Wörter", "emg113": "Polizei (113)", "emg114": "Feuerwehr (114)", "emg115": "Krankenwagen (115)"},
    "id": {"wpText": "vi.malpop.com · v2.0", "langAria": "Bahasa pelajar", "searchBtn": "Cari", "searchAria": "Cari di semua tab", "streakOne": "🔥 Runtun 1 hari", "streakMany": "🔥 Runtun {n} hari", "heroTitle": "Bicara bahasa Vietnam asli,<br>satu pop demi satu pop.", "heroSub": "{pron} bunyi · {voc} kosakata · {vb} getaran · {rz} rizz · {pat} pola · {surv} bertahan hidup · {rg} Hanoi vs Saigon vs Da Nang · {tb} buku teks vs nyata · {gw} kata penghubung · total {all}", "phonTitle": "Fonetik mudah", "phonSample": "gaya « sin CHOW »", "phonAria": "Fonetik mudah", "tabPron": "🔤 Bunyi ({pron})", "tabVocab": "📚 Kosakata ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Pola ({pat})", "tabSurvival": "🧳 Bertahan ({surv})", "tabRegional": "🌍 Utara · Selatan · Tengah ({rg})", "tabTextbook": "📚 Buku vs Nyata ({tb})", "tabQuiz": "🎮 Kuis · 5 LV", "tabAria": "Mode", "pronTitle": "Pengucapan, 6 nada & vokal khusus — {pron} bunyi", "pronSub": "6 nada (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · konsonan rumit · bunyi akhir · Bunyi Utara vs Selatan — dengan 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Semua · {n}", "pronIpa": "IPA", "pronSay": "Ucapkan begini", "pronTip": "Cara membentuk bunyi", "pronEx": "Kalimat contoh", "pronPick": "Ketuk ubin bunyi untuk mendengar.", "pronFoot": "Tips: jangan coba setiap kata sempurna — sambungkan kata seperti penutur asli. Ketuk ubin mana pun untuk mendengar 1.0x atau 0.8x, atau ulangi 3 kali.", "pronG": "Kelompok bunyi", "vocTitle": "Vocab — {voc} kata-kata penting", "vocSub": "45 kategori — {voc} kata penting, dari 500 kata inti hingga 35 paket tematik. Ketuk 🔊 untuk mendengar kata lalu contoh pada 1.0x atau 0.8x. ⭐ simpan untuk nanti.", "vocSearch": "Cari bahasa Vietnam atau bahasa Anda…", "vocAll": "Semua · {n}", "vocSaved": "⭐ Tersimpan · {n}", "vocCount": "{n} kata", "vocCountOne": "1 kata", "vocExLabel": "CONTOH", "vocEmptySearch": "Tidak ada kata yang cocok. Coba kata lain.", "vocEmptySaved": "Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun.", "vocEmptyCat": "Belum ada kata di kategori ini.", "metaHint": "{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPS", "noteTag": "CATATAN", "vibeTag": "VIBE", "listen": "Dengar 1.0x", "slow": "Lambat 0.8x", "survLock": "🔒 Buka dengan MalPop Pro", "survSavedOn": "Disimpan ke daftarmu ⭐", "survSavedOff": "Dihapus dari simpanan", "survMore": "Lihat lebih · sisa {n}", "starAria": "Simpan", "starAriaOn": "Hapus dari simpanan", "catAllDesc": "Semua kategori dalam satu daftar — saring per situasi atau cari dalam bahasamu.", "catSavedDesc": "Item ⭐ kamu tetap di perangkat ini (localStorage).", "vibeTitle": "Vibe Slider — {vb} trio suhu", "vibeSub": "Satu situasi dalam tiga suhu: santai → sopan → formal. Geser slider dan dengar bedanya.", "vibeSegAria": "Bagian Vibe", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Pujian manis dan genit — ketuk untuk buka", "rizzCtaAria": "Buka kalimat rizz", "vibeCount": "{n} situasi", "vibeCountOne": "1 situasi", "vibeEmpty": "Belum ada situasi di kategori ini.", "vibeLvCasual": "Lv 1 · Santai", "vibeLvPolite": "Lv 2 · Sopan", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "teman · santai", "vibeLvPoliteSub": "sopan · sehari-hari", "vibeLvFormalSub": "formal · bisnis", "vibeSliderAria": "Suhu: santai, sopan, atau formal", "rizzTitle": "💘 Pujian & pembuka — {rz} kalimat", "rizzSub": "Pujian dan pembuka yang sehat dalam 3 suasana: imut · halus · berkelas. Setiap kartu memberi tahu Anda kapan harus menggunakannya.", "rizzAll": "Semua · {n}", "rizzSaved": "⭐ Tersimpan · {n}", "rizzCount": "{n} kalimat", "rizzCountOne": "1 kalimat", "rizzTip": "KAPAN DIPAKAI", "rizzEmpty": "Belum ada kalimat di vibe ini.", "vibeLabBtn": "🌡️ Kuis Vibe Lab", "patTitle": "Pola inti — {pat} formula", "patSub": "16 tingkat — pemula, perjalanan, sopan, pertanyaan, pendapat, cerita, sosial, kerja, perasaan, belanja, kesehatan, telepon, perbandingan, syarat, saran, urutan ({pat} rumus). Ganti isian lalu bicara — setiap pola punya dua contoh.", "patPillAll": "Semua · {n}", "patSearch": "Cari pola atau contoh…", "patCount": "{n} pola", "patCountOne": "1 pola", "patSlotTag": "SLOT", "patNuanceTag": "NUANSA", "patAllDesc": "Ketiga level dalam satu daftar — filter berdasarkan level, atau cari dalam bahasa Vietnam atau bahasa Anda.", "patEmptySearch": "Tidak ada pola yang cocok. Coba kata lain.", "survTitle": "Bertahan saat bepergian — {surv} frasa", "survSub": "51 situasi nyata — bandara, imigrasi, hotel, restoran, taksi, kafe, belanja, rumah sakit, darurat, kereta, MRT, arah, apotek, polisi, bank, telepon, luar ruang, wisata, urusan, pakaian, dokter, kerja, sekolah, cuaca, waktu, budaya, olahraga, hiburan malam, kantor pos, sewa, salon, kapal, kuil, pesan antar, kecelakaan, dokumen, pernikahan, klien, wawancara, gym, bioskop, pasar, tetangga, motor, festival, keluhan, hewan peliharaan, dan lainnya. Ketuk 🔊 untuk mendengar, 🐢 untuk lambat, ⭐ untuk menyimpan.", "survAll": "Semua · {n}", "survSaved": "⭐ Tersimpan · {n}", "survSearch": "Cari bahasa Vietnam atau bahasa Anda…", "survClear": "Hapus pencarian", "survCount": "{n} frasa", "survCountOne": "1 frasa", "survEmptySearch": "Tidak ada frasa yang cocok. Coba kata lain.", "survEmptySaved": "Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun.", "survEmptyCat": "Belum ada frasa di kategori ini.", "dialTitle": "Hanoi (Utara) vs Saigon (Selatan) · Da Nang (Tengah) — perbandingan {rg}", "dialSub": "Bahasa Vietnam Standar vs Bahasa Vietnam Utara · Selatan · Dialek Tengah. Arti yang sama, kata-kata yang berbeda - dan suara.", "dialAll": "Semua · {n}", "dialMeaning": "Artinya", "dialEmpty": "Belum ada perbandingan di daerah ini.", "dialUs": "Standar Vietnam", "textbookTitle": "Buku Teks vs Bahasa Vietnam Asli — kartu {tb}", "textbookSub": "Apa yang diajarkan buku… dan apa yang benar-benar dikatakan penutur asli. Semua kalimat orisinal.", "textbookTextbook": "Buku", "textbookReal": "Nyata", "quizTitle": "Kuis bertahan 5 level", "quizSub": "Lima level, masing-masing 8 pertanyaan: kosakata → kafe & belanja → perjalanan & hotel → Utara vs Selatan vs Tengah → buku teks vs nyata. Umpan balik instan dan kartu hasil yang dapat dibagikan.", "quizLvBadge": "LV {n}", "quizLv1Name": "Kosakata", "quizLv2Name": "Kafe & Belanja", "quizLv3Name": "Perjalanan & Hotel", "quizLv4Name": "Utara vs Selatan vs Tengah", "quizLv5Name": "Buku vs Nyata", "quizLv1Desc": "8 soal · apa arti kata ini?", "quizLv2Desc": "8 soal · pesan, bayar, belanja", "quizLv3Desc": "8 pertanyaan · bandara, hotel, dan perjalanan Grab", "quizLv4Desc": "8 pertanyaan · apa yang akan dikatakan oleh penutur bahasa Hanoi atau Saigon?", "quizLv5Desc": "8 soal · apa kata penutur asli sungguhan?", "quizStart": "Mulai", "quizBest": "Terbaik {s}/{n}", "quizNoBest": "Belum dimainkan", "quizBack": "Kembali ke level", "quizQof": "{i} / {n}", "quizScore": "Skor {s}", "quizPromptMeaning": "Apa artinya?", "quizPromptPhrase": "Frasa mana yang kamu pakai di sini?", "quizPromptWord": "Kata mana yang berarti “{m}”?", "quizPromptRegional": "Bagaimana orang {r} mengatakan ini?", "quizPromptTextbook": "Apa yang benar-benar dikatakan penutur asli?", "quizCorrect": "Benar! 🎉", "quizWrong": "Hampir — jawaban benar disorot.", "quizNext": "Berikutnya →", "quizSeeResult": "Lihat hasil →", "quizResultTitle": "Level selesai!", "quizResultScore": "{s} / {n} benar", "quizResultPerfect": "Sempurna! Kamu bicara seperti penduduk lokal.", "quizResultGreat": "Hebat — bahasa Vietnam Anda benar-benar berkembang.", "quizResultGood": "Bagus — tinjau kartu SAMPLE lalu coba lagi.", "quizResultTry": "Awal yang bagus — lihat tab dulu lalu kembali lebih kuat.", "quizShare": "Bagikan hasil", "quizShareCopied": "Disalin ke papan klip!", "quizPlayAgain": "Main lagi", "quizNextLevel": "Level berikutnya →", "quizAllLevels": "← Semua level", "quizShareTitle": "MalPop Vietnamese — Kuis Bertahan Hidup", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Skor Sempurna", "quizRankGreat": "Hampir Sempurna", "quizRankGood": "Siap Bepergian", "quizRankLow": "Penjelajah Pemula", "proTitle": "MalPop Pro", "proSub": "Buka semua kata, frasa, pola, kartu daerah, kartu buku-vs-nyata, set vibe, dan kalimat rizz PRO.", "priceMonthly": "Bulanan", "priceMonthlySub": "Batal kapan saja", "priceYearly": "Tahunan", "priceYearlySub": "Uji coba 7 hari saat rilis · $4,17/bln", "saveBadge": "HEMAT 40%", "priceLifetime": "Seumur Hidup Rilis", "priceLifetimeSub": "Harga rilis · simpan selamanya", "perMo": "/bln", "perYr": "/thn", "once": "sekali", "proCta": "Pro terbuka saat rilis di Google Play", "proFine": "Pratinjau web ini terbuka untuk dijelajahi. Pro terbuka lewat pembayaran Google Play saat aplikasi rilis.", "proNoteGeneric": "Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa kamu jelajahi sekarang.", "qaUnlock": "Pratinjau QA: buka semuanya di perangkat ini", "qaLock": "Pratinjau QA: kunci lagi", "proUnlockedToast": "Pratinjau Pro aktif — semua item PRO terbuka.", "proLockedToast": "Pratinjau Pro mati — batas SAMPLE kembali.", "soonToast": "Pro terbuka saat rilis — nikmati item SAMPLE dulu.", "close": "Tutup", "footTerms": "Ketentuan: pratinjau edukasi. Item SAMPLE terbuka; item PRO terbuka dengan MalPop Pro. Semua frasa orisinal, tidak disalin dari buku, acara, atau penerbit mana pun.", "footPrivacy": "Kebijakan Privasi", "footContact": "Kontak", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "Suara tidak tersedia di browser ini — baca panduan fonetik dengan suara keras.", "ttsNoVoice": "🔈 Perangkat ini belum memiliki suara untuk bahasa ini — memakai suara bawaan. Kamu bisa menambahkan suara di pengaturan perangkat.", "loop3": "🔁 3×", "loop3Aria": "Putar 3 kali: 1.0x, 0.8x, 1.0x", "loopStopAria": "Hentikan ulangan", "gsearchTitle": "🔍 Cari semuanya", "gsearchPh": "Cari bahasa Vietnam atau bahasa Anda…", "gsearchHint": "{n} cocok di semua tab", "gsearchEmpty": "Tidak ada yang cocok — coba kata lain.", "gsTotal": "🔎 {n} item dapat dicari di semua tab", "gsearchStart": "Ketikkan kata dalam bahasa Vietnam atau bahasa Anda untuk mencari setiap tab sekaligus.", "gsearchGo": "Buka tab", "gsPron": "🔤 Bunyi", "gsVocab": "📚 Kosakata", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Pola", "gsSurvival": "🧳 Bertahan", "gsRegional": "🌍 Utara · Selatan · Tengah", "gsTextbook": "📚 Buku vs Nyata", "srcPron": "Bunyi", "srcVocab": "Kosakata", "srcSurvival": "Bertahan", "srcPatterns": "Pola", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Utara · Selatan · Tengah", "srcTextbook": "Buku vs Nyata", "srcQuiz": "Kuis", "proNoteVocab": "Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE terbuka sekarang.", "proNoteVibe": "Set vibe PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di tiap kategori — terbuka sekarang.", "proNoteRizz": "Garis rizz PRO ({rzP} dari {rz}) dibuka dengan MalPop Pro. Jalur SAMPEL {rzS} (2 per grup) sedang dibuka saat ini.", "proNotePatterns": "Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE terbuka sekarang.", "proNoteSurvival": "Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 5–6 per kategori — terbuka sekarang.", "proNoteRegional": "Kartu regional PRO ({rgP} dari {rg}) dibuka dengan MalPop Pro. Kartu SAMPEL {rgS} — 6 di setiap wilayah — telah dibuka sekarang.", "proNoteTextbook": "Kartu buku-vs-nyata PRO ({tbP} dari {tb}) terbuka dengan MalPop Pro. {tbS} kartu SAMPLE terbuka sekarang.", "proF8t": "Kosakata · Pola · Bertahan · Daerah · Buku vs Nyata — semua kartu PRO", "proF8s": "Item SAMPLE terbuka sekarang", "emgTitle": "Nomor darurat — ketuk untuk menelepon", "emg911": "AS · Polisi · Pemadam Kebakaran · Ambulans", "emg999": "Inggris · Darurat (Polisi · Pemadam Kebakaran · Ambulans)", "emg112": "Eropa & Inggris · Darurat", "emgNote": "Ketuk untuk langsung menelepon dari ponsel. Jika kamu dalam bahaya saat ini, hubungi nomor darurat setempat lebih dulu.", "ewTitle": "Wallpaper darurat perjalanan 9:16", "ewSub": "Ukuran layar kunci (1080×1920) dengan nomor darurat, alergimu, dan alamat hotel — disimpan sebagai PNG.", "ewPeanut": "Tanpa kacang", "ewPork": "Tanpa babi", "ewShellfish": "Tanpa seafood bercangkang", "ewMild": "Tidak pedas", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel atau alamat (opsional)", "ewGen": "Buat wallpaper · simpan PNG", "ewPreviewAlt": "Pratinjau wallpaper darurat", "ewSavedToast": "Wallpaper darurat PNG disimpan.", "ewDownload": "Simpan PNG", "ewShare": "Bagikan", "ewShareTitle": "Bagikan wallpaper darurat perjalanan", "pronCount": "{n} bunyi", "pronCountOne": "1 bunyi", "questAria": "Kursus Harian 3 Menit", "questTitle": "🔥 Kursus 3 Menit Hari Ini", "questProgress": "{n} / 3 selesai", "questListen": "Dengar 3×", "questSave": "Simpan atau ulas 1", "questQuiz": "Selesaikan 1 kuis", "questDoneMsg": "🎉 Malpopi: kursus 3 menit hari ini selesai! Sampai jumpa besok.", "questStreak": "🔥 Runtun {n} hari", "questStreakZero": "🔥 Mulai hari ini", "questFreezeTitle": "Pembekuan runtun mingguan — diisi ulang tiap Senin, dipakai otomatis kalau kamu absen sehari", "questWeekAria": "Kalender api minggu ini", "questDays": "S,S,R,K,J,S,M", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ulasan", "questSrsDue": "Ulasan hari ini: {n}", "questNoDue": "Tidak ada ulasan", "srsKicker": "🔁 BUKU ULASAN · 1 · 3 · 7 · 14 HARI", "srsTitle": "Ketemu lagi", "srsSub": "Kartu yang salah atau kamu simpan akan kembali di hari yang tepat — 1, 3, 7, dan 14 hari kemudian.", "srsEmptyTitle": "Belum ada yang perlu diulas", "srsEmptyBody": "Tekan ＋ Ulasan di kartu mana pun, atau salah jawab kuis — otomatis masuk ke sini.", "srsDue": "Ulasan hari ini: {n}", "srsTotal": "{n} di buku ulasanmu", "srsProgress": "{i} / {n}", "srsShow": "Lihat arti", "srsGood": "Ingat ✓", "srsForgot": "Belum ✗", "srsNext": "Ulasan berikutnya: {n} hari lagi", "srsWrongNote": "Tidak apa-apa — kita ketemu lagi besok.", "srsDoneTitle": "Ulasan selesai!", "srsDoneBody": "{n} kartu diulas hari ini.", "srsClose": "Selesai", "srsMore": "Ulas lagi", "srsLimit": "Hari ini kamu sudah mengulas {n} kartu — Pro jadi tanpa batas.", "srsAdd": "＋ Ulasan", "srsAdded": "✓ Ulasan", "srsAddAria": "Tambah ke Buku Ulasan", "srsToast": "Masuk Buku Ulasan — ulasan pertama 1 hari lagi.", "srsAlready": "Sudah ada di Buku Ulasan.", "srsStep": "Tahap {b}/4 · berikutnya {d} hari lagi", "srsFront": "Ingat kembali artinya", "proNoteSrs": "Buku Ulasan: sampai 10 ulasan sehari — Pro tanpa batas.", "proF9t": "Buku Ulasan (1 · 3 · 7 · 14 hari) — tanpa batas", "proF9s": "10 kartu ulasan sehari untuk dicoba · tanpa batas dengan Pro", "tqLaunch": "🌡️ Kuis Vibe Lab", "tqKicker": "🌡️ LAB NADA · KUIS SUHU", "tqTitle": "Suhu yang mana?", "tqSub": "Baca situasinya, pilih bahasa Vietnam yang tepat — kesalahan langsung masuk ke Buku Catatan Tinjauan Anda.", "tqQTemp": "Kalimat ini bersuhu apa?", "tqQPick": "Pilih kalimat Vietnam yang cocok dengan suhu ini", "tqSituation": "Situasi", "tqCorrect": "Benar!", "tqWrong": "Hampir — jawaban benar disorot.", "tqWhy": "👃 Poin nuansa", "tqCompare": "Ketiga suhu", "tqSaveSet": "⭐ Simpan set ini", "tqSavedSet": "✓ Tersimpan di Ulasan", "tqNext": "Berikutnya →", "tqSeeResult": "Lihat hasil", "tqDoneTitle": "Vibe Lab selesai!", "tqDoneScore": "{s} dari {n} benar", "tqDoneBest": "Terbaik hari ini: {n} / 5", "tqPractice": "Latihan 5 lagi (Pro)", "tqClose": "Selesai", "tqDaily": "Hari ini: {n} / 5 dijawab · Pro tanpa batas", "tqLimitTitle": "Kamu sudah menyelesaikan 5 soal hari ini", "tqLimitBody": "Pro membuka latihan tanpa batas di semua {vb} situasi.", "tqWrongAdded": "Ditambahkan ke Buku Ulasan.", "tqSayIn": "Bagaimana mengatakannya dalam {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Disimpan ke Buku Ulasan.", "proNoteToneQuiz": "Tone Lab: 5 soal sehari — Pro menambah latihan tanpa batas di {vb} set.", "proF10t": "Kuis Vibe Lab — tanpa batas", "proF10s": "5 soal sehari · {vb} situasi · tanpa batas dengan Pro", "micAria": "Cari dengan mikrofon", "micStopAria": "Hentikan mikrofon", "micHint": "🎙️ Bicara ke mikrofon", "micListening": "Mendengarkan… silakan bicara", "micUnsupported": "Browser ini tidak mendukung pencarian suara.", "micDenied": "Izin mikrofon ditolak.", "micError": "Kesalahan mikrofon — coba lagi.", "micNoSpeech": "Tidak terdengar — coba lagi.", "micResultToast": "Pencarian suara: “{q}”", "handsfreeBtn": "🎧 Dengar tanpa tangan", "handsfreeStop": "Hentikan mode bebas tangan", "handsfreeNow": "Sedang diputar · {i}/{n}", "handsfreeNextAria": "Berikutnya", "handsfreeCloseAria": "Tutup pemutar", "handsfreeDone": "Selesai mendengarkan! Hebat.", "handsfreeEmpty": "Tidak ada kalimat untuk diputar di daftar ini.", "handsfreeTrialToast": "3 kalimat percobaan selesai — Pro tanpa batas.", "proNoteMic": "🎙️ Pencarian suara dengan mikrofon khusus MalPop Pro — pengenalan suara 10 bahasa langsung menulis ke kotak pencarian.", "proNoteHandsfree": "🎧 Mendengar tanpa tangan tanpa batas di Pro — versi biasa mendengar 3 kalimat percobaan lalu muncul info Pro.", "klookTitle": "🎟️ Tiket perjalanan & tur · Klook", "klookSub": "Transfer bandara, tiket kereta & bus, tiket atraksi, wisata sehari, dan eSIM — pesan terlebih dahulu di Klook.", "klookBtn": "🎟️ Pesan di Klook ↗", "klookNote": "Tautan afiliasi: kami bisa mendapat komisi kecil tanpa biaya tambahan bagi Anda.", "vocLoading": "Memuat kata…", "tabBusiness": "💼 Bisnis ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Harfiah→Alami ({lt})", "tabConnectors": "🔗 Kata-kata Lem ({gw})", "bizTitle": "Bahasa Inggris bisnis — {bz} kalimat", "bizSub": "Email, rapat, jadwal, negosiasi, sapaan: 5 kategori × 28. 🔊 dengar, ⭐ simpan, 🔁 ulangi.", "bizTipTag": "Cara pakai", "proNoteBusiness": "Kalimat PRO ({bzP} dari {bz}) terbuka dengan MalPop Pro. {bzS} SAMPLE (4 per kategori) bisa langsung dilihat.", "humTitle": "Humor & makna tersembunyi — {hm}", "humSub": "Kata dan maksudnya bisa berbeda: penolakan halus, meremehkan, ironi, canda, idiom, dan subteks, plus tips membaca situasi.", "humSaid": "Mereka bilang", "humLiteral": "Arti harfiah", "humReal": "Maksud sebenarnya", "humNunchi": "Tips membaca situasi", "proNoteHumor": "Entri PRO ({hmP} dari {hm}) terbuka dengan MalPop Pro. {hmS} SAMPLE (5 per kategori) bisa langsung dilihat.", "litTitle": "Harfiah → alami — {lt} pasang", "litSub": "❌ Terjemahan harfiah, Konglish, gaya buku → ✅ bahasa Inggris alami, plus alasannya.", "litWrong": "Harfiah (terdengar aneh)", "litRight": "Bahasa Inggris alami", "litWhy": "Alasan", "litCount": "{n} pasang", "litCountOne": "1 pasang", "proNoteLiteral": "Pasangan PRO ({ltP} dari {lt}) terbuka dengan MalPop Pro. {ltS} SAMPLE (4 per kategori) bisa langsung dilihat.", "connTitle": "Kata-kata Lem — paket {gw}", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw} kata penghubung bahasa Vietnam dengan arti singkat untuk pemula dan satu contoh.", "connGuideTitle": "🔗 Apa itu kata-kata lem?", "connGuideBody": "Itu adalah kata-kata “perekat” yang menyatukan kalimat-kalimat. Pelajari satu saja dan pidato Anda terdengar jauh lebih alami.", "connEasy": "Arti mudah", "connExample": "Contoh", "gwCount": "{n} kata", "gwCountOne": "1 kata", "proNoteConnectors": "Kata lem PRO ({gwP} dari {gw}) dibuka dengan MalPop Pro. {gwS} CONTOH kata (3 per kategori) sedang dibuka saat ini.", "gsBusiness": "💼 Bisnis", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Bahasa Inggris alami", "gsConnectors": "🔗 Lem Kata", "srcBusiness": "Bisnis", "srcHumor": "Humor", "srcLiteral": "Bahasa Inggris alami", "srcConnectors": "Rekatkan kata-kata", "emg113": "Polisi (113)", "emg114": "Pemadam kebakaran (114)", "emg115": "Ambulans (115)"},
    "pt": {"wpText": "vi.malpop.com · v2.0", "langAria": "Idioma do aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar em todas as abas", "streakOne": "🔥 Sequência de 1 dia", "streakMany": "🔥 Sequência de {n} dias", "heroTitle": "Fale vietnamita de verdade,<br>um pop de cada vez.", "heroSub": "{pron} sons · {voc} vocabulário · {vb} vibe · {rz} rizz · {pat} padrões · {surv} sobrevivência · {rg} Hanói vs Saigon vs Da Nang · {tb} livro didático vs real · {gw} palavras de ligação · {all} no total", "phonTitle": "Fonética fácil", "phonSample": "estilo « sin CHOW »", "phonAria": "Fonética fácil", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Padrões ({pat})", "tabSurvival": "🧳 Sobrevivência ({surv})", "tabRegional": "🌍 Norte · Sul · Centro ({rg})", "tabTextbook": "📚 Livro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronúncia, 6 tons e vogais especiais — {pron} sons", "pronSub": "6 tons (ngang · huyền · sắc · hỏi · ngã · nặng) · ă â đ ê ô ơ ư · consoantes complicadas · sons finais · Sons Norte vs Sul — com 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "AFI", "pronSay": "Diga assim", "pronTip": "Como fazer o som", "pronEx": "Frases de exemplo", "pronPick": "Toque num bloco de som para ouvir.", "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.", "pronG": "Grupo de sons", "vocTitle": "Vocab — {voc} palavras essenciais", "vocSub": "45 categorias — {voc} palavras essenciais, de 500 palavras básicas a 35 pacotes temáticos. Toque em 🔊 para ouvir a palavra e o exemplo em 1.0x ou 0.8x. ⭐ guarda para depois.", "vocSearch": "Pesquise vietnamita ou seu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Salvas · {n}", "vocCount": "{n} palavras", "vocCountOne": "1 palavra", "vocExLabel": "EXEMPLO", "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.", "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.", "vocEmptyCat": "Ainda não há palavras nesta categoria.", "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir", "sample": "SAMPLE", "pro": "PRO", "tipTag": "DICA", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Ouvir 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloqueie com MalPop Pro", "survSavedOn": "Salvo na sua lista ⭐", "survSavedOff": "Removido dos salvos", "survMore": "Ver mais · {n} restantes", "starAria": "Salvar", "starAriaOn": "Remover dos salvos", "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.", "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de temperatura", "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.", "vibeSegAria": "Seção Vibe", "vibeSegSlider": "🌡️ Controle · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Elogios doces e sedutores — toque para abrir", "rizzCtaAria": "Abrir frases de Rizz", "vibeCount": "{n} situações", "vibeCountOne": "1 situação", "vibeEmpty": "Ainda não há situações nesta categoria.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relaxado", "vibeLvPoliteSub": "educado · dia a dia", "vibeLvFormalSub": "formal · negócios", "vibeSliderAria": "Temperatura: casual, educado ou formal", "rizzTitle": "💘 Elogios e aberturas — {rz} frases", "rizzSub": "Elogios saudáveis e aberturas em 3 vibrações: fofo · suave · elegante. Cada cartão informa quando usá-lo.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Salvas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "QUANDO USAR", "rizzEmpty": "Ainda não há frases nesta vibe.", "vibeLabBtn": "🌡️ Quiz do Vibe Lab", "patTitle": "Padrões essenciais — {pat} fórmulas", "patSub": "16 níveis — iniciante, viagem, cortesia, perguntas, opinião, histórias, social, trabalho, emoções, compras, saúde, telefone, comparações, condições, conselhos, sequência ({pat} fórmulas). Troque os espaços e fale — cada padrão traz dois exemplos.", "patPillAll": "Todos · {n}", "patSearch": "Busque padrões ou exemplos…", "patCount": "{n} padrões", "patCountOne": "1 padrão", "patSlotTag": "LACUNA", "patNuanceTag": "NUANCE", "patAllDesc": "Todos os três níveis em uma lista – filtre por nível ou pesquise em vietnamita ou no seu idioma.", "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.", "survTitle": "Sobrevivência em viagem — {surv} frases", "survSub": "51 situações reais — aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, trem, metrô, direções, farmácia, polícia, banco, telefone, ar livre, passeios, recados, roupas, médico, trabalho, escola, clima, tempo, cultura, esportes, vida noturna, correios, aluguel, salão, barcos, templos, delivery, acidentes, documentos, casamentos, clientes, entrevistas, academia, cinema, mercados, vizinhos, motos, festivais, reclamações, animais e mais. Toque em 🔊 para ouvir, 🐢 para lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Salvas · {n}", "survSearch": "Pesquise vietnamita ou seu idioma…", "survClear": "Limpar busca", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.", "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.", "survEmptyCat": "Ainda não há frases nesta categoria.", "dialTitle": "Hanói (Norte) vs Saigon (Sul) · Da Nang (Central) — {rg} comparações", "dialSub": "Vietnamita padrão versus dialetos do Norte · Sul · Central. Mesmo significado, palavras diferentes – e sons.", "dialAll": "Todas · {n}", "dialMeaning": "O que significa", "dialEmpty": "Ainda não há comparações nesta região.", "dialUs": "Vietnamita padrão", "textbookTitle": "Livro didático vs vietnamita real - {tb} cartões", "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.", "textbookTextbook": "Livro", "textbookReal": "Vida real", "quizTitle": "Quiz de sobrevivência · 5 níveis", "quizSub": "Cinco níveis, 8 perguntas cada: vocabulário → café e compras → viagens e hotéis → Norte vs Sul vs Central → livro didático vs real. Feedback instantâneo e um cartão de resultados compartilhável.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulário", "quizLv2Name": "Café e compras", "quizLv3Name": "Viagem e hotéis", "quizLv4Name": "Norte vs Sul vs Central", "quizLv5Name": "Livro vs Real", "quizLv1Desc": "8 perguntas · o que esta palavra significa?", "quizLv2Desc": "8 perguntas · pedir, pagar e comprar", "quizLv3Desc": "8 perguntas · aeroportos, hotéis e passeios Grab", "quizLv4Desc": "8 perguntas · o que diria um falante de Hanói ou Saigonês?", "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?", "quizStart": "Começar", "quizBest": "Melhor {s}/{n}", "quizNoBest": "Ainda não jogou", "quizBack": "Voltar aos níveis", "quizQof": "{i} / {n}", "quizScore": "Pontos {s}", "quizPromptMeaning": "O que significa?", "quizPromptPhrase": "Qual frase você usa aqui?", "quizPromptWord": "Qual palavra significa “{m}”?", "quizPromptRegional": "Como alguém de {r} diria isso?", "quizPromptTextbook": "O que um nativo diria de verdade?", "quizCorrect": "Certo! 🎉", "quizWrong": "Quase — a resposta certa está destacada.", "quizNext": "Próxima →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "Nível concluído!", "quizResultScore": "{s} / {n} certas", "quizResultPerfect": "Perfeito! Você fala como um local.", "quizResultGreat": "Ótimo – seu vietnamita está realmente crescendo.", "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.", "quizResultTry": "Bom começo — explore a aba e volte mais forte.", "quizShare": "Compartilhar resultado", "quizShareCopied": "Copiado para a área de transferência!", "quizPlayAgain": "Jogar de novo", "quizNextLevel": "Próximo nível →", "quizAllLevels": "← Todos os níveis", "quizShareTitle": "MalPop Vietnamese — Quiz de Sobrevivência", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Pontuação perfeita", "quizRankGreat": "Quase perfeito", "quizRankGood": "Pronto para viajar", "quizRankLow": "Explorador iniciante", "proTitle": "MalPop Pro", "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.", "priceMonthly": "Mensal", "priceMonthlySub": "Cancele quando quiser", "priceYearly": "Anual", "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês", "saveBadge": "ECONOMIZE 40%", "priceLifetime": "Vitalício de lançamento", "priceLifetimeSub": "Preço de lançamento · para sempre", "perMo": "/mês", "perYr": "/ano", "once": "uma vez", "proCta": "A Pro abre no lançamento no Google Play", "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.", "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.", "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho", "qaLock": "Prévia QA: bloquear de novo", "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.", "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.", "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.", "close": "Fechar", "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.", "footPrivacy": "Política de Privacidade", "footContact": "Contato", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Vietnamese v2.0", "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.", "ttsNoVoice": "🔈 Ainda não há voz para este idioma neste dispositivo — usando a voz padrão. Você pode adicionar vozes nas configurações do dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x", "loopStopAria": "Parar repetição", "gsearchTitle": "🔍 Buscar tudo", "gsearchPh": "Pesquise vietnamita ou seu idioma…", "gsearchHint": "{n} resultados em todas as abas", "gsearchEmpty": "Sem resultados — tente outra palavra.", "gsTotal": "🔎 {n} itens pesquisáveis em todas as abas", "gsearchStart": "Digite uma palavra em vietnamita ou no seu idioma para pesquisar todas as guias de uma vez.", "gsearchGo": "Abrir aba", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Padrões", "gsSurvival": "🧳 Sobrevivência", "gsRegional": "🌍 Norte · Sul · Centro", "gsTextbook": "📚 Livro vs Real", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Sobrevivência", "srcPatterns": "Padrões", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Norte · Sul · Central", "srcTextbook": "Livro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.", "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.", "proNoteRizz": "Linhas PRO Rizz ({rzP} de {rz}) abertas com MalPop Pro. As linhas {rzS} SAMPLE (2 por grupo) estão abertas agora.", "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.", "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 5–6 por categoria — estão abertas agora.", "proNoteRegional": "Cartões regionais PRO ({rgP} de {rg}) são desbloqueados com MalPop Pro. Os cartões {rgS} SAMPLE — 6 em cada região — já estão abertos.", "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.", "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO", "proF8s": "Itens SAMPLE estão abertos agora", "emgTitle": "Números de emergência — toque para ligar", "emg911": "EUA · Polícia · Bombeiros · Ambulância", "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)", "emg112": "Europa e Reino Unido · Emergência", "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.", "ewTitle": "Papel de parede de emergência de viagem 9:16", "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.", "ewPeanut": "Sem amendoim", "ewPork": "Sem carne de porco", "ewShellfish": "Sem frutos do mar", "ewMild": "Pouco apimentado", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel ou endereço (opcional)", "ewGen": "Criar papel de parede · salvar PNG", "ewPreviewAlt": "Prévia do papel de parede de emergência", "ewSavedToast": "Papel de parede de emergência PNG salvo.", "ewDownload": "Salvar PNG", "ewShare": "Compartilhar", "ewShareTitle": "Compartilhar papel de parede de emergência de viagem", "pronCount": "{n} sons", "pronCountOne": "1 som", "questAria": "Curso diário de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoje", "questProgress": "{n} / 3 feitos", "questListen": "Ouvir 3×", "questSave": "Salvar ou revisar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.", "questStreak": "🔥 Sequência de {n} dias", "questStreakZero": "🔥 Comece hoje", "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia", "questWeekAria": "Calendário de chamas desta semana", "questDays": "S,T,Q,Q,S,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Revisão", "questSrsDue": "Revisão de hoje: {n}", "questNoDue": "Nada para revisar", "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS", "srsTitle": "Vamos nos ver de novo", "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.", "srsEmptyTitle": "Nada para revisar ainda", "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.", "srsDue": "Revisão de hoje: {n}", "srsTotal": "{n} no seu caderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lembrei ✓", "srsForgot": "Ainda não ✗", "srsNext": "Próxima revisão: em {n} dia(s)", "srsWrongNote": "Sem problema — nos vemos de novo amanhã.", "srsDoneTitle": "Revisão concluída!", "srsDoneBody": "{n} cards revisados hoje.", "srsClose": "Concluir", "srsMore": "Revisar mais", "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.", "srsAdd": "＋ Revisão", "srsAdded": "✓ Revisão", "srsAddAria": "Adicionar ao caderno de revisão", "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.", "srsAlready": "Este card já está no caderno de revisão.", "srsStep": "Etapa {b}/4 · próxima em {d} dias", "srsFront": "Lembre o significado", "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.", "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado", "proF9s": "10 revisões por dia para testar · ilimitado com Pro", "tqLaunch": "🌡️ Quiz do Vibe Lab", "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA", "tqTitle": "Qual é a temperatura?", "tqSub": "Leia a situação, escolha o vietnamita certo - os erros vão direto para o seu Caderno de Revisão.", "tqQTemp": "Qual é a temperatura desta frase?", "tqQPick": "Escolha a frase vietnamita que combina com esta temperatura", "tqSituation": "Situação", "tqCorrect": "Certo!", "tqWrong": "Quase — a resposta certa está destacada.", "tqWhy": "👃 Ponto de nuance", "tqCompare": "As 3 temperaturas", "tqSaveSet": "⭐ Salvar este conjunto", "tqSavedSet": "✓ Salvo na Revisão", "tqNext": "Próxima →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "Vibe Lab concluído!", "tqDoneScore": "{s} de {n} certas", "tqDoneBest": "Melhor de hoje: {n} / 5", "tqPractice": "Praticar mais 5 (Pro)", "tqClose": "Concluir", "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Você terminou as 5 perguntas de hoje", "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.", "tqWrongAdded": "Adicionado ao seu caderno de revisão.", "tqSayIn": "Como dizer em {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Salvo no caderno de revisão.", "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.", "proF10t": "Quiz do Vibe Lab — prática ilimitada", "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro", "micAria": "Buscar com microfone", "micStopAria": "Parar microfone", "micHint": "🎙️ Fale no microfone", "micListening": "Ouvindo… fale agora", "micUnsupported": "Este navegador não suporta busca por voz.", "micDenied": "A permissão do microfone foi negada.", "micError": "Erro no microfone — tente de novo.", "micNoSpeech": "Não ouvi direito — tente de novo.", "micResultToast": "Busca por voz: “{q}”", "handsfreeBtn": "🎧 Escuta mãos livres", "handsfreeStop": "Parar mãos livres", "handsfreeNow": "Tocando · {i}/{n}", "handsfreeNextAria": "Próximo", "handsfreeCloseAria": "Fechar player", "handsfreeDone": "Fim da escuta! Muito bem.", "handsfreeEmpty": "Não há frases para ouvir nesta lista.", "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.", "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.", "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.", "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook", "klookSub": "Traslados de aeroporto, passagens de trem e ônibus, ingressos para atrações, passeios diurnos e eSIM – reserve com antecedência no Klook.", "klookBtn": "🎟️ Reserve no Klook ↗", "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.", "vocLoading": "Carregando palavras…", "tabBusiness": "💼 Negócios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Colar palavras ({gw})", "bizTitle": "Inglês de negócios — {bz} frases", "bizSub": "E-mail, reuniões, agenda, negociação e tratamento: 5 categorias × 28. 🔊 ouvir, ⭐ salvar, 🔁 revisar.", "bizTipTag": "Como usar", "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.", "humTitle": "Humor e entrelinhas — {hm}", "humSub": "O que se diz e o que se quer dizer: não suave, atenuação, ironia, brincadeira, expressões e entrelinhas, com dica de leitura.", "humSaid": "Eles dizem", "humLiteral": "Sentido literal", "humReal": "Sentido real", "humNunchi": "Dica para entender", "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Tradução literal, Konglish, estilo livro → ✅ inglês natural, com o motivo em uma linha.", "litWrong": "Literal (soa estranho)", "litRight": "Inglês natural", "litWhy": "Por quê", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.", "connTitle": "Palavras de cola - pacote {gw}", "connSub": "nhé · nha · ạ · ơi · quá · lắm · luôn · đấy · nhé ↔ nha… {gw} palavras de ligação em vietnamita com explicação de uma linha e um exemplo.", "connGuideTitle": "🔗 O que são palavras-cola?", "connGuideBody": "São as palavras «cola» que unem as frases. Aprenda apenas um e sua fala soará muito mais natural.", "connEasy": "Em palavras simples", "connExample": "Exemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Palavras cola PRO ({gwP} de {gw}) abertas com MalPop Pro. As palavras {gwS} AMOSTRA (3 por categoria) estão abertas agora.", "gsBusiness": "💼 Negócios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Inglês natural", "gsConnectors": "🔗 Colar palavras", "srcBusiness": "Negócios", "srcHumor": "Humor", "srcLiteral": "Inglês natural", "srcConnectors": "Cole palavras", "emg113": "Polícia (113)", "emg114": "Bombeiros (114)", "emg115": "Ambulância (115)"}
  };


  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_vi_lang_v1', phon: 'malpop_vi_phon_v1', pro: 'malpop_vi_pro_v1',
    streak: 'malpop_vi_streak_v1', saved: 'malpop_vi_saved_v1', quiz: 'malpop_vi_quiz_v1',
    quest: 'malpop_vi_quest_v2', srs: 'malpop_vi_srs_v1', tq: 'malpop_vi_vibelab_v1',
    vocSaved: 'malpop_vi_vocab_saved_v1', vibeSaved: 'malpop_vi_vibe_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'th', 'fr', 'de', 'id', 'pt'];
  var state = {
    lang: 'en', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }

  /* ═══════════════ Data access ═══════════════ */
  var packRev = 0;   /* bumped every time a lazy data-*.js pack arrives — invalidates the merged caches below */
  function pronData() { return window.MALPOP_VI_PRON || { groups: [], items: [] }; }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var survMerged = null, survRev = -1;
  function survival() {
    var base = window.MALPOP_VI_SURVIVAL || { categories: [], items: [] };
    var packs = window.MALPOP_VI_SURVIVAL_PACKS;
    if (!packs || !packs.length) return base;
    if (!survMerged || survRev !== packRev) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      survMerged = { version: 2, packId: 'survival-4000', categories: cats, items: items };
      survRev = packRev;
    }
    return survMerged;
  }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null, regRev = -1;
  function regionalData() {
    var base = window.MALPOP_VI_REGIONAL || { regions: [], items: [] };
    var packs = window.MALPOP_VI_REGIONAL_PACKS;
    if (!packs || !packs.length) return base;
    if (!regMerged || regRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      regMerged = { version: 2, packId: 'regional-400', total: items.length, regions: base.regions, items: items };
      regRev = packRev;
    }
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return 'vi-VN'; }

  var tbMerged = null, tbRev = -1;
  function textbookData() {
    var base = window.MALPOP_VI_TEXTBOOK || { items: [] };
    var packs = window.MALPOP_VI_TEXTBOOK_PACKS;
    if (!packs || !packs.length) return base;
    if (!tbMerged || tbRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      tbMerged = { version: 2, packId: 'textbook-155', total: items.length, items: items };
      tbRev = packRev;
    }
    return tbMerged;
  }

  var vocMerged = null, vocRev = -1;
  function vocabData() {
    var base = window.MALPOP_VI_VOCAB || { categories: [], items: [] };
    var packs = window.MALPOP_VI_VOCAB_PACKS;
    if (!packs || !packs.length) return base;
    if (!vocMerged || vocRev !== packRev) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      vocMerged = { version: 2, packId: 'vocab-7000', categories: cats, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      vocRev = packRev;
    }
    return vocMerged;
  }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy packs — data-vocab.js ships the base 500 words; +4,500 arrive with data-vocab-ext.js (15 themed categories × 300), +1,000 with data-vocab-ext2.js (10 new categories × 100) and +1,000 with data-vocab-ext3.js (10 new categories × 100 → 7,000). */
  var VOC_CHUNKS = ['data-vocab-ext.js?v=200'];
  function vocabReady() {
    var V = window.MALPOP_VI_VOCAB;
    if (!V) return true;
    return !!(window.MALPOP_VI_VOCAB_PACKS && window.MALPOP_VI_VOCAB_PACKS.length);
  }
  function loadVocabChunks(cb) { ensureData('voc', cb); }

  var vibeMerged = null, vibeRev = -1;
  function vibeData() {
    var base = window.MALPOP_VI_VIBE || { categories: [], items: [] };
    var packs = window.MALPOP_VI_VIBE_PACKS;
    if (!packs || !packs.length) return base;
    if (!vibeMerged || vibeRev !== packRev) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      vibeMerged = { version: 2, packId: 'vibe-100', categories: cats, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      vibeRev = packRev;
    }
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var rizzMerged = null, rizzRev = -1;
  function rizzData() {
    var base = window.MALPOP_VI_RIZZ || { groups: [], items: [] };
    var packs = window.MALPOP_VI_RIZZ_PACKS;
    if (!packs || !packs.length) return base;
    if (!rizzMerged || rizzRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      rizzMerged = { version: 2, groups: base.groups, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      rizzRev = packRev;
    }
    return rizzMerged;
  }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null, patRev = -1;
  function patternsData() {
    var base = window.MALPOP_VI_PATTERNS || { levels: [], items: [] };
    var packs = window.MALPOP_VI_PATTERNS_PACKS;
    if (!packs || !packs.length) return base;
    if (!patMerged || patRev !== packRev) {
      var levels = base.levels.slice(), items = base.items.slice();
      packs.forEach(function (pk) { levels = levels.concat(pk.levels || []); items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      patMerged = { version: 2, packId: 'patterns-4000', levels: levels, counts: { total: items.length, sample: sN, pro: items.length - sN }, items: items };
      patRev = packRev;
    }
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_VI_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_VI_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_VI_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var connMerged = null, connRev = -1;
  function connectorsData() {
    var base = window.MALPOP_VI_CONNECTORS || { categories: [], items: [] };
    var packs = window.MALPOP_VI_CONNECTORS_PACKS;
    if (!packs || !packs.length) return base;
    if (!connMerged || connRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      connMerged = { version: 2, packId: 'glue-200', categories: base.categories, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      connRev = packRev;
    }
    return connMerged;
  }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }

  var LAZY = {
    /* v2.0 — 13 lazy extension files (never on initial load): 16,000 searchable items in total */
    con: { srcs: ['data-connectors-100.js?v=200', 'data-connectors-ext.js?v=200'], test: function () { return !!(window.MALPOP_VI_CONNECTORS && window.MALPOP_VI_CONNECTORS.items && window.MALPOP_VI_CONNECTORS_PACKS); } },
    voc: { srcs: ['data-vocab-ext.js?v=200', 'data-vocab-ext2.js?v=13000', 'data-vocab-ext3.js?v=16000'], test: function () { return !!(window.MALPOP_VI_VOCAB_PACKS && window.MALPOP_VI_VOCAB_PACKS.length); } },
    vb: { srcs: ['data-vibe-ext.js?v=200'], test: function () { return !!(window.MALPOP_VI_VIBE_PACKS && window.MALPOP_VI_VIBE_PACKS.length); } },
    rz: { srcs: ['data-rizz-ext.js?v=rizz100'], test: function () { return !!(window.MALPOP_VI_RIZZ_PACKS && window.MALPOP_VI_RIZZ_PACKS.length); } },
    pat: { srcs: ['data-patterns-ext.js?v=201', 'data-patterns-ext2.js?v=16000'], test: function () { return !!(window.MALPOP_VI_PATTERNS_PACKS && window.MALPOP_VI_PATTERNS_PACKS.length); } },
    surv: { srcs: ['data-survival-ext.js?v=200', 'data-survival-ext2.js?v=13000', 'data-survival-ext3.js?v=16000'], test: function () { return !!(window.MALPOP_VI_SURVIVAL_PACKS && window.MALPOP_VI_SURVIVAL_PACKS.length); } },
    rg: { srcs: ['data-regional-ext.js?v=200'], test: function () { return !!(window.MALPOP_VI_REGIONAL_PACKS && window.MALPOP_VI_REGIONAL_PACKS.length); } },
    tb: { srcs: ['data-textbook-ext.js?v=200'], test: function () { return !!(window.MALPOP_VI_TEXTBOOK_PACKS && window.MALPOP_VI_TEXTBOOK_PACKS.length); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var srcs = (LAZY[key].srcs || [LAZY[key].src]).slice(), i = 0;
    function fin() {
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; vocMerged = null; survMerged = null; tbMerged = null; rizzMerged = null; connMerged = null;
      packRev++;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    function next() {
      if (i >= srcs.length) { fin(); return; }
      var sc = document.createElement('script');
      sc.src = srcs[i++]; sc.async = true;
      sc.onload = next;
      sc.onerror = function () { lazyState[key] = 0; console.error('MalPop Vietnamese: ' + sc.src + ' failed to load'); };
      document.body.appendChild(sc);
    }
    next();
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if (key === 'con' && state.tab === 'connectors') renderConnectors();
    if (key === 'voc' && state.tab === 'vocab') renderVocab();
    if ((key === 'vb' || key === 'rz') && state.tab === 'vibe') renderVibe();
    if (key === 'pat' && state.tab === 'patterns') renderPatterns();
    if (key === 'surv' && state.tab === 'survival') renderSurv();
    if (key === 'rg' && state.tab === 'regional') renderRegional();
    if (key === 'tb' && state.tab === 'textbook') renderTextbook();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var lv = { beginner: 0, travel: 0, polite: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pLv = { beginner: lv.beginner, travel: lv.travel, polite: lv.polite };
    var pat = pt.length || ((window.MALPOP_VI_PATTERNS && window.MALPOP_VI_PATTERNS.counts && window.MALPOP_VI_PATTERNS.counts.total) || 0);
    var patS = pt.length ? tierCount(pt) : 30;
    var patP = pt.length ? pat - patS : 270;
    var bz = (window.MALPOP_VI_BUSINESS && window.MALPOP_VI_BUSINESS.counts) || { total: 0, sample: 0, pro: 0 };
    var hm = (window.MALPOP_VI_HUMOR && window.MALPOP_VI_HUMOR.counts) || { total: 0, sample: 0, pro: 0 };
    var lt = (window.MALPOP_VI_LITERAL && window.MALPOP_VI_LITERAL.counts) || { total: 0, sample: 0, pro: 0 };
    var gwItems = connectorsData().items;
    var gw = gwItems.length ? { total: gwItems.length, sample: tierCount(gwItems), pro: gwItems.length - tierCount(gwItems) } : { total: 200, sample: 20, pro: 180 };
    var vocTotal = (vocabData().counts && vocabData().counts.total) || v.length;
    var allTotal = pr.length + vocTotal + vb.length + rz.length + pt.length + sv.length + rg.length + tb.length + gw.total;
    var res = {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0,
      surv: sv.length, survS: tierCount(sv), survP: sv.length - tierCount(sv),
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: (vocabData().counts && vocabData().counts.total) || v.length,
      vocS: (vocabData().counts && vocabData().counts.sample) || tierCount(v),
      vocP: (vocabData().counts && vocabData().counts.pro) || (v.length - tierCount(v)),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro,
      all: allTotal
    };
    /* v2.0 — labels show the full 16,000-item pack even before the lazy extension files arrive */
    for (var fk in FINAL_COUNTS) if (res[fk] != null && res[fk] < FINAL_COUNTS[fk]) res[fk] = FINAL_COUNTS[fk];
    return res;
  }
  var FINAL_COUNTS = { voc: 7000, vocS: 225, vocP: 6775, vb: 100, vbS: 20, vbP: 80, rz: 100, rzS: 6, rzP: 94, pat: 4000, patS: 160, patP: 3840, surv: 4000, survS: 264, survP: 3736, rg: 400, rgS: 33, rgP: 367, tb: 155, tbS: 12, tbP: 143, gw: 200, gwS: 20, gwP: 180, all: 16000 };
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP|all)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ 🔊 Native sample MP3 — MP3-first playback + speechSynthesis fallback (2026-12-30 · 394 clips)
     194 first-exposure clips (Sounds 6 tones · Vocab 45 cats word+example · Survival 41 situations ×1 · Patterns 12 levels ×1 ex1 · Vibe · Rizz · Regional · Textbook · Glue Words)
     + 200 core clips (2026-12-30): Survival 51 situations (sv-airport-02..03 … sv-pet-01..02: +100 · every situation now 2–3 clips) ·
     Patterns 16 levels #01–#04 (pt-b/t/p + qu/op/st/so/wo/em/sh/he/ph + cmp/cond/adv/seq · 60 patterns / 100 examples · +100) · Kore · 24 kHz mono 48 kbps −16 LUFS ═══════════════ */
  var SAMPLE_AUDIO_MAP = {
    "ngang": "audio/sample/snd-tones-01-head.mp3",
    "Ma ơi, con sợ quá!": "audio/sample/snd-tones-01-ex1.mp3",
    "huyền": "audio/sample/snd-tones-02-head.mp3",
    "Tôi đói mà không có tiền.": "audio/sample/snd-tones-02-ex1.mp3",
    "sắc": "audio/sample/snd-tones-03-head.mp3",
    "Má tôi nấu ăn rất ngon.": "audio/sample/snd-tones-03-ex1.mp3",
    "hỏi": "audio/sample/snd-tones-04-head.mp3",
    "Ngôi mả nằm sau nhà.": "audio/sample/snd-tones-04-ex1.mp3",
    "ngã": "audio/sample/snd-tones-05-head.mp3",
    "Con mã đẹp quá!": "audio/sample/snd-tones-05-ex1.mp3",
    "nặng": "audio/sample/snd-tones-06-head.mp3",
    "Ruộng mạ xanh mướt.": "audio/sample/snd-tones-06-ex1.mp3",
    "xin chào": "audio/sample/voc-greet-01.mp3",
    "Xin chào, tôi đến từ Hàn Quốc.": "audio/sample/voc-greet-01-ex.mp3",
    "bây giờ": "audio/sample/voc-time-01.mp3",
    "Bây giờ là mấy giờ?": "audio/sample/voc-time-01-ex.mp3",
    "phở": "audio/sample/voc-food-01.mp3",
    "Sáng nay mình ăn một bát phở bò.": "audio/sample/voc-food-01-ex.mp3",
    "sân bay": "audio/sample/voc-travel-01.mp3",
    "Sân bay Nội Bài cách trung tâm Hà Nội ba mươi cây số.": "audio/sample/voc-travel-01-ex.mp3",
    "công việc": "audio/sample/voc-work-01.mp3",
    "Công việc hôm nay bận quá.": "audio/sample/voc-work-01-ex.mp3",
    "điện thoại thông minh": "audio/sample/voc-tech-01.mp3",
    "Chiếc điện thoại thông minh này chụp ảnh rất đẹp.": "audio/sample/voc-tech-01-ex.mp3",
    "vui": "audio/sample/voc-feel-01.mp3",
    "Hôm nay mình rất vui.": "audio/sample/voc-feel-01-ex.mp3",
    "nhà": "audio/sample/voc-home-01.mp3",
    "Nhà mình ở gần công viên.": "audio/sample/voc-home-01-ex.mp3",
    "đầu": "audio/sample/voc-body-01.mp3",
    "Đầu mình hơi nhức rồi.": "audio/sample/voc-body-01-ex.mp3",
    "đi": "audio/sample/voc-verb-01.mp3",
    "Chiều nay mình đi Hà Nội.": "audio/sample/voc-verb-01-ex.mp3",
    "áo sơ mi": "audio/sample/voc-clothes-001.mp3",
    "Tôi mặc áo sơ mi trắng đi làm mỗi thứ Hai.": "audio/sample/voc-clothes-001-ex.mp3",
    "cửa hàng": "audio/sample/voc-shop-001.mp3",
    "Cửa hàng này mở cửa đến mười giờ đêm.": "audio/sample/voc-shop-001-ex.mp3",
    "tiền": "audio/sample/voc-money-001.mp3",
    "Tôi để tiền trong ví cho an toàn.": "audio/sample/voc-money-001-ex.mp3",
    "thời tiết": "audio/sample/voc-nature-001.mp3",
    "Thời tiết hôm nay dễ chịu ghê.": "audio/sample/voc-nature-001-ex.mp3",
    "thể thao": "audio/sample/voc-sport-001.mp3",
    "Tôi thích xem các môn thể thao vào cuối tuần.": "audio/sample/voc-sport-001-ex.mp3",
    "nghệ thuật": "audio/sample/voc-arts-001.mp3",
    "Nghệ thuật giúp đời sống tinh thần phong phú.": "audio/sample/voc-arts-001-ex.mp3",
    "học sinh": "audio/sample/voc-school-001.mp3",
    "Học sinh đến trường lúc bảy giờ.": "audio/sample/voc-school-001-ex.mp3",
    "xe máy": "audio/sample/voc-car-001.mp3",
    "Xe máy là phương tiện phổ biến ở Việt Nam.": "audio/sample/voc-car-001-ex.mp3",
    "thành phố": "audio/sample/voc-city-001.mp3",
    "Thành phố này về đêm rất nhộn nhịp.": "audio/sample/voc-city-001-ex.mp3",
    "động vật": "audio/sample/voc-animals-001.mp3",
    "Trong vườn thú có nhiều loại động vật.": "audio/sample/voc-animals-001-ex.mp3",
    "nhà bếp": "audio/sample/voc-kitchen-001.mp3",
    "Nhà bếp nhỏ nhưng đầy đủ dụng cụ.": "audio/sample/voc-kitchen-001-ex.mp3",
    "to": "audio/sample/voc-adj-001.mp3",
    "Căn nhà này khá to so với khu phố.": "audio/sample/voc-adj-001-ex.mp3",
    "cười": "audio/sample/voc-verb2-001.mp3",
    "Cả lớp cười vang khi thầy kể chuyện vui.": "audio/sample/voc-verb2-001-ex.mp3",
    "gia đình": "audio/sample/voc-social-001.mp3",
    "Gia đình tôi có bốn thành viên.": "audio/sample/voc-social-001-ex.mp3",
    "thói quen": "audio/sample/voc-routine-001.mp3",
    "Đọc sách trước khi ngủ là thói quen của tôi.": "audio/sample/voc-routine-001-ex.mp3",
    "triệu chứng": "audio/sample/voc-health-001.mp3",
    "Triệu chứng đầu tiên là ho và mệt mỏi.": "audio/sample/voc-health-001-ex.mp3",
    "luật sư": "audio/sample/voc-law-001.mp3",
    "Luật sư của tôi đọc kỹ hợp đồng trước khi tôi ký.": "audio/sample/voc-law-001-ex.mp3",
    "lúa nếp": "audio/sample/voc-farm-001.mp3",
    "Mẹ nấu xôi bằng lúa nếp vừa gặt.": "audio/sample/voc-farm-001-ex.mp3",
    "tua-vít": "audio/sample/voc-tools-001.mp3",
    "Tôi mượn tua-vít để tháo nắp ổ điện.": "audio/sample/voc-tools-001-ex.mp3",
    "trẻ sơ sinh": "audio/sample/voc-kids-001.mp3",
    "Bệnh viện chăm sóc trẻ sơ sinh trong lồng kính.": "audio/sample/voc-kids-001-ex.mp3",
    "nhà báo": "audio/sample/voc-media-001.mp3",
    "Nhà báo viết bài về ô nhiễm sông.": "audio/sample/voc-media-001-ex.mp3",
    "lễ cưới": "audio/sample/voc-wedding-001.mp3",
    "Lễ cưới bắt đầu lúc chín giờ sáng.": "audio/sample/voc-wedding-001-ex.mp3",
    "chùa chiền": "audio/sample/voc-temple-001.mp3",
    "Chùa chiền mọc lên khắp vùng quê.": "audio/sample/voc-temple-001-ex.mp3",
    "lung linh": "audio/sample/voc-onoma-001.mp3",
    "Đèn lồng lung linh trong đêm hội.": "audio/sample/voc-onoma-001-ex.mp3",
    "cái": "audio/sample/voc-counting-001.mp3",
    "Tôi mua hai cái ghế nhựa cho ban công.": "audio/sample/voc-counting-001-ex.mp3",
    "Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?": "audio/sample/sv-airport-01.mp3",
    "Tôi đến Việt Nam để du lịch.": "audio/sample/sv-immigration-01.mp3",
    "Tôi có đặt phòng trước ạ.": "audio/sample/sv-hotel-01.mp3",
    "Cho mình xem thực đơn với.": "audio/sample/sv-restaurant-01.mp3",
    "Tôi muốn đặt một chiếc Grab về khách sạn.": "audio/sample/sv-transport-01.mp3",
    "Cho mình một ly cà phê sữa đá.": "audio/sample/sv-cafe-01.mp3",
    "Cái này bao nhiêu tiền ạ?": "audio/sample/sv-shopping-01.mp3",
    "Tôi cần gặp bác sĩ.": "audio/sample/sv-hospital-01.mp3",
    "Giúp tôi với!": "audio/sample/sv-emergency-01.mp3",
    "Cho tôi mua một vé tàu đi Huế.": "audio/sample/sv-train-01.mp3",
    "Tàu điện ngầm gần nhất ở đâu ạ?": "audio/sample/sv-metro-01.mp3",
    "Xin lỗi, đường ra chợ đi hướng nào ạ?": "audio/sample/sv-direction-01.mp3",
    "Nhà thuốc này có mở buổi tối không?": "audio/sample/sv-pharmacy-01.mp3",
    "Tôi muốn trình báo mất túi xách.": "audio/sample/sv-police-01.mp3",
    "Chi nhánh ngân hàng gần nhất ở đâu?": "audio/sample/sv-bank-01.mp3",
    "Tôi muốn mua sim điện thoại du lịch.": "audio/sample/sv-phone-01.mp3",
    "Chỗ cắm trại gần đây ở đâu ạ?": "audio/sample/sv-outdoor-01.mp3",
    "Tôi muốn mua vé vào bảo tàng.": "audio/sample/sv-sights-01.mp3",
    "Tiệm giặt ủi gần nhất ở đâu?": "audio/sample/sv-errands-01.mp3",
    "Cái áo này có size lớn hơn không?": "audio/sample/sv-clothes-01.mp3",
    "Tôi muốn đặt lịch khám bác sĩ.": "audio/sample/sv-doctor-01.mp3",
    "Tôi muốn xin thêm khăn tắm.": "audio/sample/sv-hotelstay-01.mp3",
    "Tôi muốn thuê ô tô tự lái.": "audio/sample/sv-cardrive-01.mp3",
    "Tôi cần xuất trình hộ chiếu ở đâu?": "audio/sample/sv-security-01.mp3",
    "Bạn đến từ đâu?": "audio/sample/sv-friends-01.mp3",
    "Tôi muốn đặt lịch họp vào sáng mai.": "audio/sample/sv-work-01.mp3",
    "Tôi muốn đăng ký nhập học cho con.": "audio/sample/sv-school-01.mp3",
    "Hôm nay trời có mưa không?": "audio/sample/sv-weather-01.mp3",
    "Bây giờ là mấy giờ rồi?": "audio/sample/sv-time-01.mp3",
    "Tôi muốn mua vé xem múa rối nước.": "audio/sample/sv-culture-01.mp3",
    "Sân cầu lông gần nhất ở đâu?": "audio/sample/sv-sports-01.mp3",
    "Ở đây có quán bar nào mở khuya không?": "audio/sample/sv-nightlife-01.mp3",
    "Cho tôi xem bảng giá gửi bưu phẩm.": "audio/sample/sv-post-01.mp3",
    "Tôi muốn thuê một căn hộ gần trung tâm.": "audio/sample/sv-rent-01.mp3",
    "Tôi muốn cắt tóc.": "audio/sample/sv-salon-01.mp3",
    "Vé tàu đi đảo Phú Quốc còn không?": "audio/sample/sv-boat-01.mp3",
    "Chùa này tên là gì?": "audio/sample/sv-temple-01.mp3",
    "Tôi muốn đặt đồ ăn giao tận nhà.": "audio/sample/sv-delivery-01.mp3",
    "Có tai nạn ở đây, gọi cấp cứu giúp!": "audio/sample/sv-accident-01.mp3",
    "Tôi muốn làm căn cước công dân.": "audio/sample/sv-paperwork-01.mp3",
    "Chúc mừng đám cưới của bạn nhé!": "audio/sample/sv-wedding-01.mp3",
    "Tôi là Nam.": "audio/sample/pt-b-01-ex1.mp3",
    "Xin lỗi, nhà ga ở đâu ạ?": "audio/sample/pt-t-01-ex1.mp3",
    "Kính chào quý vị đại biểu.": "audio/sample/pt-p-01-ex1.mp3",
    "Xin lỗi, nhà ga có mở cửa hôm nay không?": "audio/sample/pt-qu-001-ex1.mp3",
    "Thật ra, quyển sách này hay hơn.": "audio/sample/pt-op-001-ex1.mp3",
    "Hôm qua tôi đến quán phở để ăn một tô phở nên thấy vui.": "audio/sample/pt-st-001-ex1.mp3",
    "Tối nay mình ăn một tô phở ở quán phở nhé?": "audio/sample/pt-so-001-ex1.mp3",
    "Tôi sẽ gửi báo cáo sáng mai.": "audio/sample/pt-wo-001-ex1.mp3",
    "Tôi hay thấy vui vào buổi sáng ở nhà.": "audio/sample/pt-em-001-ex1.mp3",
    "Tôi muốn mua cái áo vì nó rẻ.": "audio/sample/pt-sh-001-ex1.mp3",
    "Tôi bị đau đầu từ hôm qua nên phải đến bệnh viện.": "audio/sample/pt-he-001-ex1.mp3",
    "Tôi sẽ nhắn tin cho bạn ở nhà bây giờ.": "audio/sample/pt-ph-001-ex1.mp3",
    "Ơ bạn! Lâu quá không gặp!": "audio/sample/vb-greeting-01-lv0.mp3",
    "Chào anh/chị, lâu rồi không gặp! Anh/chị khỏe không ạ?": "audio/sample/vb-greeting-01-lv1.mp3",
    "Xin chào anh/chị, thật vui được gặp lại anh/chị ạ.": "audio/sample/vb-greeting-01-lv2.mp3",
    "Nụ cười của bạn làm ngày của mình tươi hơn.": "audio/sample/rz-cute-01.mp3",
    "Bạn là phần đẹp nhất của ngày hôm nay.": "audio/sample/rz-cute-02.mp3",
    "Hôm nào mình đi uống cà phê nhé?": "audio/sample/rz-smooth-01.mp3",
    "Cuối tuần này bạn có kế hoạch gì chưa?": "audio/sample/rz-smooth-02.mp3",
    "Tối nay rất vui khi được trò chuyện cùng anh/chị.": "audio/sample/rz-classy-01.mp3",
    "Anh/chị có suy nghĩ rất sắc sảo.": "audio/sample/rz-classy-02.mp3",
    "Ba tôi làm nông dân.": "audio/sample/rg-north-01-us.mp3",
    "Bố tôi làm nông dân.": "audio/sample/rg-north-01-other.mp3",
    "Bố tôi lái xe.": "audio/sample/rg-south-01-us.mp3",
    "Ba tôi chạy xe.": "audio/sample/rg-south-01-other.mp3",
    "Ở đâu vậy?": "audio/sample/rg-central-01-us.mp3",
    "Ở mô rứa?": "audio/sample/rg-central-01-other.mp3",
    "Xin chào. Bạn có khỏe không?": "audio/sample/tb-01-tb.mp3",
    "Chào bạn, khỏe không?": "audio/sample/tb-01-real.mp3",
    "Tạm biệt. Hẹn gặp lại vào ngày mai.": "audio/sample/tb-02-tb.mp3",
    "Thôi, mai gặp nha!": "audio/sample/tb-02-real.mp3",
    "nhưng": "audio/sample/gw-001.mp3",
    "rất": "audio/sample/gw-021.mp3",
    "nhé": "audio/sample/gw-041.mp3",
    "nhé ↔ nha": "audio/sample/gw-061.mp3",
    "trước hết": "audio/sample/gw-081.mp3",
    "Mình thích cà phê, nhưng tối nay không uống.": "audio/sample/gw-001-ex.mp3",
    "mà": "audio/sample/gw-002.mp3",
    "Cái này đắt mà ngon.": "audio/sample/gw-002-ex.mp3",
    "vì": "audio/sample/gw-003.mp3",
    "Mình không đi vì trời mưa.": "audio/sample/gw-003-ex.mp3",
    "Món này rất ngon.": "audio/sample/gw-021-ex.mp3",
    "quá": "audio/sample/gw-022.mp3",
    "Nóng quá đi!": "audio/sample/gw-022-ex.mp3",
    "lắm": "audio/sample/gw-023.mp3",
    "Mình vui lắm.": "audio/sample/gw-023-ex.mp3",
    "Đi nhé!": "audio/sample/gw-041-ex.mp3",
    "nha": "audio/sample/gw-042.mp3",
    "Mình đi ăn nha.": "audio/sample/gw-042-ex.mp3",
    "ạ": "audio/sample/gw-043.mp3",
    "Em cảm ơn anh ạ.": "audio/sample/gw-043-ex.mp3",
    "Đi nhé! · Đi nha!": "audio/sample/gw-061-ex.mp3",
    "vâng ↔ dạ": "audio/sample/gw-062.mp3",
    "Vâng ạ! · Dạ ạ!": "audio/sample/gw-062-ex.mp3",
    "bố ↔ ba": "audio/sample/gw-063.mp3",
    "Bố tôi lái xe. · Ba tôi chạy xe.": "audio/sample/gw-063-ex.mp3",
    "Trước hết, cảm ơn mọi người đã đến.": "audio/sample/gw-081-ex.mp3",
    "đầu tiên": "audio/sample/gw-082.mp3",
    "Đầu tiên, mình đi ăn sáng.": "audio/sample/gw-082-ex.mp3",
    "sau đây": "audio/sample/gw-083.mp3",
    "Sau đây là vài kinh nghiệm du lịch.": "audio/sample/gw-083-ex.mp3",
    "tuy nhiên": "audio/sample/gw-101.mp3",
    "Trời mưa to; tuy nhiên, chúng tôi vẫn ra đi.": "audio/sample/gw-101-ex.mp3",
    "luôn luôn": "audio/sample/gw-121.mp3",
    "Cô ấy luôn luôn đến đúng giờ.": "audio/sample/gw-121-ex.mp3",
    "nghen": "audio/sample/gw-141.mp3",
    "Đi ăn nghen.": "audio/sample/gw-141-ex.mp3",
    "vừng ↔ mè": "audio/sample/gw-161.mp3",
    "Rắc vừng rang thơm · Rắc mè rang thơm.": "audio/sample/gw-161-ex.mp3",
    "bởi vậy": "audio/sample/gw-181.mp3",
    "Tôi ốm mấy hôm; bởi vậy, tôi nghỉ học.": "audio/sample/gw-181-ex.mp3",
    "Tôi muốn làm thủ tục lên máy bay.": "audio/sample/sv-airport-02.mp3",
    "Đây là hộ chiếu và vé của tôi.": "audio/sample/sv-airport-03.mp3",
    "Tôi ở lại đây mười ngày.": "audio/sample/sv-immigration-02.mp3",
    "Tôi ở khách sạn này ạ.": "audio/sample/sv-immigration-03.mp3",
    "Đây là xác nhận đặt phòng của tôi.": "audio/sample/sv-hotel-02.mp3",
    "Tôi muốn nhận phòng.": "audio/sample/sv-hotel-03.mp3",
    "Quán này có món gì ngon nhất?": "audio/sample/sv-restaurant-02.mp3",
    "Cho mình một bát phở bò.": "audio/sample/sv-restaurant-03.mp3",
    "Anh ơi, cho tôi đi địa chỉ này.": "audio/sample/sv-transport-02.mp3",
    "Đến đó mất bao lâu ạ?": "audio/sample/sv-transport-03.mp3",
    "Cho mình một ly cà phê đen không đường.": "audio/sample/sv-cafe-02.mp3",
    "Cà phê ở đây có đậm không?": "audio/sample/sv-cafe-03.mp3",
    "Đắt quá, bớt cho mình chút nha.": "audio/sample/sv-shopping-02.mp3",
    "Có giảm giá không ạ?": "audio/sample/sv-shopping-03.mp3",
    "Tôi không khỏe lắm.": "audio/sample/sv-hospital-02.mp3",
    "Tôi bị sốt từ hôm qua.": "audio/sample/sv-hospital-03.mp3",
    "Gọi cảnh sát giúp tôi!": "audio/sample/sv-emergency-02.mp3",
    "Gọi cấp cứu giúp tôi!": "audio/sample/sv-emergency-03.mp3",
    "Tàu đi Đà Nẵng khởi hành lúc mấy giờ?": "audio/sample/sv-train-02.mp3",
    "Còn vé giường nằm không ạ?": "audio/sample/sv-train-03.mp3",
    "Tuyến metro số một đi về đâu?": "audio/sample/sv-metro-02.mp3",
    "Tôi mua vé đi hai ga thì bao nhiêu tiền?": "audio/sample/sv-metro-03.mp3",
    "Nhà thờ nằm ở phía nào của quảng trường?": "audio/sample/sv-direction-02.mp3",
    "Từ đây đến ga tàu xa không?": "audio/sample/sv-direction-03.mp3",
    "Có nhà thuốc nào mở hai mươi bốn giờ không?": "audio/sample/sv-pharmacy-02.mp3",
    "Tôi muốn mua thuốc cảm.": "audio/sample/sv-pharmacy-03.mp3",
    "Tôi bị móc ví ở chợ đông người.": "audio/sample/sv-police-02.mp3",
    "Tôi muốn báo mất hộ chiếu.": "audio/sample/sv-police-03.mp3",
    "Tôi muốn mở tài khoản ngân hàng.": "audio/sample/sv-bank-02.mp3",
    "Mở tài khoản cần giấy tờ gì?": "audio/sample/sv-bank-03.mp3",
    "Sim này dùng được bao nhiêu ngày?": "audio/sample/sv-phone-02.mp3",
    "Gói cước có bao nhiêu dung lượng data?": "audio/sample/sv-phone-03.mp3",
    "Tôi muốn thuê lều cắm trại.": "audio/sample/sv-outdoor-02.mp3",
    "Có chỗ thuê lều qua đêm không?": "audio/sample/sv-outdoor-03.mp3",
    "Vé người lớn bao nhiêu tiền?": "audio/sample/sv-sights-02.mp3",
    "Trẻ em có được giảm giá vé không?": "audio/sample/sv-sights-03.mp3",
    "Tôi muốn gửi giặt bộ quần áo này.": "audio/sample/sv-errands-02.mp3",
    "Giặt mất bao lâu thì lấy được?": "audio/sample/sv-errands-03.mp3",
    "Tôi mặc size M thử được không?": "audio/sample/sv-clothes-02.mp3",
    "Có màu nào khác không ạ?": "audio/sample/sv-clothes-03.mp3",
    "Hôm nay còn suất khám không?": "audio/sample/sv-doctor-02.mp3",
    "Tôi muốn khám ở khoa nội.": "audio/sample/sv-doctor-03.mp3",
    "Có thể đổi ga giường hôm nay không?": "audio/sample/sv-hotelstay-02.mp3",
    "Làm ơn mang thêm một gối cho tôi.": "audio/sample/sv-hotelstay-03.mp3",
    "Thuê ô tô cần giấy phép lái xe quốc tế không?": "audio/sample/sv-cardrive-02.mp3",
    "Tôi có thể thuê xe có tài xế không?": "audio/sample/sv-cardrive-03.mp3",
    "Hành lý xách tay có chất lỏng không?": "audio/sample/sv-security-02.mp3",
    "Tôi có mang theo sạc dự phòng.": "audio/sample/sv-security-03.mp3",
    "Tôi từ Seoul tới.": "audio/sample/sv-friends-02.mp3",
    "Đây là lần đầu tôi tới Việt Nam.": "audio/sample/sv-friends-03.mp3",
    "Cuộc họp bắt đầu lúc mấy giờ?": "audio/sample/sv-work-02.mp3",
    "Có thể dời cuộc họp sang chiều không?": "audio/sample/sv-work-03.mp3",
    "Hồ sơ nhập học cần những giấy tờ gì?": "audio/sample/sv-school-02.mp3",
    "Hạn nộp hồ sơ là khi nào?": "audio/sample/sv-school-03.mp3",
    "Dự báo thời tiết nói gì vậy?": "audio/sample/sv-weather-02.mp3",
    "Ngày mai nắng hay mưa?": "audio/sample/sv-weather-03.mp3",
    "Hôm nay là thứ mấy?": "audio/sample/sv-time-02.mp3",
    "Ngày mai là ngày mấy?": "audio/sample/sv-time-03.mp3",
    "Suất diễn mấy giờ bắt đầu?": "audio/sample/sv-culture-02.mp3",
    "Tôi muốn tham quan bảo tàng dân tộc học.": "audio/sample/sv-culture-03.mp3",
    "Tôi muốn thuê sân cầu lông một giờ.": "audio/sample/sv-sports-02.mp3",
    "Có vợt cầu lông cho thuê không?": "audio/sample/sv-sports-03.mp3",
    "Quán này mở đến mấy giờ?": "audio/sample/sv-nightlife-02.mp3",
    "Cho tôi xem menu đồ uống.": "audio/sample/sv-nightlife-03.mp3",
    "Tôi muốn gửi một bưu kiện đi Hà Nội.": "audio/sample/sv-post-02.mp3",
    "Bưu kiện này nặng bao nhiêu?": "audio/sample/sv-post-03.mp3",
    "Căn hộ này còn trống không?": "audio/sample/sv-rent-02.mp3",
    "Giá thuê mỗi tháng là bao nhiêu?": "audio/sample/sv-rent-03.mp3",
    "Cho tôi xem mẫu tóc được không?": "audio/sample/sv-salon-02.mp3",
    "Cắt ngắn một chút thôi.": "audio/sample/sv-salon-03.mp3",
    "Tôi muốn mua hai vé đi Côn Đảo.": "audio/sample/sv-boat-02.mp3",
    "Tàu khởi hành lúc mấy giờ?": "audio/sample/sv-boat-03.mp3",
    "Chùa mở cửa từ mấy giờ?": "audio/sample/sv-temple-02.mp3",
    "Hôm nay chùa có mở không?": "audio/sample/sv-temple-03.mp3",
    "Ứng dụng này tên là gì?": "audio/sample/sv-delivery-02.mp3",
    "Tôi tải ứng dụng đặt đồ ăn ở đâu?": "audio/sample/sv-delivery-03.mp3",
    "Làm ơn gọi xe cứu thương.": "audio/sample/sv-accident-02.mp3",
    "Có người bị thương nặng.": "audio/sample/sv-accident-03.mp3",
    "Hồ sơ làm căn cước cần những gì?": "audio/sample/sv-paperwork-02.mp3",
    "Chúc hai bạn trăm năm hạnh phúc!": "audio/sample/sv-wedding-02.mp3",
    "Tôi muốn được gặp người phụ trách mua hàng.": "audio/sample/sv-business-01.mp3",
    "Bên tôi đang tìm nhà cung cấp mới cho sản phẩm này.": "audio/sample/sv-business-02.mp3",
    "Tôi đã đặt lịch phỏng vấn vào lúc mười giờ.": "audio/sample/sv-interview-01.mp3",
    "Xin lỗi, tôi đến sớm mười phút.": "audio/sample/sv-interview-02.mp3",
    "Tôi muốn đăng ký hội viên phòng tập.": "audio/sample/sv-gym-01.mp3",
    "Gói tập ba tháng giá bao nhiêu?": "audio/sample/sv-gym-02.mp3",
    "Cho tôi hai vé suất chiếu tối nay.": "audio/sample/sv-cinema-01.mp3",
    "Suất chiếu tối nay có những giờ nào?": "audio/sample/sv-cinema-02.mp3",
    "Chợ này họp từ sáng sớm phải không?": "audio/sample/sv-market-01.mp3",
    "Chợ đông nhất vào giờ nào?": "audio/sample/sv-market-02.mp3",
    "Chào chị, tôi mới chuyển đến căn hộ bên cạnh.": "audio/sample/sv-neighbor-01.mp3",
    "Tôi sống ở phòng số mười hai tầng ba.": "audio/sample/sv-neighbor-02.mp3",
    "Xe máy của tôi bị chết máy giữa đường.": "audio/sample/sv-motorbike-01.mp3",
    "Anh có thể sửa giúp tôi không?": "audio/sample/sv-motorbike-02.mp3",
    "Lễ hội này diễn ra vào ngày nào?": "audio/sample/sv-festival-01.mp3",
    "Lễ hội kéo dài mấy ngày?": "audio/sample/sv-festival-02.mp3",
    "Cái này bị lỗi rồi chị ơi.": "audio/sample/sv-complaint-01.mp3",
    "Tôi mua về mở ra thì thấy bị vỡ.": "audio/sample/sv-complaint-02.mp3",
    "Tôi muốn đưa mèo đi khám sức khỏe.": "audio/sample/sv-pet-01.mp3",
    "Phòng khám thú y này mở đến mấy giờ?": "audio/sample/sv-pet-02.mp3",
    "Tôi là bác sĩ.": "audio/sample/pt-b-01-ex2.mp3",
    "Xin lỗi, mấy giờ rồi ạ?": "audio/sample/pt-t-01-ex2.mp3",
    "Kính chào anh Giám đốc và toàn thể quý vị.": "audio/sample/pt-p-01-ex2.mp3",
    "Xin lỗi, bến xe có mở cửa hôm nay không?": "audio/sample/pt-qu-001-ex2.mp3",
    "Thật ra, cái điện thoại này hay hơn.": "audio/sample/pt-op-001-ex2.mp3",
    "Hôm qua tôi đến quán cà phê để uống một ly cà phê nên thấy vui.": "audio/sample/pt-st-001-ex2.mp3",
    "Tối nay mình ăn một tô phở ở quán phở bò nhé?": "audio/sample/pt-so-001-ex2.mp3",
    "Em sẽ gửi báo cáo sáng mai.": "audio/sample/pt-wo-001-ex2.mp3",
    "Tôi hay thấy vui vào buổi sáng ở trường.": "audio/sample/pt-em-001-ex2.mp3",
    "Tôi muốn mua cái túi vì nó rẻ.": "audio/sample/pt-sh-001-ex2.mp3",
    "Tôi bị đau đầu từ hôm qua nên phải đến phòng khám.": "audio/sample/pt-he-001-ex2.mp3",
    "Tôi sẽ nhắn tin cho bạn ở văn phòng bây giờ.": "audio/sample/pt-ph-001-ex2.mp3",
    "Tôi thấy cái điện thoại này rẻ hơn cái kia nhiều.": "audio/sample/pt-cmp-001-ex1.mp3",
    "Nếu hôm nay trời mưa, tôi sẽ nấu ăn ở nhà.": "audio/sample/pt-cond-001-ex1.mp3",
    "Tôi nghĩ bạn nên ăn thêm vào buổi sáng.": "audio/sample/pt-adv-001-ex1.mp3",
    "Sau khi ăn xong, tôi sẽ về nhà vào buổi sáng.": "audio/sample/pt-seq-001-ex1.mp3",
    "Tôi tên là Minh.": "audio/sample/pt-b-02-ex1.mp3",
    "Cho tôi hỏi quán cà phê nào ngon?": "audio/sample/pt-t-02-ex1.mp3",
    "Rất hân hạnh được đón tiếp anh.": "audio/sample/pt-p-02-ex1.mp3",
    "Xin lỗi, bưu điện có mở cửa ngày mai không?": "audio/sample/pt-qu-002-ex1.mp3",
    "Thật ra, cái áo này rẻ hơn.": "audio/sample/pt-op-002-ex1.mp3",
    "Hôm qua tôi đến quán bún chả để ăn bún chả nên thấy buồn.": "audio/sample/pt-st-002-ex1.mp3",
    "Tối nay mình uống một ly cà phê ở quán cà phê nhé?": "audio/sample/pt-so-002-ex1.mp3",
    "Tôi sẽ gửi báo cáo chiều nay.": "audio/sample/pt-wo-002-ex1.mp3",
    "Tôi hay thấy vui vào buổi trưa ở trường.": "audio/sample/pt-em-002-ex1.mp3",
    "Tôi muốn mua cái ô vì nó bền.": "audio/sample/pt-sh-002-ex1.mp3",
    "Tôi bị đau đầu từ sáng nay nên phải đến phòng khám.": "audio/sample/pt-he-002-ex1.mp3",
    "Tôi sẽ nhắn tin cho bạn ở văn phòng ngay bây giờ.": "audio/sample/pt-ph-002-ex1.mp3",
    "Tôi thấy cái ví này rẻ hơn cái kia nhiều.": "audio/sample/pt-cmp-001-ex2.mp3",
    "Nếu hôm nay trời mưa, tôi sẽ đọc sách ở nhà.": "audio/sample/pt-cond-001-ex2.mp3",
    "Tôi nghĩ bạn nên uống thêm vào buổi sáng.": "audio/sample/pt-adv-001-ex2.mp3",
    "Sau khi uống xong, tôi sẽ về nhà vào buổi sáng.": "audio/sample/pt-seq-001-ex2.mp3",
    "Tôi tên là Kim, đến từ Hàn Quốc.": "audio/sample/pt-b-02-ex2.mp3",
    "Cho tôi hỏi xe buýt đi công viên không?": "audio/sample/pt-t-02-ex2.mp3",
    "Rất hân hạnh được làm việc cùng chị.": "audio/sample/pt-p-02-ex2.mp3",
    "Xin lỗi, ngân hàng có mở cửa ngày mai không?": "audio/sample/pt-qu-002-ex2.mp3",
    "Thật ra, cái túi này rẻ hơn.": "audio/sample/pt-op-002-ex2.mp3",
    "Hôm qua tôi đến quán cơm tấm để ăn cơm tấm nên thấy buồn.": "audio/sample/pt-st-002-ex2.mp3",
    "Tối nay mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "audio/sample/pt-so-002-ex2.mp3",
    "Em sẽ gửi báo cáo chiều nay.": "audio/sample/pt-wo-002-ex2.mp3",
    "Tôi hay thấy vui vào buổi trưa ở công ty.": "audio/sample/pt-em-002-ex2.mp3",
    "Tôi muốn mua đôi giày vì nó bền.": "audio/sample/pt-sh-002-ex2.mp3",
    "Tôi bị đau đầu từ sáng nay nên phải đến nhà thuốc.": "audio/sample/pt-he-002-ex2.mp3",
    "Tôi sẽ nhắn tin cho bạn ở quán cà phê ngay bây giờ.": "audio/sample/pt-ph-002-ex2.mp3",
    "Tôi thấy chìa khóa này đẹp hơn cái kia nhiều.": "audio/sample/pt-cmp-002-ex1.mp3",
    "Nếu hôm nay trời nắng to, tôi sẽ xem phim ở nhà.": "audio/sample/pt-cond-002-ex1.mp3",
    "Tôi nghĩ bạn nên mua thêm vào buổi trưa.": "audio/sample/pt-adv-002-ex1.mp3",
    "Sau khi mua xong, tôi sẽ về nhà vào buổi trưa.": "audio/sample/pt-seq-002-ex1.mp3",
    "Đây là bạn của tôi.": "audio/sample/pt-b-03-ex1.mp3",
    "Nhà vệ sinh ở đâu ạ?": "audio/sample/pt-t-03-ex1.mp3",
    "Xin phép được giới thiệu đồng nghiệp của tôi.": "audio/sample/pt-p-03-ex1.mp3",
    "Xin lỗi, nhà thuốc có mở cửa tối nay không?": "audio/sample/pt-qu-003-ex1.mp3",
    "Thật ra, cái áo này đẹp hơn.": "audio/sample/pt-op-003-ex1.mp3",
    "Hôm qua tôi đến quán bánh mì để ăn bánh mì nên thấy mệt.": "audio/sample/pt-st-003-ex1.mp3",
    "Tối nay mình ăn bún chả ở quán bún chả nhé?": "audio/sample/pt-so-003-ex1.mp3",
    "Tôi sẽ gửi báo cáo tuần sau.": "audio/sample/pt-wo-003-ex1.mp3",
    "Tôi hay thấy vui vào buổi chiều ở công ty.": "audio/sample/pt-em-003-ex1.mp3",
    "Tôi muốn mua cái điện thoại vì nó mới.": "audio/sample/pt-sh-003-ex1.mp3",
    "Tôi bị đau đầu từ tối qua nên phải đến nhà thuốc.": "audio/sample/pt-he-003-ex1.mp3",
    "Tôi sẽ nhắn tin cho bạn ở quán cà phê hôm nay.": "audio/sample/pt-ph-003-ex1.mp3",
    "Tôi thấy hộ chiếu này đẹp hơn cái kia nhiều.": "audio/sample/pt-cmp-002-ex2.mp3",
    "Nếu hôm nay trời nắng to, tôi sẽ ngủ ở nhà.": "audio/sample/pt-cond-002-ex2.mp3",
    "Tôi nghĩ bạn nên xem thêm vào buổi trưa.": "audio/sample/pt-adv-002-ex2.mp3",
    "Sau khi xem xong, tôi sẽ về nhà vào buổi trưa.": "audio/sample/pt-seq-002-ex2.mp3",
    "Đây là phòng của tôi.": "audio/sample/pt-b-03-ex2.mp3",
    "Bến xe ở đâu ạ?": "audio/sample/pt-t-03-ex2.mp3",
    "Xin phép được hỏi một câu.": "audio/sample/pt-p-03-ex2.mp3",
    "Xin lỗi, siêu thị có mở cửa tối nay không?": "audio/sample/pt-qu-003-ex2.mp3",
    "Thật ra, cái túi này đẹp hơn.": "audio/sample/pt-op-003-ex2.mp3",
    "Hôm qua tôi đến quán trà đá để uống trà đá nên thấy mệt.": "audio/sample/pt-st-003-ex2.mp3",
    "Tối nay mình ăn bún chả ở quán bún chả Hà Nội nhé?": "audio/sample/pt-so-003-ex2.mp3",
    "Em sẽ gửi báo cáo tuần sau.": "audio/sample/pt-wo-003-ex2.mp3",
    "Tôi hay thấy vui vào buổi chiều ở quán cà phê.": "audio/sample/pt-em-003-ex2.mp3",
    "Tôi muốn mua đôi giày vì nó mới.": "audio/sample/pt-sh-003-ex2.mp3",
    "Tôi bị đau đầu từ tối qua nên phải đến bệnh viện.": "audio/sample/pt-he-003-ex2.mp3",
    "Tôi sẽ nhắn tin cho bạn ở trường hôm nay.": "audio/sample/pt-ph-003-ex2.mp3",
    "Tôi thấy cái ô này bền hơn cái kia nhiều.": "audio/sample/pt-cmp-003-ex1.mp3",
    "Nếu hôm nay trời lạnh, tôi sẽ làm việc ở nhà.": "audio/sample/pt-cond-003-ex1.mp3",
    "Tôi nghĩ bạn nên đọc thêm vào buổi chiều.": "audio/sample/pt-adv-003-ex1.mp3",
    "Sau khi đọc xong, tôi sẽ về nhà vào buổi chiều.": "audio/sample/pt-seq-003-ex1.mp3",
    "Đó là khách sạn của tôi.": "audio/sample/pt-b-04-ex1.mp3",
    "Làm ơn chỉ giúp tôi đường đến bảo tàng.": "audio/sample/pt-t-04-ex1.mp3",
    "Xin lỗi vì đã trả lời chậm.": "audio/sample/pt-p-04-ex1.mp3",
    "Xin lỗi, công viên có mở cửa sáng mai không?": "audio/sample/pt-qu-004-ex1.mp3",
    "Thật ra, cái túi này tiện hơn.": "audio/sample/pt-op-004-ex1.mp3",
    "Hôm qua tôi đến quán sinh tố để uống sinh tố xoài nên thấy lo.": "audio/sample/pt-st-004-ex1.mp3",
    "Tối nay mình ăn cơm tấm ở quán cơm tấm nhé?": "audio/sample/pt-so-004-ex1.mp3",
    "Tôi sẽ gửi báo cáo trước thứ Sáu.": "audio/sample/pt-wo-004-ex1.mp3",
    "Tôi hay thấy vui vào buổi tối ở quán cà phê.": "audio/sample/pt-em-004-ex1.mp3",
    "Tôi muốn mua cái áo vì nó đẹp.": "audio/sample/pt-sh-004-ex1.mp3",
    "Tôi bị đau đầu từ hôm kia nên phải đến bệnh viện.": "audio/sample/pt-he-004-ex1.mp3",
    "Tôi sẽ nhắn tin cho bạn ở trường lát nữa.": "audio/sample/pt-ph-004-ex1.mp3",
    "Tôi thấy quyển sách này bền hơn cái kia nhiều.": "audio/sample/pt-cmp-003-ex2.mp3",
    "Nếu hôm nay trời lạnh, tôi sẽ nghe nhạc ở nhà.": "audio/sample/pt-cond-003-ex2.mp3",
    "Tôi nghĩ bạn nên viết thêm vào buổi chiều.": "audio/sample/pt-adv-003-ex2.mp3",
    "Sau khi viết xong, tôi sẽ về nhà vào buổi chiều.": "audio/sample/pt-seq-003-ex2.mp3",
    "Đó là cô giáo của mình.": "audio/sample/pt-b-04-ex2.mp3",
    "Làm ơn chỉ giúp tôi đường đến chợ Bến Thành.": "audio/sample/pt-t-04-ex2.mp3",
    "Xin lỗi vì đã làm anh phải chờ.": "audio/sample/pt-p-04-ex2.mp3",
    "Xin lỗi, bảo tàng có mở cửa sáng mai không?": "audio/sample/pt-qu-004-ex2.mp3",
  };
  var sampleAudio = { el: null, token: 0, playing: null, last: null };
  function isViLang(lang) { return /^vi(-|$)/i.test(String(lang || 'vi-VN')); }
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (vietnamese/audio/b2/<id>.mp3 · 8,570 clips · 2026-12-31 · vi-VN-HoaiMyNeural · edge-tts)
     Wave 1 · 500: Survival 250 (PRO front: base pack sv-airport-07 … sv-emergency-20 + ext pack head sv-train-06 … sv-train-69)
       + Patterns 250 (125 PRO patterns #11–#18: beginner pt-b-11 … pt-p-18 · qu/op/st/so/wo/em/sh/he/ph pt-*-011…018
       · cmp pt-cmp-011…018 · cond/adv/seq pt-*-011…017).
     Wave 2 · 1,000: Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-1 cursors:
       beginner pt-b-19…34 · travel pt-t-19…35 · polite pt-p-19…34 · qu/op/st/so/wo/em/sh pt-*-019…034 · he/ph/cmp pt-*-019…033
       · cond/adv/seq pt-*-018…032; pt-t-23 skipped — its ex1 is already mapped to sv-hospital-10)
       + Survival 500 (PRO phrases in list order: sv-train-70 … sv-outdoor-44 · train 11 · metro 75 · direction 75 ·
       pharmacy 75 · police 75 · bank 75 · phone 75 · outdoor 39).
     Wave 3 · 1,000 (2026-12-31): Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-2 cursors:
       beginner pt-b-35…50 · travel pt-t-36…52 · polite pt-p-35…50 · qu/op/st/so/wo/em/sh pt-*-035…050 · he/ph/cmp pt-*-034…048
       · cond/adv/seq pt-*-033…047; pt-t-51 skipped — its ex1 is already mapped to audio/sample/sv-temple-03.mp3)
       + Survival 500 (PRO phrases in list order: sv-outdoor-45 … sv-security-21 · outdoor 36 · sights 74 · errands 75 · clothes 75 ·
       doctor 75 · hotelstay 74 · cardrive 75 · security 16 · 2 shared-key cards sv-sights-06 · sv-hotelstay-50).
     Wave 4 · 1,000 (2026-12-31): Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-3 cursors:
       beginner pt-b-51…66 · travel pt-t-53…70 · polite pt-p-51…66 · qu/op/st/so/wo/em/sh pt-*-051…066 · he/ph/cmp pt-*-049…063
       · cond/adv/seq pt-*-048…062; pt-t-59 skipped — its ex1 is already mapped to sv-train-07 · pt-t-65 skipped — its ex1 is already
       mapped to audio/sample/sv-hospital-03.mp3)
       + Survival 500 (PRO phrases in list order: sv-security-22 … sv-culture-71 · security 59 · friends 75 · work 75 · school 75 ·
       weather 75 · time 75 · culture 66 · 0 shared-key cards).
     Wave 5 · 1,000 (2026-12-31): Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-4 cursors:
       beginner pt-b-67…82 · travel pt-t-71…86 · polite pt-p-67…82 · qu/op/st/so/wo/em/sh pt-*-067…082 · he/ph/cmp pt-*-064…078
       · cond/adv/seq pt-*-063…077; 0 patterns skipped)
       + Survival 500 (PRO phrases in list order: sv-culture-72 … sv-boat-41 · culture 9 · nightlife 95 · post 95 · rent 95 · salon 95 ·
       sports 75 · boat 36 · 0 shared-key cards).
     Wave 6 · 1,000 (2026-12-31): Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-5 cursors:
       beginner pt-b-83…99 · travel pt-t-88…100 · polite pt-p-83…98 · qu/op/st/so/wo/em/sh pt-*-083…098 · he/ph/cmp pt-*-079…094
       · cond/adv/seq pt-*-078…093; 4 patterns skipped — pt-t-87 ex1 → sv-errands-15 · pt-b-86 ex2 → sv-immigration-07 ·
       pt-t-93 ex1 → sv-post-100 · pt-t-96 ex1 → sv-hospital-15)
       + Survival 500 (PRO phrases in list order: sv-boat-42 … sv-wedding-66 · boat 59 · accident 95 · delivery 95 ·
       paperwork 95 · temple 95 · wedding 61 · 0 shared-key cards).
     Wave 7 · 1,000 (2026-12-31): Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-6 cursors:
       beginner pt-b-100 · travel level finished · polite pt-p-99…100 · qu/op/st/so/wo/em/sh pt-*-099…117 · he/ph/cmp pt-*-095…113
       · cond/adv pt-*-094…112 · seq pt-seq-093…111; 0 patterns skipped)
       + Survival 500 (PRO phrases in list order: sv-wedding-67 … sv-market-91 · wedding 34 · business 95 · interview 95 · gym 95 ·
       cinema 95 · market 86 · 0 shared-key cards).
     Wave 8 · 1,000 (2026-12-31): Survival 484 — ALL remaining Survival PRO phrases in list order
       (sv-market-92 … sv-pet-100 · market 9 · neighbor 95 · motorbike 95 · festival 95 · complaint 95 · pet 95 ·
       Survival PRO 100% complete · 0 shared-key cards)
       + Patterns 516 (258 complete PRO patterns × both examples, round-robin continuing the wave-7 cursors:
       qu/op/st/so/wo/em/sh pt-*-118…137 · he/ph/cmp pt-*-114…133 · cond pt-cond-113…132 · adv pt-adv-113…131 ·
       seq pt-seq-112…130 · beginner/travel/polite already finished · 0 patterns skipped).
     Wave 9 · 1,000 (2026-12-31): Patterns 1,000 — 500 complete PRO patterns × both examples, round-robin
       continuing the wave-8 cursors (beginner/travel/polite already finished · 0 patterns skipped):
       qu/op/st/so/wo/em pt-*-138…176 · sh pt-sh-138…175 · he/ph/cmp pt-*-134…171 · cond pt-cond-133…170 ·
       adv pt-adv-132…169 · seq pt-seq-131…168 · Survival +0 (Survival PRO 100% complete in wave 8).
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     3호기 70: Rizz +70 (data-rizz-ext.js rz-cute-11 … rz-classy-33 — 100-line Rizz · 34 cute · 33 smooth · 33 classy · all PRO).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 394 clips) FIRST → B2 stream (this map · 8,570 clips) → smart vi-VN TTS.
     Mirror of audio/b2_map.json (8,570 keys). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/vietnamese/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Có thể xếp cho tôi ghế cạnh cửa sổ không ạ?": "sv-airport-07",
    "Chuyến bay bị hoãn mấy giờ?": "sv-airport-08",
    "Cổng ra máy bay số mấy?": "sv-airport-09",
    "Cổng thay đổi rồi phải không ạ?": "sv-airport-10",
    "Tôi phải qua kiểm tra an ninh ở đâu?": "sv-airport-11",
    "Tôi cần bỏ thiết bị điện tử ra khỏi túi không?": "sv-airport-12",
    "Chai nước này tôi mang lên máy bay được không?": "sv-airport-13",
    "Xin vui lòng xuất trình hộ chiếu ạ.": "sv-airport-14",
    "Cửa khởi hành số bao nhiêu?": "sv-airport-15",
    "Mấy giờ bắt đầu lên máy bay?": "sv-airport-16",
    "Tôi không tìm thấy hành lý của mình.": "sv-airport-17",
    "Băng chuyền hành lý số mấy?": "sv-airport-18",
    "Hành lý của tôi bị hư.": "sv-airport-19",
    "Tôi muốn báo mất hành lý.": "sv-airport-20",
    "Nhà vệ sinh ở gần đây không ạ?": "sv-airport-21",
    "Tôi có bao nhiêu thời gian để chuyển chuyến?": "sv-airport-22",
    "Chuyến nối tiếp của tôi ở nhà ga nào?": "sv-airport-23",
    "Có xe đưa khách ra máy bay chưa?": "sv-airport-24",
    "Tôi muốn đổi vé sang chuyến chiều.": "sv-airport-25",
    "Tôi cần nộp phí đổi vé bao nhiêu?": "sv-airport-26",
    "Tôi bị lỡ chuyến bay rồi phải không?": "sv-airport-27",
    "Chuyến tiếp theo còn chỗ không ạ?": "sv-airport-28",
    "Tôi có thể lấy lại hành lý của mình ở đâu?": "sv-airport-29",
    "Cảm ơn, tôi đi đúng cổng rồi.": "sv-airport-30",
    "Tôi đi cùng gia đình.": "sv-immigration-07",
    "Tôi có vé về vào ngày mai.": "sv-immigration-08",
    "Tôi không mang theo thực phẩm.": "sv-immigration-09",
    "Tôi không có gì cần khai báo.": "sv-immigration-10",
    "Tôi không hiểu, anh/chị nói lại được không?": "sv-immigration-11",
    "Xin hãy nói chậm hơn.": "sv-immigration-12",
    "Tôi mới học tiếng Việt.": "sv-immigration-13",
    "Tôi muốn xin dấu vào hộ chiếu.": "sv-immigration-14",
    "Đây là giấy tờ của tôi.": "sv-immigration-15",
    "Tôi có thể qua cửa này không ạ?": "sv-immigration-16",
    "Cửa dành cho khách nước ngoài ở đâu?": "sv-immigration-17",
    "Xe của tôi đang đợi ngoài kia.": "sv-immigration-18",
    "Tôi đi công tác theo lời mời của công ty.": "sv-immigration-19",
    "Đây là thư mời của công ty tôi.": "sv-immigration-20",
    "Tôi không nói tiếng Anh giỏi.": "sv-immigration-21",
    "Xin lỗi, tôi quên mang theo bản khai.": "sv-immigration-22",
    "Tôi cần điền tờ khai ở đâu ạ?": "sv-immigration-23",
    "Tôi có quá thời hạn visa không?": "sv-immigration-24",
    "Cảm ơn, chúc anh một ngày tốt lành.": "sv-immigration-25",
    "Mấy giờ trả phòng ạ?": "sv-hotel-07",
    "Tôi có thể để hành lý lại sau khi trả phòng không?": "sv-hotel-08",
    "Tôi muốn đổi phòng khác.": "sv-hotel-09",
    "Máy lạnh trong phòng không chạy.": "sv-hotel-10",
    "Wifi trong phòng không vào được.": "sv-hotel-11",
    "Vòi nước nóng không có nước.": "sv-hotel-12",
    "Có thể gọi giúp tôi một chiếc taxi không?": "sv-hotel-13",
    "Tôi muốn gọi thêm một chăn nữa.": "sv-hotel-14",
    "Cho tôi xin thêm một cái khăn tắm.": "sv-hotel-15",
    "Có bữa sáng không ạ?": "sv-hotel-16",
    "Bữa sáng bắt đầu từ mấy giờ?": "sv-hotel-17",
    "Nhân viên dọn phòng có thể đến lúc chiều không?": "sv-hotel-18",
    "Tôi muốn ở thêm một đêm.": "sv-hotel-19",
    "Có phòng trống cho tối nay không?": "sv-hotel-20",
    "Giá phòng một đêm là bao nhiêu?": "sv-hotel-21",
    "Tôi có thể thanh toán bằng thẻ không?": "sv-hotel-22",
    "Cho tôi xin hóa đơn ạ.": "sv-hotel-23",
    "Tôi muốn trả phòng sớm.": "sv-hotel-24",
    "Thang máy ở đâu ạ?": "sv-hotel-25",
    "Có thể gửi giúp tôi đồ giặt là không?": "sv-hotel-26",
    "Phòng tôi ở hướng nào ạ?": "sv-hotel-27",
    "Két an toàn dùng thế nào ạ?": "sv-hotel-28",
    "Tôi để quên điện thoại trong phòng.": "sv-hotel-29",
    "Cảm ơn, tôi rất hài lòng với khách sạn này.": "sv-hotel-30",
    "Mình không ăn thịt heo.": "sv-restaurant-07",
    "Có món nào chay không ạ?": "sv-restaurant-08",
    "Cho mình thêm một bát cơm nữa.": "sv-restaurant-09",
    "Cho mình xin thêm nước.": "sv-restaurant-10",
    "Cho mình xin thêm đũa.": "sv-restaurant-11",
    "Quán có bia không ạ?": "sv-restaurant-12",
    "Món này làm bằng gì ạ?": "sv-restaurant-13",
    "Cho mình một phần gỏi cuốn.": "sv-restaurant-14",
    "Mình muốn tính tiền.": "sv-restaurant-15",
    "Mình trả tiền mặt nhé.": "sv-restaurant-16",
    "Chúng tôi chia đôi hóa đơn nhé.": "sv-restaurant-17",
    "Có cộng tiền nước vào chưa ạ?": "sv-restaurant-18",
    "Món này ngon quá!": "sv-restaurant-19",
    "Cho mình gói mang về.": "sv-restaurant-20",
    "Bàn này còn trống không ạ?": "sv-restaurant-21",
    "Chúng tôi bốn người, có bàn không ạ?": "sv-restaurant-22",
    "Mình phải chờ bao lâu?": "sv-restaurant-23",
    "Cho mình một ly trà đá.": "sv-restaurant-24",
    "Có thể bớt muối giúp mình không?": "sv-restaurant-25",
    "Mình muốn thêm nước mắm.": "sv-restaurant-26",
    "Mấy giờ quán đóng cửa ạ?": "sv-restaurant-27",
    "Chỗ rửa tay ở đâu ạ?": "sv-restaurant-28",
    "Hóa đơn của mình có bị tính nhầm không?": "sv-restaurant-29",
    "Cảm ơn, đồ ăn rất ngon ạ.": "sv-restaurant-30",
    "Cho mình mượn mũ bảo hiểm với.": "sv-transport-07",
    "Bác chạy chậm một chút nhé.": "sv-transport-08",
    "Tôi chưa đến nơi, đi tiếp giúp tôi.": "sv-transport-09",
    "Đồng hồ tính tiền bao nhiêu rồi ạ?": "sv-transport-10",
    "Tôi trả bằng tiền mặt nhé.": "sv-transport-11",
    "Cho tôi xin hóa đơn.": "sv-transport-12",
    "Đây có phải bến xe buýt không ạ?": "sv-transport-13",
    "Xe buýt số mấy đi đến đây?": "sv-transport-14",
    "Tôi muốn mua vé xe buýt.": "sv-transport-15",
    "Bến xe cách đây bao xa?": "sv-transport-16",
    "Tôi muốn thuê xe máy một ngày.": "sv-transport-17",
    "Thuê xe bao nhiêu tiền một ngày ạ?": "sv-transport-18",
    "Có cần giữ hộ chiếu không ạ?": "sv-transport-19",
    "Xe này đổ xăng ở đâu ạ?": "sv-transport-20",
    "Tôi bị lạc đường rồi.": "sv-transport-21",
    "Chỉ giúp tôi đường về khách sạn.": "sv-transport-22",
    "Chỗ đỗ xe ở đâu ạ?": "sv-transport-23",
    "Anh có thể đợi tôi năm phút không?": "sv-transport-24",
    "Cảm ơn anh, tôi đến nơi rồi.": "sv-transport-25",
    "Có trà sữa không ạ?": "sv-cafe-07",
    "Cho mình ít đá riêng.": "sv-cafe-08",
    "Mình không uống đá.": "sv-cafe-09",
    "Cho mình một ly nước cam tươi.": "sv-cafe-10",
    "Có nước dừa không ạ?": "sv-cafe-11",
    "Quán có đồ ăn sáng không ạ?": "sv-cafe-12",
    "Cho mình một ổ bánh mì.": "sv-cafe-13",
    "Mật khẩu wifi là gì ạ?": "sv-cafe-14",
    "Chỗ cắm sạc ở đâu ạ?": "sv-cafe-15",
    "Quán mở cửa đến mấy giờ?": "sv-cafe-16",
    "Cho mình xin hóa đơn.": "sv-cafe-17",
    "Mình ngồi đây được không?": "sv-cafe-18",
    "Cho mình mang đi nhé.": "sv-cafe-19",
    "Cà phê ngon quá, cho thêm một ly.": "sv-cafe-20",
    "Có loại không caffeine không ạ?": "sv-cafe-21",
    "Cho mình ít đường riêng.": "sv-cafe-22",
    "Có bánh ngọt không ạ?": "sv-cafe-23",
    "Mình trả bằng ví điện tử nhé.": "sv-cafe-24",
    "Cảm ơn chị, quán đẹp quá.": "sv-cafe-25",
    "Cho mình thử áo này nhé.": "sv-shopping-07",
    "Phòng thử đồ ở đâu ạ?": "sv-shopping-08",
    "Cái này hơi chật, có cỡ L không?": "sv-shopping-09",
    "Tôi mua cái này.": "sv-shopping-10",
    "Có bảo hành không ạ?": "sv-shopping-11",
    "Tôi muốn trả lại hàng.": "sv-shopping-12",
    "Cái này bị lỗi.": "sv-shopping-13",
    "Cho mình xin hóa đơn nhé.": "sv-shopping-14",
    "Có nhận chuyển khoản không ạ?": "sv-shopping-15",
    "Có quét mã QR không ạ?": "sv-shopping-16",
    "Mình trả tiền mặt.": "sv-shopping-17",
    "Cho mình một cái túi.": "sv-shopping-18",
    "Chợ này mở đến mấy giờ?": "sv-shopping-19",
    "Mình đang tìm quầy trái cây.": "sv-shopping-20",
    "Cân giúp mình một ký xoài.": "sv-shopping-21",
    "Có mặc cả được không ạ?": "sv-shopping-22",
    "Mình lấy hai cái.": "sv-shopping-23",
    "Có size giày 39 không ạ?": "sv-shopping-24",
    "Giá này là giá cuối chưa ạ?": "sv-shopping-25",
    "Cho mình xem thêm mẫu khác.": "sv-shopping-26",
    "Tôi muốn đổi sang cái khác.": "sv-shopping-27",
    "Có giao hàng tận nơi không ạ?": "sv-shopping-28",
    "Chỗ đổi trả hàng ở đâu ạ?": "sv-shopping-29",
    "Cảm ơn, mình sẽ quay lại.": "sv-shopping-30",
    "Tôi bị ho và sổ mũi.": "sv-hospital-07",
    "Tôi bị tiêu chảy.": "sv-hospital-08",
    "Tôi bị chóng mặt.": "sv-hospital-09",
    "Tôi bị dị ứng với hải sản.": "sv-hospital-10",
    "Tôi đang uống thuốc này.": "sv-hospital-11",
    "Tôi có bảo hiểm du lịch.": "sv-hospital-12",
    "Tôi cần mua thuốc giảm đau.": "sv-hospital-13",
    "Nhà thuốc gần nhất ở đâu ạ?": "sv-hospital-14",
    "Có ai nói được tiếng Anh không ạ?": "sv-hospital-15",
    "Tối nay tôi phải dùng thuốc mấy lần?": "sv-hospital-16",
    "Tôi bị thương ở chân.": "sv-hospital-17",
    "Tôi bị bỏng tay.": "sv-hospital-18",
    "Tôi cần tiêm phòng uốn ván.": "sv-hospital-19",
    "Chi phí khám bệnh là bao nhiêu?": "sv-hospital-20",
    "Có phòng cấp cứu không ạ?": "sv-hospital-21",
    "Tôi cần phẫu thuật không?": "sv-hospital-22",
    "Tôi muốn nhận kết quả xét nghiệm.": "sv-hospital-23",
    "Bác sĩ kê đơn cho tôi nhé.": "sv-hospital-24",
    "Cảm ơn bác sĩ, tôi thấy đỡ hơn rồi.": "sv-hospital-25",
    "Tôi bị cướp giật điện thoại.": "sv-emergency-07",
    "Tôi bị trộm đồ trong phòng.": "sv-emergency-08",
    "Xin nhường đường, tôi cần đi gấp.": "sv-emergency-09",
    "Tôi cần gặp cảnh sát du lịch.": "sv-emergency-10",
    "Nhà tôi ở địa chỉ này.": "sv-emergency-11",
    "Đây là số điện thoại của tôi.": "sv-emergency-12",
    "Tôi không biết tiếng Việt nhiều.": "sv-emergency-13",
    "Bệnh viện gần nhất ở đâu?": "sv-emergency-14",
    "Đại sứ quán Hàn Quốc ở đâu?": "sv-emergency-15",
    "Có ai biết tiếng Anh ở đây không?": "sv-emergency-16",
    "Tôi muốn khai báo mất giấy tờ.": "sv-emergency-17",
    "Làm ơn gọi người phiên dịch.": "sv-emergency-18",
    "Tôi an toàn rồi, cảm ơn mọi người.": "sv-emergency-19",
    "Tôi sẽ đến đồn cảnh sát.": "sv-emergency-20",
    "Tôi mua vé khứ hồi được không?": "sv-train-06",
    "Có giảm giá cho sinh viên không?": "sv-train-07",
    "Tôi muốn mua vé cho hai người lớn và một trẻ em.": "sv-train-08",
    "Lên tàu ở sân ga số mấy ạ?": "sv-train-09",
    "Tàu này dừng ở những ga nào?": "sv-train-10",
    "Ga tiếp theo là ga nào?": "sv-train-11",
    "Tôi nên xuống ở ga nào để vào phố cổ?": "sv-train-12",
    "Tàu bị hoãn bao lâu ạ?": "sv-train-13",
    "Thông báo nói tàu đến muộn mấy mươi phút?": "sv-train-14",
    "Có ai biết tàu đến đúng giờ không?": "sv-train-15",
    "Tôi không nghe rõ thông báo trên loa.": "sv-train-16",
    "Xin hãy nhắc lại ga cuối cùng.": "sv-train-17",
    "Cho tôi xem vé của tôi kiểm tra nhé.": "sv-train-18",
    "Tôi để quên áo khoác trên tàu.": "sv-train-19",
    "Tôi để quên túi xách trên ghế.": "sv-train-20",
    "Có phòng chờ nào ở đây không?": "sv-train-21",
    "Phòng chờ có điều hòa ở đâu ạ?": "sv-train-22",
    "Tôi muốn gửi hành lý lên toa hành lý.": "sv-train-23",
    "Tôi có thể mang bao nhiêu cân hành lý?": "sv-train-24",
    "Hành lý này có quá cồng kềnh không?": "sv-train-25",
    "Tôi muốn mua đồ ăn trên tàu.": "sv-train-26",
    "Xe bán hàng rong đi qua toa này chưa?": "sv-train-27",
    "Cho tôi thêm cốc nước nóng.": "sv-train-28",
    "Nhà vệ sinh trên tàu ở toa nào?": "sv-train-29",
    "Có chỗ sạc điện thoại trên tàu không?": "sv-train-30",
    "Ổ cắm ở đâu trên toa giường nằm?": "sv-train-31",
    "Tôi muốn đổi sang toa khác được không?": "sv-train-32",
    "Chỗ của tôi bị người khác ngồi rồi.": "sv-train-33",
    "Tôi có thể đổi chỗ với bạn này không?": "sv-train-34",
    "Tôi bị say tàu, có túi nilon không ạ?": "sv-train-35",
    "Cho tôi xin viên thuốc chống say.": "sv-train-36",
    "Tàu có dừng lâu ở ga này không?": "sv-train-37",
    "Có đủ thời gian xuống mua đồ không?": "sv-train-38",
    "Tôi muốn xuống ga này chơi rồi lên lại.": "sv-train-39",
    "Vé của tôi có được lên tàu muộn không?": "sv-train-40",
    "Tôi bị trễ tàu rồi, phải làm sao?": "sv-train-41",
    "Tôi có thể mua lại vé mới không?": "sv-train-42",
    "Quầy bán vé đóng cửa lúc mấy giờ?": "sv-train-43",
    "Có máy bán vé tự động không?": "sv-train-44",
    "Máy bán vé chỉ nhận tiền xu à?": "sv-train-45",
    "Máy này không trả lại tiền thừa.": "sv-train-46",
    "Tôi cần xuất trình giấy tờ gì khi lên tàu?": "sv-train-47",
    "Tôi đặt vé online rồi cần in ra không?": "sv-train-48",
    "Tôi chỉ có mã đặt chỗ trên điện thoại.": "sv-train-49",
    "Tàu giường nằm có chăn không ạ?": "sv-train-50",
    "Tôi muốn đổi toa giường nằm.": "sv-train-51",
    "Toa này có ồn không, tôi muốn ngủ?": "sv-train-52",
    "Tôi muốn mua suất ăn nóng.": "sv-train-53",
    "Cơm trên tàu có chay không?": "sv-train-54",
    "Tôi không ăn được đồ cay.": "sv-train-55",
    "Xin lỗi, tôi đi nhầm chỗ rồi.": "sv-train-56",
    "Tôi ngồi nhầm toa rồi phải không?": "sv-train-57",
    "Toa số sáu ở phía nào vậy ạ?": "sv-train-58",
    "Tàu có dừng đủ lâu để kịp xuống không?": "sv-train-59",
    "Làm ơn ra hiệu khi gần tới ga tôi xuống.": "sv-train-60",
    "Bạn có thể gọi tôi khi tới ga không?": "sv-train-61",
    "Tàu đến ga này lúc nửa đêm đúng không?": "sv-train-62",
    "Tôi muốn hỏi đường ra cổng ga.": "sv-train-63",
    "Cổng soát vé ở tầng mấy ạ?": "sv-train-64",
    "Tôi cần gọi taxi từ cổng ga.": "sv-train-65",
    "Bến xe buýt gần ga nhất ở đâu?": "sv-train-66",
    "Có tủ gửi hành lý tự động không?": "sv-train-67",
    "Tôi muốn cất hành lý ở tủ trong ga.": "sv-train-68",
    "Tủ này khóa bằng mã số phải không?": "sv-train-69",
    "Tôi không thích đồ cay.": "pt-b-11-ex1",
    "Tôi không thích trời mưa.": "pt-b-11-ex2",
    "Đây có phải là khách sạn không?": "pt-t-11-ex1",
    "Đây có phải là ga Hà Nội không?": "pt-t-11-ex2",
    "Anh có phiền đợi tôi năm phút không ạ?": "pt-p-11-ex1",
    "Chị có phiền cho tôi ngồi đây không ạ?": "pt-p-11-ex2",
    "Cho hỏi, công viên có mở cửa hôm nay không?": "pt-qu-011-ex1",
    "Cho hỏi, bảo tàng có mở cửa hôm nay không?": "pt-qu-011-ex2",
    "Thật ra, cái áo này mới hơn.": "pt-op-011-ex1",
    "Thật ra, cái điện thoại này mới hơn.": "pt-op-011-ex2",
    "Hôm qua tôi đến bãi biển để uống nước dừa nên thấy hào hứng.": "pt-st-011-ex1",
    "Hôm qua tôi đến đường ven hồ để đi xe đạp nên thấy hào hứng.": "pt-st-011-ex2",
    "Tối nay mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-011-ex1",
    "Tối nay mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-011-ex2",
    "Tôi sẽ kiểm tra lại hợp đồng ngày mai.": "pt-wo-011-ex1",
    "Em sẽ kiểm tra lại hợp đồng ngày mai.": "pt-wo-011-ex2",
    "Tôi hay thấy buồn vào buổi chiều ở công viên.": "pt-em-011-ex1",
    "Tôi hay thấy buồn vào buổi chiều ở nhà bạn.": "pt-em-011-ex2",
    "Tôi muốn mua cái áo vì nó sạch.": "pt-sh-011-ex1",
    "Tôi muốn mua cái bàn vì nó sạch.": "pt-sh-011-ex2",
    "Tôi bị sốt từ tối qua nên phải đến phòng khám.": "pt-he-011-ex1",
    "Tôi bị sốt từ tối qua nên phải đến nhà thuốc.": "pt-he-011-ex2",
    "Tôi sẽ gọi cho mẹ ở bến xe lát nữa.": "pt-ph-011-ex1",
    "Tôi sẽ gọi cho mẹ ở rạp chiếu phim lát nữa.": "pt-ph-011-ex2",
    "Tôi thấy cái bút này tốt hơn cái kia nhiều.": "pt-cmp-011-ex1",
    "Tôi thấy cái ghế này tốt hơn cái kia nhiều.": "pt-cmp-011-ex2",
    "Nếu ngày mai trời đẹp, tôi sẽ học bài ở nhà.": "pt-cond-011-ex1",
    "Nếu ngày mai trời đẹp, tôi sẽ chơi game ở nhà.": "pt-cond-011-ex2",
    "Tôi nghĩ bạn nên đọc thêm sau giờ làm.": "pt-adv-011-ex1",
    "Tôi nghĩ bạn nên viết thêm sau giờ làm.": "pt-adv-011-ex2",
    "Sau khi đọc xong, tôi sẽ về nhà chiều thứ Sáu.": "pt-seq-011-ex1",
    "Sau khi viết xong, tôi sẽ về nhà chiều thứ Sáu.": "pt-seq-011-ex2",
    "Tôi muốn một ly cà phê.": "pt-b-12-ex1",
    "Tôi muốn học tiếng Việt.": "pt-b-12-ex2",
    "Trạm tiếp theo là Bến Thành.": "pt-t-12-ex1",
    "Trạm tiếp theo là công viên.": "pt-t-12-ex2",
    "Cho phép tôi được mời anh một ly cà phê.": "pt-p-12-ex1",
    "Cho phép tôi được trả lời trước.": "pt-p-12-ex2",
    "Cho hỏi, chợ Bến Thành có mở cửa ngày mai không?": "pt-qu-012-ex1",
    "Cho hỏi, thư viện có mở cửa ngày mai không?": "pt-qu-012-ex2",
    "Thật ra, cái điện thoại này tốt hơn.": "pt-op-012-ex1",
    "Thật ra, cái áo này tốt hơn.": "pt-op-012-ex2",
    "Hôm qua tôi đến ngân hàng để đổi tiền nên thấy nhẹ nhõm.": "pt-st-012-ex1",
    "Hôm qua tôi đến bưu điện để gửi bưu kiện nên thấy nhẹ nhõm.": "pt-st-012-ex2",
    "Tối nay mình chụp ảnh ở phố đi bộ nhé?": "pt-so-012-ex1",
    "Tối nay mình chụp ảnh ở phố cổ nhé?": "pt-so-012-ex2",
    "Tôi sẽ kiểm tra lại hợp đồng tháng này.": "pt-wo-012-ex1",
    "Em sẽ kiểm tra lại hợp đồng tháng này.": "pt-wo-012-ex2",
    "Tôi hay thấy buồn vào buổi tối ở nhà bạn.": "pt-em-012-ex1",
    "Tôi hay thấy buồn vào buổi tối ở buổi tiệc.": "pt-em-012-ex2",
    "Tôi muốn mua cái ghế vì nó êm.": "pt-sh-012-ex1",
    "Tôi muốn mua đôi giày vì nó êm.": "pt-sh-012-ex2",
    "Tôi bị sốt từ hôm kia nên phải đến nhà thuốc.": "pt-he-012-ex1",
    "Tôi bị sốt từ hôm kia nên phải đến bệnh viện.": "pt-he-012-ex2",
    "Tôi sẽ gọi cho mẹ ở rạp chiếu phim sáng mai.": "pt-ph-012-ex1",
    "Tôi sẽ gọi cho mẹ ở nhà sáng mai.": "pt-ph-012-ex2",
    "Tôi thấy cái bàn này gọn hơn cái kia nhiều.": "pt-cmp-012-ex1",
    "Tôi thấy cái túi này gọn hơn cái kia nhiều.": "pt-cmp-012-ex2",
    "Nếu ngày mai trời có bão, tôi sẽ gọi điện ở nhà.": "pt-cond-012-ex1",
    "Nếu ngày mai trời có bão, tôi sẽ viết báo cáo ở nhà.": "pt-cond-012-ex2",
    "Tôi nghĩ bạn nên tìm thêm lúc rảnh rỗi.": "pt-adv-012-ex1",
    "Tôi nghĩ bạn nên gọi thêm lúc rảnh rỗi.": "pt-adv-012-ex2",
    "Sau khi tìm xong, tôi sẽ về nhà tối thứ Bảy.": "pt-seq-012-ex1",
    "Sau khi gọi xong, tôi sẽ về nhà tối thứ Bảy.": "pt-seq-012-ex2",
    "Tôi cần một bản đồ.": "pt-b-13-ex1",
    "Tôi cần gọi xe.": "pt-b-13-ex2",
    "Cho tôi xuống ở chợ nhé.": "pt-t-13-ex1",
    "Cho tôi xuống ở khách sạn thứ hai.": "pt-t-13-ex2",
    "Xin lỗi, tôi có thể ngắt lời một chút không ạ?": "pt-p-13-ex1",
    "Xin lỗi, tôi có thể ngắt lời một chút không, tôi có thêm một ý.": "pt-p-13-ex2",
    "Cho hỏi, hiệu sách có mở cửa tối nay không?": "pt-qu-013-ex1",
    "Cho hỏi, phòng khám có mở cửa tối nay không?": "pt-qu-013-ex2",
    "Theo tôi, quyển sách này hay hơn.": "pt-op-013-ex1",
    "Theo tôi, cái điện thoại này hay hơn.": "pt-op-013-ex2",
    "Sáng nay tôi đến nhà ga để mua vé tàu nên thấy vui.": "pt-st-013-ex1",
    "Sáng nay tôi đến tiệm cắt tóc để cắt tóc nên thấy vui.": "pt-st-013-ex2",
    "Tối nay mình xem triển lãm ở bảo tàng nhé?": "pt-so-013-ex1",
    "Tối nay mình xem triển lãm ở phòng tranh nhé?": "pt-so-013-ex2",
    "Tôi sẽ gọi cho khách hàng sáng mai.": "pt-wo-013-ex1",
    "Em sẽ gọi cho khách hàng sáng mai.": "pt-wo-013-ex2",
    "Tôi hay thấy buồn vào cuối tuần ở buổi tiệc.": "pt-em-013-ex1",
    "Tôi hay thấy buồn vào cuối tuần ở cuộc họp.": "pt-em-013-ex2",
    "Tôi cần mua cái áo vì nó rẻ.": "pt-sh-013-ex1",
    "Tôi cần mua cái túi vì nó rẻ.": "pt-sh-013-ex2",
    "Tôi bị sốt từ tuần trước nên phải đến bệnh viện.": "pt-he-013-ex1",
    "Tôi bị sốt từ tuần trước nên phải đến phòng khám.": "pt-he-013-ex2",
    "Tôi sẽ gọi cho mẹ ở nhà chiều nay.": "pt-ph-013-ex1",
    "Tôi sẽ gọi cho mẹ ở văn phòng chiều nay.": "pt-ph-013-ex2",
    "Tôi nghĩ cái điện thoại này rẻ hơn cái kia nhiều.": "pt-cmp-013-ex1",
    "Tôi nghĩ cái ví này rẻ hơn cái kia nhiều.": "pt-cmp-013-ex2",
    "Nếu cuối tuần trời mưa, tôi sẽ nấu ăn ở nhà.": "pt-cond-013-ex1",
    "Nếu cuối tuần trời mưa, tôi sẽ đọc sách ở nhà.": "pt-cond-013-ex2",
    "Theo mình, bạn nên hỏi thêm vào buổi sáng.": "pt-adv-013-ex1",
    "Theo mình, bạn nên đặt thêm vào buổi sáng.": "pt-adv-013-ex2",
    "Sau khi hỏi xong, tôi sẽ đi ngủ vào buổi sáng.": "pt-seq-013-ex1",
    "Sau khi đặt xong, tôi sẽ đi ngủ vào buổi sáng.": "pt-seq-013-ex2",
    "Tôi có thể vào không?": "pt-b-14-ex1",
    "Tôi có thể xem thực đơn không?": "pt-b-14-ex2",
    "Tôi muốn mua hai vé.": "pt-t-14-ex1",
    "Tôi muốn mua vé khứ hồi.": "pt-t-14-ex2",
    "Tôi muốn xin ý kiến anh về cách triển khai dự án.": "pt-p-14-ex1",
    "Tôi muốn xin ý kiến chị về hợp đồng này.": "pt-p-14-ex2",
    "Cho hỏi, tiệm giặt ủi có mở cửa sáng mai không?": "pt-qu-014-ex1",
    "Cho hỏi, tiệm cắt tóc có mở cửa sáng mai không?": "pt-qu-014-ex2",
    "Theo tôi, cái áo này rẻ hơn.": "pt-op-014-ex1",
    "Theo tôi, cái túi này rẻ hơn.": "pt-op-014-ex2",
    "Sáng nay tôi đến tiệm giặt ủi để giặt quần áo nên thấy buồn.": "pt-st-014-ex1",
    "Sáng nay tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy buồn.": "pt-st-014-ex2",
    "Tối nay mình mua sắm ở trung tâm thương mại nhé?": "pt-so-014-ex1",
    "Tối nay mình mua sắm ở siêu thị nhé?": "pt-so-014-ex2",
    "Tôi sẽ gọi cho khách hàng chiều nay.": "pt-wo-014-ex1",
    "Em sẽ gọi cho khách hàng chiều nay.": "pt-wo-014-ex2",
    "Tôi hay thấy buồn vào ngày nghỉ ở cuộc họp.": "pt-em-014-ex1",
    "Tôi hay thấy buồn vào ngày nghỉ ở sân bay.": "pt-em-014-ex2",
    "Tôi cần mua cái ô vì nó bền.": "pt-sh-014-ex1",
    "Tôi cần mua đôi giày vì nó bền.": "pt-sh-014-ex2",
    "Tôi bị sốt từ trưa nay nên phải đến phòng khám.": "pt-he-014-ex1",
    "Tôi bị sốt từ trưa nay nên phải đến nhà thuốc.": "pt-he-014-ex2",
    "Tôi sẽ gọi cho mẹ ở văn phòng tối nay.": "pt-ph-014-ex1",
    "Tôi sẽ gọi cho mẹ ở quán cà phê tối nay.": "pt-ph-014-ex2",
    "Tôi nghĩ chìa khóa này đẹp hơn cái kia nhiều.": "pt-cmp-014-ex1",
    "Tôi nghĩ hộ chiếu này đẹp hơn cái kia nhiều.": "pt-cmp-014-ex2",
    "Nếu cuối tuần trời nắng to, tôi sẽ xem phim ở nhà.": "pt-cond-014-ex1",
    "Nếu cuối tuần trời nắng to, tôi sẽ ngủ ở nhà.": "pt-cond-014-ex2",
    "Theo mình, bạn nên gửi thêm vào buổi trưa.": "pt-adv-014-ex1",
    "Theo mình, bạn nên sửa thêm vào buổi trưa.": "pt-adv-014-ex2",
    "Sau khi gửi xong, tôi sẽ đi ngủ vào buổi trưa.": "pt-seq-014-ex1",
    "Sau khi sửa xong, tôi sẽ đi ngủ vào buổi trưa.": "pt-seq-014-ex2",
    "Bạn có thể nói chậm không?": "pt-b-15-ex1",
    "Bạn có thể giúp tôi không?": "pt-b-15-ex2",
    "Vé đi Huế bao nhiêu tiền?": "pt-t-15-ex1",
    "Vé đi Phú Quốc bao nhiêu tiền?": "pt-t-15-ex2",
    "Theo tôi, chúng ta nên bắt đầu sớm.": "pt-p-15-ex1",
    "Theo tôi, phương án này hiệu quả hơn.": "pt-p-15-ex2",
    "Cho hỏi, nhà ga có mở cửa chiều nay không?": "pt-qu-015-ex1",
    "Cho hỏi, bến xe có mở cửa chiều nay không?": "pt-qu-015-ex2",
    "Theo tôi, cái áo này đẹp hơn.": "pt-op-015-ex1",
    "Theo tôi, cái túi này đẹp hơn.": "pt-op-015-ex2",
    "Sáng nay tôi đến phòng khám răng để khám răng nên thấy mệt.": "pt-st-015-ex1",
    "Sáng nay tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy mệt.": "pt-st-015-ex2",
    "Tối nay mình mua hoa ở chợ hoa nhé?": "pt-so-015-ex1",
    "Tối nay mình mua hoa ở tiệm hoa nhé?": "pt-so-015-ex2",
    "Tôi sẽ gọi cho khách hàng tuần sau.": "pt-wo-015-ex1",
    "Em sẽ gọi cho khách hàng tuần sau.": "pt-wo-015-ex2",
    "Tôi hay thấy buồn mỗi tối ở sân bay.": "pt-em-015-ex1",
    "Tôi hay thấy buồn mỗi tối ở bệnh viện.": "pt-em-015-ex2",
    "Tôi cần mua cái điện thoại vì nó mới.": "pt-sh-015-ex1",
    "Tôi cần mua đôi giày vì nó mới.": "pt-sh-015-ex2",
    "Tôi bị sốt từ chiều qua nên phải đến nhà thuốc.": "pt-he-015-ex1",
    "Tôi bị sốt từ chiều qua nên phải đến bệnh viện.": "pt-he-015-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở quán cà phê bây giờ.": "pt-ph-015-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở trường bây giờ.": "pt-ph-015-ex2",
    "Tôi nghĩ cái ô này bền hơn cái kia nhiều.": "pt-cmp-015-ex1",
    "Tôi nghĩ quyển sách này bền hơn cái kia nhiều.": "pt-cmp-015-ex2",
    "Nếu cuối tuần trời lạnh, tôi sẽ làm việc ở nhà.": "pt-cond-015-ex1",
    "Nếu cuối tuần trời lạnh, tôi sẽ nghe nhạc ở nhà.": "pt-cond-015-ex2",
    "Theo mình, bạn nên thử thêm vào buổi chiều.": "pt-adv-015-ex1",
    "Theo mình, bạn nên chọn thêm vào buổi chiều.": "pt-adv-015-ex2",
    "Sau khi thử xong, tôi sẽ đi ngủ vào buổi chiều.": "pt-seq-015-ex1",
    "Sau khi chọn xong, tôi sẽ đi ngủ vào buổi chiều.": "pt-seq-015-ex2",
    "Tôi phải đi làm rồi.": "pt-b-16-ex1",
    "Tôi phải về nhà sớm.": "pt-b-16-ex2",
    "Tàu khởi hành lúc sáu giờ sáng.": "pt-t-16-ex1",
    "Tàu khởi hành lúc chín giờ tối.": "pt-t-16-ex2",
    "Tôi đồng ý với ý kiến của anh.": "pt-p-16-ex1",
    "Tôi đồng ý với đề xuất của chị.": "pt-p-16-ex2",
    "Cho hỏi, bưu điện có mở cửa cuối tuần không?": "pt-qu-016-ex1",
    "Cho hỏi, ngân hàng có mở cửa cuối tuần không?": "pt-qu-016-ex2",
    "Theo tôi, cái túi này tiện hơn.": "pt-op-016-ex1",
    "Theo tôi, cái điện thoại này tiện hơn.": "pt-op-016-ex2",
    "Sáng nay tôi đến quán phở để ăn một tô phở nên thấy lo.": "pt-st-016-ex1",
    "Sáng nay tôi đến quán cà phê để uống một ly cà phê nên thấy lo.": "pt-st-016-ex2",
    "Tối nay mình tập thể dục ở công viên nhé?": "pt-so-016-ex1",
    "Tối nay mình tập thể dục ở phòng tập gym nhé?": "pt-so-016-ex2",
    "Tôi sẽ gọi cho khách hàng trước thứ Sáu.": "pt-wo-016-ex1",
    "Em sẽ gọi cho khách hàng trước thứ Sáu.": "pt-wo-016-ex2",
    "Tôi hay thấy buồn vào sáng chủ nhật ở bệnh viện.": "pt-em-016-ex1",
    "Tôi hay thấy buồn vào sáng chủ nhật ở đám cưới.": "pt-em-016-ex2",
    "Tôi cần mua cái áo vì nó đẹp.": "pt-sh-016-ex1",
    "Tôi cần mua cái túi vì nó đẹp.": "pt-sh-016-ex2",
    "Tôi bị sốt từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-016-ex1",
    "Tôi bị sốt từ sáng hôm kia nên phải đến phòng khám.": "pt-he-016-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở trường ngay bây giờ.": "pt-ph-016-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở công viên ngay bây giờ.": "pt-ph-016-ex2",
    "Tôi nghĩ cái áo này nhẹ hơn cái kia nhiều.": "pt-cmp-016-ex1",
    "Tôi nghĩ chai nước này nhẹ hơn cái kia nhiều.": "pt-cmp-016-ex2",
    "Nếu cuối tuần trời nóng, tôi sẽ tập thể dục ở nhà.": "pt-cond-016-ex1",
    "Nếu cuối tuần trời nóng, tôi sẽ dọn nhà ở nhà.": "pt-cond-016-ex2",
    "Theo mình, bạn nên mang thêm vào buổi tối.": "pt-adv-016-ex1",
    "Theo mình, bạn nên gặp thêm vào buổi tối.": "pt-adv-016-ex2",
    "Sau khi mang xong, tôi sẽ đi ngủ vào buổi tối.": "pt-seq-016-ex1",
    "Sau khi dọn xong, tôi sẽ đi ngủ vào buổi tối.": "pt-seq-016-ex2",
    "Tôi đang ăn cơm.": "pt-b-17-ex1",
    "Tôi đang chờ bạn.": "pt-b-17-ex2",
    "Xe buýt số mấy đi Bến Nghé?": "pt-t-17-ex1",
    "Xe buýt số mấy đi phố cổ?": "pt-t-17-ex2",
    "Tôi không đồng ý lắm với cách làm này.": "pt-p-17-ex1",
    "Tôi không đồng ý lắm với con số trong báo cáo.": "pt-p-17-ex2",
    "Cho hỏi, nhà thuốc có mở cửa tối thứ Sáu không?": "pt-qu-017-ex1",
    "Cho hỏi, siêu thị có mở cửa tối thứ Sáu không?": "pt-qu-017-ex2",
    "Theo tôi, cái điện thoại này nhanh hơn.": "pt-op-017-ex1",
    "Theo tôi, cái máy tính này nhanh hơn.": "pt-op-017-ex2",
    "Sáng nay tôi đến quán bún chả để ăn bún chả nên thấy hồi hộp.": "pt-st-017-ex1",
    "Sáng nay tôi đến quán cơm tấm để ăn cơm tấm nên thấy hồi hộp.": "pt-st-017-ex2",
    "Tối nay mình đọc sách ở thư viện nhé?": "pt-so-017-ex1",
    "Tối nay mình đọc sách ở quán cà phê sách nhé?": "pt-so-017-ex2",
    "Tôi sẽ gọi cho khách hàng ngày mai.": "pt-wo-017-ex1",
    "Em sẽ gọi cho khách hàng ngày mai.": "pt-wo-017-ex2",
    "Tôi hay thấy mệt vào buổi sáng ở công viên.": "pt-em-017-ex1",
    "Tôi hay thấy mệt vào buổi sáng ở nhà bạn.": "pt-em-017-ex2",
    "Tôi cần mua cái túi vì nó nhẹ.": "pt-sh-017-ex1",
    "Tôi cần mua đôi giày vì nó nhẹ.": "pt-sh-017-ex2",
    "Tôi bị ho từ hôm qua nên phải đến phòng khám.": "pt-he-017-ex1",
    "Tôi bị ho từ hôm qua nên phải đến nhà thuốc.": "pt-he-017-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở công viên hôm nay.": "pt-ph-017-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở sân bay hôm nay.": "pt-ph-017-ex2",
    "Tôi nghĩ cái bút này tiện hơn cái kia nhiều.": "pt-cmp-017-ex1",
    "Tôi nghĩ cái ghế này tiện hơn cái kia nhiều.": "pt-cmp-017-ex2",
    "Nếu cuối tuần trời đẹp, tôi sẽ học bài ở nhà.": "pt-cond-017-ex1",
    "Nếu cuối tuần trời đẹp, tôi sẽ chơi game ở nhà.": "pt-cond-017-ex2",
    "Theo mình, bạn nên ăn thêm vào cuối tuần.": "pt-adv-017-ex1",
    "Theo mình, bạn nên uống thêm vào cuối tuần.": "pt-adv-017-ex2",
    "Sau khi ăn xong, tôi sẽ đi ngủ vào cuối tuần.": "pt-seq-017-ex1",
    "Sau khi uống xong, tôi sẽ đi ngủ vào cuối tuần.": "pt-seq-017-ex2",
    "Tôi đã ăn rồi.": "pt-b-18-ex1",
    "Tôi đã đặt phòng rồi.": "pt-b-18-ex2",
    "Tôi muốn đặt bàn tối nay.": "pt-t-18-ex1",
    "Tôi muốn đặt vé tàu cho ngày mai.": "pt-t-18-ex2",
    "Tôi e rằng chúng tôi không kịp tiến độ.": "pt-p-18-ex1",
    "Tôi e rằng giá này hơi cao.": "pt-p-18-ex2",
    "Cho hỏi, công viên có mở cửa tuần sau không?": "pt-qu-018-ex1",
    "Cho hỏi, bảo tàng có mở cửa tuần sau không?": "pt-qu-018-ex2",
    "Theo tôi, quyển sách này dễ hơn.": "pt-op-018-ex1",
    "Theo tôi, cái điện thoại này dễ hơn.": "pt-op-018-ex2",
    "Sáng nay tôi đến quán bánh mì để ăn bánh mì nên thấy thoải mái.": "pt-st-018-ex1",
    "Sáng nay tôi đến quán trà đá để uống trà đá nên thấy thoải mái.": "pt-st-018-ex2",
    "Tối nay mình mua quà ở chợ Bến Thành nhé?": "pt-so-018-ex1",
    "Tối nay mình mua quà ở chợ đêm nhé?": "pt-so-018-ex2",
    "Tôi sẽ gọi cho khách hàng tháng này.": "pt-wo-018-ex1",
    "Em sẽ gọi cho khách hàng tháng này.": "pt-wo-018-ex2",
    "Tôi hay thấy mệt vào buổi trưa ở nhà bạn.": "pt-em-018-ex1",
    "Tôi hay thấy mệt vào buổi trưa ở buổi tiệc.": "pt-em-018-ex2",
    "Tôi cần mua cái túi vì nó tiện.": "pt-sh-018-ex1",
    "Tôi cần mua cái ví vì nó tiện.": "pt-sh-018-ex2",
    "Tôi bị ho từ sáng nay nên phải đến nhà thuốc.": "pt-he-018-ex1",
    "Tôi bị ho từ sáng nay nên phải đến bệnh viện.": "pt-he-018-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở sân bay lát nữa.": "pt-ph-018-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở khách sạn lát nữa.": "pt-ph-018-ex2",
    "Tôi nghĩ cái bàn này an toàn hơn cái kia nhiều.": "pt-cmp-018-ex1",
    "Tôi nghĩ cái túi này an toàn hơn cái kia nhiều.": "pt-cmp-018-ex2",
    "Tôi sẽ đến lúc bảy giờ.": "pt-b-19-ex1",
    "Tôi sẽ gọi lại sau.": "pt-b-19-ex2",
    "Tôi đã đặt bàn cho bốn người.": "pt-t-19-ex1",
    "Tôi đã đặt bàn cho hai người lúc bảy giờ.": "pt-t-19-ex2",
    "Tất nhiên, chúng tôi sẽ hỗ trợ anh.": "pt-p-19-ex1",
    "Tất nhiên, tôi sẽ gửi anh ngay hôm nay.": "pt-p-19-ex2",
    "Cho hỏi, chợ Bến Thành có mở cửa sáng chủ nhật không?": "pt-qu-019-ex1",
    "Cho hỏi, thư viện có mở cửa sáng chủ nhật không?": "pt-qu-019-ex2",
    "Theo tôi, quyển sách này thú vị hơn.": "pt-op-019-ex1",
    "Theo tôi, cái điện thoại này thú vị hơn.": "pt-op-019-ex2",
    "Sáng nay tôi đến quán sinh tố để uống sinh tố xoài nên thấy ngại.": "pt-st-019-ex1",
    "Sáng nay tôi đến nhà hàng để ăn tối nên thấy ngại.": "pt-st-019-ex2",
    "Tối nay mình đi bơi ở hồ bơi nhé?": "pt-so-019-ex1",
    "Tối nay mình đi bơi ở bể bơi công cộng nhé?": "pt-so-019-ex2",
    "Tôi sẽ đặt lịch họp sáng mai.": "pt-wo-019-ex1",
    "Em sẽ đặt lịch họp sáng mai.": "pt-wo-019-ex2",
    "Tôi hay thấy mệt vào buổi chiều ở buổi tiệc.": "pt-em-019-ex1",
    "Tôi hay thấy mệt vào buổi chiều ở cuộc họp.": "pt-em-019-ex2",
    "Tôi cần mua cái điện thoại vì nó tốt.": "pt-sh-019-ex1",
    "Tôi cần mua đôi giày vì nó tốt.": "pt-sh-019-ex2",
    "Tôi bị ho từ tối qua nên phải đến bệnh viện.": "pt-he-019-ex1",
    "Tôi bị ho từ tối qua nên phải đến phòng khám.": "pt-he-019-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở khách sạn sáng mai.": "pt-ph-019-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở nhà bạn sáng mai.": "pt-ph-019-ex2",
    "Tôi nghĩ cái điện thoại này dễ dùng hơn cái kia nhiều.": "pt-cmp-019-ex1",
    "Tôi nghĩ cái ví này dễ dùng hơn cái kia nhiều.": "pt-cmp-019-ex2",
    "Nếu cuối tuần trời có bão, tôi sẽ gọi điện ở nhà.": "pt-cond-018-ex1",
    "Nếu cuối tuần trời có bão, tôi sẽ viết báo cáo ở nhà.": "pt-cond-018-ex2",
    "Theo mình, bạn nên mua thêm vào ngày nghỉ.": "pt-adv-018-ex1",
    "Theo mình, bạn nên xem thêm vào ngày nghỉ.": "pt-adv-018-ex2",
    "Sau khi mua xong, tôi sẽ đi ngủ vào ngày nghỉ.": "pt-seq-018-ex1",
    "Sau khi xem xong, tôi sẽ đi ngủ vào ngày nghỉ.": "pt-seq-018-ex2",
    "Tôi thường dậy lúc sáu giờ.": "pt-b-20-ex1",
    "Tôi thường uống trà đá.": "pt-b-20-ex2",
    "Còn bàn không ạ, chúng tôi ba người.": "pt-t-20-ex1",
    "Còn bàn nào gần cửa sổ không ạ?": "pt-t-20-ex2",
    "Tôi hiểu ý anh, để tôi xem lại.": "pt-p-20-ex1",
    "Tôi hiểu ý chị, chúng tôi sẽ điều chỉnh.": "pt-p-20-ex2",
    "Cho hỏi, hiệu sách có mở cửa trưa nay không?": "pt-qu-020-ex1",
    "Cho hỏi, phòng khám có mở cửa trưa nay không?": "pt-qu-020-ex2",
    "Theo tôi, cái ghế này thoải mái hơn.": "pt-op-020-ex1",
    "Theo tôi, cái áo này thoải mái hơn.": "pt-op-020-ex2",
    "Sáng nay tôi đến rạp chiếu phim để xem phim mới nên thấy tự tin.": "pt-st-020-ex1",
    "Sáng nay tôi đến bờ hồ để đi dạo nên thấy tự tin.": "pt-st-020-ex2",
    "Tối nay mình xem kịch ở nhà hát nhé?": "pt-so-020-ex1",
    "Tối nay mình xem kịch ở sân khấu kịch nhé?": "pt-so-020-ex2",
    "Tôi sẽ đặt lịch họp chiều nay.": "pt-wo-020-ex1",
    "Em sẽ đặt lịch họp chiều nay.": "pt-wo-020-ex2",
    "Tôi hay thấy mệt vào buổi tối ở cuộc họp.": "pt-em-020-ex1",
    "Tôi hay thấy mệt vào buổi tối ở sân bay.": "pt-em-020-ex2",
    "Tôi cần mua cái ghế vì nó chắc.": "pt-sh-020-ex1",
    "Tôi cần mua cái bàn vì nó chắc.": "pt-sh-020-ex2",
    "Tôi bị ho từ hôm kia nên phải đến phòng khám.": "pt-he-020-ex1",
    "Tôi bị ho từ hôm kia nên phải đến nhà thuốc.": "pt-he-020-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở nhà bạn chiều nay.": "pt-ph-020-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở thư viện chiều nay.": "pt-ph-020-ex2",
    "Tôi nghĩ chìa khóa này nhanh hơn cái kia nhiều.": "pt-cmp-020-ex1",
    "Tôi nghĩ hộ chiếu này nhanh hơn cái kia nhiều.": "pt-cmp-020-ex2",
    "Nếu tối nay trời mưa, tôi sẽ nấu ăn ở nhà.": "pt-cond-019-ex1",
    "Nếu tối nay trời mưa, tôi sẽ đọc sách ở nhà.": "pt-cond-019-ex2",
    "Theo mình, bạn nên đọc thêm mỗi sáng.": "pt-adv-019-ex1",
    "Theo mình, bạn nên viết thêm mỗi sáng.": "pt-adv-019-ex2",
    "Sau khi đọc xong, tôi sẽ đi ngủ tối nay.": "pt-seq-019-ex1",
    "Sau khi viết xong, tôi sẽ đi ngủ tối nay.": "pt-seq-019-ex2",
    "Tôi không uống rượu.": "pt-b-21-ex1",
    "Tôi không hút thuốc.": "pt-b-21-ex2",
    "Cho tôi xem thực đơn tiếng Anh nhé.": "pt-t-21-ex1",
    "Cho tôi xem thực đơn món chay nhé.": "pt-t-21-ex2",
    "Anh có thể nhắc lại giúp tôi không ạ?": "pt-p-21-ex1",
    "Chị có thể nhắc lại giúp tôi tên tài liệu không ạ?": "pt-p-21-ex2",
    "Cho tôi hỏi, tiệm giặt ủi có mở cửa hôm nay không?": "pt-qu-021-ex1",
    "Cho tôi hỏi, tiệm cắt tóc có mở cửa hôm nay không?": "pt-qu-021-ex2",
    "Theo tôi, cái túi này gọn hơn.": "pt-op-021-ex1",
    "Theo tôi, cái ví này gọn hơn.": "pt-op-021-ex2",
    "Sáng nay tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy bình tĩnh.": "pt-st-021-ex1",
    "Sáng nay tôi đến phố đi bộ để chụp ảnh nên thấy bình tĩnh.": "pt-st-021-ex2",
    "Chiều nay mình ăn một tô phở ở quán phở nhé?": "pt-so-021-ex1",
    "Chiều nay mình ăn một tô phở ở quán phở bò nhé?": "pt-so-021-ex2",
    "Tôi sẽ đặt lịch họp tuần sau.": "pt-wo-021-ex1",
    "Em sẽ đặt lịch họp tuần sau.": "pt-wo-021-ex2",
    "Tôi hay thấy mệt vào cuối tuần ở sân bay.": "pt-em-021-ex1",
    "Tôi hay thấy mệt vào cuối tuần ở bệnh viện.": "pt-em-021-ex2",
    "Tôi cần mua cái túi vì nó rộng.": "pt-sh-021-ex1",
    "Tôi cần mua cái áo vì nó rộng.": "pt-sh-021-ex2",
    "Tôi bị ho từ tuần trước nên phải đến nhà thuốc.": "pt-he-021-ex1",
    "Tôi bị ho từ tuần trước nên phải đến bệnh viện.": "pt-he-021-ex2",
    "Tôi sẽ gửi ảnh cho bạn thân ở thư viện tối nay.": "pt-ph-021-ex1",
    "Tôi sẽ gửi ảnh cho bạn thân ở quán ăn tối nay.": "pt-ph-021-ex2",
    "Tôi nghĩ cái ô này chắc hơn cái kia nhiều.": "pt-cmp-021-ex1",
    "Tôi nghĩ quyển sách này chắc hơn cái kia nhiều.": "pt-cmp-021-ex2",
    "Nếu tối nay trời nắng to, tôi sẽ xem phim ở nhà.": "pt-cond-020-ex1",
    "Nếu tối nay trời nắng to, tôi sẽ ngủ ở nhà.": "pt-cond-020-ex2",
    "Theo mình, bạn nên tìm thêm mỗi tối.": "pt-adv-020-ex1",
    "Theo mình, bạn nên gọi thêm mỗi tối.": "pt-adv-020-ex2",
    "Sau khi tìm xong, tôi sẽ đi ngủ chiều mai.": "pt-seq-020-ex1",
    "Sau khi gọi xong, tôi sẽ đi ngủ chiều mai.": "pt-seq-020-ex2",
    "Bạn ăn gì?": "pt-b-22-ex1",
    "Bạn uống gì?": "pt-b-22-ex2",
    "Món này có thịt heo không?": "pt-t-22-ex1",
    "Món này có đậu phộng không?": "pt-t-22-ex2",
    "Tôi chưa rõ, anh giải thích thêm được không ạ?": "pt-p-22-ex1",
    "Tôi chưa rõ, chị giải thích thêm được không ạ, nhất là phần chi phí?": "pt-p-22-ex2",
    "Cho tôi hỏi, nhà ga có mở cửa ngày mai không?": "pt-qu-022-ex1",
    "Cho tôi hỏi, bến xe có mở cửa ngày mai không?": "pt-qu-022-ex2",
    "Theo tôi, cái ghế này chắc hơn.": "pt-op-022-ex1",
    "Theo tôi, cái bàn này chắc hơn.": "pt-op-022-ex2",
    "Sáng nay tôi đến bảo tàng để xem triển lãm nên thấy căng thẳng.": "pt-st-022-ex1",
    "Sáng nay tôi đến trung tâm thương mại để mua sắm nên thấy căng thẳng.": "pt-st-022-ex2",
    "Chiều nay mình uống một ly cà phê ở quán cà phê nhé?": "pt-so-022-ex1",
    "Chiều nay mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "pt-so-022-ex2",
    "Tôi sẽ đặt lịch họp trước thứ Sáu.": "pt-wo-022-ex1",
    "Em sẽ đặt lịch họp trước thứ Sáu.": "pt-wo-022-ex2",
    "Tôi hay thấy mệt vào ngày nghỉ ở bệnh viện.": "pt-em-022-ex1",
    "Tôi hay thấy mệt vào ngày nghỉ ở đám cưới.": "pt-em-022-ex2",
    "Tôi cần mua cái áo vì nó vừa.": "pt-sh-022-ex1",
    "Tôi cần mua đôi giày vì nó vừa.": "pt-sh-022-ex2",
    "Tôi bị ho từ trưa nay nên phải đến bệnh viện.": "pt-he-022-ex1",
    "Tôi bị ho từ trưa nay nên phải đến phòng khám.": "pt-he-022-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở quán ăn bây giờ.": "pt-ph-022-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở bến xe bây giờ.": "pt-ph-022-ex2",
    "Tôi nghĩ cái áo này mới hơn cái kia nhiều.": "pt-cmp-022-ex1",
    "Tôi nghĩ chai nước này mới hơn cái kia nhiều.": "pt-cmp-022-ex2",
    "Nếu tối nay trời lạnh, tôi sẽ làm việc ở nhà.": "pt-cond-021-ex1",
    "Nếu tối nay trời lạnh, tôi sẽ nghe nhạc ở nhà.": "pt-cond-021-ex2",
    "Theo mình, bạn nên hỏi thêm trước khi ngủ.": "pt-adv-021-ex1",
    "Theo mình, bạn nên đặt thêm trước khi ngủ.": "pt-adv-021-ex2",
    "Sau khi hỏi xong, tôi sẽ đi ngủ sáng chủ nhật.": "pt-seq-021-ex1",
    "Sau khi đặt xong, tôi sẽ đi ngủ sáng chủ nhật.": "pt-seq-021-ex2",
    "Bạn ở đâu vậy?": "pt-b-23-ex1",
    "Bạn ở khách sạn nào?": "pt-b-23-ex2",
    "Cho tôi phở không hành.": "pt-t-24-ex1",
    "Cho tôi một ly trà không đường.": "pt-t-24-ex2",
    "Xin phép được giới thiệu, tôi là giám đốc điều hành.": "pt-p-23-ex1",
    "Xin phép được giới thiệu đồng nghiệp mới của chúng tôi.": "pt-p-23-ex2",
    "Cho tôi hỏi, bưu điện có mở cửa tối nay không?": "pt-qu-023-ex1",
    "Cho tôi hỏi, ngân hàng có mở cửa tối nay không?": "pt-qu-023-ex2",
    "Theo tôi, cái áo này mới hơn.": "pt-op-023-ex1",
    "Theo tôi, cái điện thoại này mới hơn.": "pt-op-023-ex2",
    "Sáng nay tôi đến chợ hoa để mua hoa nên thấy hào hứng.": "pt-st-023-ex1",
    "Sáng nay tôi đến công viên để tập thể dục nên thấy hào hứng.": "pt-st-023-ex2",
    "Chiều nay mình ăn bún chả ở quán bún chả nhé?": "pt-so-023-ex1",
    "Chiều nay mình ăn bún chả ở quán bún chả Hà Nội nhé?": "pt-so-023-ex2",
    "Tôi sẽ đặt lịch họp ngày mai.": "pt-wo-023-ex1",
    "Em sẽ đặt lịch họp ngày mai.": "pt-wo-023-ex2",
    "Tôi hay thấy mệt mỗi tối ở đám cưới.": "pt-em-023-ex1",
    "Tôi hay thấy mệt mỗi tối ở lớp học.": "pt-em-023-ex2",
    "Tôi cần mua cái áo vì nó sạch.": "pt-sh-023-ex1",
    "Tôi cần mua cái bàn vì nó sạch.": "pt-sh-023-ex2",
    "Tôi bị ho từ chiều qua nên phải đến phòng khám.": "pt-he-023-ex1",
    "Tôi bị ho từ chiều qua nên phải đến nhà thuốc.": "pt-he-023-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở bến xe ngay bây giờ.": "pt-ph-023-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở rạp chiếu phim ngay bây giờ.": "pt-ph-023-ex2",
    "Tôi nghĩ cái bút này tốt hơn cái kia nhiều.": "pt-cmp-023-ex1",
    "Tôi nghĩ cái ghế này tốt hơn cái kia nhiều.": "pt-cmp-023-ex2",
    "Nếu tối nay trời nóng, tôi sẽ tập thể dục ở nhà.": "pt-cond-022-ex1",
    "Nếu tối nay trời nóng, tôi sẽ dọn nhà ở nhà.": "pt-cond-022-ex2",
    "Theo mình, bạn nên gửi thêm sau bữa ăn.": "pt-adv-022-ex1",
    "Theo mình, bạn nên sửa thêm sau bữa ăn.": "pt-adv-022-ex2",
    "Sau khi gửi xong, tôi sẽ đi ngủ cuối tuần này.": "pt-seq-022-ex1",
    "Sau khi sửa xong, tôi sẽ đi ngủ cuối tuần này.": "pt-seq-022-ex2",
    "Ai đây ạ?": "pt-b-24-ex1",
    "Ai đang gọi vậy?": "pt-b-24-ex2",
    "Có bánh mì không ạ?": "pt-t-25-ex1",
    "Có cơm tấm không ạ?": "pt-t-25-ex2",
    "Đây là anh Minh, trưởng phòng kinh doanh của chúng tôi.": "pt-p-24-ex1",
    "Đây là chị Lan, phiên dịch của chúng tôi.": "pt-p-24-ex2",
    "Cho tôi hỏi, nhà thuốc có mở cửa sáng mai không?": "pt-qu-024-ex1",
    "Cho tôi hỏi, siêu thị có mở cửa sáng mai không?": "pt-qu-024-ex2",
    "Theo tôi, cái điện thoại này tốt hơn.": "pt-op-024-ex1",
    "Theo tôi, cái áo này tốt hơn.": "pt-op-024-ex2",
    "Sáng nay tôi đến thư viện để đọc sách nên thấy nhẹ nhõm.": "pt-st-024-ex1",
    "Sáng nay tôi đến chợ Bến Thành để mua quà nên thấy nhẹ nhõm.": "pt-st-024-ex2",
    "Chiều nay mình ăn cơm tấm ở quán cơm tấm nhé?": "pt-so-024-ex1",
    "Chiều nay mình ăn cơm tấm ở quán cơm tấm Sài Gòn nhé?": "pt-so-024-ex2",
    "Tôi sẽ đặt lịch họp tháng này.": "pt-wo-024-ex1",
    "Em sẽ đặt lịch họp tháng này.": "pt-wo-024-ex2",
    "Tôi hay thấy mệt vào sáng chủ nhật ở lớp học.": "pt-em-024-ex1",
    "Tôi hay thấy mệt vào sáng chủ nhật ở nhà bà.": "pt-em-024-ex2",
    "Tôi cần mua cái ghế vì nó êm.": "pt-sh-024-ex1",
    "Tôi cần mua đôi giày vì nó êm.": "pt-sh-024-ex2",
    "Tôi bị ho từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-024-ex1",
    "Tôi bị ho từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-024-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở rạp chiếu phim hôm nay.": "pt-ph-024-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở nhà hôm nay.": "pt-ph-024-ex2",
    "Tôi nghĩ cái bàn này gọn hơn cái kia nhiều.": "pt-cmp-024-ex1",
    "Tôi nghĩ cái túi này gọn hơn cái kia nhiều.": "pt-cmp-024-ex2",
    "Nếu tối nay trời đẹp, tôi sẽ học bài ở nhà.": "pt-cond-023-ex1",
    "Nếu tối nay trời đẹp, tôi sẽ chơi game ở nhà.": "pt-cond-023-ex2",
    "Theo mình, bạn nên thử thêm sau giờ làm.": "pt-adv-023-ex1",
    "Theo mình, bạn nên chọn thêm sau giờ làm.": "pt-adv-023-ex2",
    "Sau khi thử xong, tôi sẽ đi ngủ chiều thứ Sáu.": "pt-seq-023-ex1",
    "Sau khi chọn xong, tôi sẽ đi ngủ chiều thứ Sáu.": "pt-seq-023-ex2",
    "Cái áo này bao nhiêu tiền?": "pt-b-25-ex1",
    "Cái này bao nhiêu tiền một ký?": "pt-b-25-ex2",
    "Món này có cay không ạ?": "pt-t-26-ex1",
    "Món này có cay không, mình ăn cay kém.": "pt-t-26-ex2",
    "Rất mong được hợp tác với quý công ty.": "pt-p-25-ex1",
    "Rất mong được hợp tác với anh trong dự án tới.": "pt-p-25-ex2",
    "Cho tôi hỏi, công viên có mở cửa chiều nay không?": "pt-qu-025-ex1",
    "Cho tôi hỏi, bảo tàng có mở cửa chiều nay không?": "pt-qu-025-ex2",
    "Nói thật, quyển sách này hay hơn.": "pt-op-025-ex1",
    "Nói thật, cái điện thoại này hay hơn.": "pt-op-025-ex2",
    "Chiều qua tôi đến hồ bơi để đi bơi nên thấy vui.": "pt-st-025-ex1",
    "Chiều qua tôi đến nhà hát để xem kịch nên thấy vui.": "pt-st-025-ex2",
    "Chiều nay mình ăn bánh mì ở quán bánh mì nhé?": "pt-so-025-ex1",
    "Chiều nay mình ăn bánh mì ở xe bánh mì nhé?": "pt-so-025-ex2",
    "Tôi sẽ chuẩn bị slide sáng mai.": "pt-wo-025-ex1",
    "Em sẽ chuẩn bị slide sáng mai.": "pt-wo-025-ex2",
    "Tôi hay thấy lo vào buổi sáng ở buổi tiệc.": "pt-em-025-ex1",
    "Tôi hay thấy lo vào buổi sáng ở cuộc họp.": "pt-em-025-ex2",
    "Mình muốn mua cái áo vì nó rẻ.": "pt-sh-025-ex1",
    "Mình muốn mua cái túi vì nó rẻ.": "pt-sh-025-ex2",
    "Tôi bị đau họng từ hôm qua nên phải đến bệnh viện.": "pt-he-025-ex1",
    "Tôi bị đau họng từ hôm qua nên phải đến phòng khám.": "pt-he-025-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở nhà lát nữa.": "pt-ph-025-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở văn phòng lát nữa.": "pt-ph-025-ex2",
    "Theo tôi thì cái điện thoại này rẻ hơn cái kia nhiều.": "pt-cmp-025-ex1",
    "Theo tôi thì cái ví này rẻ hơn cái kia nhiều.": "pt-cmp-025-ex2",
    "Nếu tối nay trời có bão, tôi sẽ gọi điện ở nhà.": "pt-cond-024-ex1",
    "Nếu tối nay trời có bão, tôi sẽ viết báo cáo ở nhà.": "pt-cond-024-ex2",
    "Theo mình, bạn nên mang thêm lúc rảnh rỗi.": "pt-adv-024-ex1",
    "Theo mình, bạn nên gặp thêm lúc rảnh rỗi.": "pt-adv-024-ex2",
    "Sau khi mang xong, tôi sẽ đi ngủ tối thứ Bảy.": "pt-seq-024-ex1",
    "Sau khi dọn xong, tôi sẽ đi ngủ tối thứ Bảy.": "pt-seq-024-ex2",
    "Cái này là gì vậy anh?": "pt-b-26-ex1",
    "Cái này là gì, em chưa biết.": "pt-b-26-ex2",
    "Cho tôi thêm một bát cơm.": "pt-t-27-ex1",
    "Cho tôi thêm ít nước mắm.": "pt-t-27-ex2",
    "Tôi xin gửi lời chúc sức khỏe đến anh và gia đình.": "pt-p-26-ex1",
    "Tôi xin gửi lời chúc thành công đến toàn thể đội ngũ.": "pt-p-26-ex2",
    "Cho tôi hỏi, chợ Bến Thành có mở cửa cuối tuần không?": "pt-qu-026-ex1",
    "Cho tôi hỏi, thư viện có mở cửa cuối tuần không?": "pt-qu-026-ex2",
    "Nói thật, cái áo này rẻ hơn.": "pt-op-026-ex1",
    "Nói thật, cái túi này rẻ hơn.": "pt-op-026-ex2",
    "Chiều qua tôi đến bãi biển để uống nước dừa nên thấy buồn.": "pt-st-026-ex1",
    "Chiều qua tôi đến đường ven hồ để đi xe đạp nên thấy buồn.": "pt-st-026-ex2",
    "Chiều nay mình uống trà đá ở quán trà đá nhé?": "pt-so-026-ex1",
    "Chiều nay mình uống trà đá ở quán nước vỉa hè nhé?": "pt-so-026-ex2",
    "Tôi sẽ chuẩn bị slide chiều nay.": "pt-wo-026-ex1",
    "Em sẽ chuẩn bị slide chiều nay.": "pt-wo-026-ex2",
    "Tôi hay thấy lo vào buổi trưa ở cuộc họp.": "pt-em-026-ex1",
    "Tôi hay thấy lo vào buổi trưa ở sân bay.": "pt-em-026-ex2",
    "Mình muốn mua cái ô vì nó bền.": "pt-sh-026-ex1",
    "Mình muốn mua đôi giày vì nó bền.": "pt-sh-026-ex2",
    "Tôi bị đau họng từ sáng nay nên phải đến phòng khám.": "pt-he-026-ex1",
    "Tôi bị đau họng từ sáng nay nên phải đến nhà thuốc.": "pt-he-026-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở văn phòng sáng mai.": "pt-ph-026-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở quán cà phê sáng mai.": "pt-ph-026-ex2",
    "Theo tôi thì chìa khóa này đẹp hơn cái kia nhiều.": "pt-cmp-026-ex1",
    "Theo tôi thì hộ chiếu này đẹp hơn cái kia nhiều.": "pt-cmp-026-ex2",
    "Nếu sáng mai trời mưa, tôi sẽ nấu ăn ở nhà.": "pt-cond-025-ex1",
    "Nếu sáng mai trời mưa, tôi sẽ đọc sách ở nhà.": "pt-cond-025-ex2",
    "Nói thật, bạn nên ăn thêm vào buổi sáng.": "pt-adv-025-ex1",
    "Nói thật, bạn nên uống thêm vào buổi sáng.": "pt-adv-025-ex2",
    "Sau khi ăn xong, tôi sẽ nghỉ ngơi vào buổi sáng.": "pt-seq-025-ex1",
    "Sau khi uống xong, tôi sẽ nghỉ ngơi vào buổi sáng.": "pt-seq-025-ex2",
    "Ở đây có wifi không?": "pt-b-27-ex1",
    "Ở đây có bán vé không?": "pt-b-27-ex2",
    "Làm ơn tính tiền cho tôi.": "pt-t-28-ex1",
    "Tính tiền cho tôi, chúng tôi trả tiền mặt.": "pt-t-28-ex2",
    "Thay mặt công ty, tôi xin cảm ơn quý khách.": "pt-p-27-ex1",
    "Thay mặt nhóm, tôi xin trình bày kết quả.": "pt-p-27-ex2",
    "Cho tôi hỏi, hiệu sách có mở cửa tối thứ Sáu không?": "pt-qu-027-ex1",
    "Cho tôi hỏi, phòng khám có mở cửa tối thứ Sáu không?": "pt-qu-027-ex2",
    "Nói thật, cái áo này đẹp hơn.": "pt-op-027-ex1",
    "Nói thật, cái túi này đẹp hơn.": "pt-op-027-ex2",
    "Chiều qua tôi đến ngân hàng để đổi tiền nên thấy mệt.": "pt-st-027-ex1",
    "Chiều qua tôi đến bưu điện để gửi bưu kiện nên thấy mệt.": "pt-st-027-ex2",
    "Chiều nay mình uống sinh tố xoài ở quán sinh tố nhé?": "pt-so-027-ex1",
    "Chiều nay mình uống sinh tố xoài ở quán nước trái cây nhé?": "pt-so-027-ex2",
    "Tôi sẽ chuẩn bị slide tuần sau.": "pt-wo-027-ex1",
    "Em sẽ chuẩn bị slide tuần sau.": "pt-wo-027-ex2",
    "Tôi hay thấy lo vào buổi chiều ở sân bay.": "pt-em-027-ex1",
    "Tôi hay thấy lo vào buổi chiều ở bệnh viện.": "pt-em-027-ex2",
    "Mình muốn mua cái điện thoại vì nó mới.": "pt-sh-027-ex1",
    "Mình muốn mua đôi giày vì nó mới.": "pt-sh-027-ex2",
    "Tôi bị đau họng từ tối qua nên phải đến nhà thuốc.": "pt-he-027-ex1",
    "Tôi bị đau họng từ tối qua nên phải đến bệnh viện.": "pt-he-027-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở quán cà phê chiều nay.": "pt-ph-027-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở trường chiều nay.": "pt-ph-027-ex2",
    "Theo tôi thì cái ô này bền hơn cái kia nhiều.": "pt-cmp-027-ex1",
    "Theo tôi thì quyển sách này bền hơn cái kia nhiều.": "pt-cmp-027-ex2",
    "Nếu sáng mai trời nắng to, tôi sẽ xem phim ở nhà.": "pt-cond-026-ex1",
    "Nếu sáng mai trời nắng to, tôi sẽ ngủ ở nhà.": "pt-cond-026-ex2",
    "Nói thật, bạn nên mua thêm vào buổi trưa.": "pt-adv-026-ex1",
    "Nói thật, bạn nên xem thêm vào buổi trưa.": "pt-adv-026-ex2",
    "Sau khi mua xong, tôi sẽ nghỉ ngơi vào buổi trưa.": "pt-seq-026-ex1",
    "Sau khi xem xong, tôi sẽ nghỉ ngơi vào buổi trưa.": "pt-seq-026-ex2",
    "Cho tôi một bát phở.": "pt-b-28-ex1",
    "Cho tôi xem thực đơn.": "pt-b-28-ex2",
    "Có tính tiền trà đá vào không?": "pt-t-29-ex1",
    "Có tính phí dịch vụ vào không?": "pt-t-29-ex2",
    "Tôi xin thay mặt cảm ơn anh đã đến dự.": "pt-p-28-ex1",
    "Tôi xin thay mặt cảm ơn chị đã giúp đỡ suốt thời gian qua.": "pt-p-28-ex2",
    "Cho tôi hỏi, tiệm giặt ủi có mở cửa tuần sau không?": "pt-qu-028-ex1",
    "Cho tôi hỏi, tiệm cắt tóc có mở cửa tuần sau không?": "pt-qu-028-ex2",
    "Nói thật, cái túi này tiện hơn.": "pt-op-028-ex1",
    "Nói thật, cái điện thoại này tiện hơn.": "pt-op-028-ex2",
    "Chiều qua tôi đến nhà ga để mua vé tàu nên thấy lo.": "pt-st-028-ex1",
    "Chiều qua tôi đến tiệm cắt tóc để cắt tóc nên thấy lo.": "pt-st-028-ex2",
    "Chiều nay mình ăn tối ở nhà hàng nhé?": "pt-so-028-ex1",
    "Chiều nay mình ăn tối ở quán ăn gia đình nhé?": "pt-so-028-ex2",
    "Tôi sẽ chuẩn bị slide trước thứ Sáu.": "pt-wo-028-ex1",
    "Em sẽ chuẩn bị slide trước thứ Sáu.": "pt-wo-028-ex2",
    "Tôi hay thấy lo vào buổi tối ở bệnh viện.": "pt-em-028-ex1",
    "Tôi hay thấy lo vào buổi tối ở đám cưới.": "pt-em-028-ex2",
    "Mình muốn mua cái áo vì nó đẹp.": "pt-sh-028-ex1",
    "Mình muốn mua cái túi vì nó đẹp.": "pt-sh-028-ex2",
    "Tôi bị đau họng từ hôm kia nên phải đến bệnh viện.": "pt-he-028-ex1",
    "Tôi bị đau họng từ hôm kia nên phải đến phòng khám.": "pt-he-028-ex2",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở trường tối nay.": "pt-ph-028-ex1",
    "Tôi sẽ đăng ảnh lên mạng xã hội ở công viên tối nay.": "pt-ph-028-ex2",
    "Theo tôi thì cái áo này nhẹ hơn cái kia nhiều.": "pt-cmp-028-ex1",
    "Theo tôi thì chai nước này nhẹ hơn cái kia nhiều.": "pt-cmp-028-ex2",
    "Nếu sáng mai trời lạnh, tôi sẽ làm việc ở nhà.": "pt-cond-027-ex1",
    "Nếu sáng mai trời lạnh, tôi sẽ nghe nhạc ở nhà.": "pt-cond-027-ex2",
    "Nói thật, bạn nên đọc thêm vào buổi chiều.": "pt-adv-027-ex1",
    "Nói thật, bạn nên viết thêm vào buổi chiều.": "pt-adv-027-ex2",
    "Sau khi đọc xong, tôi sẽ nghỉ ngơi vào buổi chiều.": "pt-seq-027-ex1",
    "Sau khi viết xong, tôi sẽ nghỉ ngơi vào buổi chiều.": "pt-seq-027-ex2",
    "Làm ơn cho tôi một cốc nước.": "pt-b-29-ex1",
    "Làm ơn cho tôi thêm ít cơm.": "pt-b-29-ex2",
    "Tôi trả bằng tiền mặt.": "pt-t-30-ex1",
    "Tôi trả bằng thẻ tín dụng.": "pt-t-30-ex2",
    "Kính mời anh lên phát biểu.": "pt-p-29-ex1",
    "Kính mời chị vào dùng tiệc.": "pt-p-29-ex2",
    "Cho tôi hỏi, nhà ga có mở cửa sáng chủ nhật không?": "pt-qu-029-ex1",
    "Cho tôi hỏi, bến xe có mở cửa sáng chủ nhật không?": "pt-qu-029-ex2",
    "Nói thật, cái điện thoại này nhanh hơn.": "pt-op-029-ex1",
    "Nói thật, cái máy tính này nhanh hơn.": "pt-op-029-ex2",
    "Chiều qua tôi đến tiệm giặt ủi để giặt quần áo nên thấy hồi hộp.": "pt-st-029-ex1",
    "Chiều qua tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy hồi hộp.": "pt-st-029-ex2",
    "Chiều nay mình xem phim mới ở rạp chiếu phim nhé?": "pt-so-029-ex1",
    "Chiều nay mình xem phim mới ở rạp phim trong trung tâm thương mại nhé?": "pt-so-029-ex2",
    "Tôi sẽ chuẩn bị slide ngày mai.": "pt-wo-029-ex1",
    "Em sẽ chuẩn bị slide ngày mai.": "pt-wo-029-ex2",
    "Tôi hay thấy lo vào cuối tuần ở đám cưới.": "pt-em-029-ex1",
    "Tôi hay thấy lo vào cuối tuần ở lớp học.": "pt-em-029-ex2",
    "Mình muốn mua cái túi vì nó nhẹ.": "pt-sh-029-ex1",
    "Mình muốn mua đôi giày vì nó nhẹ.": "pt-sh-029-ex2",
    "Tôi bị đau họng từ tuần trước nên phải đến phòng khám.": "pt-he-029-ex1",
    "Tôi bị đau họng từ tuần trước nên phải đến nhà thuốc.": "pt-he-029-ex2",
    "Tôi sẽ xem video trên mạng ở công viên bây giờ.": "pt-ph-029-ex1",
    "Tôi sẽ xem video trên mạng ở sân bay bây giờ.": "pt-ph-029-ex2",
    "Theo tôi thì cái bút này tiện hơn cái kia nhiều.": "pt-cmp-029-ex1",
    "Theo tôi thì cái ghế này tiện hơn cái kia nhiều.": "pt-cmp-029-ex2",
    "Nếu sáng mai trời nóng, tôi sẽ tập thể dục ở nhà.": "pt-cond-028-ex1",
    "Nếu sáng mai trời nóng, tôi sẽ dọn nhà ở nhà.": "pt-cond-028-ex2",
    "Nói thật, bạn nên tìm thêm vào buổi tối.": "pt-adv-028-ex1",
    "Nói thật, bạn nên gọi thêm vào buổi tối.": "pt-adv-028-ex2",
    "Sau khi tìm xong, tôi sẽ nghỉ ngơi vào buổi tối.": "pt-seq-028-ex1",
    "Sau khi gọi xong, tôi sẽ nghỉ ngơi vào buổi tối.": "pt-seq-028-ex2",
    "Xin lỗi, cho hỏi nhà ga ở đâu?": "pt-b-30-ex1",
    "Xin lỗi, cho hỏi mấy giờ rồi?": "pt-b-30-ex2",
    "Cho tôi xin hóa đơn nhé.": "pt-t-31-ex1",
    "Cho tôi xin hóa đơn ghi tên công ty.": "pt-t-31-ex2",
    "Xin phép anh cho chúng tôi bắt đầu cuộc họp.": "pt-p-30-ex1",
    "Xin phép chị cho chúng tôi bắt đầu phần trình bày.": "pt-p-30-ex2",
    "Cho tôi hỏi, bưu điện có mở cửa trưa nay không?": "pt-qu-030-ex1",
    "Cho tôi hỏi, ngân hàng có mở cửa trưa nay không?": "pt-qu-030-ex2",
    "Nói thật, quyển sách này dễ hơn.": "pt-op-030-ex1",
    "Nói thật, cái điện thoại này dễ hơn.": "pt-op-030-ex2",
    "Chiều qua tôi đến phòng khám răng để khám răng nên thấy thoải mái.": "pt-st-030-ex1",
    "Chiều qua tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy thoải mái.": "pt-st-030-ex2",
    "Chiều nay mình đi dạo ở bờ hồ nhé?": "pt-so-030-ex1",
    "Chiều nay mình đi dạo ở phố đi bộ nhé?": "pt-so-030-ex2",
    "Tôi sẽ chuẩn bị slide tháng này.": "pt-wo-030-ex1",
    "Em sẽ chuẩn bị slide tháng này.": "pt-wo-030-ex2",
    "Tôi hay thấy lo vào ngày nghỉ ở lớp học.": "pt-em-030-ex1",
    "Tôi hay thấy lo vào ngày nghỉ ở nhà bà.": "pt-em-030-ex2",
    "Mình muốn mua cái túi vì nó tiện.": "pt-sh-030-ex1",
    "Mình muốn mua cái ví vì nó tiện.": "pt-sh-030-ex2",
    "Tôi bị đau họng từ trưa nay nên phải đến nhà thuốc.": "pt-he-030-ex1",
    "Tôi bị đau họng từ trưa nay nên phải đến bệnh viện.": "pt-he-030-ex2",
    "Tôi sẽ xem video trên mạng ở sân bay ngay bây giờ.": "pt-ph-030-ex1",
    "Tôi sẽ xem video trên mạng ở khách sạn ngay bây giờ.": "pt-ph-030-ex2",
    "Theo tôi thì cái bàn này an toàn hơn cái kia nhiều.": "pt-cmp-030-ex1",
    "Theo tôi thì cái túi này an toàn hơn cái kia nhiều.": "pt-cmp-030-ex2",
    "Nếu sáng mai trời đẹp, tôi sẽ học bài ở nhà.": "pt-cond-029-ex1",
    "Nếu sáng mai trời đẹp, tôi sẽ chơi game ở nhà.": "pt-cond-029-ex2",
    "Nói thật, bạn nên hỏi thêm vào cuối tuần.": "pt-adv-029-ex1",
    "Nói thật, bạn nên đặt thêm vào cuối tuần.": "pt-adv-029-ex2",
    "Sau khi hỏi xong, tôi sẽ nghỉ ngơi vào cuối tuần.": "pt-seq-029-ex1",
    "Sau khi đặt xong, tôi sẽ nghỉ ngơi vào cuối tuần.": "pt-seq-029-ex2",
    "Tôi không hiểu câu này.": "pt-b-31-ex1",
    "Tôi không hiểu, bạn nói lại nhé.": "pt-b-31-ex2",
    "Cho tôi gói mang về nhé.": "pt-t-32-ex1",
    "Cho tôi gói mang về, tôi về khách sạn ăn.": "pt-t-32-ex2",
    "Hôm nay tôi xin trình bày về kế hoạch quý tới.": "pt-p-31-ex1",
    "Hôm nay tôi xin trình bày về kết quả khảo sát khách hàng.": "pt-p-31-ex2",
    "Anh ơi, nhà thuốc có mở cửa hôm nay không?": "pt-qu-031-ex1",
    "Anh ơi, siêu thị có mở cửa hôm nay không?": "pt-qu-031-ex2",
    "Nói thật, quyển sách này thú vị hơn.": "pt-op-031-ex1",
    "Nói thật, cái điện thoại này thú vị hơn.": "pt-op-031-ex2",
    "Chiều qua tôi đến quán phở để ăn một tô phở nên thấy ngại.": "pt-st-031-ex1",
    "Chiều qua tôi đến quán cà phê để uống một ly cà phê nên thấy ngại.": "pt-st-031-ex2",
    "Chiều nay mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-031-ex1",
    "Chiều nay mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-031-ex2",
    "Tôi sẽ cập nhật tiến độ sáng mai.": "pt-wo-031-ex1",
    "Em sẽ cập nhật tiến độ sáng mai.": "pt-wo-031-ex2",
    "Tôi hay thấy lo mỗi tối ở nhà bà.": "pt-em-031-ex1",
    "Tôi hay thấy lo mỗi tối ở thư viện.": "pt-em-031-ex2",
    "Mình muốn mua cái điện thoại vì nó tốt.": "pt-sh-031-ex1",
    "Mình muốn mua đôi giày vì nó tốt.": "pt-sh-031-ex2",
    "Tôi bị đau họng từ chiều qua nên phải đến bệnh viện.": "pt-he-031-ex1",
    "Tôi bị đau họng từ chiều qua nên phải đến phòng khám.": "pt-he-031-ex2",
    "Tôi sẽ xem video trên mạng ở khách sạn hôm nay.": "pt-ph-031-ex1",
    "Tôi sẽ xem video trên mạng ở nhà bạn hôm nay.": "pt-ph-031-ex2",
    "Theo tôi thì cái điện thoại này dễ dùng hơn cái kia nhiều.": "pt-cmp-031-ex1",
    "Theo tôi thì cái ví này dễ dùng hơn cái kia nhiều.": "pt-cmp-031-ex2",
    "Nếu sáng mai trời có bão, tôi sẽ gọi điện ở nhà.": "pt-cond-030-ex1",
    "Nếu sáng mai trời có bão, tôi sẽ viết báo cáo ở nhà.": "pt-cond-030-ex2",
    "Nói thật, bạn nên gửi thêm vào ngày nghỉ.": "pt-adv-030-ex1",
    "Nói thật, bạn nên sửa thêm vào ngày nghỉ.": "pt-adv-030-ex2",
    "Sau khi gửi xong, tôi sẽ nghỉ ngơi vào ngày nghỉ.": "pt-seq-030-ex1",
    "Sau khi sửa xong, tôi sẽ nghỉ ngơi vào ngày nghỉ.": "pt-seq-030-ex2",
    "Bạn nói lại được không, mình nghe chưa rõ.": "pt-b-32-ex1",
    "Bạn nói lại được không ạ?": "pt-b-32-ex2",
    "Tôi muốn nhận phòng, tên tôi là Park.": "pt-t-33-ex1",
    "Tôi muốn nhận phòng sớm được không?": "pt-t-33-ex2",
    "Như anh đã biết, dự án sẽ khởi động tháng sau.": "pt-p-32-ex1",
    "Như chị đã biết, ngân sách năm nay rất hạn chế.": "pt-p-32-ex2",
    "Anh ơi, công viên có mở cửa ngày mai không?": "pt-qu-032-ex1",
    "Anh ơi, bảo tàng có mở cửa ngày mai không?": "pt-qu-032-ex2",
    "Nói thật, cái ghế này thoải mái hơn.": "pt-op-032-ex1",
    "Nói thật, cái áo này thoải mái hơn.": "pt-op-032-ex2",
    "Chiều qua tôi đến quán bún chả để ăn bún chả nên thấy tự tin.": "pt-st-032-ex1",
    "Chiều qua tôi đến quán cơm tấm để ăn cơm tấm nên thấy tự tin.": "pt-st-032-ex2",
    "Chiều nay mình chụp ảnh ở phố đi bộ nhé?": "pt-so-032-ex1",
    "Chiều nay mình chụp ảnh ở phố cổ nhé?": "pt-so-032-ex2",
    "Tôi sẽ cập nhật tiến độ chiều nay.": "pt-wo-032-ex1",
    "Em sẽ cập nhật tiến độ chiều nay.": "pt-wo-032-ex2",
    "Tôi hay thấy lo vào sáng chủ nhật ở thư viện.": "pt-em-032-ex1",
    "Tôi hay thấy lo vào sáng chủ nhật ở nhà.": "pt-em-032-ex2",
    "Mình muốn mua cái ghế vì nó chắc.": "pt-sh-032-ex1",
    "Mình muốn mua cái bàn vì nó chắc.": "pt-sh-032-ex2",
    "Tôi bị đau họng từ sáng hôm kia nên phải đến phòng khám.": "pt-he-032-ex1",
    "Tôi bị đau họng từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-032-ex2",
    "Tôi sẽ xem video trên mạng ở nhà bạn lát nữa.": "pt-ph-032-ex1",
    "Tôi sẽ xem video trên mạng ở thư viện lát nữa.": "pt-ph-032-ex2",
    "Theo tôi thì chìa khóa này nhanh hơn cái kia nhiều.": "pt-cmp-032-ex1",
    "Theo tôi thì hộ chiếu này nhanh hơn cái kia nhiều.": "pt-cmp-032-ex2",
    "Nếu chiều nay trời mưa, tôi sẽ nấu ăn ở nhà.": "pt-cond-031-ex1",
    "Nếu chiều nay trời mưa, tôi sẽ đọc sách ở nhà.": "pt-cond-031-ex2",
    "Nói thật, bạn nên thử thêm mỗi sáng.": "pt-adv-031-ex1",
    "Nói thật, bạn nên chọn thêm mỗi sáng.": "pt-adv-031-ex2",
    "Sau khi thử xong, tôi sẽ nghỉ ngơi tối nay.": "pt-seq-031-ex1",
    "Sau khi chọn xong, tôi sẽ nghỉ ngơi tối nay.": "pt-seq-031-ex2",
    "Nói chậm thôi, mình mới học tiếng Việt.": "pt-b-33-ex1",
    "Nói chậm thôi được không ạ?": "pt-b-33-ex2",
    "Tôi muốn trả phòng lúc mười một giờ.": "pt-t-34-ex1",
    "Tôi muốn trả phòng lúc năm giờ sáng.": "pt-t-34-ex2",
    "Tiếp theo, tôi xin trình bày phần chi phí.": "pt-p-33-ex1",
    "Tiếp theo, tôi xin trình bày lịch triển khai.": "pt-p-33-ex2",
    "Anh ơi, chợ Bến Thành có mở cửa tối nay không?": "pt-qu-033-ex1",
    "Anh ơi, thư viện có mở cửa tối nay không?": "pt-qu-033-ex2",
    "Nói thật, cái túi này gọn hơn.": "pt-op-033-ex1",
    "Nói thật, cái ví này gọn hơn.": "pt-op-033-ex2",
    "Chiều qua tôi đến quán bánh mì để ăn bánh mì nên thấy bình tĩnh.": "pt-st-033-ex1",
    "Chiều qua tôi đến quán trà đá để uống trà đá nên thấy bình tĩnh.": "pt-st-033-ex2",
    "Chiều nay mình xem triển lãm ở bảo tàng nhé?": "pt-so-033-ex1",
    "Chiều nay mình xem triển lãm ở phòng tranh nhé?": "pt-so-033-ex2",
    "Tôi sẽ cập nhật tiến độ tuần sau.": "pt-wo-033-ex1",
    "Em sẽ cập nhật tiến độ tuần sau.": "pt-wo-033-ex2",
    "Tôi hay thấy hồi hộp vào buổi sáng ở sân bay.": "pt-em-033-ex1",
    "Tôi hay thấy hồi hộp vào buổi sáng ở bệnh viện.": "pt-em-033-ex2",
    "Mình muốn mua cái túi vì nó rộng.": "pt-sh-033-ex1",
    "Mình muốn mua cái áo vì nó rộng.": "pt-sh-033-ex2",
    "Tôi bị đau bụng từ hôm qua nên phải đến nhà thuốc.": "pt-he-033-ex1",
    "Tôi bị đau bụng từ hôm qua nên phải đến bệnh viện.": "pt-he-033-ex2",
    "Tôi sẽ xem video trên mạng ở thư viện sáng mai.": "pt-ph-033-ex1",
    "Tôi sẽ xem video trên mạng ở quán ăn sáng mai.": "pt-ph-033-ex2",
    "Theo tôi thì cái ô này chắc hơn cái kia nhiều.": "pt-cmp-033-ex1",
    "Theo tôi thì quyển sách này chắc hơn cái kia nhiều.": "pt-cmp-033-ex2",
    "Nếu chiều nay trời nắng to, tôi sẽ xem phim ở nhà.": "pt-cond-032-ex1",
    "Nếu chiều nay trời nắng to, tôi sẽ ngủ ở nhà.": "pt-cond-032-ex2",
    "Nói thật, bạn nên mang thêm mỗi tối.": "pt-adv-032-ex1",
    "Nói thật, bạn nên gặp thêm mỗi tối.": "pt-adv-032-ex2",
    "Sau khi mang xong, tôi sẽ nghỉ ngơi chiều mai.": "pt-seq-032-ex1",
    "Sau khi dọn xong, tôi sẽ nghỉ ngơi chiều mai.": "pt-seq-032-ex2",
    "Tôi ăn phở mỗi sáng thứ Bảy.": "pt-b-34-ex1",
    "Tôi ăn cơm với rau.": "pt-b-34-ex2",
    "Có thể gọi taxi giúp tôi không ạ?": "pt-t-35-ex1",
    "Có thể gọi taxi ra sân bay giúp tôi không?": "pt-t-35-ex2",
    "Tóm lại, chúng ta cần thêm hai nhân sự.": "pt-p-34-ex1",
    "Tóm lại, đề xuất này rất khả thi.": "pt-p-34-ex2",
    "Anh ơi, hiệu sách có mở cửa sáng mai không?": "pt-qu-034-ex1",
    "Anh ơi, phòng khám có mở cửa sáng mai không?": "pt-qu-034-ex2",
    "Nói thật, cái ghế này chắc hơn.": "pt-op-034-ex1",
    "Nói thật, cái bàn này chắc hơn.": "pt-op-034-ex2",
    "Chiều qua tôi đến quán sinh tố để uống sinh tố xoài nên thấy căng thẳng.": "pt-st-034-ex1",
    "Chiều qua tôi đến nhà hàng để ăn tối nên thấy căng thẳng.": "pt-st-034-ex2",
    "Chiều nay mình mua sắm ở trung tâm thương mại nhé?": "pt-so-034-ex1",
    "Chiều nay mình mua sắm ở siêu thị nhé?": "pt-so-034-ex2",
    "Tôi sẽ cập nhật tiến độ trước thứ Sáu.": "pt-wo-034-ex1",
    "Em sẽ cập nhật tiến độ trước thứ Sáu.": "pt-wo-034-ex2",
    "Tôi hay thấy hồi hộp vào buổi trưa ở bệnh viện.": "pt-em-034-ex1",
    "Tôi hay thấy hồi hộp vào buổi trưa ở đám cưới.": "pt-em-034-ex2",
    "Mình muốn mua cái áo vì nó vừa.": "pt-sh-034-ex1",
    "Mình muốn mua đôi giày vì nó vừa.": "pt-sh-034-ex2",
    "Tôi làm mất chìa khóa tủ gửi đồ.": "sv-train-70",
    "Có nhà ga phụ nào gần đây không?": "sv-train-71",
    "Tôi muốn mua vé tàu đêm đi Nha Trang.": "sv-train-72",
    "Tàu SE3 có ghế mềm điều hòa không?": "sv-train-73",
    "Ghế mềm điều hòa khác ghế cứng thế nào?": "sv-train-74",
    "Tôi muốn đi tàu đến biên giới.": "sv-train-75",
    "Tàu có mang xe máy theo được không?": "sv-train-76",
    "Tôi muốn gửi xe máy theo tàu.": "sv-train-77",
    "Bảng giờ tàu ở phía trước phải không?": "sv-train-78",
    "Tôi không thấy tên ga trên vé.": "sv-train-79",
    "Xin cho hỏi sân ga đi ra phía nào?": "sv-train-80",
    "Tôi có thể quẹt thẻ tín dụng ở cổng không?": "sv-metro-06",
    "Tôi muốn nạp thêm tiền vào thẻ metro.": "sv-metro-07",
    "Thẻ của tôi hết tiền rồi.": "sv-metro-08",
    "Tôi quét mã QR để đi tàu được không?": "sv-metro-09",
    "Cửa soát vé không mở, làm sao đây?": "sv-metro-10",
    "Tôi đi quá ga rồi thì xử lý thế nào?": "sv-metro-11",
    "Vé một lượt mua ở đâu ạ?": "sv-metro-12",
    "Cần đổi tiền lẻ để mua vé không?": "sv-metro-13",
    "Có máy đổi tiền trong ga không?": "sv-metro-14",
    "Tuyến này có đi qua khu phố cổ không?": "sv-metro-15",
    "Tôi phải đổi tuyến ở ga nào?": "sv-metro-16",
    "Đi từ đây đến ga trung tâm mất bao lâu?": "sv-metro-17",
    "Tàu có chạy suốt đêm không?": "sv-metro-18",
    "Chuyến đầu tiên sáng mai lúc mấy giờ?": "sv-metro-19",
    "Chuyến cuối cùng là mấy giờ ạ?": "sv-metro-20",
    "Giờ cao điểm tàu có đông lắm không?": "sv-metro-21",
    "Tôi nên đi tuyến nào cho nhanh hơn?": "sv-metro-22",
    "Bảng sơ đồ tuyến tàu treo ở đâu?": "sv-metro-23",
    "Tôi cần đi đến địa chỉ này, ga nào gần nhất?": "sv-metro-24",
    "Lối ra nào gần chợ Bến Thành nhất?": "sv-metro-25",
    "Cổng ra số ba ở phía nào?": "sv-metro-26",
    "Tôi lỡ đi sai hướng rồi, phải quay lại được không?": "sv-metro-27",
    "Tàu bị hoãn vì sự cố phải không?": "sv-metro-28",
    "Thông báo trên loa nói gì vậy?": "sv-metro-29",
    "Có nhân viên nào nói được tiếng Anh không?": "sv-metro-30",
    "Tôi bị kẹt ở cửa soát vé.": "sv-metro-31",
    "Vé của tôi không quét được.": "sv-metro-32",
    "Tôi để quên túi ở sân ga.": "sv-metro-33",
    "Nhân viên ga có phòng chờ không?": "sv-metro-34",
    "Hành lý cồng kềnh có đi được tuyến này không?": "sv-metro-35",
    "Tôi mang xe đạp lên tàu được không?": "sv-metro-36",
    "Ghế ưu tiên cho người già ở đâu?": "sv-metro-37",
    "Tôi đang có thai, có chỗ ngồi ưu tiên không?": "sv-metro-38",
    "Tàu điện ngầm có sạch không?": "sv-metro-39",
    "Có thang cuốn đi xuống sân ga không?": "sv-metro-40",
    "Thang máy cho xe lăn ở đâu?": "sv-metro-41",
    "Tôi cần đẩy xe em bé lên tàu.": "sv-metro-42",
    "Bà tôi đi lại khó, có lối đi thuận tiện không?": "sv-metro-43",
    "Trong ga có wifi không ạ?": "sv-metro-44",
    "Ổ cắm sạc điện thoại ở sân ga có không?": "sv-metro-45",
    "Nhà vệ sinh trong ga ở đâu?": "sv-metro-46",
    "Cửa hàng tiện lợi trong ga ở tầng mấy?": "sv-metro-47",
    "Tôi mua vé tại quầy hay máy tính vé?": "sv-metro-48",
    "Quầy phục vụ ở gần cổng nào?": "sv-metro-49",
    "Tôi muốn mua thẻ đi lại một tuần.": "sv-metro-50",
    "Thẻ đi lại một tháng có rẻ hơn không?": "sv-metro-51",
    "Vé giảm giá cho học sinh mua thế nào?": "sv-metro-52",
    "Tôi trả lại thẻ đi lại được hoàn tiền không?": "sv-metro-53",
    "Tuyến này có nối ra sân bay không?": "sv-metro-54",
    "Đi từ siêu thị này đến tàu điện ngầm bằng cách nào?": "sv-metro-55",
    "Tôi đi bộ đến ga mất mấy phút?": "sv-metro-56",
    "Có biển chỉ dẫn đi tàu điện ngầm không?": "sv-metro-57",
    "Bến tàu điện ngầm này tên là gì?": "sv-metro-58",
    "Tôi xuống nhầm trạm rồi.": "sv-metro-59",
    "Trạm này có nối với tuyến xe buýt nào?": "sv-metro-60",
    "Tôi phải đi bộ ra cổng nào cho gần?": "sv-metro-61",
    "Tàu có đến đúng giờ không?": "sv-metro-62",
    "Tôi nghe thấy còi báo cháy trong ga.": "sv-metro-63",
    "Có lối thoát hiểm gần đây không?": "sv-metro-64",
    "Tôi muốn báo hành lý để quên trên tàu.": "sv-metro-65",
    "Phòng tìm đồ thất lạc ở đâu?": "sv-metro-66",
    "Tôi cần điền giấy tờ báo mất hành lý không?": "sv-metro-67",
    "Hành lý tìm được thì nhận ở đâu?": "sv-metro-68",
    "Tôi có thể liên hệ tổng đài ga bằng số nào?": "sv-metro-69",
    "Quầy hỗ trợ ở tầng trệt phải không?": "sv-metro-70",
    "Có hàng bán thẻ đi lại ngay cổng không?": "sv-metro-71",
    "Tôi muốn mua vé cho cả nhóm bạn.": "sv-metro-72",
    "Nhóm của tôi có được vào cùng lúc không?": "sv-metro-73",
    "Tôi phải đi đứng về phía bên phải phải không?": "sv-metro-74",
    "Vạch chờ tàu ở đâu trên sân ga?": "sv-metro-75",
    "Tàu về phía này đúng không?": "sv-metro-76",
    "Tuyến này đi qua ga trung tâm chưa?": "sv-metro-77",
    "Có ghế ngồi chờ ở sân ga không?": "sv-metro-78",
    "Tôi muốn đi một ga rồi quay lại.": "sv-metro-79",
    "Tôi lỡ tàu rồi, chuyến sau lúc mấy giờ?": "sv-metro-80",
    "Đường này có dẫn ra bờ sông không?": "sv-direction-06",
    "Tôi muốn đi tới khách sạn này.": "sv-direction-07",
    "Địa chỉ này nằm ở phố nào?": "sv-direction-08",
    "Có thể chỉ tôi trên bản đồ không?": "sv-direction-09",
    "Tôi nên đi bộ hay đi xe ôm?": "sv-direction-10",
    "Có lối tắt nào từ đây không ạ?": "sv-direction-11",
    "Xin chỉ giúp tôi chỗ rẽ đầu tiên.": "sv-direction-12",
    "Qua ngã tư này rồi rẽ phải phải không?": "sv-direction-13",
    "Tôi rẽ trái ở góc phố có ngân hàng đúng không?": "sv-direction-14",
    "Cửa hàng nằm bên trái hay bên phải?": "sv-direction-15",
    "Có biển đề tên phố ở đây không?": "sv-direction-16",
    "Con phố này tên gì vậy ạ?": "sv-direction-17",
    "Ngõ này có thông sang phố khác không?": "sv-direction-18",
    "Có gì làm dấu dễ nhận ra không?": "sv-direction-19",
    "Tòa nhà đó cao hay thấp?": "sv-direction-20",
    "Tôi đang đứng ở chỗ nào trên bản đồ?": "sv-direction-21",
    "Tôi bị lạc mất rồi, giúp tôi với.": "sv-direction-22",
    "Có thể dẫn tôi đi một đoạn không?": "sv-direction-23",
    "Tôi muốn quay lại chỗ ban nãy.": "sv-direction-24",
    "Đi tiếp bao xa thì tới ngã ba?": "sv-direction-25",
    "Cái chợ đó có gần đây không?": "sv-direction-26",
    "Bưu điện ở phía sau tòa nhà này à?": "sv-direction-27",
    "Tôi có cần qua đường không?": "sv-direction-28",
    "Vạch qua đường gần nhất ở đâu?": "sv-direction-29",
    "Có cầu vượt đi bộ gần đây không?": "sv-direction-30",
    "Xin chỉ tôi lối vào bãi đỗ xe.": "sv-direction-31",
    "Lối này có dẫn vào khu phố cổ không?": "sv-direction-32",
    "Đi theo chiều nào để tới bến phà?": "sv-direction-33",
    "Tôi muốn đến địa chỉ này bằng taxi.": "sv-direction-34",
    "Anh tài xế có biết đường này không?": "sv-direction-35",
    "Tôi muốn đi bộ ra bờ hồ.": "sv-direction-36",
    "Đường đến hồ có dốc không?": "sv-direction-37",
    "Có chỉ dẫn cho khách du lịch không?": "sv-direction-38",
    "Phòng thông tin du lịch ở đâu ạ?": "sv-direction-39",
    "Tôi cần bản đồ thành phố.": "sv-direction-40",
    "Có bản đồ bằng tiếng Anh không?": "sv-direction-41",
    "Tôi muốn tới bảo tàng gần nhất.": "sv-direction-42",
    "Từ đây ra sân bay đi đường nào ngắn nhất?": "sv-direction-43",
    "Có đường nào tránh ùn tắc không?": "sv-direction-44",
    "Xin cho hỏi lối đi bộ lên cầu.": "sv-direction-45",
    "Tôi mất phương hướng vì phố nhỏ quá.": "sv-direction-46",
    "Các phố ở đây có đánh số không?": "sv-direction-47",
    "Số nhà 25 nằm gần đâu ạ?": "sv-direction-48",
    "Trên phố này có bao nhiêu ngõ?": "sv-direction-49",
    "Tôi nên đi bộ về phía đông hay hướng bắc?": "sv-direction-50",
    "Phía trước có quán nào dễ tìm không?": "sv-direction-51",
    "Tôi muốn dừng lại mua cà phê trên đường đi.": "sv-direction-52",
    "Chỗ đỗ xe gần trung tâm thương mại ở đâu?": "sv-direction-53",
    "Bến taxi gần nhất ở đâu ạ?": "sv-direction-54",
    "Trạm xe buýt số 5 ở phía bên kia đường phải không?": "sv-direction-55",
    "Xe ôm gần đây đón khách ở đâu?": "sv-direction-56",
    "Tôi muốn gọi taxi về lại khách sạn.": "sv-direction-57",
    "Đường này có cấm đi ngược chiều không?": "sv-direction-58",
    "Xe máy có được đi vào phố đi bộ không?": "sv-direction-59",
    "Tôi đi nhầm đường rồi, giờ quay lại thế nào?": "sv-direction-60",
    "Có cây xăng nào trên đoạn đường này không?": "sv-direction-61",
    "Tôi muốn đi đến làng gốm.": "sv-direction-62",
    "Có xe buýt nào tới đó không?": "sv-direction-63",
    "Tôi cần đi bộ lên dốc lâu không?": "sv-direction-64",
    "Phía sau chùa có cổng ra không?": "sv-direction-65",
    "Tôi nghe nói có một con đường tắt ở đây.": "sv-direction-66",
    "Có ai biết ga xe lửa cũ ở đâu không?": "sv-direction-67",
    "Tôi muốn đi vòng quanh hồ rồi về.": "sv-direction-68",
    "Từ bến đây đến đảo mất bao lâu?": "sv-direction-69",
    "Xin chỉ giúp tôi nơi bán vé thuyền.": "sv-direction-70",
    "Tôi muốn tới điểm ở bên kia sông.": "sv-direction-71",
    "Có cầu nào gần đây bắc qua sông không?": "sv-direction-72",
    "Tôi đi theo bản đồ trên điện thoại được không?": "sv-direction-73",
    "Chỗ này có sóng điện thoại không?": "sv-direction-74",
    "Nhà tôi ở đoạn đường trước mặt phải không?": "sv-direction-75",
    "Tôi muốn hỏi đường về quận trung tâm.": "sv-direction-76",
    "Có chỉ dẫn đi bộ trong khu du lịch không?": "sv-direction-77",
    "Xin lỗi đã làm phiền, cho tôi hỏi một chút.": "sv-direction-78",
    "Cảm ơn rất nhiều, anh chỉ rõ lắm.": "sv-direction-79",
    "Tôi đã hiểu đường đi rồi, cảm ơn anh.": "sv-direction-80",
    "Cho tôi thuốc hạ sốt.": "sv-pharmacy-06",
    "Thuốc này uống mấy lần một ngày?": "sv-pharmacy-07",
    "Uống thuốc trước hay sau khi ăn?": "sv-pharmacy-08",
    "Mỗi lần uống mấy viên ạ?": "sv-pharmacy-09",
    "Tôi bị dị ứng với penicillin.": "sv-pharmacy-10",
    "Tôi đang mang thai, dùng thuốc này được không?": "sv-pharmacy-11",
    "Tôi đang cho con bú thì uống được thuốc này không?": "sv-pharmacy-12",
    "Thuốc này có gây buồn ngủ không?": "sv-pharmacy-13",
    "Tôi phải lái xe nên cần thuốc không buồn ngủ.": "sv-pharmacy-14",
    "Có loại thuốc nào cho trẻ em không?": "sv-pharmacy-15",
    "Bé nhà tôi bốn tuổi, uống liều bao nhiêu?": "sv-pharmacy-16",
    "Tôi cần thuốc nhỏ mắt.": "sv-pharmacy-17",
    "Tôi bị đau họng và ho khan.": "sv-pharmacy-18",
    "Có thuốc trị ho cho người lớn không?": "sv-pharmacy-19",
    "Tôi bị tiêu chảy từ hôm qua.": "sv-pharmacy-20",
    "Có thuốc bù nước điện giải không?": "sv-pharmacy-21",
    "Tôi bị đau dạ dày, nên uống gì?": "sv-pharmacy-22",
    "Tôi cần băng gạc và thuốc sát trùng.": "sv-pharmacy-23",
    "Tôi bị trầy đầu gối khi đi xe.": "sv-pharmacy-24",
    "Tôi cần thuốc bôi ngoài da cho vết bỏng.": "sv-pharmacy-25",
    "Có thuốc chống say xe không ạ?": "sv-pharmacy-26",
    "Tôi bị dị ứng da, nổi mẩn khắp tay.": "sv-pharmacy-27",
    "Có kem chống nắng loại nào tốt?": "sv-pharmacy-28",
    "Tôi cần nước muối sinh lý để rửa mũi.": "sv-pharmacy-29",
    "Có nhiệt kế bán không?": "sv-pharmacy-30",
    "Tôi muốn mua khẩu trang y tế.": "sv-pharmacy-31",
    "Có thuốc nhỏ mũi cho bé không?": "sv-pharmacy-32",
    "Đơn thuốc này có sẵn thuốc không?": "sv-pharmacy-33",
    "Đơn này cần bao lâu để pha?": "sv-pharmacy-34",
    "Thuốc này có cần để lạnh không?": "sv-pharmacy-35",
    "Hạn sử dụng của thuốc này đến khi nào?": "sv-pharmacy-36",
    "Có loại rẻ hơn không ạ?": "sv-pharmacy-37",
    "Có thuốc tương đương không cần kê đơn không?": "sv-pharmacy-38",
    "Tôi muốn mua vitamin tổng hợp.": "sv-pharmacy-39",
    "Có thực phẩm chức năng bổ gan không?": "sv-pharmacy-40",
    "Bao nhiêu tiền một hộp thuốc này?": "sv-pharmacy-41",
    "Tôi cần hóa đơn thuốc để đi làm bảo hiểm.": "sv-pharmacy-42",
    "Có bán thuốc theo toa của bệnh viện không?": "sv-pharmacy-43",
    "Tôi uống thuốc này với nước lọc được không?": "sv-pharmacy-44",
    "Thuốc có tác dụng phụ gì không?": "sv-pharmacy-45",
    "Tôi đang uống thuốc huyết áp, có tương tác không?": "sv-pharmacy-46",
    "Tôi quên uống một liều, phải làm sao?": "sv-pharmacy-47",
    "Thuốc này dùng trong bao nhiêu ngày?": "sv-pharmacy-48",
    "Hết thuốc mà chưa đỡ thì sao ạ?": "sv-pharmacy-49",
    "Tôi có cần đi khám bác sĩ không?": "sv-pharmacy-50",
    "Có bệnh viện nào gần đây không?": "sv-pharmacy-51",
    "Có phòng khám ngoài giờ ở gần không?": "sv-pharmacy-52",
    "Tôi bị ngứa sau khi uống thuốc.": "sv-pharmacy-53",
    "Tôi cần mua dụng cụ đo huyết áp.": "sv-pharmacy-54",
    "Thuốc này khác gì loại kia ạ?": "sv-pharmacy-55",
    "Có loại thuốc không gây buồn ngủ không?": "sv-pharmacy-56",
    "Tôi bị sốt cao kèm đau đầu dữ dội.": "sv-pharmacy-57",
    "Có thuốc giảm đau kháng viêm không?": "sv-pharmacy-58",
    "Tôi cần thuốc tiêu hóa sau khi ăn nhiều.": "sv-pharmacy-59",
    "Thuốc này pha với sữa được không?": "sv-pharmacy-60",
    "Bệnh nhân tiểu đường uống được loại nào?": "sv-pharmacy-61",
    "Tôi muốn mua dầu xoa bóp cho người già.": "sv-pharmacy-62",
    "Có thuốc bổ mắt cho người làm máy tính không?": "sv-pharmacy-63",
    "Tôi bị đau lưng sau khi khuân đồ.": "sv-pharmacy-64",
    "Có miếng dán giảm đau không?": "sv-pharmacy-65",
    "Tôi cần nước rửa tay khô.": "sv-pharmacy-66",
    "Có thuốc thử thai không ạ?": "sv-pharmacy-67",
    "Tôi cần nước uống oresol pha sẵn không?": "sv-pharmacy-68",
    "Thuốc này có cho người ăn chay không?": "sv-pharmacy-69",
    "Có vỏ bọc gelatin từ heo không?": "sv-pharmacy-70",
    "Tôi để quên đơn thuốc, có giấy xác nhận bệnh án không?": "sv-pharmacy-71",
    "Bác sĩ kê đơn cách đây ba ngày được không?": "sv-pharmacy-72",
    "Có giao thuốc tận nhà không?": "sv-pharmacy-73",
    "Tôi muốn đặt trước thuốc mỗi tháng.": "sv-pharmacy-74",
    "Nhà thuốc có số điện thoại liên hệ không?": "sv-pharmacy-75",
    "Tôi muốn thanh toán bằng thẻ được không?": "sv-pharmacy-76",
    "Có chương trình tích điểm cho khách quen không?": "sv-pharmacy-77",
    "Tôi cần tư vấn thêm về cách dùng.": "sv-pharmacy-78",
    "Các anh chị có dược sĩ trực không?": "sv-pharmacy-79",
    "Có thuốc nhỏ mắt cho trẻ sơ sinh không?": "sv-pharmacy-80",
    "Tôi cần giấy xác nhận của công an để làm lại hộ chiếu.": "sv-police-06",
    "Tôi bị mất điện thoại trên xe buýt.": "sv-police-07",
    "Chiếc xe của tôi bị lấy cắp tối qua.": "sv-police-08",
    "Tôi để quên đồ ở quán cà phê.": "sv-police-09",
    "Tôi muốn nhờ tìm giúp đồ thất lạc.": "sv-police-10",
    "Có ai trả lại đồ bị mất cho đồn không?": "sv-police-11",
    "Tôi muốn báo mất thẻ ngân hàng.": "sv-police-12",
    "Tôi bị kẻ gian lấy trộm máy tính.": "sv-police-13",
    "Tôi có ảnh chụp hiện trường trên điện thoại.": "sv-police-14",
    "Tôi muốn cung cấp thông tin về vụ việc.": "sv-police-15",
    "Tôi muốn trình báo việc bị lừa đảo online.": "sv-police-16",
    "Tôi đã chuyển tiền cho kẻ mạo danh.": "sv-police-17",
    "Tôi có tin nhắn của kẻ lừa đảo.": "sv-police-18",
    "Tôi muốn làm bản tường trình.": "sv-police-19",
    "Tôi cần người phiên dịch khi làm việc với cảnh sát.": "sv-police-20",
    "Tôi không nói được tiếng Việt nhiều.": "sv-police-21",
    "Tôi có thể gọi đại sứ quán không?": "sv-police-22",
    "Xin cho tôi số điện thoại của đại sứ quán.": "sv-police-23",
    "Tôi bị mất hết giấy tờ tùy thân.": "sv-police-24",
    "Tôi cần bản sao biên bản trình báo.": "sv-police-25",
    "Biên bản này có ghi mất những gì không?": "sv-police-26",
    "Tôi phải ký vào đâu?": "sv-police-27",
    "Khi nào tôi quay lại nhận kết quả?": "sv-police-28",
    "Tôi muốn báo tin có người nghi lấy cắp xe.": "sv-police-29",
    "Tôi bị va chạm xe máy ngoài đường.": "sv-police-30",
    "Cả hai bên không bị thương nặng.": "sv-police-31",
    "Tôi muốn gọi cảnh sát giao thông.": "sv-police-32",
    "Có ai chứng kiến vụ va chạm không?": "sv-police-33",
    "Tôi muốn lấy lời khai của người đi đường.": "sv-police-34",
    "Tôi bị người khác đe dọa qua điện thoại.": "sv-police-35",
    "Tôi muốn tố giác hành vi buôn bán hàng giả.": "sv-police-36",
    "Tôi muốn trình báo một vụ trộm nhỏ.": "sv-police-37",
    "Kẻ trộm leo vào nhà lúc nửa đêm.": "sv-police-38",
    "Tôi có camera ghi lại sự việc.": "sv-police-39",
    "Tôi muốn gửi đoạn video làm bằng chứng.": "sv-police-40",
    "Tôi cần số vụ việc để theo dõi.": "sv-police-41",
    "Công an phường có mở ngoài giờ không?": "sv-police-42",
    "Tôi muốn gặp người phụ trách khu vực.": "sv-police-43",
    "Tôi có thể để lại số điện thoại liên hệ được không?": "sv-police-44",
    "Tôi muốn khiếu nại về thái độ phục vụ.": "sv-police-45",
    "Tôi muốn xin thông tin về thủ tục khai báo.": "sv-police-46",
    "Tôi cần làm giấy tạm trú tại đây.": "sv-police-47",
    "Tôi muốn báo mất giấy đăng ký xe.": "sv-police-48",
    "Tôi bị mất chìa khóa nhà, cần giúp đỡ.": "sv-police-49",
    "Tôi muốn tìm người thân bị lạc.": "sv-police-50",
    "Người nhà tôi không về từ chiều qua.": "sv-police-51",
    "Người nhà tôi có đặc điểm nhận dạng này.": "sv-police-52",
    "Tôi muốn trình báo hàng xóm gây ồn quá mức.": "sv-police-53",
    "Có số đường dây nóng để phản ánh không?": "sv-police-54",
    "Tôi muốn gửi đơn tố cáo bằng văn bản.": "sv-police-55",
    "Đơn của tôi đã được tiếp nhận chưa?": "sv-police-56",
    "Tôi muốn hỏi tiến độ vụ việc.": "sv-police-57",
    "Tôi có cần luật sư khi trình báo không?": "sv-police-58",
    "Tôi muốn nhờ công an xác nhận địa chỉ.": "sv-police-59",
    "Tôi cần xác nhận lý lịch tư pháp.": "sv-police-60",
    "Tôi muốn báo cáo tai nạn lao động.": "sv-police-61",
    "Tôi muốn trình báo việc bị quấy rối.": "sv-police-62",
    "Tôi có thể trình báo ẩn danh không?": "sv-police-63",
    "Tôi sợ bị trả thù nếu nêu tên.": "sv-police-64",
    "Tôi muốn nhờ cảnh sát hộ tống về nhà.": "sv-police-65",
    "Tôi cần giúp đỡ lúc trời tối.": "sv-police-66",
    "Tôi bị mất đồ ở bến xe.": "sv-police-67",
    "Tôi muốn báo với nhân viên bến xe trước.": "sv-police-68",
    "Tôi đã báo với hãng xe chưa?": "sv-police-69",
    "Tôi muốn lấy lại số điện thoại trong túi bị mất.": "sv-police-70",
    "Tôi cần số của hãng bảo hiểm.": "sv-police-71",
    "Có đơn vị bảo vệ nào tuần tra ban đêm không?": "sv-police-72",
    "Tôi muốn báo có người lạ đi vào sân nhà.": "sv-police-73",
    "Tôi muốn tìm hiểu quy định về khai báo tạm trú.": "sv-police-74",
    "Cảm ơn anh đã hướng dẫn tận tình.": "sv-police-75",
    "Tôi sẽ quay lại vào sáng mai.": "sv-police-76",
    "Tôi muốn giữ lại bản sao giấy tờ này.": "sv-police-77",
    "Tôi muốn báo mất ví ở quán ăn.": "sv-police-78",
    "Có ai nhặt được chìa khóa ở đây không?": "sv-police-79",
    "Tôi cần công an đến hiện trường.": "sv-police-80",
    "Mất bao lâu để mở xong tài khoản?": "sv-bank-06",
    "Tôi muốn làm thẻ ghi nợ quốc tế.": "sv-bank-07",
    "Thẻ có phí thường niên không?": "sv-bank-08",
    "Hạn mức rút tiền mỗi ngày là bao nhiêu?": "sv-bank-09",
    "Tôi muốn đổi tiền Việt sang đô la.": "sv-bank-10",
    "Tỷ giá hôm nay là bao nhiêu ạ?": "sv-bank-11",
    "Có mất phí đổi tiền không?": "sv-bank-12",
    "Tôi muốn đổi tiền lẻ mệnh giá nhỏ.": "sv-bank-13",
    "Có bị hạn chế số tiền đổi không?": "sv-bank-14",
    "Tôi muốn chuyển tiền về nước.": "sv-bank-15",
    "Phí chuyển tiền quốc tế là bao nhiêu?": "sv-bank-16",
    "Tiền bao lâu thì tới tài khoản người nhận?": "sv-bank-17",
    "Tôi cần điền mẫu chuyển tiền ở đâu?": "sv-bank-18",
    "Số tài khoản người nhận ghi thế nào?": "sv-bank-19",
    "Tôi muốn rút tiền mặt khỏi tài khoản.": "sv-bank-20",
    "Hôm nay tôi rút tối đa được bao nhiêu?": "sv-bank-21",
    "Máy ATM không nhả tiền nhưng tài khoản bị trừ.": "sv-bank-22",
    "Tôi muốn khiếu nại giao dịch chưa được xử lý.": "sv-bank-23",
    "Tiền bị trừ hai lần khi thanh toán.": "sv-bank-24",
    "Tôi muốn khóa thẻ khẩn cấp.": "sv-bank-25",
    "Tôi làm mất thẻ rồi, cần làm lại không?": "sv-bank-26",
    "Làm lại thẻ mất bao nhiêu ngày?": "sv-bank-27",
    "Có ngân hàng nào làm việc cuối tuần không?": "sv-bank-28",
    "Tôi cần xác nhận số dư tài khoản.": "sv-bank-29",
    "Tôi muốn sao kê ba tháng gần nhất.": "sv-bank-30",
    "Có xuất hóa đơn cho người nước ngoài không?": "sv-bank-31",
    "Tôi muốn mở sổ tiết kiệm kỳ hạn sáu tháng.": "sv-bank-32",
    "Lãi suất tiết kiệm kỳ hạn một năm là bao nhiêu?": "sv-bank-33",
    "Có loại tiền gửi linh hoạt không?": "sv-bank-34",
    "Tôi muốn gửi tiết kiệm bằng đô la.": "sv-bank-35",
    "Tôi cần rút tiền gấp trước hạn.": "sv-bank-36",
    "Rút trước hạn có bị mất lãi không?": "sv-bank-37",
    "Tôi muốn vay tiền mua nhà.": "sv-bank-38",
    "Hồ sơ vay cần những gì?": "sv-bank-39",
    "Lãi suất vay hiện tại là bao nhiêu?": "sv-bank-40",
    "Tôi muốn trả góp phần còn lại.": "sv-bank-41",
    "Tôi muốn tất toán khoản vay.": "sv-bank-42",
    "Ngân hàng có máy đổi ngoại tệ không?": "sv-bank-43",
    "Tôi cần chuyển khoản cho người bán hàng.": "sv-bank-44",
    "Tôi muốn hẹn gặp nhân viên tư vấn.": "sv-bank-45",
    "Tôi muốn mở tài khoản doanh nghiệp nhỏ.": "sv-bank-46",
    "Tôi cần giấy tờ đăng ký kinh doanh không?": "sv-bank-47",
    "Tôi muốn thanh toán hóa đơn điện tại ngân hàng.": "sv-bank-48",
    "Có dịch vụ ngân hàng trực tuyến không?": "sv-bank-49",
    "Tôi cần kích hoạt xác thực hai lớp.": "sv-bank-50",
    "Tôi quên mật khẩu ứng dụng ngân hàng.": "sv-bank-51",
    "Tôi bị lừa mất mã OTP.": "sv-bank-52",
    "Tôi muốn đổi số điện thoại đăng ký.": "sv-bank-53",
    "Số điện thoại cũ của tôi không còn dùng.": "sv-bank-54",
    "Tôi muốn nhận tiền chuyển từ nước ngoài.": "sv-bank-55",
    "Tôi cần số SWIFT của ngân hàng này.": "sv-bank-56",
    "Người nhận tiền có phải ra quầy không?": "sv-bank-57",
    "Có giới hạn số tiền nhận không?": "sv-bank-58",
    "Tôi muốn mua ngoại tệ đi du lịch.": "sv-bank-59",
    "Tôi phải xuất trình vé máy bay không?": "sv-bank-60",
    "Tôi muốn đổi tiền xu được không?": "sv-bank-61",
    "Tiền xu tôi mang không đủ chuẩn đổi à?": "sv-bank-62",
    "Tôi muốn gửi tiền mặt vào tài khoản.": "sv-bank-63",
    "Có phí gửi tiền mặt không?": "sv-bank-64",
    "Tôi muốn chuyển gấp cho người nhà.": "sv-bank-65",
    "Tiền chưa tới tài khoản, giúp tôi kiểm tra.": "sv-bank-66",
    "Tôi có mã giao dịch trên điện thoại đây.": "sv-bank-67",
    "Tôi muốn hủy giao dịch vừa thực hiện.": "sv-bank-68",
    "Có thể hủy lệnh chuyển khoản khẩn cấp không?": "sv-bank-69",
    "Tôi muốn mở lại thẻ bị khóa.": "sv-bank-70",
    "Tôi nhập sai mã PIN ba lần rồi.": "sv-bank-71",
    "Tôi muốn đổi mã PIN mới.": "sv-bank-72",
    "Ngân hàng này có dịch vụ ví điện tử không?": "sv-bank-73",
    "Có chương trình ưu đãi cho khách mới không?": "sv-bank-74",
    "Tôi muốn đăng ký nhận thông báo biến động số dư.": "sv-bank-75",
    "Số dư tối thiểu phải duy trì là bao nhiêu?": "sv-bank-76",
    "Tôi muốn đóng tài khoản này.": "sv-bank-77",
    "Đóng tài khoản có mất phí gì không?": "sv-bank-78",
    "Tôi cần xác nhận tài khoản để nhận lương.": "sv-bank-79",
    "Cảm ơn anh đã giải thích rõ ràng.": "sv-bank-80",
    "Có gói cước gọi quốc tế không?": "sv-phone-06",
    "Tôi cần gọi về Hàn Quốc.": "sv-phone-07",
    "Giá gọi quốc tế mỗi phút là bao nhiêu?": "sv-phone-08",
    "Tôi cần mua thẻ nạp tiền điện thoại.": "sv-phone-09",
    "Điện thoại của tôi không có sóng.": "sv-phone-10",
    "Tôi không vào được mạng internet.": "sv-phone-11",
    "Cần cài đặt gì để dùng 4G không?": "sv-phone-12",
    "Làm sao để kiểm tra dung lượng còn lại?": "sv-phone-13",
    "Tôi bị hết dung lượng rồi.": "sv-phone-14",
    "Điện thoại tôi bị khóa sim hai chiều.": "sv-phone-15",
    "Tôi muốn mở lại sim bị khóa.": "sv-phone-16",
    "Tôi cần ra quầy giao dịch để làm gì không?": "sv-phone-17",
    "Có thể đăng ký sim chính chủ ở đây không?": "sv-phone-18",
    "Tôi cần xuất trình hộ chiếu khi mua sim không?": "sv-phone-19",
    "Tôi muốn gọi điện thoại quốc tế bằng wifi.": "sv-phone-20",
    "Tôi cần sạc điện thoại, có chỗ cắm không?": "sv-phone-21",
    "Cửa hàng có bán cáp sạc không?": "sv-phone-22",
    "Cáp sạc của tôi bị đứt rồi.": "sv-phone-23",
    "Tôi cần mua củ sạc dự phòng.": "sv-phone-24",
    "Có ốp lưng cho máy này không?": "sv-phone-25",
    "Tôi muốn dán màn hình.": "sv-phone-26",
    "Màn hình điện thoại tôi bị nứt.": "sv-phone-27",
    "Điện thoại tôi bị rơi xuống nước.": "sv-phone-28",
    "Tôi cần sửa loa thoại.": "sv-phone-29",
    "Điện thoại tôi không nghe được tiếng.": "sv-phone-30",
    "Điện thoại tôi bị liệt cảm ứng.": "sv-phone-31",
    "Tiệm sửa điện thoại gần nhất ở đâu?": "sv-phone-32",
    "Sửa màn hình mất bao lâu?": "sv-phone-33",
    "Bảo hành điện thoại này bao lâu?": "sv-phone-34",
    "Tôi muốn sao lưu dữ liệu trước khi sửa.": "sv-phone-35",
    "Tôi cần lấy lại danh bạ trong máy cũ.": "sv-phone-36",
    "Làm sao để chuyển dữ liệu sang máy mới?": "sv-phone-37",
    "Tôi muốn mua điện thoại trả góp.": "sv-phone-38",
    "Có trả góp lãi suất không không?": "sv-phone-39",
    "Giá máy này đã gồm phụ kiện chưa?": "sv-phone-40",
    "Tôi muốn mua tai nghe không dây.": "sv-phone-41",
    "Tai nghe này kết nối với máy tôi được không?": "sv-phone-42",
    "Cần kết nối wifi công cộng thế nào?": "sv-phone-43",
    "Wifi quán cà phê có mật khẩu là gì?": "sv-phone-44",
    "Mật khẩu wifi ghi ở đâu ạ?": "sv-phone-45",
    "Mạng wifi cứ bị ngắt liên tục.": "sv-phone-46",
    "Có cách nào dùng internet không tính phí không?": "sv-phone-47",
    "Tôi cần gọi video cho gia đình.": "sv-phone-48",
    "Ứng dụng gọi video nào tiện nhất?": "sv-phone-49",
    "Tôi cần cài ứng dụng đặt xe.": "sv-phone-50",
    "Tôi không biết tải ứng dụng về máy.": "sv-phone-51",
    "Cần bao nhiêu dung lượng để cài ứng dụng này?": "sv-phone-52",
    "Bộ nhớ máy tôi sắp đầy rồi.": "sv-phone-53",
    "Tôi muốn xóa bớt ảnh cho nhẹ máy.": "sv-phone-54",
    "Làm sao để chuyển ảnh sang máy tính?": "sv-phone-55",
    "Tôi cần in ảnh từ điện thoại.": "sv-phone-56",
    "Tôi muốn quét mã QR để thanh toán.": "sv-phone-57",
    "Mã QR này không quét được.": "sv-phone-58",
    "Tôi cần cài ứng dụng ngân hàng.": "sv-phone-59",
    "Tôi bị đăng xuất khỏi ứng dụng.": "sv-phone-60",
    "Làm sao khôi phục mật khẩu đã quên?": "sv-phone-61",
    "Tôi cần nhận mã xác nhận qua tin nhắn.": "sv-phone-62",
    "Tin nhắn xác nhận không gửi tới.": "sv-phone-63",
    "Tôi đổi số điện thoại rồi.": "sv-phone-64",
    "Tôi muốn chặn số điện thoại quấy rối.": "sv-phone-65",
    "Có ai gọi nhầm số cho tôi liên tục.": "sv-phone-66",
    "Tôi muốn gọi tổng đài nhà mạng.": "sv-phone-67",
    "Số tổng đài là bao nhiêu ạ?": "sv-phone-68",
    "Tôi muốn khiếu nại về cước phí cao bất thường.": "sv-phone-69",
    "Tôi bị trừ tiền tự động mỗi tháng.": "sv-phone-70",
    "Tôi muốn hủy gói cước đang dùng.": "sv-phone-71",
    "Có gói cước nào rẻ hơn không?": "sv-phone-72",
    "Tôi cần chuyển vùng quốc tế (roaming).": "sv-phone-73",
    "Roaming có mất phí cao không?": "sv-phone-74",
    "Tôi muốn tắt roaming để tránh phát sinh phí.": "sv-phone-75",
    "Sim của tôi hết hạn rồi à?": "sv-phone-76",
    "Tôi cần giữ số điện thoại cũ khi đổi nhà mạng.": "sv-phone-77",
    "Cửa hàng mở đến mấy giờ ạ?": "sv-phone-78",
    "Cảm ơn anh đã giúp tôi cài đặt.": "sv-phone-79",
    "Tôi đã gọi được rồi, cảm ơn anh.": "sv-phone-80",
    "Có được đốt lửa trại ở đây không?": "sv-outdoor-06",
    "Nhóm chúng tôi cần một bếp nấu dã ngoại.": "sv-outdoor-07",
    "Có nhà vệ sinh gần khu cắm trại không?": "sv-outdoor-08",
    "Có nước uống sạch ở khu cắm trại không?": "sv-outdoor-09",
    "Có chỗ sạc điện thoại trong khu cắm trại không?": "sv-outdoor-10",
    "Tôi cần thuê xe đạp leo núi.": "sv-outdoor-11",
    "Có tuyến đi bộ đường dài nào ngắn không?": "sv-outdoor-12",
    "Đường mòn này dài bao nhiêu cây số?": "sv-outdoor-13",
    "Đi hết đường mòn mất mấy giờ?": "sv-outdoor-14",
    "Có bản đồ đường mòn không?": "sv-outdoor-15",
    "Đường này có khó đi không?": "sv-outdoor-16",
    "Tôi đi giày thường có leo được không?": "sv-outdoor-17",
    "Tôi cần ủng hay giày leo núi không?": "sv-outdoor-18",
    "Trên đường có suối nước không?": "sv-outdoor-19",
    "Có chỗ nghỉ chân trên núi không?": "sv-outdoor-20",
    "Tôi muốn leo lên đỉnh trước khi trời tối.": "sv-outdoor-21",
    "Có người hướng dẫn đi đường rừng không?": "sv-outdoor-22",
    "Tôi muốn đi thuyền kayak trên vịnh.": "sv-outdoor-23",
    "Áo phao tôi mặc vừa không?": "sv-outdoor-24",
    "Có phao cứu sinh trên thuyền không?": "sv-outdoor-25",
    "Có thể bơi ở bãi này không?": "sv-outdoor-26",
    "Bãi biển này có an toàn không?": "sv-outdoor-27",
    "Có cứu hộ trực trên bãi biển không?": "sv-outdoor-28",
    "Dòng nước ở đây xoáy mạnh lắm phải không?": "sv-outdoor-29",
    "Tôi cần mượn phao bơi cho bé.": "sv-outdoor-30",
    "Tôi muốn thuê ván lướt sóng.": "sv-outdoor-31",
    "Có lớp lướt sóng cho người mới không?": "sv-outdoor-32",
    "Nắng hôm nay gắt quá, có chỗ râm không?": "sv-outdoor-33",
    "Tôi cần kem chống nắng mạnh hơn.": "sv-outdoor-34",
    "Chỗ này cắm lửa có an toàn không?": "sv-outdoor-35",
    "Tôi muốn đi câu cá ở hồ này.": "sv-outdoor-36",
    "Câu cá ở đây cần giấy phép không?": "sv-outdoor-37",
    "Có thuê cần câu không?": "sv-outdoor-38",
    "Tôi muốn mua mồi câu.": "sv-outdoor-39",
    "Có thuyền nào cho thuê không?": "sv-outdoor-40",
    "Thuyền chở được bao nhiêu người?": "sv-outdoor-41",
    "Có áo phao cho trẻ không?": "sv-outdoor-42",
    "Tôi muốn đi cắm trại qua đêm trên núi.": "sv-outdoor-43",
    "Đêm trên núi lạnh lắm không?": "sv-outdoor-44",
    "Mỗi lần bạn nhắn tin, điện thoại mình sáng cả màn hình.": "rz-cute-11",
    "Bạn cười là mình quên luôn cả mệt mỏi.": "rz-cute-12",
    "Hôm nay trời đẹp, mà vẫn không đẹp bằng bạn.": "rz-cute-13",
    "Mình thích nghe bạn kể chuyện, nghe mãi không chán.": "rz-cute-14",
    "Bạn có biết bạn giống cái gì không? Là giấc ngủ ngon của mình.": "rz-cute-15",
    "Nếu bạn là mưa, mình xin ướt cả ngày.": "rz-cute-16",
    "Bạn đứng đây là cả quán cà phê sáng bừng lên.": "rz-cute-17",
    "Tối nay mình chỉ mong được nghe giọng bạn thêm chút nữa.": "rz-cute-18",
    "Bạn nhớ ăn cơm đấy, mình lo cho bạn lắm.": "rz-cute-19",
    "Mình để dành lời khen này cả tuần rồi mới dám nói.": "rz-cute-20",
    "Bạn cười lên là mình thấy cả ngày hôm nay vừa ý.": "rz-cute-21",
    "Mình thích đôi mắt của bạn, nó biết nói.": "rz-cute-22",
    "Bạn là người duy nhất làm mình mong đến cuối tuần.": "rz-cute-23",
    "Bạn ăn gì cũng ngon, mình ngắm hoài không chán.": "rz-cute-24",
    "Tay bạn ấm quá, cho mình nắm thêm một chút nhé.": "rz-cute-25",
    "Mình viết tin nhắn này ba lần rồi mới dám gửi.": "rz-cute-26",
    "Bạn đánh thức mọi điều tử tế trong mình.": "rz-cute-27",
    "Mình thích bạn trước cả khi biết vì sao thích bạn.": "rz-cute-28",
    "Mỗi ngày được nói chuyện với bạn là một ngày tốt lành.": "rz-cute-29",
    "Bạn có nghe tim mình đập nhanh không?": "rz-cute-30",
    "Mình không giỏi khen ai, nhưng với bạn thì nhiều từ lắm.": "rz-cute-31",
    "Đi với bạn, mình chẳng cần đi đâu xa.": "rz-cute-32",
    "Bạn hát hay ghê, mình nghe cả buổi không chán.": "rz-cute-33",
    "Trong điện thoại mình, ảnh của bạn nhiều nhất.": "rz-cute-34",
    "Quán này quen với mình, hôm nào mình dẫn bạn thử nhé?": "rz-smooth-11",
    "Bạn có thích đi xem phim tối thứ Sáu không?": "rz-smooth-12",
    "Mình thấy mình cùng gu, thử đi chơi một bữa nhé?": "rz-smooth-13",
    "Bạn chọn quán đi, mình sẽ gọi món ngon.": "rz-smooth-14",
    "Cuối tuần mình có hai vé, đi cùng mình nhé?": "rz-smooth-15",
    "Mình biết một quán cà phê có view đẹp, dẫn bạn tới nhé?": "rz-smooth-16",
    "Chúng mình nói chuyện hợp ghê, hẹn thêm lần nữa nhé?": "rz-smooth-17",
    "Bạn ở gần đây à? Mình gửi bạn một chỗ uống cà phê hay lắm.": "rz-smooth-18",
    "Mình mới học câu này: đi chậm thôi, vì mình muốn đi cùng bạn lâu hơn.": "rz-smooth-19",
    "Trời sắp mưa, mình đưa bạn về nhé?": "rz-smooth-20",
    "Cà phê sáng chưa? Mình mua thêm một ly.": "rz-smooth-21",
    "Bạn kể tiếp đi, mình nghe vẫn chưa thấy chán.": "rz-smooth-22",
    "Mình nợ bạn một bữa cơm, hẹn hôm khác nhé?": "rz-smooth-23",
    "Tối nào bạn rảnh, mình đặt bàn trước.": "rz-smooth-24",
    "Bạn giới thiệu quán ngon nào, mình tin gu bạn.": "rz-smooth-25",
    "Hôm nay mình được gặp bạn là thấy đáng công đi xa.": "rz-smooth-26",
    "Mình thích cách bạn kể chuyện, rất có duyên.": "rz-smooth-27",
    "Cho mình xin số để lần sau khỏi lỡ hẹn nhé?": "rz-smooth-28",
    "Quán này đông vậy, mình ngồi chờ cùng nhau nhé?": "rz-smooth-29",
    "Bạn thử đoán xem mình về nhà rồi làm gì đầu tiên?": "rz-smooth-30",
    "Mình vừa đi ngang tiệm bánh, nghĩ tới bạn ngay.": "rz-smooth-31",
    "Bạn có hay đi bộ buổi tối không? Mình đi cùng được không?": "rz-smooth-32",
    "Mình nói thật nhé, tối nay vui hơn mình tưởng.": "rz-smooth-33",
    "Rất vui được nghe bạn chia sẻ, tôi học được nhiều điều.": "rz-classy-11",
    "Bạn có cách nhìn khá sâu sắc về mọi chuyện.": "rz-classy-12",
    "Tôi rất quý sự chân thành của bạn.": "rz-classy-13",
    "Cảm ơn bạn đã dành thời gian cho cuộc trò chuyện hôm nay.": "rz-classy-14",
    "Bạn có gu thưởng thức âm nhạc tinh tế thật.": "rz-classy-15",
    "Cách bạn quan tâm mọi người thật đáng trân trọng.": "rz-classy-16",
    "Tôi thích cách bạn lắng nghe người khác nói.": "rz-classy-17",
    "Bạn có một phong thái rất tự nhiên và cuốn hút.": "rz-classy-18",
    "Rất mong có dịp được trò chuyện với bạn lâu hơn.": "rz-classy-19",
    "Bạn nói chuyện khiến người nghe thấy được tôn trọng.": "rz-classy-20",
    "Sự điềm tĩnh của bạn làm tôi rất nể.": "rz-classy-21",
    "Tôi rất thích sự chỉn chu trong từng chi tiết của bạn.": "rz-classy-22",
    "Hôm nay được biết bạn là một niềm vui lớn.": "rz-classy-23",
    "Bạn có khiếu nhìn ra vẻ đẹp mà người khác bỏ qua.": "rz-classy-24",
    "Cảm ơn bạn đã tin tưởng và chia sẻ câu chuyện đó.": "rz-classy-25",
    "Bạn có một trái tim rộng mở, điều đó thật hiếm.": "rz-classy-26",
    "Tôi mong một ngày được nghe bạn kể tiếp chuyện đó.": "rz-classy-27",
    "Bạn làm người đối diện thấy dễ chịu khi nói chuyện.": "rz-classy-28",
    "Thật vinh dự khi được bạn dành thời gian.": "rz-classy-29",
    "Bạn có tư duy rất mạch lạc, tôi thật sự khâm phục.": "rz-classy-30",
    "Chúc bạn một buổi tối an lành, hẹn ngày tái ngộ.": "rz-classy-31",
    "Rất cảm ơn sự tử tế bạn dành cho mọi người.": "rz-classy-32",
    "Mong rằng chúng ta còn nhiều dịp gặp gỡ như hôm nay.": "rz-classy-33",
    "Tôi uống trà nóng.": "pt-b-35-ex1",
    "Tôi uống cà phê sữa đá.": "pt-b-35-ex2",
    "Cho tôi gửi hành lý ở đây đến chiều nhé.": "pt-t-36-ex1",
    "Cho tôi gửi hành lý ở đây một tiếng.": "pt-t-36-ex2",
    "Anh có câu hỏi nào không ạ?": "pt-p-35-ex1",
    "Chị có câu hỏi nào không ạ, xin cứ hỏi.": "pt-p-35-ex2",
    "Anh ơi, tiệm giặt ủi có mở cửa chiều nay không?": "pt-qu-035-ex1",
    "Anh ơi, tiệm cắt tóc có mở cửa chiều nay không?": "pt-qu-035-ex2",
    "Nói thật, cái áo này mới hơn.": "pt-op-035-ex1",
    "Nói thật, cái điện thoại này mới hơn.": "pt-op-035-ex2",
    "Chiều qua tôi đến rạp chiếu phim để xem phim mới nên thấy hào hứng.": "pt-st-035-ex1",
    "Chiều qua tôi đến bờ hồ để đi dạo nên thấy hào hứng.": "pt-st-035-ex2",
    "Chiều nay mình mua hoa ở chợ hoa nhé?": "pt-so-035-ex1",
    "Chiều nay mình mua hoa ở tiệm hoa nhé?": "pt-so-035-ex2",
    "Tôi sẽ cập nhật tiến độ ngày mai.": "pt-wo-035-ex1",
    "Em sẽ cập nhật tiến độ ngày mai.": "pt-wo-035-ex2",
    "Tôi hay thấy hồi hộp vào buổi chiều ở đám cưới.": "pt-em-035-ex1",
    "Tôi hay thấy hồi hộp vào buổi chiều ở lớp học.": "pt-em-035-ex2",
    "Mình muốn mua cái áo vì nó sạch.": "pt-sh-035-ex1",
    "Mình muốn mua cái bàn vì nó sạch.": "pt-sh-035-ex2",
    "Tôi bị đau bụng từ sáng nay nên phải đến bệnh viện.": "pt-he-034-ex1",
    "Tôi bị đau bụng từ sáng nay nên phải đến phòng khám.": "pt-he-034-ex2",
    "Tôi sẽ xem video trên mạng ở quán ăn chiều nay.": "pt-ph-034-ex1",
    "Tôi sẽ xem video trên mạng ở bến xe chiều nay.": "pt-ph-034-ex2",
    "Theo tôi thì cái áo này mới hơn cái kia nhiều.": "pt-cmp-034-ex1",
    "Theo tôi thì chai nước này mới hơn cái kia nhiều.": "pt-cmp-034-ex2",
    "Nếu chiều nay trời lạnh, tôi sẽ làm việc ở nhà.": "pt-cond-033-ex1",
    "Nếu chiều nay trời lạnh, tôi sẽ nghe nhạc ở nhà.": "pt-cond-033-ex2",
    "Nói thật, bạn nên ăn thêm trước khi ngủ.": "pt-adv-033-ex1",
    "Nói thật, bạn nên uống thêm trước khi ngủ.": "pt-adv-033-ex2",
    "Sau khi ăn xong, tôi sẽ nghỉ ngơi sáng chủ nhật.": "pt-seq-033-ex1",
    "Sau khi uống xong, tôi sẽ nghỉ ngơi sáng chủ nhật.": "pt-seq-033-ex2",
    "Tôi đi Đà Nẵng ngày mai.": "pt-b-36-ex1",
    "Tôi đi chợ mua rau.": "pt-b-36-ex2",
    "Khách sạn có hồ bơi không?": "pt-t-37-ex1",
    "Khách sạn có bữa sáng không?": "pt-t-37-ex2",
    "Tôi xin phép trả lời câu hỏi của anh.": "pt-p-36-ex1",
    "Tôi xin phép trả lời câu hỏi của chị về chi phí.": "pt-p-36-ex2",
    "Anh ơi, nhà ga có mở cửa cuối tuần không?": "pt-qu-036-ex1",
    "Anh ơi, bến xe có mở cửa cuối tuần không?": "pt-qu-036-ex2",
    "Nói thật, cái điện thoại này tốt hơn.": "pt-op-036-ex1",
    "Nói thật, cái áo này tốt hơn.": "pt-op-036-ex2",
    "Chiều qua tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy nhẹ nhõm.": "pt-st-036-ex1",
    "Chiều qua tôi đến phố đi bộ để chụp ảnh nên thấy nhẹ nhõm.": "pt-st-036-ex2",
    "Chiều nay mình tập thể dục ở công viên nhé?": "pt-so-036-ex1",
    "Chiều nay mình tập thể dục ở phòng tập gym nhé?": "pt-so-036-ex2",
    "Tôi sẽ cập nhật tiến độ tháng này.": "pt-wo-036-ex1",
    "Em sẽ cập nhật tiến độ tháng này.": "pt-wo-036-ex2",
    "Tôi hay thấy hồi hộp vào buổi tối ở lớp học.": "pt-em-036-ex1",
    "Tôi hay thấy hồi hộp vào buổi tối ở nhà bà.": "pt-em-036-ex2",
    "Mình muốn mua cái ghế vì nó êm.": "pt-sh-036-ex1",
    "Mình muốn mua đôi giày vì nó êm.": "pt-sh-036-ex2",
    "Tôi bị đau bụng từ tối qua nên phải đến phòng khám.": "pt-he-035-ex1",
    "Tôi bị đau bụng từ tối qua nên phải đến nhà thuốc.": "pt-he-035-ex2",
    "Tôi sẽ xem video trên mạng ở bến xe tối nay.": "pt-ph-035-ex1",
    "Tôi sẽ xem video trên mạng ở rạp chiếu phim tối nay.": "pt-ph-035-ex2",
    "Theo tôi thì cái bút này tốt hơn cái kia nhiều.": "pt-cmp-035-ex1",
    "Theo tôi thì cái ghế này tốt hơn cái kia nhiều.": "pt-cmp-035-ex2",
    "Nếu chiều nay trời nóng, tôi sẽ tập thể dục ở nhà.": "pt-cond-034-ex1",
    "Nếu chiều nay trời nóng, tôi sẽ dọn nhà ở nhà.": "pt-cond-034-ex2",
    "Nói thật, bạn nên mua thêm sau bữa ăn.": "pt-adv-034-ex1",
    "Nói thật, bạn nên xem thêm sau bữa ăn.": "pt-adv-034-ex2",
    "Sau khi mua xong, tôi sẽ nghỉ ngơi cuối tuần này.": "pt-seq-034-ex1",
    "Sau khi xem xong, tôi sẽ nghỉ ngơi cuối tuần này.": "pt-seq-034-ex2",
    "Bây giờ tôi về nhà đây.": "pt-b-37-ex1",
    "Tôi về nhà lúc sáu giờ.": "pt-b-37-ex2",
    "Bữa sáng ở đâu ạ, mấy giờ có?": "pt-t-38-ex1",
    "Bữa sáng ở đâu và có món chay không ạ?": "pt-t-38-ex2",
    "Cảm ơn anh đã đặt câu hỏi rất hay.": "pt-p-37-ex1",
    "Cảm ơn chị đã đặt câu hỏi, tôi xin trả lời ngay.": "pt-p-37-ex2",
    "Anh ơi, bưu điện có mở cửa tối thứ Sáu không?": "pt-qu-037-ex1",
    "Anh ơi, ngân hàng có mở cửa tối thứ Sáu không?": "pt-qu-037-ex2",
    "Tôi thấy, quyển sách này hay hơn.": "pt-op-037-ex1",
    "Tôi thấy, cái điện thoại này hay hơn.": "pt-op-037-ex2",
    "Tối qua tôi đến bảo tàng để xem triển lãm nên thấy vui.": "pt-st-037-ex1",
    "Tối qua tôi đến trung tâm thương mại để mua sắm nên thấy vui.": "pt-st-037-ex2",
    "Chiều nay mình đọc sách ở thư viện nhé?": "pt-so-037-ex1",
    "Chiều nay mình đọc sách ở quán cà phê sách nhé?": "pt-so-037-ex2",
    "Tôi sẽ trả lời email sáng mai.": "pt-wo-037-ex1",
    "Em sẽ trả lời email sáng mai.": "pt-wo-037-ex2",
    "Tôi hay thấy hồi hộp vào cuối tuần ở nhà bà.": "pt-em-037-ex1",
    "Tôi hay thấy hồi hộp vào cuối tuần ở thư viện.": "pt-em-037-ex2",
    "Tôi định mua cái áo vì nó rẻ.": "pt-sh-037-ex1",
    "Tôi định mua cái túi vì nó rẻ.": "pt-sh-037-ex2",
    "Tôi bị đau bụng từ hôm kia nên phải đến nhà thuốc.": "pt-he-036-ex1",
    "Tôi bị đau bụng từ hôm kia nên phải đến bệnh viện.": "pt-he-036-ex2",
    "Tôi sẽ mua hàng online ở rạp chiếu phim bây giờ.": "pt-ph-036-ex1",
    "Tôi sẽ mua hàng online ở nhà bây giờ.": "pt-ph-036-ex2",
    "Theo tôi thì cái bàn này gọn hơn cái kia nhiều.": "pt-cmp-036-ex1",
    "Theo tôi thì cái túi này gọn hơn cái kia nhiều.": "pt-cmp-036-ex2",
    "Nếu chiều nay trời đẹp, tôi sẽ học bài ở nhà.": "pt-cond-035-ex1",
    "Nếu chiều nay trời đẹp, tôi sẽ chơi game ở nhà.": "pt-cond-035-ex2",
    "Nói thật, bạn nên đọc thêm sau giờ làm.": "pt-adv-035-ex1",
    "Nói thật, bạn nên viết thêm sau giờ làm.": "pt-adv-035-ex2",
    "Sau khi đọc xong, tôi sẽ nghỉ ngơi chiều thứ Sáu.": "pt-seq-035-ex1",
    "Sau khi viết xong, tôi sẽ nghỉ ngơi chiều thứ Sáu.": "pt-seq-035-ex2",
    "Tôi thấy hơi mệt.": "pt-b-38-ex1",
    "Tôi thấy vui lắm.": "pt-b-38-ex2",
    "Trong phòng không có khăn.": "pt-t-39-ex1",
    "Trong phòng không có nước nóng.": "pt-t-39-ex2",
    "Chúng ta để câu hỏi này lại sau nhé.": "pt-p-38-ex1",
    "Chúng ta để câu hỏi này lại sau và trao đổi riêng nhé.": "pt-p-38-ex2",
    "Anh ơi, nhà thuốc có mở cửa tuần sau không?": "pt-qu-038-ex1",
    "Anh ơi, siêu thị có mở cửa tuần sau không?": "pt-qu-038-ex2",
    "Tôi thấy, cái áo này rẻ hơn.": "pt-op-038-ex1",
    "Tôi thấy, cái túi này rẻ hơn.": "pt-op-038-ex2",
    "Tối qua tôi đến chợ hoa để mua hoa nên thấy buồn.": "pt-st-038-ex1",
    "Tối qua tôi đến công viên để tập thể dục nên thấy buồn.": "pt-st-038-ex2",
    "Chiều nay mình mua quà ở chợ Bến Thành nhé?": "pt-so-038-ex1",
    "Chiều nay mình mua quà ở chợ đêm nhé?": "pt-so-038-ex2",
    "Tôi sẽ trả lời email chiều nay.": "pt-wo-038-ex1",
    "Em sẽ trả lời email chiều nay.": "pt-wo-038-ex2",
    "Tôi hay thấy hồi hộp vào ngày nghỉ ở thư viện.": "pt-em-038-ex1",
    "Tôi hay thấy hồi hộp vào ngày nghỉ ở nhà.": "pt-em-038-ex2",
    "Tôi định mua cái ô vì nó bền.": "pt-sh-038-ex1",
    "Tôi định mua đôi giày vì nó bền.": "pt-sh-038-ex2",
    "Tôi bị đau bụng từ tuần trước nên phải đến bệnh viện.": "pt-he-037-ex1",
    "Tôi bị đau bụng từ tuần trước nên phải đến phòng khám.": "pt-he-037-ex2",
    "Tôi sẽ mua hàng online ở nhà ngay bây giờ.": "pt-ph-037-ex1",
    "Tôi sẽ mua hàng online ở văn phòng ngay bây giờ.": "pt-ph-037-ex2",
    "Nói thật thì cái điện thoại này rẻ hơn cái kia nhiều.": "pt-cmp-037-ex1",
    "Nói thật thì cái ví này rẻ hơn cái kia nhiều.": "pt-cmp-037-ex2",
    "Nếu chiều nay trời có bão, tôi sẽ gọi điện ở nhà.": "pt-cond-036-ex1",
    "Nếu chiều nay trời có bão, tôi sẽ viết báo cáo ở nhà.": "pt-cond-036-ex2",
    "Nói thật, bạn nên tìm thêm lúc rảnh rỗi.": "pt-adv-036-ex1",
    "Nói thật, bạn nên gọi thêm lúc rảnh rỗi.": "pt-adv-036-ex2",
    "Sau khi tìm xong, tôi sẽ nghỉ ngơi tối thứ Bảy.": "pt-seq-036-ex1",
    "Sau khi gọi xong, tôi sẽ nghỉ ngơi tối thứ Bảy.": "pt-seq-036-ex2",
    "Trời nóng quá!": "pt-b-39-ex1",
    "Trời mưa quá, không đi được.": "pt-b-39-ex2",
    "Làm ơn mang cho tôi thêm một cái gối.": "pt-t-40-ex1",
    "Làm ơn mang cho tôi hai chai nước.": "pt-t-40-ex2",
    "Tôi xin ghi nhận ý kiến của anh.": "pt-p-39-ex1",
    "Tôi xin ghi nhận ý kiến của chị và sẽ báo cáo lại.": "pt-p-39-ex2",
    "Anh ơi, công viên có mở cửa sáng chủ nhật không?": "pt-qu-039-ex1",
    "Anh ơi, bảo tàng có mở cửa sáng chủ nhật không?": "pt-qu-039-ex2",
    "Tôi thấy, cái áo này đẹp hơn.": "pt-op-039-ex1",
    "Tôi thấy, cái túi này đẹp hơn.": "pt-op-039-ex2",
    "Tối qua tôi đến thư viện để đọc sách nên thấy mệt.": "pt-st-039-ex1",
    "Tối qua tôi đến chợ Bến Thành để mua quà nên thấy mệt.": "pt-st-039-ex2",
    "Chiều nay mình đi bơi ở hồ bơi nhé?": "pt-so-039-ex1",
    "Chiều nay mình đi bơi ở bể bơi công cộng nhé?": "pt-so-039-ex2",
    "Tôi sẽ trả lời email tuần sau.": "pt-wo-039-ex1",
    "Em sẽ trả lời email tuần sau.": "pt-wo-039-ex2",
    "Tôi hay thấy hồi hộp mỗi tối ở nhà.": "pt-em-039-ex1",
    "Tôi hay thấy hồi hộp mỗi tối ở trường.": "pt-em-039-ex2",
    "Tôi định mua cái điện thoại vì nó mới.": "pt-sh-039-ex1",
    "Tôi định mua đôi giày vì nó mới.": "pt-sh-039-ex2",
    "Tôi bị đau bụng từ trưa nay nên phải đến phòng khám.": "pt-he-038-ex1",
    "Tôi bị đau bụng từ trưa nay nên phải đến nhà thuốc.": "pt-he-038-ex2",
    "Tôi sẽ mua hàng online ở văn phòng hôm nay.": "pt-ph-038-ex1",
    "Tôi sẽ mua hàng online ở quán cà phê hôm nay.": "pt-ph-038-ex2",
    "Nói thật thì chìa khóa này đẹp hơn cái kia nhiều.": "pt-cmp-038-ex1",
    "Nói thật thì hộ chiếu này đẹp hơn cái kia nhiều.": "pt-cmp-038-ex2",
    "Nếu tôi rảnh cuối tuần này, tôi nên đi nhà ga một lần.": "pt-cond-037-ex1",
    "Nếu tôi rảnh cuối tuần này, tôi nên đi bến xe một lần.": "pt-cond-037-ex2",
    "Tôi tin bạn nên hỏi thêm vào buổi sáng.": "pt-adv-037-ex1",
    "Tôi tin bạn nên đặt thêm vào buổi sáng.": "pt-adv-037-ex2",
    "Sau khi hỏi xong, tôi sẽ ăn tối vào buổi sáng.": "pt-seq-037-ex1",
    "Sau khi đặt xong, tôi sẽ ăn tối vào buổi sáng.": "pt-seq-037-ex2",
    "Món này ngon quá, cô nấu giỏi thật!": "pt-b-40-ex1",
    "Món này ngon quá, cho thêm một bát nữa.": "pt-b-40-ex2",
    "Tôi đang ở 12 phố Huế, anh đến đón tôi nhé.": "pt-t-41-ex1",
    "Tôi đang ở cổng chợ, anh đến đón tôi nhé.": "pt-t-41-ex2",
    "Tôi sẽ kiểm tra lại và báo anh vào chiều nay.": "pt-p-40-ex1",
    "Tôi sẽ kiểm tra lại và báo chị sớm nhất.": "pt-p-40-ex2",
    "Anh ơi, chợ Bến Thành có mở cửa trưa nay không?": "pt-qu-040-ex1",
    "Anh ơi, thư viện có mở cửa trưa nay không?": "pt-qu-040-ex2",
    "Tôi thấy, cái túi này tiện hơn.": "pt-op-040-ex1",
    "Tôi thấy, cái điện thoại này tiện hơn.": "pt-op-040-ex2",
    "Tối qua tôi đến hồ bơi để đi bơi nên thấy lo.": "pt-st-040-ex1",
    "Tối qua tôi đến nhà hát để xem kịch nên thấy lo.": "pt-st-040-ex2",
    "Chiều nay mình xem kịch ở nhà hát nhé?": "pt-so-040-ex1",
    "Chiều nay mình xem kịch ở sân khấu kịch nhé?": "pt-so-040-ex2",
    "Tôi sẽ trả lời email trước thứ Sáu.": "pt-wo-040-ex1",
    "Em sẽ trả lời email trước thứ Sáu.": "pt-wo-040-ex2",
    "Tôi hay thấy hồi hộp vào sáng chủ nhật ở trường.": "pt-em-040-ex1",
    "Tôi hay thấy hồi hộp vào sáng chủ nhật ở công ty.": "pt-em-040-ex2",
    "Tôi định mua cái áo vì nó đẹp.": "pt-sh-040-ex1",
    "Tôi định mua cái túi vì nó đẹp.": "pt-sh-040-ex2",
    "Tôi bị đau bụng từ chiều qua nên phải đến nhà thuốc.": "pt-he-039-ex1",
    "Tôi bị đau bụng từ chiều qua nên phải đến bệnh viện.": "pt-he-039-ex2",
    "Tôi sẽ mua hàng online ở quán cà phê lát nữa.": "pt-ph-039-ex1",
    "Tôi sẽ mua hàng online ở trường lát nữa.": "pt-ph-039-ex2",
    "Nói thật thì cái ô này bền hơn cái kia nhiều.": "pt-cmp-039-ex1",
    "Nói thật thì quyển sách này bền hơn cái kia nhiều.": "pt-cmp-039-ex2",
    "Nếu tôi rảnh tối nay, tôi nên đi sân bay một lần.": "pt-cond-038-ex1",
    "Nếu tôi rảnh tối nay, tôi nên đi bưu điện một lần.": "pt-cond-038-ex2",
    "Tôi tin bạn nên gửi thêm vào buổi trưa.": "pt-adv-038-ex1",
    "Tôi tin bạn nên sửa thêm vào buổi trưa.": "pt-adv-038-ex2",
    "Sau khi gửi xong, tôi sẽ ăn tối vào buổi trưa.": "pt-seq-038-ex1",
    "Sau khi sửa xong, tôi sẽ ăn tối vào buổi trưa.": "pt-seq-038-ex2",
    "Cái này ngon lắm.": "pt-b-41-ex1",
    "Cái này đắt lắm.": "pt-b-41-ex2",
    "Tôi muốn đi đến khách sạn này.": "pt-t-42-ex1",
    "Tôi muốn đi đến sân bay Nội Bài.": "pt-t-42-ex2",
    "Anh vui lòng chờ tôi một chút ạ.": "pt-p-41-ex1",
    "Chị vui lòng chờ tôi một chút, tôi gọi quản lý.": "pt-p-41-ex2",
    "Chị ơi, hiệu sách có mở cửa hôm nay không?": "pt-qu-041-ex1",
    "Chị ơi, phòng khám có mở cửa hôm nay không?": "pt-qu-041-ex2",
    "Tôi thấy, cái điện thoại này nhanh hơn.": "pt-op-041-ex1",
    "Tôi thấy, cái máy tính này nhanh hơn.": "pt-op-041-ex2",
    "Tối qua tôi đến bãi biển để uống nước dừa nên thấy hồi hộp.": "pt-st-041-ex1",
    "Tối qua tôi đến đường ven hồ để đi xe đạp nên thấy hồi hộp.": "pt-st-041-ex2",
    "Sáng mai mình ăn một tô phở ở quán phở nhé?": "pt-so-041-ex1",
    "Sáng mai mình ăn một tô phở ở quán phở bò nhé?": "pt-so-041-ex2",
    "Tôi sẽ trả lời email ngày mai.": "pt-wo-041-ex1",
    "Em sẽ trả lời email ngày mai.": "pt-wo-041-ex2",
    "Tôi hay thấy thoải mái vào buổi sáng ở đám cưới.": "pt-em-041-ex1",
    "Tôi hay thấy thoải mái vào buổi sáng ở lớp học.": "pt-em-041-ex2",
    "Tôi định mua cái túi vì nó nhẹ.": "pt-sh-041-ex1",
    "Tôi định mua đôi giày vì nó nhẹ.": "pt-sh-041-ex2",
    "Tôi bị đau bụng từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-040-ex1",
    "Tôi bị đau bụng từ sáng hôm kia nên phải đến phòng khám.": "pt-he-040-ex2",
    "Tôi sẽ mua hàng online ở trường sáng mai.": "pt-ph-040-ex1",
    "Tôi sẽ mua hàng online ở công viên sáng mai.": "pt-ph-040-ex2",
    "Nói thật thì cái áo này nhẹ hơn cái kia nhiều.": "pt-cmp-040-ex1",
    "Nói thật thì chai nước này nhẹ hơn cái kia nhiều.": "pt-cmp-040-ex2",
    "Nếu tôi rảnh sáng mai, tôi nên đi ngân hàng một lần.": "pt-cond-039-ex1",
    "Nếu tôi rảnh sáng mai, tôi nên đi nhà thuốc một lần.": "pt-cond-039-ex2",
    "Tôi tin bạn nên thử thêm vào buổi chiều.": "pt-adv-039-ex1",
    "Tôi tin bạn nên chọn thêm vào buổi chiều.": "pt-adv-039-ex2",
    "Sau khi thử xong, tôi sẽ ăn tối vào buổi chiều.": "pt-seq-039-ex1",
    "Sau khi chọn xong, tôi sẽ ăn tối vào buổi chiều.": "pt-seq-039-ex2",
    "Tôi đói.": "pt-b-42-ex1",
    "Tôi buồn.": "pt-b-42-ex2",
    "Giá đến đó khoảng bao nhiêu anh?": "pt-t-43-ex1",
    "Giá đến chợ khoảng bao nhiêu?": "pt-t-43-ex2",
    "Tôi xin lỗi vì sự chậm trễ này.": "pt-p-42-ex1",
    "Tôi xin lỗi vì sự chậm trễ này và cảm ơn anh đã thông cảm.": "pt-p-42-ex2",
    "Chị ơi, tiệm giặt ủi có mở cửa ngày mai không?": "pt-qu-042-ex1",
    "Chị ơi, tiệm cắt tóc có mở cửa ngày mai không?": "pt-qu-042-ex2",
    "Tôi thấy, quyển sách này dễ hơn.": "pt-op-042-ex1",
    "Tôi thấy, cái điện thoại này dễ hơn.": "pt-op-042-ex2",
    "Tối qua tôi đến ngân hàng để đổi tiền nên thấy thoải mái.": "pt-st-042-ex1",
    "Tối qua tôi đến bưu điện để gửi bưu kiện nên thấy thoải mái.": "pt-st-042-ex2",
    "Sáng mai mình uống một ly cà phê ở quán cà phê nhé?": "pt-so-042-ex1",
    "Sáng mai mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "pt-so-042-ex2",
    "Tôi sẽ trả lời email tháng này.": "pt-wo-042-ex1",
    "Em sẽ trả lời email tháng này.": "pt-wo-042-ex2",
    "Tôi hay thấy thoải mái vào buổi trưa ở lớp học.": "pt-em-042-ex1",
    "Tôi hay thấy thoải mái vào buổi trưa ở nhà bà.": "pt-em-042-ex2",
    "Tôi định mua cái túi vì nó tiện.": "pt-sh-042-ex1",
    "Tôi định mua cái ví vì nó tiện.": "pt-sh-042-ex2",
    "Tôi bị chóng mặt từ hôm qua nên phải đến phòng khám.": "pt-he-041-ex1",
    "Tôi bị chóng mặt từ hôm qua nên phải đến nhà thuốc.": "pt-he-041-ex2",
    "Tôi sẽ mua hàng online ở công viên chiều nay.": "pt-ph-041-ex1",
    "Tôi sẽ mua hàng online ở sân bay chiều nay.": "pt-ph-041-ex2",
    "Nói thật thì cái bút này tiện hơn cái kia nhiều.": "pt-cmp-041-ex1",
    "Nói thật thì cái ghế này tiện hơn cái kia nhiều.": "pt-cmp-041-ex2",
    "Nếu tôi rảnh chiều nay, tôi nên đi siêu thị một lần.": "pt-cond-040-ex1",
    "Nếu tôi rảnh chiều nay, tôi nên đi công viên một lần.": "pt-cond-040-ex2",
    "Tôi tin bạn nên mang thêm vào buổi tối.": "pt-adv-040-ex1",
    "Tôi tin bạn nên gặp thêm vào buổi tối.": "pt-adv-040-ex2",
    "Sau khi mang xong, tôi sẽ ăn tối vào buổi tối.": "pt-seq-040-ex1",
    "Sau khi dọn xong, tôi sẽ ăn tối vào buổi tối.": "pt-seq-040-ex2",
    "Chào anh, bạn khỏe không?": "pt-b-43-ex1",
    "Bạn khỏe không, dạo này thấy bạn bận?": "pt-b-43-ex2",
    "Anh cho tôi xuống đây nhé.": "pt-t-44-ex1",
    "Anh cho tôi xuống đây, bao nhiêu tiền?": "pt-t-44-ex2",
    "Chúng tôi sẽ cố gắng giao hàng sớm nhất.": "pt-p-43-ex1",
    "Chúng tôi sẽ cố gắng khắc phục lỗi này sớm nhất.": "pt-p-43-ex2",
    "Chị ơi, nhà ga có mở cửa tối nay không?": "pt-qu-043-ex1",
    "Chị ơi, bến xe có mở cửa tối nay không?": "pt-qu-043-ex2",
    "Tôi thấy, quyển sách này thú vị hơn.": "pt-op-043-ex1",
    "Tôi thấy, cái điện thoại này thú vị hơn.": "pt-op-043-ex2",
    "Tối qua tôi đến nhà ga để mua vé tàu nên thấy ngại.": "pt-st-043-ex1",
    "Tối qua tôi đến tiệm cắt tóc để cắt tóc nên thấy ngại.": "pt-st-043-ex2",
    "Sáng mai mình ăn bún chả ở quán bún chả nhé?": "pt-so-043-ex1",
    "Sáng mai mình ăn bún chả ở quán bún chả Hà Nội nhé?": "pt-so-043-ex2",
    "Tôi sẽ chuyển khoản sáng mai.": "pt-wo-043-ex1",
    "Em sẽ chuyển khoản sáng mai.": "pt-wo-043-ex2",
    "Tôi hay thấy thoải mái vào buổi chiều ở nhà bà.": "pt-em-043-ex1",
    "Tôi hay thấy thoải mái vào buổi chiều ở thư viện.": "pt-em-043-ex2",
    "Tôi định mua cái điện thoại vì nó tốt.": "pt-sh-043-ex1",
    "Tôi định mua đôi giày vì nó tốt.": "pt-sh-043-ex2",
    "Tôi bị chóng mặt từ sáng nay nên phải đến nhà thuốc.": "pt-he-042-ex1",
    "Tôi bị chóng mặt từ sáng nay nên phải đến bệnh viện.": "pt-he-042-ex2",
    "Tôi sẽ mua hàng online ở sân bay tối nay.": "pt-ph-042-ex1",
    "Tôi sẽ mua hàng online ở khách sạn tối nay.": "pt-ph-042-ex2",
    "Nói thật thì cái bàn này an toàn hơn cái kia nhiều.": "pt-cmp-042-ex1",
    "Nói thật thì cái túi này an toàn hơn cái kia nhiều.": "pt-cmp-042-ex2",
    "Nếu tôi rảnh tuần sau, tôi nên đi bảo tàng một lần.": "pt-cond-041-ex1",
    "Nếu tôi rảnh tuần sau, tôi nên đi chợ Bến Thành một lần.": "pt-cond-041-ex2",
    "Tôi tin bạn nên ăn thêm vào cuối tuần.": "pt-adv-041-ex1",
    "Tôi tin bạn nên uống thêm vào cuối tuần.": "pt-adv-041-ex2",
    "Sau khi ăn xong, tôi sẽ ăn tối vào cuối tuần.": "pt-seq-041-ex1",
    "Sau khi uống xong, tôi sẽ ăn tối vào cuối tuần.": "pt-seq-041-ex2",
    "Tôi khỏe, cảm ơn bạn.": "pt-b-44-ex1",
    "Tôi khỏe, cảm ơn bạn còn bạn?": "pt-b-44-ex2",
    "Cho tôi mượn cây bút nhé.": "pt-t-45-ex1",
    "Cho tôi mượn sạc điện thoại nhé.": "pt-t-45-ex2",
    "Tôi xin cam kết bảo mật thông tin.": "pt-p-44-ex1",
    "Tôi xin cam kết hoàn thành đúng hạn.": "pt-p-44-ex2",
    "Chị ơi, bưu điện có mở cửa sáng mai không?": "pt-qu-044-ex1",
    "Chị ơi, ngân hàng có mở cửa sáng mai không?": "pt-qu-044-ex2",
    "Tôi thấy, cái ghế này thoải mái hơn.": "pt-op-044-ex1",
    "Tôi thấy, cái áo này thoải mái hơn.": "pt-op-044-ex2",
    "Tối qua tôi đến tiệm giặt ủi để giặt quần áo nên thấy tự tin.": "pt-st-044-ex1",
    "Tối qua tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy tự tin.": "pt-st-044-ex2",
    "Sáng mai mình ăn cơm tấm ở quán cơm tấm nhé?": "pt-so-044-ex1",
    "Sáng mai mình ăn cơm tấm ở quán cơm tấm Sài Gòn nhé?": "pt-so-044-ex2",
    "Tôi sẽ chuyển khoản chiều nay.": "pt-wo-044-ex1",
    "Em sẽ chuyển khoản chiều nay.": "pt-wo-044-ex2",
    "Tôi hay thấy thoải mái vào buổi tối ở thư viện.": "pt-em-044-ex1",
    "Tôi hay thấy thoải mái vào buổi tối ở nhà.": "pt-em-044-ex2",
    "Tôi định mua cái ghế vì nó chắc.": "pt-sh-044-ex1",
    "Tôi định mua cái bàn vì nó chắc.": "pt-sh-044-ex2",
    "Tôi bị chóng mặt từ tối qua nên phải đến bệnh viện.": "pt-he-043-ex1",
    "Tôi bị chóng mặt từ tối qua nên phải đến phòng khám.": "pt-he-043-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở khách sạn bây giờ.": "pt-ph-043-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở nhà bạn bây giờ.": "pt-ph-043-ex2",
    "Nói thật thì cái điện thoại này dễ dùng hơn cái kia nhiều.": "pt-cmp-043-ex1",
    "Nói thật thì cái ví này dễ dùng hơn cái kia nhiều.": "pt-cmp-043-ex2",
    "Nếu tôi rảnh ngày mai, tôi nên đi hồ Hoàn Kiếm một lần.": "pt-cond-042-ex1",
    "Nếu tôi rảnh ngày mai, tôi nên đi bệnh viện một lần.": "pt-cond-042-ex2",
    "Tôi tin bạn nên mua thêm vào ngày nghỉ.": "pt-adv-042-ex1",
    "Tôi tin bạn nên xem thêm vào ngày nghỉ.": "pt-adv-042-ex2",
    "Sau khi mua xong, tôi sẽ ăn tối vào ngày nghỉ.": "pt-seq-042-ex1",
    "Sau khi xem xong, tôi sẽ ăn tối vào ngày nghỉ.": "pt-seq-042-ex2",
    "Rất vui được gặp bạn hôm nay.": "pt-b-45-ex1",
    "Rất vui được gặp bạn, mình là Hà.": "pt-b-45-ex2",
    "Tôi bị lạc, giúp tôi với, mình cần về khách sạn.": "pt-t-46-ex1",
    "Tôi bị lạc, giúp tôi với, đây là địa chỉ.": "pt-t-46-ex2",
    "Hợp đồng này có hiệu lực từ ngày một tháng tới.": "pt-p-45-ex1",
    "Hợp đồng này có hiệu lực từ hôm nay.": "pt-p-45-ex2",
    "Chị ơi, nhà thuốc có mở cửa chiều nay không?": "pt-qu-045-ex1",
    "Chị ơi, siêu thị có mở cửa chiều nay không?": "pt-qu-045-ex2",
    "Tôi thấy, cái túi này gọn hơn.": "pt-op-045-ex1",
    "Tôi thấy, cái ví này gọn hơn.": "pt-op-045-ex2",
    "Tối qua tôi đến phòng khám răng để khám răng nên thấy bình tĩnh.": "pt-st-045-ex1",
    "Tối qua tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy bình tĩnh.": "pt-st-045-ex2",
    "Sáng mai mình ăn bánh mì ở quán bánh mì nhé?": "pt-so-045-ex1",
    "Sáng mai mình ăn bánh mì ở xe bánh mì nhé?": "pt-so-045-ex2",
    "Tôi sẽ chuyển khoản tuần sau.": "pt-wo-045-ex1",
    "Em sẽ chuyển khoản tuần sau.": "pt-wo-045-ex2",
    "Tôi hay thấy thoải mái vào cuối tuần ở nhà.": "pt-em-045-ex1",
    "Tôi hay thấy thoải mái vào cuối tuần ở trường.": "pt-em-045-ex2",
    "Tôi định mua cái túi vì nó rộng.": "pt-sh-045-ex1",
    "Tôi định mua cái áo vì nó rộng.": "pt-sh-045-ex2",
    "Tôi bị chóng mặt từ hôm kia nên phải đến phòng khám.": "pt-he-044-ex1",
    "Tôi bị chóng mặt từ hôm kia nên phải đến nhà thuốc.": "pt-he-044-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở nhà bạn ngay bây giờ.": "pt-ph-044-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở thư viện ngay bây giờ.": "pt-ph-044-ex2",
    "Nói thật thì chìa khóa này nhanh hơn cái kia nhiều.": "pt-cmp-044-ex1",
    "Nói thật thì hộ chiếu này nhanh hơn cái kia nhiều.": "pt-cmp-044-ex2",
    "Nếu tôi rảnh hôm nào, tôi nên đi trường đại học một lần.": "pt-cond-043-ex1",
    "Nếu tôi rảnh hôm nào, tôi nên đi khách sạn một lần.": "pt-cond-043-ex2",
    "Tôi tin bạn nên đọc thêm mỗi sáng.": "pt-adv-043-ex1",
    "Tôi tin bạn nên viết thêm mỗi sáng.": "pt-adv-043-ex2",
    "Sau khi đọc xong, tôi sẽ ăn tối tối nay.": "pt-seq-043-ex1",
    "Sau khi viết xong, tôi sẽ ăn tối tối nay.": "pt-seq-043-ex2",
    "Tôi đến từ Hàn Quốc.": "pt-b-46-ex1",
    "Tôi đến từ Nhật Bản.": "pt-b-46-ex2",
    "Tôi bị mất ví tiền.": "pt-t-47-ex1",
    "Tôi bị mất hộ chiếu.": "pt-t-47-ex2",
    "Xin anh ký vào đây ạ.": "pt-p-46-ex1",
    "Xin chị ký vào đây và ghi rõ họ tên ạ.": "pt-p-46-ex2",
    "Chị ơi, công viên có mở cửa cuối tuần không?": "pt-qu-046-ex1",
    "Chị ơi, bảo tàng có mở cửa cuối tuần không?": "pt-qu-046-ex2",
    "Tôi thấy, cái ghế này chắc hơn.": "pt-op-046-ex1",
    "Tôi thấy, cái bàn này chắc hơn.": "pt-op-046-ex2",
    "Tối qua tôi đến quán phở để ăn một tô phở nên thấy căng thẳng.": "pt-st-046-ex1",
    "Tối qua tôi đến quán cà phê để uống một ly cà phê nên thấy căng thẳng.": "pt-st-046-ex2",
    "Sáng mai mình uống trà đá ở quán trà đá nhé?": "pt-so-046-ex1",
    "Sáng mai mình uống trà đá ở quán nước vỉa hè nhé?": "pt-so-046-ex2",
    "Tôi sẽ chuyển khoản trước thứ Sáu.": "pt-wo-046-ex1",
    "Em sẽ chuyển khoản trước thứ Sáu.": "pt-wo-046-ex2",
    "Tôi hay thấy thoải mái vào ngày nghỉ ở trường.": "pt-em-046-ex1",
    "Tôi hay thấy thoải mái vào ngày nghỉ ở công ty.": "pt-em-046-ex2",
    "Tôi định mua cái áo vì nó vừa.": "pt-sh-046-ex1",
    "Tôi định mua đôi giày vì nó vừa.": "pt-sh-046-ex2",
    "Tôi bị chóng mặt từ tuần trước nên phải đến nhà thuốc.": "pt-he-045-ex1",
    "Tôi bị chóng mặt từ tuần trước nên phải đến bệnh viện.": "pt-he-045-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở thư viện hôm nay.": "pt-ph-045-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở quán ăn hôm nay.": "pt-ph-045-ex2",
    "Nói thật thì cái ô này chắc hơn cái kia nhiều.": "pt-cmp-045-ex1",
    "Nói thật thì quyển sách này chắc hơn cái kia nhiều.": "pt-cmp-045-ex2",
    "Nếu tôi rảnh sáng chủ nhật, tôi nên đi nhà ga một lần.": "pt-cond-044-ex1",
    "Nếu tôi rảnh sáng chủ nhật, tôi nên đi bến xe một lần.": "pt-cond-044-ex2",
    "Tôi tin bạn nên tìm thêm mỗi tối.": "pt-adv-044-ex1",
    "Tôi tin bạn nên gọi thêm mỗi tối.": "pt-adv-044-ex2",
    "Sau khi tìm xong, tôi sẽ ăn tối chiều mai.": "pt-seq-044-ex1",
    "Sau khi gọi xong, tôi sẽ ăn tối chiều mai.": "pt-seq-044-ex2",
    "Tôi ở Hà Nội.": "pt-b-47-ex1",
    "Tôi ở gần Hồ Hoàn Kiếm.": "pt-b-47-ex2",
    "Gần đây có nhà thuốc không?": "pt-t-48-ex1",
    "Gần đây có cây ATM không?": "pt-t-48-ex2",
    "Tôi đã gửi báo cáo qua email cho anh.": "pt-p-47-ex1",
    "Tôi đã gửi bản hợp đồng qua email cho chị.": "pt-p-47-ex2",
    "Chị ơi, chợ Bến Thành có mở cửa tối thứ Sáu không?": "pt-qu-047-ex1",
    "Chị ơi, thư viện có mở cửa tối thứ Sáu không?": "pt-qu-047-ex2",
    "Tôi thấy, cái áo này mới hơn.": "pt-op-047-ex1",
    "Tôi thấy, cái điện thoại này mới hơn.": "pt-op-047-ex2",
    "Tối qua tôi đến quán bún chả để ăn bún chả nên thấy hào hứng.": "pt-st-047-ex1",
    "Tối qua tôi đến quán cơm tấm để ăn cơm tấm nên thấy hào hứng.": "pt-st-047-ex2",
    "Sáng mai mình uống sinh tố xoài ở quán sinh tố nhé?": "pt-so-047-ex1",
    "Sáng mai mình uống sinh tố xoài ở quán nước trái cây nhé?": "pt-so-047-ex2",
    "Tôi sẽ chuyển khoản ngày mai.": "pt-wo-047-ex1",
    "Em sẽ chuyển khoản ngày mai.": "pt-wo-047-ex2",
    "Tôi hay thấy thoải mái mỗi tối ở công ty.": "pt-em-047-ex1",
    "Tôi hay thấy thoải mái mỗi tối ở quán cà phê.": "pt-em-047-ex2",
    "Tôi định mua cái áo vì nó sạch.": "pt-sh-047-ex1",
    "Tôi định mua cái bàn vì nó sạch.": "pt-sh-047-ex2",
    "Tôi bị chóng mặt từ trưa nay nên phải đến bệnh viện.": "pt-he-046-ex1",
    "Tôi bị chóng mặt từ trưa nay nên phải đến phòng khám.": "pt-he-046-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở quán ăn lát nữa.": "pt-ph-046-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở bến xe lát nữa.": "pt-ph-046-ex2",
    "Nói thật thì cái áo này mới hơn cái kia nhiều.": "pt-cmp-046-ex1",
    "Nói thật thì chai nước này mới hơn cái kia nhiều.": "pt-cmp-046-ex2",
    "Nếu bạn rảnh cuối tuần này, bạn nên đi sân bay một lần.": "pt-cond-045-ex1",
    "Nếu bạn rảnh cuối tuần này, bạn nên đi bưu điện một lần.": "pt-cond-045-ex2",
    "Tôi tin bạn nên hỏi thêm trước khi ngủ.": "pt-adv-045-ex1",
    "Tôi tin bạn nên đặt thêm trước khi ngủ.": "pt-adv-045-ex2",
    "Sau khi hỏi xong, tôi sẽ ăn tối sáng chủ nhật.": "pt-seq-045-ex1",
    "Sau khi đặt xong, tôi sẽ ăn tối sáng chủ nhật.": "pt-seq-045-ex2",
    "Tôi học tiếng Việt ba tháng rồi.": "pt-b-48-ex1",
    "Tôi học tiếng Việt mỗi tối.": "pt-b-48-ex2",
    "Tôi cần bác sĩ gấp.": "pt-t-49-ex1",
    "Tôi cần nước uống gấp.": "pt-t-49-ex2",
    "Anh vui lòng kiểm tra thông tin giúp tôi.": "pt-p-48-ex1",
    "Chị vui lòng kiểm tra lại số tiền giúp tôi.": "pt-p-48-ex2",
    "Chị ơi, hiệu sách có mở cửa tuần sau không?": "pt-qu-048-ex1",
    "Chị ơi, phòng khám có mở cửa tuần sau không?": "pt-qu-048-ex2",
    "Tôi thấy, cái điện thoại này tốt hơn.": "pt-op-048-ex1",
    "Tôi thấy, cái áo này tốt hơn.": "pt-op-048-ex2",
    "Tối qua tôi đến quán bánh mì để ăn bánh mì nên thấy nhẹ nhõm.": "pt-st-048-ex1",
    "Tối qua tôi đến quán trà đá để uống trà đá nên thấy nhẹ nhõm.": "pt-st-048-ex2",
    "Sáng mai mình ăn tối ở nhà hàng nhé?": "pt-so-048-ex1",
    "Sáng mai mình ăn tối ở quán ăn gia đình nhé?": "pt-so-048-ex2",
    "Tôi sẽ chuyển khoản tháng này.": "pt-wo-048-ex1",
    "Em sẽ chuyển khoản tháng này.": "pt-wo-048-ex2",
    "Tôi hay thấy thoải mái vào sáng chủ nhật ở quán cà phê.": "pt-em-048-ex1",
    "Tôi hay thấy thoải mái vào sáng chủ nhật ở công viên.": "pt-em-048-ex2",
    "Tôi định mua cái ghế vì nó êm.": "pt-sh-048-ex1",
    "Tôi định mua đôi giày vì nó êm.": "pt-sh-048-ex2",
    "Tôi bị chóng mặt từ chiều qua nên phải đến phòng khám.": "pt-he-047-ex1",
    "Tôi bị chóng mặt từ chiều qua nên phải đến nhà thuốc.": "pt-he-047-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở bến xe sáng mai.": "pt-ph-047-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở rạp chiếu phim sáng mai.": "pt-ph-047-ex2",
    "Nói thật thì cái bút này tốt hơn cái kia nhiều.": "pt-cmp-047-ex1",
    "Nói thật thì cái ghế này tốt hơn cái kia nhiều.": "pt-cmp-047-ex2",
    "Nếu bạn rảnh tối nay, bạn nên đi ngân hàng một lần.": "pt-cond-046-ex1",
    "Nếu bạn rảnh tối nay, bạn nên đi nhà thuốc một lần.": "pt-cond-046-ex2",
    "Tôi tin bạn nên gửi thêm sau bữa ăn.": "pt-adv-046-ex1",
    "Tôi tin bạn nên sửa thêm sau bữa ăn.": "pt-adv-046-ex2",
    "Sau khi gửi xong, tôi sẽ ăn tối cuối tuần này.": "pt-seq-046-ex1",
    "Sau khi sửa xong, tôi sẽ ăn tối cuối tuần này.": "pt-seq-046-ex2",
    "Tôi nói tiếng Việt một chút.": "pt-b-49-ex1",
    "Tôi nói tiếng Anh một chút.": "pt-b-49-ex2",
    "Mấy giờ chợ đóng cửa?": "pt-t-50-ex1",
    "Mấy giờ bảo tàng đóng cửa?": "pt-t-50-ex2",
    "Xin vui lòng xác nhận trong vòng hai ngày.": "pt-p-49-ex1",
    "Xin vui lòng xác nhận trong vòng một tuần.": "pt-p-49-ex2",
    "Chị ơi, tiệm giặt ủi có mở cửa sáng chủ nhật không?": "pt-qu-049-ex1",
    "Chị ơi, tiệm cắt tóc có mở cửa sáng chủ nhật không?": "pt-qu-049-ex2",
    "Thực sự, quyển sách này hay hơn.": "pt-op-049-ex1",
    "Thực sự, cái điện thoại này hay hơn.": "pt-op-049-ex2",
    "Tuần trước tôi đến quán sinh tố để uống sinh tố xoài nên thấy vui.": "pt-st-049-ex1",
    "Tuần trước tôi đến nhà hàng để ăn tối nên thấy vui.": "pt-st-049-ex2",
    "Sáng mai mình xem phim mới ở rạp chiếu phim nhé?": "pt-so-049-ex1",
    "Sáng mai mình xem phim mới ở rạp phim trong trung tâm thương mại nhé?": "pt-so-049-ex2",
    "Tôi sẽ in tài liệu sáng mai.": "pt-wo-049-ex1",
    "Em sẽ in tài liệu sáng mai.": "pt-wo-049-ex2",
    "Tôi hay thấy ngại vào buổi sáng ở nhà bà.": "pt-em-049-ex1",
    "Tôi hay thấy ngại vào buổi sáng ở thư viện.": "pt-em-049-ex2",
    "Em muốn mua cái áo vì nó rẻ.": "pt-sh-049-ex1",
    "Em muốn mua cái túi vì nó rẻ.": "pt-sh-049-ex2",
    "Tôi bị chóng mặt từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-048-ex1",
    "Tôi bị chóng mặt từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-048-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở rạp chiếu phim chiều nay.": "pt-ph-048-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở nhà chiều nay.": "pt-ph-048-ex2",
    "Nói thật thì cái bàn này gọn hơn cái kia nhiều.": "pt-cmp-048-ex1",
    "Nói thật thì cái túi này gọn hơn cái kia nhiều.": "pt-cmp-048-ex2",
    "Nếu bạn rảnh sáng mai, bạn nên đi siêu thị một lần.": "pt-cond-047-ex1",
    "Nếu bạn rảnh sáng mai, bạn nên đi công viên một lần.": "pt-cond-047-ex2",
    "Tôi tin bạn nên thử thêm sau giờ làm.": "pt-adv-047-ex1",
    "Tôi tin bạn nên chọn thêm sau giờ làm.": "pt-adv-047-ex2",
    "Sau khi thử xong, tôi sẽ ăn tối chiều thứ Sáu.": "pt-seq-047-ex1",
    "Sau khi chọn xong, tôi sẽ ăn tối chiều thứ Sáu.": "pt-seq-047-ex2",
    "Bạn tên gì? Mình tên là Minh.": "pt-b-50-ex1",
    "Bạn tên gì, mình quên mất rồi.": "pt-b-50-ex2",
    "Có cần hộ chiếu không?": "pt-t-52-ex1",
    "Có cần đặt trước không?": "pt-t-52-ex2",
    "Nếu có gì thay đổi, xin báo cho tôi nhé.": "pt-p-50-ex1",
    "Nếu có gì thay đổi, xin báo cho tôi trước thứ Sáu.": "pt-p-50-ex2",
    "Chị ơi, nhà ga có mở cửa trưa nay không?": "pt-qu-050-ex1",
    "Chị ơi, bến xe có mở cửa trưa nay không?": "pt-qu-050-ex2",
    "Thực sự, cái áo này rẻ hơn.": "pt-op-050-ex1",
    "Thực sự, cái túi này rẻ hơn.": "pt-op-050-ex2",
    "Tuần trước tôi đến rạp chiếu phim để xem phim mới nên thấy buồn.": "pt-st-050-ex1",
    "Tuần trước tôi đến bờ hồ để đi dạo nên thấy buồn.": "pt-st-050-ex2",
    "Sáng mai mình đi dạo ở bờ hồ nhé?": "pt-so-050-ex1",
    "Sáng mai mình đi dạo ở phố đi bộ nhé?": "pt-so-050-ex2",
    "Tôi sẽ in tài liệu chiều nay.": "pt-wo-050-ex1",
    "Em sẽ in tài liệu chiều nay.": "pt-wo-050-ex2",
    "Tôi hay thấy ngại vào buổi trưa ở thư viện.": "pt-em-050-ex1",
    "Tôi hay thấy ngại vào buổi trưa ở nhà.": "pt-em-050-ex2",
    "Em muốn mua cái ô vì nó bền.": "pt-sh-050-ex1",
    "Em muốn mua đôi giày vì nó bền.": "pt-sh-050-ex2",
    "Tôi cần thuê thêm chăn giữ nhiệt.": "sv-outdoor-45",
    "Có chỗ trú mưa gần đây không?": "sv-outdoor-46",
    "Có bảng cảnh báo thời tiết không?": "sv-outdoor-47",
    "Tôi muốn đi xem thác nước.": "sv-outdoor-48",
    "Đường lên thác có trơn không?": "sv-outdoor-49",
    "Có thể tắm ở chân thác không?": "sv-outdoor-50",
    "Tôi cần mượn gậy đi bộ.": "sv-outdoor-51",
    "Có túi chống nước cho điện thoại không?": "sv-outdoor-52",
    "Tôi bị trầy chân khi đi rừng.": "sv-outdoor-53",
    "Có tủ thuốc sơ cứu ở đây không?": "sv-outdoor-54",
    "Tôi bị côn trùng đốt, cần thuốc bôi.": "sv-outdoor-55",
    "Có thuốc chống vắt không?": "sv-outdoor-56",
    "Tôi muốn đi xe đạp dọc bờ biển.": "sv-outdoor-57",
    "Thuê xe đạp theo giờ hay theo ngày?": "sv-outdoor-58",
    "Xe đạp thuê có kèm mũ bảo hiểm không?": "sv-outdoor-59",
    "Tôi muốn đạp lên đỉnh đèo.": "sv-outdoor-60",
    "Có trạm nghỉ dọc đường không?": "sv-outdoor-61",
    "Tôi cần mua thêm nước đóng chai.": "sv-outdoor-62",
    "Có hàng quán bán đồ ăn ở trước lối vào không?": "sv-outdoor-63",
    "Tôi muốn đặt chuyến đi bụi hai ngày.": "sv-outdoor-64",
    "Có tour cắm trại nào cho gia đình không?": "sv-outdoor-65",
    "Bé nhà tôi có đi cùng được không?": "sv-outdoor-66",
    "Tôi muốn thuê xe đẩy đi đường mòn.": "sv-outdoor-67",
    "Có chỗ gửi xe ở điểm xuất phát không?": "sv-outdoor-68",
    "Tôi cần hướng dẫn an toàn trước khi đi.": "sv-outdoor-69",
    "Có số khẩn cấp của khu du lịch không?": "sv-outdoor-70",
    "Tôi muốn ở lại khu cắm trại thêm một đêm.": "sv-outdoor-71",
    "Có nhóm đi ghép được không ạ?": "sv-outdoor-72",
    "Tôi muốn mua vé tham quan khu bảo tồn.": "sv-outdoor-73",
    "Vé vào cổng đã gồm hoạt động nào?": "sv-outdoor-74",
    "Côi nếu trời mưa có thể hoàn vé không?": "sv-outdoor-75",
    "Tôi muốn ghi lại đường đi bằng GPS.": "sv-outdoor-76",
    "Khu này có sóng điện thoại không?": "sv-outdoor-77",
    "Tôi cần biết lối về trước khi tối.": "sv-outdoor-78",
    "Cảm ơn anh đã chỉ lối an toàn.": "sv-outdoor-79",
    "Chúng tôi sẽ về trước trời tối.": "sv-outdoor-80",
    "Có ngày nào vào cửa không mất vé không?": "sv-sights-07",
    "Tôi muốn thuê máy nghe thuyết minh.": "sv-sights-08",
    "Có thuyết minh bằng tiếng Hàn không?": "sv-sights-09",
    "Có tour hướng dẫn theo đoàn không?": "sv-sights-10",
    "Chuyến tham quan tiếp theo bắt đầu khi nào?": "sv-sights-11",
    "Tôi muốn đăng ký tham gia tour.": "sv-sights-12",
    "Tour kéo dài bao lâu?": "sv-sights-13",
    "Có được chụp ảnh trong đây không?": "sv-sights-14",
    "Chỗ này có cấm quay phim không?": "sv-sights-15",
    "Tôi có thể dùng đèn flash không?": "sv-sights-16",
    "Có tủ gửi đồ trước khi vào không?": "sv-sights-17",
    "Tôi cần mua vé ở quầy nào?": "sv-sights-18",
    "Quầy vé bán đến mấy giờ?": "sv-sights-19",
    "Vé đã gồm phí tham quan tất cả khu chưa?": "sv-sights-20",
    "Có vé tham quan cả ngày không?": "sv-sights-21",
    "Tôi muốn tham quan khu trưng bày chính.": "sv-sights-22",
    "Tầng này trưng bày gì ạ?": "sv-sights-23",
    "Tôi muốn xem bộ sưu tập cổ vật.": "sv-sights-24",
    "Có lối đi nào dành cho người khuyết tật không?": "sv-sights-25",
    "Thang máy lên tầng hai ở đâu?": "sv-sights-26",
    "Tôi muốn xem buổi biểu diễn múa rối nước.": "sv-sights-27",
    "Mấy giờ có suất diễn múa rối?": "sv-sights-28",
    "Tôi muốn mua vé cho suất tối nay.": "sv-sights-29",
    "Còn ghế cho suất chiều không?": "sv-sights-30",
    "Chỗ ngồi của tôi ở khu vực nào?": "sv-sights-31",
    "Có thể đổi ghế sang gần sân khấu không?": "sv-sights-32",
    "Tôi muốn đi thăm đền cổ.": "sv-sights-33",
    "Đền này xây từ thời nào?": "sv-sights-34",
    "Lễ hội ở đền diễn ra khi nào?": "sv-sights-35",
    "Có cần mặc trang phục kín khi vào không?": "sv-sights-36",
    "Tôi phải cởi giày khi vào chùa không?": "sv-sights-37",
    "Có được thắp hương trong đền không?": "sv-sights-38",
    "Tôi muốn mua nhang ở gần đây.": "sv-sights-39",
    "Có chỗ cầu an trong chùa không?": "sv-sights-40",
    "Tôi muốn đi thăm làng cổ.": "sv-sights-41",
    "Làng cổ cách đây bao xa?": "sv-sights-42",
    "Có xe buýt đến làng cổ không?": "sv-sights-43",
    "Tôi muốn thuê xe đạp dạo quanh phố cổ.": "sv-sights-44",
    "Có tour đi bộ khám phá phố cổ không?": "sv-sights-45",
    "Chuyến tour bắt đầu ở đâu?": "sv-sights-46",
    "Tôi muốn đi du thuyền trên vịnh.": "sv-sights-47",
    "Có tour du thuyền trong ngày không?": "sv-sights-48",
    "Tôi muốn đặt du thuyền qua đêm.": "sv-sights-49",
    "Du thuyền có đưa đón từ khách sạn không?": "sv-sights-50",
    "Tôi muốn lên đỉnh núi ngắm bình minh.": "sv-sights-51",
    "Cáp treo lên núi mở lúc mấy giờ?": "sv-sights-52",
    "Vé cáp treo khứ hồi bao nhiêu?": "sv-sights-53",
    "Xe lên đỉnh có chạy buổi tối không?": "sv-sights-54",
    "Tôi muốn chụp ảnh tại điểm ngắm cảnh.": "sv-sights-55",
    "Điểm ngắm cảnh đẹp nhất ở đâu?": "sv-sights-56",
    "Có chỉ dẫn đường đi bộ tới thác không?": "sv-sights-57",
    "Tôi muốn mua đồ lưu niệm tại đây.": "sv-sights-58",
    "Cửa hàng lưu niệm nằm ở đâu?": "sv-sights-59",
    "Có bán đồ thủ công địa phương không?": "sv-sights-60",
    "Tôi muốn xem cách làm gốm.": "sv-sights-61",
    "Có lớp học làm gốm cho khách không?": "sv-sights-62",
    "Tôi muốn đi chợ đêm ven sông.": "sv-sights-63",
    "Chợ đêm mở đến mấy giờ?": "sv-sights-64",
    "Có biểu diễn ca nhạc ở phố đi bộ không?": "sv-sights-65",
    "Tôi muốn đi xem nhạc nước buổi tối.": "sv-sights-66",
    "Nhạc nước bắt đầu lúc mấy giờ?": "sv-sights-67",
    "Tôi cần đặt chỗ trước cho tour không?": "sv-sights-68",
    "Có xe đưa đón từ trung tâm tới điểm tham quan không?": "sv-sights-69",
    "Tôi muốn thuê hướng dẫn viên riêng nửa ngày.": "sv-sights-70",
    "Giá thuê hướng dẫn viên là bao nhiêu?": "sv-sights-71",
    "Hướng dẫn viên có nói tiếng Anh không?": "sv-sights-72",
    "Tôi muốn tham quan bằng xe điện.": "sv-sights-73",
    "Chuyến xe điện chạy theo tuyến nào?": "sv-sights-74",
    "Có chỗ ngồi trên xe điện cho bốn người không?": "sv-sights-75",
    "Tôi muốn mua vé combo tham quan và ăn tối.": "sv-sights-76",
    "Tôi có thể đổi giờ tham quan được không?": "sv-sights-77",
    "Vé đã mua có hoàn lại được không?": "sv-sights-78",
    "Cảm ơn anh đã giới thiệu những điểm hay.": "sv-sights-79",
    "Chuyến tham quan hôm nay thật đáng nhớ.": "sv-sights-80",
    "Áo này giặt khô được không?": "sv-errands-06",
    "Có giặt chăn bông không?": "sv-errands-07",
    "Tôi muốn giặt hấp áo vest.": "sv-errands-08",
    "Quần áo bị phai màu, tôi muốn khiếu nại.": "sv-errands-09",
    "Cửa hàng này có nhận là ủi không?": "sv-errands-10",
    "Tôi cần sửa quần bị rách.": "sv-errands-11",
    "Tiệm sửa đồ gần đây ở đâu?": "sv-errands-12",
    "May vá quần áo mất bao lâu?": "sv-errands-13",
    "Có sửa được khóa kéo túi không?": "sv-errands-14",
    "Tôi muốn thuê xe máy trong ba ngày.": "sv-errands-15",
    "Thuê xe cần giấy tờ gì?": "sv-errands-16",
    "Có cần đặt cọc không?": "sv-errands-17",
    "Xe thuê có được giao tận khách sạn không?": "sv-errands-18",
    "Xe có bảo hiểm không?": "sv-errands-19",
    "Mũ bảo hiểm có kèm theo xe không?": "sv-errands-20",
    "Tôi muốn mượn thêm gương xe.": "sv-errands-21",
    "Tôi cần thay dầu cho xe thuê.": "sv-errands-22",
    "Xe bị hết xăng giữa đường.": "sv-errands-23",
    "Tôi cần sửa phanh gấp.": "sv-errands-24",
    "Tiệm cắt tóc gần đây ở đâu?": "sv-errands-25",
    "Tôi muốn cắt tóc ngắn.": "sv-errands-26",
    "Cắt tóc bao nhiêu tiền?": "sv-errands-27",
    "Có cần đặt lịch trước không?": "sv-errands-28",
    "Tôi muốn gội đầu và cắt tóc.": "sv-errands-29",
    "Có nhận thanh toán bằng thẻ không?": "sv-errands-30",
    "Tôi muốn làm móng tay.": "sv-errands-31",
    "Tiệm làm nail này có đông khách không?": "sv-errands-32",
    "Tôi muốn gửi thư bảo đảm.": "sv-errands-33",
    "Tôi cần mua tem thư quốc tế.": "sv-errands-34",
    "Gửi bưu phẩm đi Hàn Quốc mất mấy ngày?": "sv-errands-35",
    "Cước gửi bưu phẩm này là bao nhiêu?": "sv-errands-36",
    "Tôi muốn gửi một kiện hàng nặng.": "sv-errands-37",
    "Có cần kê khai giá trị hàng không?": "sv-errands-38",
    "Tôi muốn theo dõi bưu phẩm đã gửi.": "sv-errands-39",
    "Bưu cục gần đây mở đến mấy giờ?": "sv-errands-40",
    "Tôi cần in tài liệu ở đâu gần đây?": "sv-errands-41",
    "Tiệm photo gần nhất ở đâu?": "sv-errands-42",
    "In màu một trang bao nhiêu tiền?": "sv-errands-43",
    "Tôi muốn scan tài liệu sang USB.": "sv-errands-44",
    "Tôi cần chụp ảnh thẻ ba lần bốn.": "sv-errands-45",
    "Tôi cần công chứng bản sao giấy tờ.": "sv-errands-46",
    "Văn phòng công chứng gần đây ở đâu?": "sv-errands-47",
    "Công chứng mất bao lâu?": "sv-errands-48",
    "Lệ phí công chứng là bao nhiêu?": "sv-errands-49",
    "Tôi muốn gửi xe ở bãi giữ xe qua đêm.": "sv-errands-50",
    "Giá gửi xe qua đêm bao nhiêu?": "sv-errands-51",
    "Tôi làm mất thẻ gửi xe.": "sv-errands-52",
    "Cửa hàng sửa điện thoại gần đây có không?": "sv-errands-53",
    "Tôi cần sửa quai dép.": "sv-errands-54",
    "Tôi muốn thay pin đồng hồ.": "sv-errands-55",
    "Tôi cần khắc tên lên nhẫn.": "sv-errands-56",
    "Tiệm vàng gần đây có nhận khắc không?": "sv-errands-57",
    "Tôi muốn giặt giày thể thao.": "sv-errands-58",
    "Tôi cần sửa ô bị gãy cán.": "sv-errands-59",
    "Tiệm sửa đồ gia dụng ở đâu?": "sv-errands-60",
    "Tôi cần sửa quạt điện.": "sv-errands-61",
    "Quạt này sửa được không?": "sv-errands-62",
    "Tôi muốn mua bình gas mới.": "sv-errands-63",
    "Giao bình gas đến nhà được không?": "sv-errands-64",
    "Tôi cần gọi thợ sửa ống nước.": "sv-errands-65",
    "Ống nước trong nhà bị rò rỉ.": "sv-errands-66",
    "Tôi muốn gọi dịch vụ chuyển nhà.": "sv-errands-67",
    "Chuyển nhà từ quận này sang quận khác giá bao nhiêu?": "sv-errands-68",
    "Tôi cần thuê xe tải nhỏ chở đồ.": "sv-errands-69",
    "Có người bốc xếp hành lý không?": "sv-errands-70",
    "Tôi muốn đặt lịch cắt cỏ.": "sv-errands-71",
    "Vườn nhà tôi cần tỉa lại cây.": "sv-errands-72",
    "Tôi cần người trông trẻ buổi tối.": "sv-errands-73",
    "Có dịch vụ giúp việc theo giờ không?": "sv-errands-74",
    "Có phí hải quan khi gửi đồ không?": "sv-errands-75",
    "Tôi cần đóng thùng hàng gửi đi.": "sv-errands-76",
    "Có bán thùng carton không?": "sv-errands-77",
    "Người giao hàng đến lúc mấy giờ?": "sv-errands-78",
    "Cảm ơn chị đã giúp đỡ nhiệt tình.": "sv-errands-79",
    "Mọi việc đã xong rồi, cảm ơn chị.": "sv-errands-80",
    "Phòng thử đồ ở phía nào?": "sv-clothes-06",
    "Có thể thử nhiều món cùng lúc không?": "sv-clothes-07",
    "Cái này mặc chật quá, có rộng hơn không?": "sv-clothes-08",
    "Váy này có dài hơn không?": "sv-clothes-09",
    "Tôi cần size nhỏ hơn một số.": "sv-clothes-10",
    "Tôi muốn mua áo sơ mi nam.": "sv-clothes-11",
    "Có áo cho trẻ em không?": "sv-clothes-12",
    "Tôi tìm một chiếc áo khoác mùa đông.": "sv-clothes-13",
    "Áo này chất liệu gì?": "sv-clothes-14",
    "Vải này có co giãn không?": "sv-clothes-15",
    "Có bị phai màu khi giặt không?": "sv-clothes-16",
    "Áo này giặt máy được không?": "sv-clothes-17",
    "Giá niêm yết đã giảm chưa?": "sv-clothes-18",
    "Có giảm giá cho khách mua hai cái không?": "sv-clothes-19",
    "Cái này bị lỗi đường may.": "sv-clothes-20",
    "Tôi thấy có vết ố trên cổ áo.": "sv-clothes-21",
    "Có chiếc nào mới chưa mở không?": "sv-clothes-22",
    "Tôi lấy chiếc này, gói giúp tôi nhé.": "sv-clothes-23",
    "Có túi đựng quà không ạ?": "sv-clothes-24",
    "Đổi hàng trong mấy ngày?": "sv-clothes-25",
    "Nếu không vừa thì đổi được không?": "sv-clothes-26",
    "Tôi giữ hóa đơn để đổi hàng.": "sv-clothes-27",
    "Tôi muốn trả lại chiếc áo này.": "sv-clothes-28",
    "Hoàn tiền mất bao lâu?": "sv-clothes-29",
    "Tôi muốn đổi sang màu khác.": "sv-clothes-30",
    "Có hàng tương tự ở mẫu khác không?": "sv-clothes-31",
    "Tôi muốn mua đồ cho cả gia đình.": "sv-clothes-32",
    "Có bộ đồ nào vừa cho bé hai tuổi không?": "sv-clothes-33",
    "Áo này có hợp với quần jean không?": "sv-clothes-34",
    "Tôi cần một chiếc quần công sở.": "sv-clothes-35",
    "Có quần áo thể thao loại tốt không?": "sv-clothes-36",
    "Tôi muốn mua quần áo lót.": "sv-clothes-37",
    "Có áo lót không đường may không?": "sv-clothes-38",
    "Cửa hàng có bán tất và khăn không?": "sv-clothes-39",
    "Tôi muốn mua một chiếc mũ rộng vành.": "sv-clothes-40",
    "Có bán giày sandal không?": "sv-clothes-41",
    "Đôi giày này rộng quá, có đôi nhỏ hơn không?": "sv-clothes-42",
    "Đôi này có đau chân khi đi lâu không?": "sv-clothes-43",
    "Tôi muốn mua dép đi trong nhà.": "sv-clothes-44",
    "Có bán túi xách da không?": "sv-clothes-45",
    "Tôi cần thắt lưng da.": "sv-clothes-46",
    "Cái ví này có nhiều ngăn không?": "sv-clothes-47",
    "Có khóa kéo bên trong không?": "sv-clothes-48",
    "Tôi muốn mua một chiếc áo dài may sẵn.": "sv-clothes-49",
    "Có nhận may đo áo dài không?": "sv-clothes-50",
    "May đo bao lâu thì xong?": "sv-clothes-51",
    "Tôi cần thử áo dài trước khi lấy.": "sv-clothes-52",
    "Cửa hàng có sửa quần cho vừa không?": "sv-clothes-53",
    "Sửa gấu quần mất bao lâu?": "sv-clothes-54",
    "Tôi muốn nới eo quần.": "sv-clothes-55",
    "Có thể rút ngắn dây đeo túi không?": "sv-clothes-56",
    "Tôi muốn thay khóa kéo mới.": "sv-clothes-57",
    "Giá thay khóa kéo là bao nhiêu?": "sv-clothes-58",
    "Có bán quần áo trẻ em hàng hiệu không?": "sv-clothes-59",
    "Tôi muốn mua hàng giảm giá cuối mùa.": "sv-clothes-60",
    "Kệ hàng giảm giá ở tầng mấy?": "sv-clothes-61",
    "Sản phẩm này có bảo hành không?": "sv-clothes-62",
    "Tôi cần xem bảng hướng dẫn giặt.": "sv-clothes-63",
    "Áo này màu có bị ngả vàng không?": "sv-clothes-64",
    "Tôi muốn mặc thử để chọn màu.": "sv-clothes-65",
    "Có gương trong phòng thử đồ không?": "sv-clothes-66",
    "Phòng thử đồ có đông không?": "sv-clothes-67",
    "Có bàn là trong phòng thử đồ không?": "sv-clothes-68",
    "Tôi muốn mua nhiều thì có bớt không?": "sv-clothes-69",
    "Có khuyến mãi nào đang chạy không?": "sv-clothes-70",
    "Tôi có thẻ thành viên của cửa hàng.": "sv-clothes-71",
    "Điểm tích lũy có được dùng không?": "sv-clothes-72",
    "Cửa hàng giao hàng tận nhà không?": "sv-clothes-73",
    "Phí giao hàng là bao nhiêu?": "sv-clothes-74",
    "Tôi muốn đặt trước mẫu mới.": "sv-clothes-75",
    "Hàng về khi nào ạ?": "sv-clothes-76",
    "Gọi cho tôi khi có hàng nhé.": "sv-clothes-77",
    "Cảm ơn chị đã chọn giúp tôi kiểu này.": "sv-clothes-78",
    "Tôi sẽ quay lại mua thêm.": "sv-clothes-79",
    "Cửa hàng có nhận đặt may theo số đo không?": "sv-clothes-80",
    "Tôi bị sốt cao từ tối qua.": "sv-doctor-06",
    "Tôi bị đau họng và ho có đờm.": "sv-doctor-07",
    "Tôi bị đau bụng dưới bên phải.": "sv-doctor-08",
    "Tôi bị buồn nôn và chóng mặt.": "sv-doctor-09",
    "Tôi bị tiêu chảy và nôn.": "sv-doctor-10",
    "Tôi bị đau ngực khi hít sâu.": "sv-doctor-11",
    "Tôi bị khó thở khi leo cầu thang.": "sv-doctor-12",
    "Tôi bị ngứa khắp người sau khi ăn hải sản.": "sv-doctor-13",
    "Tôi bị đau lưng đã một tuần.": "sv-doctor-14",
    "Tôi bị bong gân mắt cá chân.": "sv-doctor-15",
    "Tôi bị cắt vào tay khi nấu ăn.": "sv-doctor-16",
    "Tôi cần băng lại vết thương.": "sv-doctor-17",
    "Tôi bị dị ứng thuốc kháng sinh.": "sv-doctor-18",
    "Tôi có bệnh cao huyết áp.": "sv-doctor-19",
    "Tôi có tiền sử tiểu đường.": "sv-doctor-20",
    "Tôi đang dùng thuốc này hằng ngày.": "sv-doctor-21",
    "Tôi mang theo kết quả xét nghiệm cũ.": "sv-doctor-22",
    "Bác sĩ có nói được tiếng Anh không?": "sv-doctor-23",
    "Tôi cần người phiên dịch giúp.": "sv-doctor-24",
    "Tôi không hiểu bác sĩ vừa nói gì.": "sv-doctor-25",
    "Bác sĩ có thể viết ra giấy giúp tôi không?": "sv-doctor-26",
    "Tôi cần xét nghiệm máu không?": "sv-doctor-27",
    "Xét nghiệm này mất bao lâu có kết quả?": "sv-doctor-28",
    "Tôi có cần nhịn ăn trước khi xét nghiệm không?": "sv-doctor-29",
    "Tôi phải uống thuốc trong bao nhiêu ngày?": "sv-doctor-30",
    "Thuốc này uống sáng hay tối?": "sv-doctor-31",
    "Tôi được kê mấy loại thuốc?": "sv-doctor-32",
    "Đơn thuốc này có uống cùng lúc được không?": "sv-doctor-33",
    "Bác sĩ có thể kê thuốc tương tự rẻ hơn không?": "sv-doctor-34",
    "Tôi cần nhập viện không ạ?": "sv-doctor-35",
    "Phòng bệnh này gác mấy?": "sv-doctor-36",
    "Giờ thăm bệnh là mấy giờ?": "sv-doctor-37",
    "Có người nhà đi cùng được không?": "sv-doctor-38",
    "Tôi cần làm thủ tục nhập viện ở đâu?": "sv-doctor-39",
    "Tôi có bảo hiểm y tế không chi trả được không?": "sv-doctor-40",
    "Tôi là người nước ngoài, chi phí thế nào?": "sv-doctor-41",
    "Tôi cần thanh toán chi phí khám ở đâu?": "sv-doctor-42",
    "Có thể xuất hóa đơn để làm bảo hiểm không?": "sv-doctor-43",
    "Tôi muốn lấy lại hồ sơ bệnh án.": "sv-doctor-44",
    "Tôi cần tiêm phòng dại sau khi bị chó cắn.": "sv-doctor-45",
    "Tôi muốn tiêm vaccine cúm.": "sv-doctor-46",
    "Tôi bị đau răng, có nha sĩ gần đây không?": "sv-doctor-47",
    "Phòng khám răng gần nhất ở đâu?": "sv-doctor-48",
    "Tôi cần nhổ răng khôn.": "sv-doctor-49",
    "Răng tôi bị lung lay.": "sv-doctor-50",
    "Tôi bị sưng nướu.": "sv-doctor-51",
    "Tôi cần khám mắt để đổi kính.": "sv-doctor-52",
    "Tôi bị nhìn mờ khi đọc sách.": "sv-doctor-53",
    "Tôi bị đau tai sau khi đi bơi.": "sv-doctor-54",
    "Tôi cần đo huyết áp.": "sv-doctor-55",
    "Tôi bị sốt co giật cho trẻ em.": "sv-doctor-56",
    "Bé nhà tôi bị sốt ba mươi chín độ.": "sv-doctor-57",
    "Bé không chịu ăn từ sáng.": "sv-doctor-58",
    "Bé bị nôn ba lần rồi.": "sv-doctor-59",
    "Tôi cần tư vấn dinh dưỡng cho bé.": "sv-doctor-60",
    "Tôi bị mất ngủ nhiều ngày.": "sv-doctor-61",
    "Tôi bị căng thẳng kéo dài.": "sv-doctor-62",
    "Tôi muốn gặp bác sĩ tâm lý.": "sv-doctor-63",
    "Tôi cần dịch vụ chăm sóc tại nhà.": "sv-doctor-64",
    "Tôi muốn kiểm tra sức khỏe tổng quát.": "sv-doctor-65",
    "Gói khám tổng quát giá bao nhiêu?": "sv-doctor-66",
    "Tôi cần quay lại tái khám khi nào?": "sv-doctor-67",
    "Lịch tái khám vào tuần sau phải không?": "sv-doctor-68",
    "Tôi có cần kiêng ăn gì không?": "sv-doctor-69",
    "Tôi được phép đi làm lại chưa?": "sv-doctor-70",
    "Vết mổ có cần thay băng mỗi ngày không?": "sv-doctor-71",
    "Tôi cần mua băng gạc để tự thay ở nhà.": "sv-doctor-72",
    "Bác sĩ kê đơn có thuốc giảm đau mạnh không?": "sv-doctor-73",
    "Cơn đau có nặng lên vào ban đêm.": "sv-doctor-74",
    "Tôi đã uống thuốc nhưng chưa đỡ.": "sv-doctor-75",
    "Tôi sốt kèm theo ớn lạnh.": "sv-doctor-76",
    "Cảm ơn bác sĩ đã thăm khám tận tình.": "sv-doctor-77",
    "Tôi sẽ uống thuốc đúng liều theo đơn.": "sv-doctor-78",
    "Tôi cần khám tổng quát cả tim mạch.": "sv-doctor-79",
    "Tôi muốn lấy hẹn với bác sĩ chuyên khoa da liễu.": "sv-doctor-80",
    "Vòi nước nóng trong phòng tắm bị yếu.": "sv-hotelstay-06",
    "Bồn cầu bị tắc rồi.": "sv-hotelstay-07",
    "Có tiếng ồn từ phòng bên cạnh.": "sv-hotelstay-08",
    "Tôi muốn đổi sang phòng yên tĩnh hơn.": "sv-hotelstay-09",
    "Có phòng view biển không ạ?": "sv-hotelstay-10",
    "Tôi muốn phòng ở tầng cao hơn.": "sv-hotelstay-11",
    "Phòng của tôi không có wifi.": "sv-hotelstay-12",
    "Mật khẩu wifi của khách sạn là gì?": "sv-hotelstay-13",
    "Có thể giúp tôi kết nối wifi không?": "sv-hotelstay-14",
    "Tôi cần thêm một ổ cắm điện gần giường.": "sv-hotelstay-15",
    "Đèn phòng ngủ bị hỏng.": "sv-hotelstay-16",
    "Cửa khóa thẻ không mở được.": "sv-hotelstay-17",
    "Tôi làm mất thẻ phòng.": "sv-hotelstay-18",
    "Tôi bị khóa cửa ngoài phòng.": "sv-hotelstay-19",
    "Tôi muốn gọi điện thoại nội bộ.": "sv-hotelstay-20",
    "Làm ơn gọi taxi cho tôi lúc sáu giờ.": "sv-hotelstay-21",
    "Tôi muốn dịch vụ đánh thức buổi sáng.": "sv-hotelstay-22",
    "Đánh thức tôi lúc năm rưỡi nhé.": "sv-hotelstay-23",
    "Bữa sáng phục vụ đến mấy giờ?": "sv-hotelstay-24",
    "Bữa sáng đã bao gồm trong giá phòng chưa?": "sv-hotelstay-25",
    "Có đồ ăn chay cho bữa sáng không?": "sv-hotelstay-26",
    "Tôi muốn ăn sáng tại phòng.": "sv-hotelstay-27",
    "Có nhận đặt ăn tối tại phòng không?": "sv-hotelstay-28",
    "Tôi muốn gửi hành lý sau khi trả phòng.": "sv-hotelstay-29",
    "Có thể trả phòng muộn hơn không?": "sv-hotelstay-30",
    "Trả phòng muộn có mất phí không?": "sv-hotelstay-31",
    "Tôi muốn trả phòng sớm hơn dự kiến.": "sv-hotelstay-32",
    "Tôi muốn trả phòng lúc mười hai giờ.": "sv-hotelstay-33",
    "Xin cho tôi kiểm tra hóa đơn trước khi trả phòng.": "sv-hotelstay-34",
    "Hóa đơn này có khoản nào thừa không?": "sv-hotelstay-35",
    "Tôi chưa dùng dịch vụ minibar.": "sv-hotelstay-36",
    "Tôi muốn thanh toán bằng thẻ tín dụng.": "sv-hotelstay-37",
    "Có cần đặt cọc khi nhận phòng không?": "sv-hotelstay-38",
    "Tôi muốn nhận phòng sớm hơn giờ quy định.": "sv-hotelstay-39",
    "Cần xuất trình giấy tờ gì khi nhận phòng?": "sv-hotelstay-40",
    "Có thể nhận phòng bằng bản sao hộ chiếu không?": "sv-hotelstay-41",
    "Tôi đã đặt phòng trước rồi.": "sv-hotelstay-42",
    "Tôi đặt qua trang web đặt phòng.": "sv-hotelstay-43",
    "Mã đặt phòng của tôi là số này.": "sv-hotelstay-44",
    "Có ai tên này đặt phòng không?": "sv-hotelstay-45",
    "Tôi muốn thêm một giường phụ cho phòng.": "sv-hotelstay-46",
    "Phòng này nhìn ra phố hay ra vườn?": "sv-hotelstay-47",
    "Có ban công riêng không ạ?": "sv-hotelstay-48",
    "Phòng này có bồn tắm không?": "sv-hotelstay-49",
    "Hồ bơi mở đến mấy giờ?": "sv-hotelstay-51",
    "Có phòng gym trong khách sạn không?": "sv-hotelstay-52",
    "Khách sạn có cho thuê xe không?": "sv-hotelstay-53",
    "Tôi muốn thuê xe đạp của khách sạn.": "sv-hotelstay-54",
    "Khách sạn có dịch vụ giặt ủi trong ngày không?": "sv-hotelstay-55",
    "Tôi cần giặt bằng tay áo dài.": "sv-hotelstay-56",
    "Có dịch vụ giữ trẻ không?": "sv-hotelstay-57",
    "Khách sạn tổ chức tiệc cưới không?": "sv-hotelstay-58",
    "Tôi muốn đặt bàn ăn tối trong khách sạn.": "sv-hotelstay-59",
    "Có phòng riêng cho nhóm mười người không?": "sv-hotelstay-60",
    "Tôi cần rút tiền trong khách sạn được không?": "sv-hotelstay-61",
    "Có quầy đổi ngoại tệ không?": "sv-hotelstay-62",
    "Tôi cần in vé máy bay ở lễ tân.": "sv-hotelstay-63",
    "Lễ tân có nói tiếng Anh không?": "sv-hotelstay-64",
    "Có nhân viên nào nói tiếng Hàn không?": "sv-hotelstay-65",
    "Tôi muốn để lại lời nhắn cho bạn cùng phòng.": "sv-hotelstay-66",
    "Tôi muốn gửi tin nhắn cho lễ tân qua điện thoại.": "sv-hotelstay-67",
    "Có điện thoại gọi lễ tân từ phòng không?": "sv-hotelstay-68",
    "Phòng tắm không có nước nóng.": "sv-hotelstay-69",
    "Cần thêm bàn chải và kem đánh răng.": "sv-hotelstay-70",
    "Khách sạn có dép đi trong phòng không?": "sv-hotelstay-71",
    "Có thể gọi đồ ăn giao tới khách sạn không?": "sv-hotelstay-72",
    "Người giao đồ ăn có được lên phòng không?": "sv-hotelstay-73",
    "Tôi muốn dời ngày trả phòng thêm một ngày.": "sv-hotelstay-74",
    "Khách sạn còn phòng cho tối mai không?": "sv-hotelstay-75",
    "Tôi muốn giữ phòng thêm giờ chiều.": "sv-hotelstay-76",
    "Có chỗ đỗ xe cho khách không?": "sv-hotelstay-77",
    "Tôi cần báo nhân viên dọn phòng bỏ qua hôm nay.": "sv-hotelstay-78",
    "Cảm ơn, phòng đã được dọn rất sạch.": "sv-hotelstay-79",
    "Tôi rất hài lòng với phòng và dịch vụ.": "sv-hotelstay-80",
    "Tôi phải mua bảo hiểm đầy đủ không?": "sv-cardrive-06",
    "Có cần đặt cọc khi thuê ô tô không?": "sv-cardrive-07",
    "Xe phải trả bình xăng như lúc nhận không?": "sv-cardrive-08",
    "Tôi muốn lấy xe tại sân bay.": "sv-cardrive-09",
    "Có thể trả xe ở thành phố khác không?": "sv-cardrive-10",
    "Tôi muốn thêm lái xe nữa cho hợp đồng.": "sv-cardrive-11",
    "Xe tự động hay số sàn?": "sv-cardrive-12",
    "Tôi cần gương và ghế chỉnh điện.": "sv-cardrive-13",
    "Có ghế em bé cho thuê không?": "sv-cardrive-14",
    "Có giá để hành lý trên nóc xe không?": "sv-cardrive-15",
    "Tôi muốn thuê xe bảy chỗ cho cả gia đình.": "sv-cardrive-16",
    "Cửa xe bị xước ở đâu rồi?": "sv-cardrive-17",
    "Lốp dự phòng có đủ chưa?": "sv-cardrive-18",
    "Tôi cần kiểm tra xe trước khi nhận.": "sv-cardrive-19",
    "Có hư hỏng nào tôi phải ghi vào biên bản không?": "sv-cardrive-20",
    "Tôi muốn chụp ảnh tình trạng xe trước khi nhận.": "sv-cardrive-21",
    "Xe có camera hành trình không?": "sv-cardrive-22",
    "Bình xăng còn đầy không?": "sv-cardrive-23",
    "Cây xăng gần đây nhất ở đâu?": "sv-cardrive-24",
    "Tôi muốn đổ xăng đầy bình.": "sv-cardrive-25",
    "Chỗ này có trụ xăng tự động không?": "sv-cardrive-26",
    "Có ai phụ tôi đổ xăng được không?": "sv-cardrive-27",
    "Tôi muốn đỗ xe qua đêm có được không?": "sv-cardrive-28",
    "Đỗ xe ở đây có bị cấm không?": "sv-cardrive-29",
    "Bãi đỗ xe gần nhất ở đâu ạ?": "sv-cardrive-30",
    "Giá đỗ xe theo giờ bao nhiêu?": "sv-cardrive-31",
    "Tôi cần mua vé đỗ xe ở đâu?": "sv-cardrive-32",
    "Tôi phải trả tiền đỗ ở máy tự động.": "sv-cardrive-33",
    "Máy tính tiền đỗ không nhận tiền xu.": "sv-cardrive-34",
    "Xe tôi bị khóa bánh rồi.": "sv-cardrive-35",
    "Tôi bị phạt đỗ sai quy định.": "sv-cardrive-36",
    "Tôi muốn nộp phạt giao thông ở đâu?": "sv-cardrive-37",
    "Tôi cần nộp phạt trực tuyến được không?": "sv-cardrive-38",
    "Cảnh sát giao thông chặn xe tôi lại.": "sv-cardrive-39",
    "Có yêu cầu kiểm tra nồng độ cồn không?": "sv-cardrive-40",
    "Tôi không uống rượu bia tối nay.": "sv-cardrive-41",
    "Tôi cần xuất trình bằng lái và giấy tờ xe.": "sv-cardrive-42",
    "Bằng lái xe của tôi bằng tiếng nước ngoài.": "sv-cardrive-43",
    "Tôi cần bằng lái quốc tế để hợp lệ không?": "sv-cardrive-44",
    "Xe bị thủng lốp giữa đường.": "sv-cardrive-45",
    "Tôi cần thay lốp như thế nào?": "sv-cardrive-46",
    "Có dịch vụ cứu hộ gần đây không?": "sv-cardrive-47",
    "Xe tôi không nổ máy được.": "sv-cardrive-48",
    "Ắc quy có vẻ hết điện.": "sv-cardrive-49",
    "Tôi cần kích bình ắc quy.": "sv-cardrive-50",
    "Tôi bị chảy dầu dưới gầm xe.": "sv-cardrive-51",
    "Đèn báo nhiệt độ sáng đỏ.": "sv-cardrive-52",
    "Nhiệt độ động cơ tăng cao bất thường.": "sv-cardrive-53",
    "Tôi phải dừng xe khẩn cấp ở đâu?": "sv-cardrive-54",
    "Có biển báo sửa đường phía trước không?": "sv-cardrive-55",
    "Đường này có cấm xe tải không?": "sv-cardrive-56",
    "Tôi cần biết giới hạn tốc độ ở đây.": "sv-cardrive-57",
    "Tôi đi ngược đường rồi à?": "sv-cardrive-58",
    "Tôi đi nhầm vào đường một chiều.": "sv-cardrive-59",
    "Có được quay đầu ở đây không?": "sv-cardrive-60",
    "Tôi muốn vào hầm gửi xe.": "sv-cardrive-61",
    "Cổng hầm gửi xe ở phía nào?": "sv-cardrive-62",
    "Chiều cao hầm cho xe qua là bao nhiêu?": "sv-cardrive-63",
    "Xe tôi có bị quá chiều cao hầm không?": "sv-cardrive-64",
    "Tôi muốn thuê chỗ đỗ xe theo tháng.": "sv-cardrive-65",
    "Phí trông xe qua đêm là bao nhiêu?": "sv-cardrive-66",
    "Có camera an ninh ở bãi đỗ không?": "sv-cardrive-67",
    "Tôi bị mất xe máy ở bãi đỗ.": "sv-cardrive-68",
    "Tôi muốn trình báo vụ va chạm nhỏ.": "sv-cardrive-69",
    "Có bồi thường bảo hiểm cho xe thuê không?": "sv-cardrive-70",
    "Tôi cần giấy xác nhận tai nạn giao thông.": "sv-cardrive-71",
    "Có xưởng sửa ô tô tin cậy gần đây không?": "sv-cardrive-72",
    "Xe còn bảo hành của hãng không?": "sv-cardrive-73",
    "Tôi muốn rửa xe và hút bụi.": "sv-cardrive-74",
    "Giá rửa xe là bao nhiêu?": "sv-cardrive-75",
    "Có dịch vụ thay dầu nhanh không?": "sv-cardrive-76",
    "Tôi muốn bảo dưỡng định kỳ cho xe.": "sv-cardrive-77",
    "Bao lâu thì nên thay dầu một lần?": "sv-cardrive-78",
    "Tôi muốn đổi bằng lái xe hết hạn.": "sv-cardrive-79",
    "Cảm ơn anh đã giúp tôi vụ sửa xe.": "sv-cardrive-80",
    "Tôi phải uống thuốc nên cần giữ nước.": "sv-security-06",
    "Tôi cần khai báo thuốc đang dùng không?": "sv-security-07",
    "Tôi mang theo thuốc theo toa của bác sĩ.": "sv-security-08",
    "Có cần tờ khai hải quan không?": "sv-security-09",
    "Tôi cần điền tờ khai nhập cảnh ở đâu?": "sv-security-10",
    "Tờ khai này viết bằng tiếng Anh hay tiếng Việt?": "sv-security-11",
    "Có mẫu tờ khai bằng tiếng Hàn không?": "sv-security-12",
    "Tôi cần điền số hộ chiếu vào ô nào?": "sv-security-13",
    "Tôi nên đi cửa nào ở khu kiểm tra an ninh?": "sv-security-14",
    "Cửa dành cho người nước ngoài ở phía nào?": "sv-security-15",
    "Quầy kiểm tra số mấy ạ?": "sv-security-16",
    "Tôi phải cởi giày khi qua máy soi không?": "sv-security-17",
    "Tôi cần bỏ đồ điện tử ra khỏi túi không?": "sv-security-18",
    "Laptop phải để riêng không?": "sv-security-19",
    "Tôi có mang theo dây cắm điện nhiều cổng.": "sv-security-20",
    "Có được mang dao nhỏ trong hành lý không?": "sv-security-21",
    "Bạn bao nhiêu tuổi rồi?": "pt-b-51-ex1",
    "Em bé này bao nhiêu tuổi?": "pt-b-51-ex2",
    "Tôi mua cái này, cho tôi xem màu xanh.": "pt-t-53-ex1",
    "Tôi mua cái này, tổng cộng bao nhiêu?": "pt-t-53-ex2",
    "Tôi muốn đặt một cuộc hẹn vào thứ Năm.": "pt-p-51-ex1",
    "Tôi muốn đặt một cuộc hẹn vào buổi sáng.": "pt-p-51-ex2",
    "Phiền anh, bưu điện có mở cửa hôm nay không?": "pt-qu-051-ex1",
    "Phiền anh, ngân hàng có mở cửa hôm nay không?": "pt-qu-051-ex2",
    "Thực sự, cái áo này đẹp hơn.": "pt-op-051-ex1",
    "Thực sự, cái túi này đẹp hơn.": "pt-op-051-ex2",
    "Tuần trước tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy mệt.": "pt-st-051-ex1",
    "Tuần trước tôi đến phố đi bộ để chụp ảnh nên thấy mệt.": "pt-st-051-ex2",
    "Sáng mai mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-051-ex1",
    "Sáng mai mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-051-ex2",
    "Tôi sẽ in tài liệu tuần sau.": "pt-wo-051-ex1",
    "Em sẽ in tài liệu tuần sau.": "pt-wo-051-ex2",
    "Tôi hay thấy ngại vào buổi chiều ở nhà.": "pt-em-051-ex1",
    "Tôi hay thấy ngại vào buổi chiều ở trường.": "pt-em-051-ex2",
    "Em muốn mua cái điện thoại vì nó mới.": "pt-sh-051-ex1",
    "Em muốn mua đôi giày vì nó mới.": "pt-sh-051-ex2",
    "Tôi bị cảm cúm từ hôm qua nên phải đến bệnh viện.": "pt-he-049-ex1",
    "Tôi bị cảm cúm từ hôm qua nên phải đến phòng khám.": "pt-he-049-ex2",
    "Tôi sẽ đặt xe qua ứng dụng ở nhà tối nay.": "pt-ph-049-ex1",
    "Tôi sẽ đặt xe qua ứng dụng ở văn phòng tối nay.": "pt-ph-049-ex2",
    "Thật ra thì cái điện thoại này rẻ hơn cái kia nhiều.": "pt-cmp-049-ex1",
    "Thật ra thì cái ví này rẻ hơn cái kia nhiều.": "pt-cmp-049-ex2",
    "Nếu bạn rảnh chiều nay, bạn nên đi bảo tàng một lần.": "pt-cond-048-ex1",
    "Nếu bạn rảnh chiều nay, bạn nên đi chợ Bến Thành một lần.": "pt-cond-048-ex2",
    "Tôi tin bạn nên mang thêm lúc rảnh rỗi.": "pt-adv-048-ex1",
    "Tôi tin bạn nên gặp thêm lúc rảnh rỗi.": "pt-adv-048-ex2",
    "Sau khi mang xong, tôi sẽ ăn tối tối thứ Bảy.": "pt-seq-048-ex1",
    "Sau khi dọn xong, tôi sẽ ăn tối tối thứ Bảy.": "pt-seq-048-ex2",
    "Tôi hai mươi lăm tuổi.": "pt-b-52-ex1",
    "Tôi ba mươi tuổi, còn bạn?": "pt-b-52-ex2",
    "Tôi lấy ba cái.": "pt-t-54-ex1",
    "Tôi lấy một cái lớn.": "pt-t-54-ex2",
    "Anh có rảnh vào chiều mai không ạ?": "pt-p-52-ex1",
    "Chị có rảnh vào thứ Hai tới không ạ?": "pt-p-52-ex2",
    "Phiền anh, nhà thuốc có mở cửa ngày mai không?": "pt-qu-052-ex1",
    "Phiền anh, siêu thị có mở cửa ngày mai không?": "pt-qu-052-ex2",
    "Thực sự, cái túi này tiện hơn.": "pt-op-052-ex1",
    "Thực sự, cái điện thoại này tiện hơn.": "pt-op-052-ex2",
    "Tuần trước tôi đến bảo tàng để xem triển lãm nên thấy lo.": "pt-st-052-ex1",
    "Tuần trước tôi đến trung tâm thương mại để mua sắm nên thấy lo.": "pt-st-052-ex2",
    "Sáng mai mình chụp ảnh ở phố đi bộ nhé?": "pt-so-052-ex1",
    "Sáng mai mình chụp ảnh ở phố cổ nhé?": "pt-so-052-ex2",
    "Tôi sẽ in tài liệu trước thứ Sáu.": "pt-wo-052-ex1",
    "Em sẽ in tài liệu trước thứ Sáu.": "pt-wo-052-ex2",
    "Tôi hay thấy ngại vào buổi tối ở trường.": "pt-em-052-ex1",
    "Tôi hay thấy ngại vào buổi tối ở công ty.": "pt-em-052-ex2",
    "Em muốn mua cái áo vì nó đẹp.": "pt-sh-052-ex1",
    "Em muốn mua cái túi vì nó đẹp.": "pt-sh-052-ex2",
    "Tôi bị cảm cúm từ sáng nay nên phải đến phòng khám.": "pt-he-050-ex1",
    "Tôi bị cảm cúm từ sáng nay nên phải đến nhà thuốc.": "pt-he-050-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở văn phòng bây giờ.": "pt-ph-050-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở quán cà phê bây giờ.": "pt-ph-050-ex2",
    "Thật ra thì chìa khóa này đẹp hơn cái kia nhiều.": "pt-cmp-050-ex1",
    "Thật ra thì hộ chiếu này đẹp hơn cái kia nhiều.": "pt-cmp-050-ex2",
    "Nếu bạn rảnh tuần sau, bạn nên đi hồ Hoàn Kiếm một lần.": "pt-cond-049-ex1",
    "Nếu bạn rảnh tuần sau, bạn nên đi bệnh viện một lần.": "pt-cond-049-ex2",
    "Có lẽ bạn nên ăn thêm vào buổi sáng.": "pt-adv-049-ex1",
    "Có lẽ bạn nên uống thêm vào buổi sáng.": "pt-adv-049-ex2",
    "Sau khi ăn xong, tôi sẽ tắm rửa vào buổi sáng.": "pt-seq-049-ex1",
    "Sau khi uống xong, tôi sẽ tắm rửa vào buổi sáng.": "pt-seq-049-ex2",
    "Gia đình tôi có bốn người.": "pt-b-53-ex1",
    "Gia đình tôi có năm người, ai cũng thích nấu ăn.": "pt-b-53-ex2",
    "Có màu trắng khác không?": "pt-t-55-ex1",
    "Có cỡ nhỏ hơn không?": "pt-t-55-ex2",
    "Tôi xin phép dời cuộc hẹn sang tuần sau.": "pt-p-53-ex1",
    "Tôi xin phép dời cuộc hẹn sang chiều thứ Sáu.": "pt-p-53-ex2",
    "Phiền anh, công viên có mở cửa tối nay không?": "pt-qu-053-ex1",
    "Phiền anh, bảo tàng có mở cửa tối nay không?": "pt-qu-053-ex2",
    "Thực sự, cái điện thoại này nhanh hơn.": "pt-op-053-ex1",
    "Thực sự, cái máy tính này nhanh hơn.": "pt-op-053-ex2",
    "Tuần trước tôi đến chợ hoa để mua hoa nên thấy hồi hộp.": "pt-st-053-ex1",
    "Tuần trước tôi đến công viên để tập thể dục nên thấy hồi hộp.": "pt-st-053-ex2",
    "Sáng mai mình xem triển lãm ở bảo tàng nhé?": "pt-so-053-ex1",
    "Sáng mai mình xem triển lãm ở phòng tranh nhé?": "pt-so-053-ex2",
    "Tôi sẽ in tài liệu ngày mai.": "pt-wo-053-ex1",
    "Em sẽ in tài liệu ngày mai.": "pt-wo-053-ex2",
    "Tôi hay thấy ngại vào cuối tuần ở công ty.": "pt-em-053-ex1",
    "Tôi hay thấy ngại vào cuối tuần ở quán cà phê.": "pt-em-053-ex2",
    "Em muốn mua cái túi vì nó nhẹ.": "pt-sh-053-ex1",
    "Em muốn mua đôi giày vì nó nhẹ.": "pt-sh-053-ex2",
    "Tôi bị cảm cúm từ tối qua nên phải đến nhà thuốc.": "pt-he-051-ex1",
    "Tôi bị cảm cúm từ tối qua nên phải đến bệnh viện.": "pt-he-051-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở quán cà phê ngay bây giờ.": "pt-ph-051-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở trường ngay bây giờ.": "pt-ph-051-ex2",
    "Thật ra thì cái ô này bền hơn cái kia nhiều.": "pt-cmp-051-ex1",
    "Thật ra thì quyển sách này bền hơn cái kia nhiều.": "pt-cmp-051-ex2",
    "Nếu bạn rảnh ngày mai, bạn nên đi trường đại học một lần.": "pt-cond-050-ex1",
    "Nếu bạn rảnh ngày mai, bạn nên đi khách sạn một lần.": "pt-cond-050-ex2",
    "Có lẽ bạn nên mua thêm vào buổi trưa.": "pt-adv-050-ex1",
    "Có lẽ bạn nên xem thêm vào buổi trưa.": "pt-adv-050-ex2",
    "Sau khi mua xong, tôi sẽ tắm rửa vào buổi trưa.": "pt-seq-050-ex1",
    "Sau khi xem xong, tôi sẽ tắm rửa vào buổi trưa.": "pt-seq-050-ex2",
    "Tôi có hai con mèo.": "pt-b-54-ex1",
    "Tôi có ba cái vali.": "pt-b-54-ex2",
    "Tôi thử cái này nhé, mặc vừa không?": "pt-t-56-ex1",
    "Tôi thử cái này nhé, có phòng thử đồ không?": "pt-t-56-ex2",
    "Rất xin lỗi vì tôi phải hủy cuộc hẹn ngày mai.": "pt-p-54-ex1",
    "Rất xin lỗi vì tôi phải hủy cuộc hẹn, mình sẽ hẹn lại sau.": "pt-p-54-ex2",
    "Phiền anh, chợ Bến Thành có mở cửa sáng mai không?": "pt-qu-054-ex1",
    "Phiền anh, thư viện có mở cửa sáng mai không?": "pt-qu-054-ex2",
    "Thực sự, quyển sách này dễ hơn.": "pt-op-054-ex1",
    "Thực sự, cái điện thoại này dễ hơn.": "pt-op-054-ex2",
    "Tuần trước tôi đến thư viện để đọc sách nên thấy thoải mái.": "pt-st-054-ex1",
    "Tuần trước tôi đến chợ Bến Thành để mua quà nên thấy thoải mái.": "pt-st-054-ex2",
    "Sáng mai mình mua sắm ở trung tâm thương mại nhé?": "pt-so-054-ex1",
    "Sáng mai mình mua sắm ở siêu thị nhé?": "pt-so-054-ex2",
    "Tôi sẽ in tài liệu tháng này.": "pt-wo-054-ex1",
    "Em sẽ in tài liệu tháng này.": "pt-wo-054-ex2",
    "Tôi hay thấy ngại vào ngày nghỉ ở quán cà phê.": "pt-em-054-ex1",
    "Tôi hay thấy ngại vào ngày nghỉ ở công viên.": "pt-em-054-ex2",
    "Em muốn mua cái túi vì nó tiện.": "pt-sh-054-ex1",
    "Em muốn mua cái ví vì nó tiện.": "pt-sh-054-ex2",
    "Tôi bị cảm cúm từ hôm kia nên phải đến bệnh viện.": "pt-he-052-ex1",
    "Tôi bị cảm cúm từ hôm kia nên phải đến phòng khám.": "pt-he-052-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở trường hôm nay.": "pt-ph-052-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở công viên hôm nay.": "pt-ph-052-ex2",
    "Thật ra thì cái áo này nhẹ hơn cái kia nhiều.": "pt-cmp-052-ex1",
    "Thật ra thì chai nước này nhẹ hơn cái kia nhiều.": "pt-cmp-052-ex2",
    "Nếu bạn rảnh hôm nào, bạn nên đi nhà ga một lần.": "pt-cond-051-ex1",
    "Nếu bạn rảnh hôm nào, bạn nên đi bến xe một lần.": "pt-cond-051-ex2",
    "Có lẽ bạn nên đọc thêm vào buổi chiều.": "pt-adv-051-ex1",
    "Có lẽ bạn nên viết thêm vào buổi chiều.": "pt-adv-051-ex2",
    "Sau khi đọc xong, tôi sẽ tắm rửa vào buổi chiều.": "pt-seq-051-ex1",
    "Sau khi viết xong, tôi sẽ tắm rửa vào buổi chiều.": "pt-seq-051-ex2",
    "Đây là bạn thân của tôi.": "pt-b-55-ex1",
    "Đây là đồng nghiệp của tôi.": "pt-b-55-ex2",
    "Bớt cho tôi hai mươi nghìn nhé.": "pt-t-57-ex1",
    "Bớt cho tôi chút nữa đi chị.": "pt-t-57-ex2",
    "Cảm ơn anh đã dành thời gian cho buổi họp.": "pt-p-55-ex1",
    "Cảm ơn chị đã dành thời gian trao đổi hôm nay.": "pt-p-55-ex2",
    "Phiền anh, hiệu sách có mở cửa chiều nay không?": "pt-qu-055-ex1",
    "Phiền anh, phòng khám có mở cửa chiều nay không?": "pt-qu-055-ex2",
    "Thực sự, quyển sách này thú vị hơn.": "pt-op-055-ex1",
    "Thực sự, cái điện thoại này thú vị hơn.": "pt-op-055-ex2",
    "Tuần trước tôi đến hồ bơi để đi bơi nên thấy ngại.": "pt-st-055-ex1",
    "Tuần trước tôi đến nhà hát để xem kịch nên thấy ngại.": "pt-st-055-ex2",
    "Sáng mai mình mua hoa ở chợ hoa nhé?": "pt-so-055-ex1",
    "Sáng mai mình mua hoa ở tiệm hoa nhé?": "pt-so-055-ex2",
    "Tôi sẽ đặt vé máy bay sáng mai.": "pt-wo-055-ex1",
    "Em sẽ đặt vé máy bay sáng mai.": "pt-wo-055-ex2",
    "Tôi hay thấy ngại mỗi tối ở công viên.": "pt-em-055-ex1",
    "Tôi hay thấy ngại mỗi tối ở nhà bạn.": "pt-em-055-ex2",
    "Em muốn mua cái điện thoại vì nó tốt.": "pt-sh-055-ex1",
    "Em muốn mua đôi giày vì nó tốt.": "pt-sh-055-ex2",
    "Tôi bị cảm cúm từ tuần trước nên phải đến phòng khám.": "pt-he-053-ex1",
    "Tôi bị cảm cúm từ tuần trước nên phải đến nhà thuốc.": "pt-he-053-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở công viên lát nữa.": "pt-ph-053-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở sân bay lát nữa.": "pt-ph-053-ex2",
    "Thật ra thì cái bút này tiện hơn cái kia nhiều.": "pt-cmp-053-ex1",
    "Thật ra thì cái ghế này tiện hơn cái kia nhiều.": "pt-cmp-053-ex2",
    "Nếu bạn rảnh sáng chủ nhật, bạn nên đi sân bay một lần.": "pt-cond-052-ex1",
    "Nếu bạn rảnh sáng chủ nhật, bạn nên đi bưu điện một lần.": "pt-cond-052-ex2",
    "Có lẽ bạn nên tìm thêm vào buổi tối.": "pt-adv-052-ex1",
    "Có lẽ bạn nên gọi thêm vào buổi tối.": "pt-adv-052-ex2",
    "Sau khi tìm xong, tôi sẽ tắm rửa vào buổi tối.": "pt-seq-052-ex1",
    "Sau khi gọi xong, tôi sẽ tắm rửa vào buổi tối.": "pt-seq-052-ex2",
    "Tôi thích nấu ăn lắm.": "pt-b-56-ex1",
    "Tôi thích hát lắm.": "pt-b-56-ex2",
    "Giá cuối cùng là bao nhiêu chị?": "pt-t-58-ex1",
    "Giá cuối cùng là bao nhiêu, mình mua hai cái.": "pt-t-58-ex2",
    "Rất vui được làm việc cùng anh trong dự án này.": "pt-p-56-ex1",
    "Rất vui được làm việc cùng chị, mong hợp tác lâu dài.": "pt-p-56-ex2",
    "Phiền anh, tiệm giặt ủi có mở cửa cuối tuần không?": "pt-qu-056-ex1",
    "Phiền anh, tiệm cắt tóc có mở cửa cuối tuần không?": "pt-qu-056-ex2",
    "Thực sự, cái ghế này thoải mái hơn.": "pt-op-056-ex1",
    "Thực sự, cái áo này thoải mái hơn.": "pt-op-056-ex2",
    "Tuần trước tôi đến bãi biển để uống nước dừa nên thấy tự tin.": "pt-st-056-ex1",
    "Tuần trước tôi đến đường ven hồ để đi xe đạp nên thấy tự tin.": "pt-st-056-ex2",
    "Sáng mai mình tập thể dục ở công viên nhé?": "pt-so-056-ex1",
    "Sáng mai mình tập thể dục ở phòng tập gym nhé?": "pt-so-056-ex2",
    "Tôi sẽ đặt vé máy bay chiều nay.": "pt-wo-056-ex1",
    "Em sẽ đặt vé máy bay chiều nay.": "pt-wo-056-ex2",
    "Tôi hay thấy ngại vào sáng chủ nhật ở nhà bạn.": "pt-em-056-ex1",
    "Tôi hay thấy ngại vào sáng chủ nhật ở buổi tiệc.": "pt-em-056-ex2",
    "Em muốn mua cái ghế vì nó chắc.": "pt-sh-056-ex1",
    "Em muốn mua cái bàn vì nó chắc.": "pt-sh-056-ex2",
    "Tôi bị cảm cúm từ trưa nay nên phải đến nhà thuốc.": "pt-he-054-ex1",
    "Tôi bị cảm cúm từ trưa nay nên phải đến bệnh viện.": "pt-he-054-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở sân bay sáng mai.": "pt-ph-054-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở khách sạn sáng mai.": "pt-ph-054-ex2",
    "Thật ra thì cái bàn này an toàn hơn cái kia nhiều.": "pt-cmp-054-ex1",
    "Thật ra thì cái túi này an toàn hơn cái kia nhiều.": "pt-cmp-054-ex2",
    "Nếu anh rảnh cuối tuần này, anh nên đi ngân hàng một lần.": "pt-cond-053-ex1",
    "Nếu anh rảnh cuối tuần này, anh nên đi nhà thuốc một lần.": "pt-cond-053-ex2",
    "Có lẽ bạn nên hỏi thêm vào cuối tuần.": "pt-adv-053-ex1",
    "Có lẽ bạn nên đặt thêm vào cuối tuần.": "pt-adv-053-ex2",
    "Sau khi hỏi xong, tôi sẽ tắm rửa vào cuối tuần.": "pt-seq-053-ex1",
    "Sau khi đặt xong, tôi sẽ tắm rửa vào cuối tuần.": "pt-seq-053-ex2",
    "Tôi không biết giá vé.": "pt-b-57-ex1",
    "Tôi không biết, để hỏi người kia.": "pt-b-57-ex2",
    "Tôi trả lại hàng này, cái áo bị lỗi.": "pt-t-60-ex1",
    "Tôi trả lại hàng này được không ạ?": "pt-t-60-ex2",
    "Tôi xin phép ra về trước, hẹn gặp lại anh.": "pt-p-57-ex1",
    "Tôi xin phép ra về trước vì còn cuộc họp khác.": "pt-p-57-ex2",
    "Phiền anh, nhà ga có mở cửa tối thứ Sáu không?": "pt-qu-057-ex1",
    "Phiền anh, bến xe có mở cửa tối thứ Sáu không?": "pt-qu-057-ex2",
    "Thực sự, cái túi này gọn hơn.": "pt-op-057-ex1",
    "Thực sự, cái ví này gọn hơn.": "pt-op-057-ex2",
    "Tuần trước tôi đến ngân hàng để đổi tiền nên thấy bình tĩnh.": "pt-st-057-ex1",
    "Tuần trước tôi đến bưu điện để gửi bưu kiện nên thấy bình tĩnh.": "pt-st-057-ex2",
    "Sáng mai mình đọc sách ở thư viện nhé?": "pt-so-057-ex1",
    "Sáng mai mình đọc sách ở quán cà phê sách nhé?": "pt-so-057-ex2",
    "Tôi sẽ đặt vé máy bay tuần sau.": "pt-wo-057-ex1",
    "Em sẽ đặt vé máy bay tuần sau.": "pt-wo-057-ex2",
    "Tôi hay thấy tự tin vào buổi sáng ở nhà.": "pt-em-057-ex1",
    "Tôi hay thấy tự tin vào buổi sáng ở trường.": "pt-em-057-ex2",
    "Em muốn mua cái túi vì nó rộng.": "pt-sh-057-ex1",
    "Em muốn mua cái áo vì nó rộng.": "pt-sh-057-ex2",
    "Tôi bị cảm cúm từ chiều qua nên phải đến bệnh viện.": "pt-he-055-ex1",
    "Tôi bị cảm cúm từ chiều qua nên phải đến phòng khám.": "pt-he-055-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở khách sạn chiều nay.": "pt-ph-055-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở nhà bạn chiều nay.": "pt-ph-055-ex2",
    "Thật ra thì cái điện thoại này dễ dùng hơn cái kia nhiều.": "pt-cmp-055-ex1",
    "Thật ra thì cái ví này dễ dùng hơn cái kia nhiều.": "pt-cmp-055-ex2",
    "Nếu anh rảnh tối nay, anh nên đi siêu thị một lần.": "pt-cond-054-ex1",
    "Nếu anh rảnh tối nay, anh nên đi công viên một lần.": "pt-cond-054-ex2",
    "Có lẽ bạn nên gửi thêm vào ngày nghỉ.": "pt-adv-054-ex1",
    "Có lẽ bạn nên sửa thêm vào ngày nghỉ.": "pt-adv-054-ex2",
    "Sau khi gửi xong, tôi sẽ tắm rửa vào ngày nghỉ.": "pt-seq-054-ex1",
    "Sau khi sửa xong, tôi sẽ tắm rửa vào ngày nghỉ.": "pt-seq-054-ex2",
    "Có lẽ ngày mai mưa.": "pt-b-58-ex1",
    "Có lẽ anh ấy đến muộn.": "pt-b-58-ex2",
    "Cái này bị rách rồi.": "pt-t-61-ex1",
    "Cái này bị rò nước.": "pt-t-61-ex2",
    "Xin phép được vắng mặt buổi họp chiều nay.": "pt-p-58-ex1",
    "Xin phép được vắng mặt buổi tập huấn sáng mai.": "pt-p-58-ex2",
    "Phiền anh, bưu điện có mở cửa tuần sau không?": "pt-qu-058-ex1",
    "Phiền anh, ngân hàng có mở cửa tuần sau không?": "pt-qu-058-ex2",
    "Thực sự, cái ghế này chắc hơn.": "pt-op-058-ex1",
    "Thực sự, cái bàn này chắc hơn.": "pt-op-058-ex2",
    "Tuần trước tôi đến nhà ga để mua vé tàu nên thấy căng thẳng.": "pt-st-058-ex1",
    "Tuần trước tôi đến tiệm cắt tóc để cắt tóc nên thấy căng thẳng.": "pt-st-058-ex2",
    "Sáng mai mình mua quà ở chợ Bến Thành nhé?": "pt-so-058-ex1",
    "Sáng mai mình mua quà ở chợ đêm nhé?": "pt-so-058-ex2",
    "Tôi sẽ đặt vé máy bay trước thứ Sáu.": "pt-wo-058-ex1",
    "Em sẽ đặt vé máy bay trước thứ Sáu.": "pt-wo-058-ex2",
    "Tôi hay thấy tự tin vào buổi trưa ở trường.": "pt-em-058-ex1",
    "Tôi hay thấy tự tin vào buổi trưa ở công ty.": "pt-em-058-ex2",
    "Em muốn mua cái áo vì nó vừa.": "pt-sh-058-ex1",
    "Em muốn mua đôi giày vì nó vừa.": "pt-sh-058-ex2",
    "Tôi bị cảm cúm từ sáng hôm kia nên phải đến phòng khám.": "pt-he-056-ex1",
    "Tôi bị cảm cúm từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-056-ex2",
    "Tôi sẽ chuyển khoản qua điện thoại ở nhà bạn tối nay.": "pt-ph-056-ex1",
    "Tôi sẽ chuyển khoản qua điện thoại ở thư viện tối nay.": "pt-ph-056-ex2",
    "Thật ra thì chìa khóa này nhanh hơn cái kia nhiều.": "pt-cmp-056-ex1",
    "Thật ra thì hộ chiếu này nhanh hơn cái kia nhiều.": "pt-cmp-056-ex2",
    "Nếu anh rảnh sáng mai, anh nên đi bảo tàng một lần.": "pt-cond-055-ex1",
    "Nếu anh rảnh sáng mai, anh nên đi chợ Bến Thành một lần.": "pt-cond-055-ex2",
    "Có lẽ bạn nên thử thêm mỗi sáng.": "pt-adv-055-ex1",
    "Có lẽ bạn nên chọn thêm mỗi sáng.": "pt-adv-055-ex2",
    "Sau khi thử xong, tôi sẽ tắm rửa tối nay.": "pt-seq-055-ex1",
    "Sau khi chọn xong, tôi sẽ tắm rửa tối nay.": "pt-seq-055-ex2",
    "Tôi nghĩ là quán này ngon.": "pt-b-59-ex1",
    "Tôi nghĩ là nên đi sớm.": "pt-b-59-ex2",
    "Có bảo hành không chị?": "pt-t-62-ex1",
    "Có bảo hành bao lâu ạ?": "pt-t-62-ex2",
    "Tôi xin nghỉ phép từ thứ Hai đến thứ Tư.": "pt-p-59-ex1",
    "Tôi xin nghỉ phép từ ngày mười đến ngày mười lăm.": "pt-p-59-ex2",
    "Phiền anh, nhà thuốc có mở cửa sáng chủ nhật không?": "pt-qu-059-ex1",
    "Phiền anh, siêu thị có mở cửa sáng chủ nhật không?": "pt-qu-059-ex2",
    "Thực sự, cái áo này mới hơn.": "pt-op-059-ex1",
    "Thực sự, cái điện thoại này mới hơn.": "pt-op-059-ex2",
    "Tuần trước tôi đến tiệm giặt ủi để giặt quần áo nên thấy hào hứng.": "pt-st-059-ex1",
    "Tuần trước tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy hào hứng.": "pt-st-059-ex2",
    "Sáng mai mình đi bơi ở hồ bơi nhé?": "pt-so-059-ex1",
    "Sáng mai mình đi bơi ở bể bơi công cộng nhé?": "pt-so-059-ex2",
    "Tôi sẽ đặt vé máy bay ngày mai.": "pt-wo-059-ex1",
    "Em sẽ đặt vé máy bay ngày mai.": "pt-wo-059-ex2",
    "Tôi hay thấy tự tin vào buổi chiều ở công ty.": "pt-em-059-ex1",
    "Tôi hay thấy tự tin vào buổi chiều ở quán cà phê.": "pt-em-059-ex2",
    "Em muốn mua cái áo vì nó sạch.": "pt-sh-059-ex1",
    "Em muốn mua cái bàn vì nó sạch.": "pt-sh-059-ex2",
    "Tôi bị đau lưng từ hôm qua nên phải đến nhà thuốc.": "pt-he-057-ex1",
    "Tôi bị đau lưng từ hôm qua nên phải đến bệnh viện.": "pt-he-057-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở thư viện bây giờ.": "pt-ph-057-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở quán ăn bây giờ.": "pt-ph-057-ex2",
    "Thật ra thì cái ô này chắc hơn cái kia nhiều.": "pt-cmp-057-ex1",
    "Thật ra thì quyển sách này chắc hơn cái kia nhiều.": "pt-cmp-057-ex2",
    "Nếu anh rảnh chiều nay, anh nên đi hồ Hoàn Kiếm một lần.": "pt-cond-056-ex1",
    "Nếu anh rảnh chiều nay, anh nên đi bệnh viện một lần.": "pt-cond-056-ex2",
    "Có lẽ bạn nên mang thêm mỗi tối.": "pt-adv-056-ex1",
    "Có lẽ bạn nên gặp thêm mỗi tối.": "pt-adv-056-ex2",
    "Sau khi mang xong, tôi sẽ tắm rửa chiều mai.": "pt-seq-056-ex1",
    "Sau khi dọn xong, tôi sẽ tắm rửa chiều mai.": "pt-seq-056-ex2",
    "Tôi muốn mua một cái nón.": "pt-b-60-ex1",
    "Tôi muốn thử món này.": "pt-b-60-ex2",
    "Tôi cần mua thuốc ho.": "pt-t-63-ex1",
    "Tôi cần mua thuốc đau bụng.": "pt-t-63-ex2",
    "Tôi xin phép được hỏi thêm một câu về tiến độ.": "pt-p-60-ex1",
    "Tôi xin phép được hỏi thêm một câu nữa thôi.": "pt-p-60-ex2",
    "Phiền anh, công viên có mở cửa trưa nay không?": "pt-qu-060-ex1",
    "Phiền anh, bảo tàng có mở cửa trưa nay không?": "pt-qu-060-ex2",
    "Thực sự, cái điện thoại này tốt hơn.": "pt-op-060-ex1",
    "Thực sự, cái áo này tốt hơn.": "pt-op-060-ex2",
    "Tuần trước tôi đến phòng khám răng để khám răng nên thấy nhẹ nhõm.": "pt-st-060-ex1",
    "Tuần trước tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy nhẹ nhõm.": "pt-st-060-ex2",
    "Sáng mai mình xem kịch ở nhà hát nhé?": "pt-so-060-ex1",
    "Sáng mai mình xem kịch ở sân khấu kịch nhé?": "pt-so-060-ex2",
    "Tôi sẽ đặt vé máy bay tháng này.": "pt-wo-060-ex1",
    "Em sẽ đặt vé máy bay tháng này.": "pt-wo-060-ex2",
    "Tôi hay thấy tự tin vào buổi tối ở quán cà phê.": "pt-em-060-ex1",
    "Tôi hay thấy tự tin vào buổi tối ở công viên.": "pt-em-060-ex2",
    "Em muốn mua cái ghế vì nó êm.": "pt-sh-060-ex1",
    "Em muốn mua đôi giày vì nó êm.": "pt-sh-060-ex2",
    "Tôi bị đau lưng từ sáng nay nên phải đến bệnh viện.": "pt-he-058-ex1",
    "Tôi bị đau lưng từ sáng nay nên phải đến phòng khám.": "pt-he-058-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở quán ăn ngay bây giờ.": "pt-ph-058-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở bến xe ngay bây giờ.": "pt-ph-058-ex2",
    "Thật ra thì cái áo này mới hơn cái kia nhiều.": "pt-cmp-058-ex1",
    "Thật ra thì chai nước này mới hơn cái kia nhiều.": "pt-cmp-058-ex2",
    "Nếu anh rảnh tuần sau, anh nên đi trường đại học một lần.": "pt-cond-057-ex1",
    "Nếu anh rảnh tuần sau, anh nên đi khách sạn một lần.": "pt-cond-057-ex2",
    "Có lẽ bạn nên ăn thêm trước khi ngủ.": "pt-adv-057-ex1",
    "Có lẽ bạn nên uống thêm trước khi ngủ.": "pt-adv-057-ex2",
    "Sau khi ăn xong, tôi sẽ tắm rửa sáng chủ nhật.": "pt-seq-057-ex1",
    "Sau khi uống xong, tôi sẽ tắm rửa sáng chủ nhật.": "pt-seq-057-ex2",
    "Bạn thích cà phê không?": "pt-b-61-ex1",
    "Bạn thích đi biển không?": "pt-b-61-ex2",
    "Cho tôi xin thuốc cảm cúm.": "pt-t-64-ex1",
    "Cho tôi xin thuốc đau đầu.": "pt-t-64-ex2",
    "Xin anh xem xét đề nghị này giúp tôi.": "pt-p-61-ex1",
    "Xin chị xem xét mức phí này giúp tôi.": "pt-p-61-ex2",
    "Bạn có muốn ăn một tô phở ở quán phở hôm nay không?": "pt-qu-061-ex1",
    "Bạn có muốn ăn một tô phở ở quán phở bò hôm nay không?": "pt-qu-061-ex2",
    "Rõ ràng là, quyển sách này hay hơn.": "pt-op-061-ex1",
    "Rõ ràng là, cái điện thoại này hay hơn.": "pt-op-061-ex2",
    "Năm ngoái tôi đến quán phở để ăn một tô phở nên thấy vui.": "pt-st-061-ex1",
    "Năm ngoái tôi đến quán cà phê để uống một ly cà phê nên thấy vui.": "pt-st-061-ex2",
    "Cuối tuần này mình ăn một tô phở ở quán phở nhé?": "pt-so-061-ex1",
    "Cuối tuần này mình ăn một tô phở ở quán phở bò nhé?": "pt-so-061-ex2",
    "Tôi sẽ sắp xếp lịch làm việc sáng mai.": "pt-wo-061-ex1",
    "Em sẽ sắp xếp lịch làm việc sáng mai.": "pt-wo-061-ex2",
    "Tôi hay thấy tự tin vào cuối tuần ở công viên.": "pt-em-061-ex1",
    "Tôi hay thấy tự tin vào cuối tuần ở nhà bạn.": "pt-em-061-ex2",
    "Tôi tính mua cái áo vì nó rẻ.": "pt-sh-061-ex1",
    "Tôi tính mua cái túi vì nó rẻ.": "pt-sh-061-ex2",
    "Tôi bị đau lưng từ tối qua nên phải đến phòng khám.": "pt-he-059-ex1",
    "Tôi bị đau lưng từ tối qua nên phải đến nhà thuốc.": "pt-he-059-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở bến xe hôm nay.": "pt-ph-059-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở rạp chiếu phim hôm nay.": "pt-ph-059-ex2",
    "Thật ra thì cái bút này tốt hơn cái kia nhiều.": "pt-cmp-059-ex1",
    "Thật ra thì cái ghế này tốt hơn cái kia nhiều.": "pt-cmp-059-ex2",
    "Nếu anh rảnh ngày mai, anh nên đi nhà ga một lần.": "pt-cond-058-ex1",
    "Nếu anh rảnh ngày mai, anh nên đi bến xe một lần.": "pt-cond-058-ex2",
    "Có lẽ bạn nên mua thêm sau bữa ăn.": "pt-adv-058-ex1",
    "Có lẽ bạn nên xem thêm sau bữa ăn.": "pt-adv-058-ex2",
    "Sau khi mua xong, tôi sẽ tắm rửa cuối tuần này.": "pt-seq-058-ex1",
    "Sau khi xem xong, tôi sẽ tắm rửa cuối tuần này.": "pt-seq-058-ex2",
    "Bạn muốn uống trà không?": "pt-b-62-ex1",
    "Bạn muốn ăn thêm cơm không?": "pt-b-62-ex2",
    "Tôi uống thuốc này được không ạ?": "pt-t-66-ex1",
    "Tôi uống thuốc này được không, mình đang mang thai?": "pt-t-66-ex2",
    "Tôi xin đề xuất phương án tiết kiệm chi phí.": "pt-p-62-ex1",
    "Tôi xin đề xuất tăng thời gian thử nghiệm.": "pt-p-62-ex2",
    "Bạn có muốn ăn một tô phở ở quán phở tối nay không?": "pt-qu-062-ex1",
    "Bạn có muốn ăn một tô phở ở quán phở bò tối nay không?": "pt-qu-062-ex2",
    "Rõ ràng là, cái áo này rẻ hơn.": "pt-op-062-ex1",
    "Rõ ràng là, cái túi này rẻ hơn.": "pt-op-062-ex2",
    "Năm ngoái tôi đến quán bún chả để ăn bún chả nên thấy buồn.": "pt-st-062-ex1",
    "Năm ngoái tôi đến quán cơm tấm để ăn cơm tấm nên thấy buồn.": "pt-st-062-ex2",
    "Cuối tuần này mình uống một ly cà phê ở quán cà phê nhé?": "pt-so-062-ex1",
    "Cuối tuần này mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "pt-so-062-ex2",
    "Tôi sẽ sắp xếp lịch làm việc chiều nay.": "pt-wo-062-ex1",
    "Em sẽ sắp xếp lịch làm việc chiều nay.": "pt-wo-062-ex2",
    "Tôi hay thấy tự tin vào ngày nghỉ ở nhà bạn.": "pt-em-062-ex1",
    "Tôi hay thấy tự tin vào ngày nghỉ ở buổi tiệc.": "pt-em-062-ex2",
    "Tôi tính mua cái ô vì nó bền.": "pt-sh-062-ex1",
    "Tôi tính mua đôi giày vì nó bền.": "pt-sh-062-ex2",
    "Tôi bị đau lưng từ hôm kia nên phải đến nhà thuốc.": "pt-he-060-ex1",
    "Tôi bị đau lưng từ hôm kia nên phải đến bệnh viện.": "pt-he-060-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở rạp chiếu phim lát nữa.": "pt-ph-060-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở nhà lát nữa.": "pt-ph-060-ex2",
    "Thật ra thì cái bàn này gọn hơn cái kia nhiều.": "pt-cmp-060-ex1",
    "Thật ra thì cái túi này gọn hơn cái kia nhiều.": "pt-cmp-060-ex2",
    "Nếu anh rảnh hôm nào, anh nên đi sân bay một lần.": "pt-cond-059-ex1",
    "Nếu anh rảnh hôm nào, anh nên đi bưu điện một lần.": "pt-cond-059-ex2",
    "Có lẽ bạn nên đọc thêm sau giờ làm.": "pt-adv-059-ex1",
    "Có lẽ bạn nên viết thêm sau giờ làm.": "pt-adv-059-ex2",
    "Sau khi đọc xong, tôi sẽ tắm rửa chiều thứ Sáu.": "pt-seq-059-ex1",
    "Sau khi viết xong, tôi sẽ tắm rửa chiều thứ Sáu.": "pt-seq-059-ex2",
    "Bạn cần giúp đỡ không?": "pt-b-63-ex1",
    "Bạn cần khăn không?": "pt-b-63-ex2",
    "Có cần đi khám không bác sĩ?": "pt-t-67-ex1",
    "Có cần đi khám không, sốt đã hai ngày?": "pt-t-67-ex2",
    "So với phương án A, phương án B có ưu điểm hơn.": "pt-p-63-ex1",
    "So với kế hoạch cũ, kế hoạch mới có ưu điểm hơn.": "pt-p-63-ex2",
    "Bạn có muốn ăn một tô phở ở quán phở sáng mai không?": "pt-qu-063-ex1",
    "Bạn có muốn ăn một tô phở ở quán phở bò sáng mai không?": "pt-qu-063-ex2",
    "Rõ ràng là, cái áo này đẹp hơn.": "pt-op-063-ex1",
    "Rõ ràng là, cái túi này đẹp hơn.": "pt-op-063-ex2",
    "Năm ngoái tôi đến quán bánh mì để ăn bánh mì nên thấy mệt.": "pt-st-063-ex1",
    "Năm ngoái tôi đến quán trà đá để uống trà đá nên thấy mệt.": "pt-st-063-ex2",
    "Cuối tuần này mình ăn bún chả ở quán bún chả nhé?": "pt-so-063-ex1",
    "Cuối tuần này mình ăn bún chả ở quán bún chả Hà Nội nhé?": "pt-so-063-ex2",
    "Tôi sẽ sắp xếp lịch làm việc tuần sau.": "pt-wo-063-ex1",
    "Em sẽ sắp xếp lịch làm việc tuần sau.": "pt-wo-063-ex2",
    "Tôi hay thấy tự tin mỗi tối ở buổi tiệc.": "pt-em-063-ex1",
    "Tôi hay thấy tự tin mỗi tối ở cuộc họp.": "pt-em-063-ex2",
    "Tôi tính mua cái điện thoại vì nó mới.": "pt-sh-063-ex1",
    "Tôi tính mua đôi giày vì nó mới.": "pt-sh-063-ex2",
    "Tôi bị đau lưng từ tuần trước nên phải đến bệnh viện.": "pt-he-061-ex1",
    "Tôi bị đau lưng từ tuần trước nên phải đến phòng khám.": "pt-he-061-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở nhà sáng mai.": "pt-ph-061-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở văn phòng sáng mai.": "pt-ph-061-ex2",
    "Tôi tin là cái điện thoại này rẻ hơn cái kia nhiều.": "pt-cmp-061-ex1",
    "Tôi tin là cái ví này rẻ hơn cái kia nhiều.": "pt-cmp-061-ex2",
    "Nếu anh rảnh sáng chủ nhật, anh nên đi ngân hàng một lần.": "pt-cond-060-ex1",
    "Nếu anh rảnh sáng chủ nhật, anh nên đi nhà thuốc một lần.": "pt-cond-060-ex2",
    "Có lẽ bạn nên tìm thêm lúc rảnh rỗi.": "pt-adv-060-ex1",
    "Có lẽ bạn nên gọi thêm lúc rảnh rỗi.": "pt-adv-060-ex2",
    "Sau khi tìm xong, tôi sẽ tắm rửa tối thứ Bảy.": "pt-seq-060-ex1",
    "Sau khi gọi xong, tôi sẽ tắm rửa tối thứ Bảy.": "pt-seq-060-ex2",
    "Cái đó cay không?": "pt-b-64-ex1",
    "Cái đó đắt không?": "pt-b-64-ex2",
    "Tôi muốn đặt lịch khám ngày mai.": "pt-t-68-ex1",
    "Tôi muốn đặt lịch khám vào buổi sáng.": "pt-t-68-ex2",
    "Chi phí dự kiến là ba mươi triệu đồng.": "pt-p-64-ex1",
    "Chi phí dự kiến là năm trăm nghìn một người.": "pt-p-64-ex2",
    "Bạn có muốn ăn một tô phở ở quán phở cuối tuần không?": "pt-qu-064-ex1",
    "Bạn có muốn ăn một tô phở ở quán phở bò cuối tuần không?": "pt-qu-064-ex2",
    "Rõ ràng là, cái túi này tiện hơn.": "pt-op-064-ex1",
    "Rõ ràng là, cái điện thoại này tiện hơn.": "pt-op-064-ex2",
    "Năm ngoái tôi đến quán sinh tố để uống sinh tố xoài nên thấy lo.": "pt-st-064-ex1",
    "Năm ngoái tôi đến nhà hàng để ăn tối nên thấy lo.": "pt-st-064-ex2",
    "Cuối tuần này mình ăn cơm tấm ở quán cơm tấm nhé?": "pt-so-064-ex1",
    "Cuối tuần này mình ăn cơm tấm ở quán cơm tấm Sài Gòn nhé?": "pt-so-064-ex2",
    "Tôi sẽ sắp xếp lịch làm việc trước thứ Sáu.": "pt-wo-064-ex1",
    "Em sẽ sắp xếp lịch làm việc trước thứ Sáu.": "pt-wo-064-ex2",
    "Tôi hay thấy tự tin vào sáng chủ nhật ở cuộc họp.": "pt-em-064-ex1",
    "Tôi hay thấy tự tin vào sáng chủ nhật ở sân bay.": "pt-em-064-ex2",
    "Tôi tính mua cái áo vì nó đẹp.": "pt-sh-064-ex1",
    "Tôi tính mua cái túi vì nó đẹp.": "pt-sh-064-ex2",
    "Tôi bị đau lưng từ trưa nay nên phải đến phòng khám.": "pt-he-062-ex1",
    "Tôi bị đau lưng từ trưa nay nên phải đến nhà thuốc.": "pt-he-062-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở văn phòng chiều nay.": "pt-ph-062-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở quán cà phê chiều nay.": "pt-ph-062-ex2",
    "Tôi tin là chìa khóa này đẹp hơn cái kia nhiều.": "pt-cmp-062-ex1",
    "Tôi tin là hộ chiếu này đẹp hơn cái kia nhiều.": "pt-cmp-062-ex2",
    "Nếu chị rảnh cuối tuần này, chị nên đi siêu thị một lần.": "pt-cond-061-ex1",
    "Nếu chị rảnh cuối tuần này, chị nên đi công viên một lần.": "pt-cond-061-ex2",
    "Theo tôi thì bạn nên hỏi thêm vào buổi sáng.": "pt-adv-061-ex1",
    "Theo tôi thì bạn nên đặt thêm vào buổi sáng.": "pt-adv-061-ex2",
    "Sau khi hỏi xong, tôi sẽ đọc sách vào buổi sáng.": "pt-seq-061-ex1",
    "Sau khi đặt xong, tôi sẽ đọc sách vào buổi sáng.": "pt-seq-061-ex2",
    "Màu này đẹp quá, mua đi!": "pt-b-65-ex1",
    "Màu này đẹp quá, mình thích màu xanh.": "pt-b-65-ex2",
    "Giờ làm việc của nhà thuốc là gì?": "pt-t-69-ex1",
    "Giờ làm việc của ngân hàng là gì?": "pt-t-69-ex2",
    "Thời hạn hoàn thành là cuối tháng này.": "pt-p-65-ex1",
    "Thời hạn hoàn thành là trước tết.": "pt-p-65-ex2",
    "Bạn có muốn uống một ly cà phê ở quán cà phê hôm nay không?": "pt-qu-065-ex1",
    "Bạn có muốn uống một ly cà phê ở quán cà phê sân vườn hôm nay không?": "pt-qu-065-ex2",
    "Rõ ràng là, cái điện thoại này nhanh hơn.": "pt-op-065-ex1",
    "Rõ ràng là, cái máy tính này nhanh hơn.": "pt-op-065-ex2",
    "Năm ngoái tôi đến rạp chiếu phim để xem phim mới nên thấy hồi hộp.": "pt-st-065-ex1",
    "Năm ngoái tôi đến bờ hồ để đi dạo nên thấy hồi hộp.": "pt-st-065-ex2",
    "Cuối tuần này mình ăn bánh mì ở quán bánh mì nhé?": "pt-so-065-ex1",
    "Cuối tuần này mình ăn bánh mì ở xe bánh mì nhé?": "pt-so-065-ex2",
    "Tôi sẽ sắp xếp lịch làm việc ngày mai.": "pt-wo-065-ex1",
    "Em sẽ sắp xếp lịch làm việc ngày mai.": "pt-wo-065-ex2",
    "Tôi hay thấy bình tĩnh vào buổi sáng ở công ty.": "pt-em-065-ex1",
    "Tôi hay thấy bình tĩnh vào buổi sáng ở quán cà phê.": "pt-em-065-ex2",
    "Tôi tính mua cái túi vì nó nhẹ.": "pt-sh-065-ex1",
    "Tôi tính mua đôi giày vì nó nhẹ.": "pt-sh-065-ex2",
    "Tôi bị đau lưng từ chiều qua nên phải đến nhà thuốc.": "pt-he-063-ex1",
    "Tôi bị đau lưng từ chiều qua nên phải đến bệnh viện.": "pt-he-063-ex2",
    "Tôi sẽ nghe nhạc trên điện thoại ở quán cà phê tối nay.": "pt-ph-063-ex1",
    "Tôi sẽ nghe nhạc trên điện thoại ở trường tối nay.": "pt-ph-063-ex2",
    "Tôi tin là cái ô này bền hơn cái kia nhiều.": "pt-cmp-063-ex1",
    "Tôi tin là quyển sách này bền hơn cái kia nhiều.": "pt-cmp-063-ex2",
    "Nếu chị rảnh tối nay, chị nên đi bảo tàng một lần.": "pt-cond-062-ex1",
    "Nếu chị rảnh tối nay, chị nên đi chợ Bến Thành một lần.": "pt-cond-062-ex2",
    "Theo tôi thì bạn nên gửi thêm vào buổi trưa.": "pt-adv-062-ex1",
    "Theo tôi thì bạn nên sửa thêm vào buổi trưa.": "pt-adv-062-ex2",
    "Sau khi gửi xong, tôi sẽ đọc sách vào buổi trưa.": "pt-seq-062-ex1",
    "Sau khi sửa xong, tôi sẽ đọc sách vào buổi trưa.": "pt-seq-062-ex2",
    "Tôi thích màu đỏ.": "pt-b-66-ex1",
    "Tôi thích màu xanh lá.": "pt-b-66-ex2",
    "Điện thoại của tôi hỏng rồi, không gọi được.": "pt-t-70-ex1",
    "Điện thoại của tôi hỏng rồi, chỗ này sửa được không?": "pt-t-70-ex2",
    "Xin anh thanh toán trong vòng bảy ngày.": "pt-p-66-ex1",
    "Xin chị thanh toán trong vòng ba mươi ngày.": "pt-p-66-ex2",
    "Bạn có muốn uống một ly cà phê ở quán cà phê tối nay không?": "pt-qu-066-ex1",
    "Bạn có muốn uống một ly cà phê ở quán cà phê sân vườn tối nay không?": "pt-qu-066-ex2",
    "Rõ ràng là, quyển sách này dễ hơn.": "pt-op-066-ex1",
    "Rõ ràng là, cái điện thoại này dễ hơn.": "pt-op-066-ex2",
    "Năm ngoái tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy thoải mái.": "pt-st-066-ex1",
    "Năm ngoái tôi đến phố đi bộ để chụp ảnh nên thấy thoải mái.": "pt-st-066-ex2",
    "Cuối tuần này mình uống trà đá ở quán trà đá nhé?": "pt-so-066-ex1",
    "Cuối tuần này mình uống trà đá ở quán nước vỉa hè nhé?": "pt-so-066-ex2",
    "Tôi sẽ sắp xếp lịch làm việc tháng này.": "pt-wo-066-ex1",
    "Em sẽ sắp xếp lịch làm việc tháng này.": "pt-wo-066-ex2",
    "Tôi hay thấy bình tĩnh vào buổi trưa ở quán cà phê.": "pt-em-066-ex1",
    "Tôi hay thấy bình tĩnh vào buổi trưa ở công viên.": "pt-em-066-ex2",
    "Tôi tính mua cái túi vì nó tiện.": "pt-sh-066-ex1",
    "Tôi tính mua cái ví vì nó tiện.": "pt-sh-066-ex2",
    "Tôi cần khai báo hàng hóa chịu thuế.": "sv-security-22",
    "Tôi có mang đồ gốm làm quà.": "sv-security-23",
    "Tôi mang theo thực phẩm khô đóng gói.": "sv-security-24",
    "Tôi có mang theo trái cây tươi.": "sv-security-25",
    "Có cấm mang thịt vào nước không?": "sv-security-26",
    "Tôi cần bỏ hành lý vào khay riêng.": "sv-security-27",
    "Máy soi báo có vật lạ trong túi.": "sv-security-28",
    "Tôi quên đồng hồ trong túi áo.": "sv-security-29",
    "Túi này có đồ vật gì phải khai báo không?": "sv-security-30",
    "Tôi cần kiểm tra lại hành lý sau khi qua cổng.": "sv-security-31",
    "Có ai nói được tiếng Anh ở đây không?": "sv-security-32",
    "Tôi không hiểu yêu cầu của nhân viên.": "sv-security-33",
    "Bạn có thể nhắc lại chậm hơn không?": "sv-security-34",
    "Tôi cần được hỗ trợ vì có trẻ nhỏ.": "sv-security-35",
    "Có lối ưu tiên cho người đi cùng người già không?": "sv-security-36",
    "Tôi đi cùng người khuyết tật cần hỗ trợ.": "sv-security-37",
    "Xe lăn có qua được cổng an ninh không?": "sv-security-38",
    "Tôi cần nhân viên đẩy xe lăn giúp.": "sv-security-39",
    "Cửa lên máy bay số mấy?": "sv-security-40",
    "Cổng lên máy bay thay đổi chưa?": "sv-security-41",
    "Lên máy bay lúc mấy giờ?": "sv-security-42",
    "Tôi lỡ giờ lên máy bay rồi.": "sv-security-43",
    "Tôi có thể đi chuyến sau không?": "sv-security-44",
    "Hành lý của tôi có bị mở ra kiểm tra không?": "sv-security-45",
    "Tôi cần đền bù cho hành lý bị hỏng.": "sv-security-46",
    "Hành lý của tôi không thấy ở băng chuyền.": "sv-security-47",
    "Tôi muốn báo mất hành lý ký gửi.": "sv-security-48",
    "Đơn báo mất hành lý điền ở đâu?": "sv-security-49",
    "Tôi cần giấy xác nhận để gửi bảo hiểm.": "sv-security-50",
    "Tôi mang theo đồ dùng cá nhân có giá trị.": "sv-security-51",
    "Tôi có cần mở khóa va li không?": "sv-security-52",
    "Mật khẩu va li của tôi quên mất.": "sv-security-53",
    "Có khu vực gửi đồ trước khi vào không?": "sv-security-54",
    "Tôi phải qua máy soi lại phải không?": "sv-security-55",
    "Máy dò kim loại kêu lên ở túi tôi.": "sv-security-56",
    "Tôi cần bỏ dây lưng ra không?": "sv-security-57",
    "Tôi cần đứng chờ ở khu vực nào?": "sv-security-58",
    "Nhân viên yêu cầu tôi mở túi.": "sv-security-59",
    "Tôi có đồ dùng y tế cần thiết trong túi.": "sv-security-60",
    "Có được mang kéo nhỏ cho em bé không?": "sv-security-61",
    "Tôi cần kiểm tra lại vé và giấy tờ.": "sv-security-62",
    "Tôi có thai nên không qua máy soi được.": "sv-security-63",
    "Có nhân viên nữ để kiểm tra không?": "sv-security-64",
    "Tôi cần giữ bí mật thiết bị của mình.": "sv-security-65",
    "Có chỗ bỏ rác đồ ăn trước khu an ninh không?": "sv-security-66",
    "Tôi muốn trình báo có đồ bị mất cắp trong túi.": "sv-security-67",
    "Tôi cần gọi cảnh sát sân bay.": "sv-security-68",
    "Văn phòng an ninh sân bay ở đâu?": "sv-security-69",
    "Tôi muốn gặp quản lý ca làm việc.": "sv-security-70",
    "Tôi cần giấy tờ tạm thời để lên máy bay.": "sv-security-71",
    "Vé máy bay của tôi có vấn đề.": "sv-security-72",
    "Tôi cần xác nhận lại tên trên vé.": "sv-security-73",
    "Tôi muốn đổi giờ bay sang ngày mai.": "sv-security-74",
    "Hành lý ký gửi quá cân phải trả thêm phí.": "sv-security-75",
    "Tôi muốn mua thêm hành lý ký gửi.": "sv-security-76",
    "Có cổng riêng cho hành khách ưu tiên không?": "sv-security-77",
    "Tôi cần đến cổng trước giờ đóng cửa bao lâu?": "sv-security-78",
    "Cảm ơn anh đã kiểm tra giúp tôi.": "sv-security-79",
    "Tôi đã qua cửa an ninh rồi.": "sv-security-80",
    "Bạn làm nghề gì vậy?": "sv-friends-06",
    "Tôi đang đi du lịch vài tuần.": "sv-friends-07",
    "Tôi đang học tiếng Việt.": "sv-friends-08",
    "Tiếng Việt của bạn nói hay quá.": "sv-friends-09",
    "Bạn nói tiếng Anh tốt không?": "sv-friends-10",
    "Tôi nói tiếng Việt còn kém.": "sv-friends-11",
    "Bạn có thể nói chậm hơn không?": "sv-friends-12",
    "Bạn có thích cà phê Việt Nam không?": "sv-friends-13",
    "Món ăn yêu thích của bạn là gì?": "sv-friends-14",
    "Bạn hay đi chơi ở đâu?": "sv-friends-15",
    "Cuối tuần bạn thường làm gì?": "sv-friends-16",
    "Mình kết bạn nhé.": "sv-friends-17",
    "Bạn có dùng ứng dụng này không?": "sv-friends-18",
    "Mình trao đổi số điện thoại nhé.": "sv-friends-19",
    "Kết bạn trên mạng xã hội nhé.": "sv-friends-20",
    "Tôi có thể mời bạn đi cà phê không?": "sv-friends-21",
    "Bạn rảnh vào chiều mai không?": "sv-friends-22",
    "Mình gặp nhau ở quán quen nhé.": "sv-friends-23",
    "Hôm nay bạn trông vui quá.": "sv-friends-24",
    "Có chuyện gì vui kể mình nghe với.": "sv-friends-25",
    "Bạn đang buồn chuyện gì à?": "sv-friends-26",
    "Cần tôi giúp gì không?": "sv-friends-27",
    "Cứ nói với tôi nếu cần gì nhé.": "sv-friends-28",
    "Cảm ơn bạn đã tin tưởng tôi.": "sv-friends-29",
    "Bạn thật tốt bụng.": "sv-friends-30",
    "Mình rất vui được quen bạn.": "sv-friends-31",
    "Hôm nay gặp được bạn thật vui.": "sv-friends-32",
    "Cảm ơn bạn đã đưa tôi về.": "sv-friends-33",
    "Hẹn gặp lại cuối tuần nhé.": "sv-friends-34",
    "Nhớ nhắn tin cho mình nhé.": "sv-friends-35",
    "Mình sẽ báo bạn khi tới nơi.": "sv-friends-36",
    "Cẩn thận trên đường về nhé.": "sv-friends-37",
    "Chúc bạn buổi tối vui vẻ.": "sv-friends-38",
    "Bạn hay ăn ở quán nào ngon?": "sv-friends-39",
    "Mình thử món này ở quán bên kia nhé.": "sv-friends-40",
    "Quán này đông quá, chờ chút nhé.": "sv-friends-41",
    "Bạn uống gì để mình gọi luôn.": "sv-friends-42",
    "Món này ngon lắm, bạn thử đi.": "sv-friends-43",
    "Bạn có ăn cay được không?": "sv-friends-44",
    "Tôi ăn cay được một chút.": "sv-friends-45",
    "Tôi ăn chay được hai năm rồi.": "sv-friends-46",
    "Cho tôi thử một miếng nhé.": "sv-friends-47",
    "Bạn nấu ăn khéo quá.": "sv-friends-48",
    "Mình học nấu món này từ bạn nhé.": "sv-friends-49",
    "Bạn có nghe bài hát mới này chưa?": "sv-friends-50",
    "Bạn xem bộ phim đó chưa?": "sv-friends-51",
    "Mình rủ bạn đi xem phim nhé.": "sv-friends-52",
    "Bạn có thích thể thao không?": "sv-friends-53",
    "Mình cùng chạy bộ sáng mai nhé.": "sv-friends-54",
    "Bạn biết chỗ nào chơi cầu lông không?": "sv-friends-55",
    "Cuối tuần mình đi chơi xa nhé.": "sv-friends-56",
    "Bạn có biết lái xe máy không?": "sv-friends-57",
    "Cho mình đi cùng với nhé.": "sv-friends-58",
    "Mình đi chung xe được không?": "sv-friends-59",
    "Cảm ơn bạn đã chờ mình.": "sv-friends-60",
    "Xin lỗi mình đến muộn chút.": "sv-friends-61",
    "Mình mời bạn bữa cơm nhé.": "sv-friends-62",
    "Để mình trả tiền lần này.": "sv-friends-63",
    "Mình chia tiền nhé.": "sv-friends-64",
    "Lần sau bạn trả nhé.": "sv-friends-65",
    "Mình cảm ơn bạn đã giúp đỡ.": "sv-friends-66",
    "Có gì cứ nhắn mình nhé.": "sv-friends-67",
    "Hôm nào rảnh mình đi uống nước nhé.": "sv-friends-68",
    "Bạn ở khu nào vậy?": "sv-friends-69",
    "Mình ở gần chợ đêm.": "sv-friends-70",
    "Có dịp ghé nhà mình chơi nhé.": "sv-friends-71",
    "Nhà bạn có đông người không?": "sv-friends-72",
    "Bạn có anh chị em không?": "sv-friends-73",
    "Mình có một em gái nhỏ.": "sv-friends-74",
    "Bạn nuôi thú cưng không?": "sv-friends-75",
    "Mình thích mèo lắm.": "sv-friends-76",
    "Bạn giới thiệu cho mình vài người bạn nhé.": "sv-friends-77",
    "Mình cùng nhau học tiếng Việt nhé.": "sv-friends-78",
    "Bạn dạy mình vài câu tiếng Việt nhé.": "sv-friends-79",
    "Mình dạy bạn vài câu tiếng Hàn nhé.": "sv-friends-80",
    "Tôi muốn bổ sung một ý trong cuộc họp.": "sv-work-06",
    "Tôi sẽ gửi biên bản họp sau.": "sv-work-07",
    "Ai phụ trách phần này ạ?": "sv-work-08",
    "Tôi cần thêm thông tin về dự án.": "sv-work-09",
    "Thời hạn hoàn thành là khi nào?": "sv-work-10",
    "Tiến độ công việc đang thế nào?": "sv-work-11",
    "Tôi đã hoàn thành phần của mình.": "sv-work-12",
    "Tôi cần thêm hai ngày để hoàn thiện.": "sv-work-13",
    "Có vấn đề gì phát sinh không?": "sv-work-14",
    "Tôi muốn báo cáo một sự cố kỹ thuật.": "sv-work-15",
    "Hệ thống bị lỗi từ sáng nay.": "sv-work-16",
    "Tôi không đăng nhập được vào hệ thống.": "sv-work-17",
    "Tôi cần cấp lại quyền truy cập.": "sv-work-18",
    "Tài khoản của tôi bị khóa.": "sv-work-19",
    "Tôi đã gửi email cho anh ấy rồi.": "sv-work-20",
    "Xin vui lòng kiểm tra email giúp tôi.": "sv-work-21",
    "Tôi chưa nhận được phản hồi.": "sv-work-22",
    "Tôi sẽ gọi lại sau ba mươi phút.": "sv-work-23",
    "Có thể gửi cho tôi qua email không?": "sv-work-24",
    "Tôi cần bản in của tài liệu này.": "sv-work-25",
    "Có bao nhiêu bản cần ký?": "sv-work-26",
    "Tôi ký vào chỗ nào?": "sv-work-27",
    "Tôi cần đóng dấu ở đây không?": "sv-work-28",
    "Tôi muốn xin ý kiến cấp trên.": "sv-work-29",
    "Có thể họp nhanh mười phút không?": "sv-work-30",
    "Tôi đang cần gấp câu trả lời.": "sv-work-31",
    "Tôi sẽ trả lời anh trước cuối ngày.": "sv-work-32",
    "Thứ Sáu tôi làm việc tại nhà.": "sv-work-33",
    "Tôi có thể làm bù vào cuối tuần.": "sv-work-34",
    "Tôi xin nghỉ phép hai ngày.": "sv-work-35",
    "Đơn xin nghỉ phép nộp ở đâu?": "sv-work-36",
    "Tôi cần nghỉ vì việc gia đình.": "sv-work-37",
    "Tôi bị ốm nên xin nghỉ hôm nay.": "sv-work-38",
    "Tôi đã bàn giao công việc cho đồng nghiệp.": "sv-work-39",
    "Ai sẽ thay tôi trong thời gian nghỉ?": "sv-work-40",
    "Tôi muốn đăng ký tăng ca tối nay.": "sv-work-41",
    "Có phụ cấp tăng ca không?": "sv-work-42",
    "Tôi cần xác nhận lịch làm việc tuần sau.": "sv-work-43",
    "Lịch làm việc thay đổi chưa?": "sv-work-44",
    "Tôi muốn đổi ca làm.": "sv-work-45",
    "Tôi cần chuẩn bị báo cáo cuối tháng.": "sv-work-46",
    "Báo cáo gồm những mục nào?": "sv-work-47",
    "Tôi cần số liệu doanh thu tháng này.": "sv-work-48",
    "Tôi muốn trình bày kế hoạch mới.": "sv-work-49",
    "Kế hoạch này có khả thi không?": "sv-work-50",
    "Chi phí dự kiến bao nhiêu?": "sv-work-51",
    "Tôi cần đề xuất ngân sách.": "sv-work-52",
    "Tôi muốn xin phê duyệt khoản chi này.": "sv-work-53",
    "Ai ký duyệt khoản này?": "sv-work-54",
    "Tôi cần hóa đơn để quyết toán.": "sv-work-55",
    "Tôi muốn gửi yêu cầu hoàn tiền.": "sv-work-56",
    "Khi nào lương tháng này được trả?": "sv-work-57",
    "Bảng lương có thêm khoản phụ cấp không?": "sv-work-58",
    "Tôi muốn cập nhật thông tin tài khoản lương.": "sv-work-59",
    "Tôi cần giấy xác nhận đang làm việc.": "sv-work-60",
    "Tôi muốn xin giấy giới thiệu công tác.": "sv-work-61",
    "Tôi cần bản sao hợp đồng lao động.": "sv-work-62",
    "Hợp đồng có điều khoản nào cần lưu ý không?": "sv-work-63",
    "Tôi muốn thương lượng lại mức lương.": "sv-work-64",
    "Tôi muốn ứng tuyển vị trí này.": "sv-work-65",
    "Tôi cần gửi CV và thư xin việc.": "sv-work-66",
    "Phỏng vấn diễn ra vào giờ nào?": "sv-work-67",
    "Cuộc phỏng vấn kéo dài bao lâu?": "sv-work-68",
    "Tôi cần chuẩn bị gì cho buổi phỏng vấn?": "sv-work-69",
    "Công ty có hỗ trợ đi lại không?": "sv-work-70",
    "Có bảo hiểm y tế cho nhân viên không?": "sv-work-71",
    "Tôi muốn hỏi về chế độ nghỉ phép năm.": "sv-work-72",
    "Có cơ hội thăng tiến không?": "sv-work-73",
    "Tôi muốn đăng ký khóa đào tạo nội bộ.": "sv-work-74",
    "Buổi đào tạo diễn ra ở phòng nào?": "sv-work-75",
    "Tôi cần tài liệu của buổi họp hôm qua.": "sv-work-76",
    "Tôi muốn gửi lời cảm ơn đến đồng nghiệp.": "sv-work-77",
    "Cảm ơn anh đã phối hợp nhịp nhàng.": "sv-work-78",
    "Tôi sẽ báo cáo lại sau cuộc họp.": "sv-work-79",
    "Tôi muốn gửi lời mời họp qua email.": "sv-work-80",
    "Trường có xe đưa đón học sinh không?": "sv-school-06",
    "Có lớp bán trú cho học sinh không?": "sv-school-07",
    "Học sinh ăn trưa tại trường thế nào?": "sv-school-08",
    "Tôi cần xin giấy xác nhận đang học.": "sv-school-09",
    "Phòng giáo vụ ở tầng mấy ạ?": "sv-school-10",
    "Tôi muốn gặp giáo viên chủ nhiệm.": "sv-school-11",
    "Khi nào có họp phụ huynh?": "sv-school-12",
    "Con tôi học yếu môn toán.": "sv-school-13",
    "Có lớp phụ đạo cho học sinh yếu không?": "sv-school-14",
    "Tôi muốn đăng ký lớp học thêm tiếng Anh.": "sv-school-15",
    "Lịch học tuần này thế nào?": "sv-school-16",
    "Thời khóa biểu có thay đổi không?": "sv-school-17",
    "Hôm nay lớp học đến mấy giờ?": "sv-school-18",
    "Thứ Bảy có tiết học không?": "sv-school-19",
    "Học sinh phải mặc đồng phục không?": "sv-school-20",
    "Tôi cần mua sách giáo khoa cho con.": "sv-school-21",
    "Sách bài tập có kèm không?": "sv-school-22",
    "Có cửa hàng bán đồng phục trong trường không?": "sv-school-23",
    "Tôi muốn xin giấy phép cho con nghỉ học.": "sv-school-24",
    "Con tôi bị ốm nên nghỉ hôm nay.": "sv-school-25",
    "Tôi cần báo với cô giáo con vắng mặt.": "sv-school-26",
    "Bé nhà tôi bị sốt nên nghỉ hai ngày.": "sv-school-27",
    "Kết quả học tập của con thế nào?": "sv-school-28",
    "Cô có nhận xét gì về cháu không?": "sv-school-29",
    "Cháu có tiến bộ không ạ?": "sv-school-30",
    "Tôi muốn đăng ký hoạt động ngoại khóa.": "sv-school-31",
    "Có câu lạc bộ tiếng Anh sau giờ học không?": "sv-school-32",
    "Trường có thư viện mở cho học sinh không?": "sv-school-33",
    "Con tôi cần mượn sách thư viện.": "sv-school-34",
    "Tôi muốn đặt lịch gặp cô tâm lý học đường.": "sv-school-35",
    "Bé nhà tôi hay lo lắng khi đến lớp.": "sv-school-36",
    "Cháu bị bạn trêu trên lớp.": "sv-school-37",
    "Tôi muốn trao đổi riêng với cô giáo.": "sv-school-38",
    "Tôi cần kiểm tra điểm thi của con.": "sv-school-39",
    "Bảng điểm có trên ứng dụng trường không?": "sv-school-40",
    "Tôi không vào được cổng thông tin nhà trường.": "sv-school-41",
    "Tôi quên mật khẩu ứng dụng trường.": "sv-school-42",
    "Có lớp học vẽ cho trẻ không?": "sv-school-43",
    "Tôi muốn đăng ký học bơi chiều nay.": "sv-school-44",
    "Có xe buýt tuyến nào tới trường không?": "sv-school-45",
    "Tôi cần biển số xe đưa đón của trường.": "sv-school-46",
    "Xe đưa đón đến đón con lúc mấy giờ?": "sv-school-47",
    "Hôm nay con tôi sẽ về muộn.": "sv-school-48",
    "Tôi muốn gửi thư cho cô giáo chủ nhiệm.": "sv-school-49",
    "Tôi cần xác nhận lịch thi học kỳ.": "sv-school-50",
    "Kỳ thi bắt đầu từ tuần sau phải không?": "sv-school-51",
    "Học sinh cần chuẩn bị gì trước kỳ thi?": "sv-school-52",
    "Tôi muốn biết quy định về nghỉ học.": "sv-school-53",
    "Tôi cần làm thủ tục chuyển trường.": "sv-school-54",
    "Giấy tờ chuyển trường gồm những gì?": "sv-school-55",
    "Khi nào có lễ khai giảng?": "sv-school-56",
    "Trường có tổ chức khai giảng sáng mai không?": "sv-school-57",
    "Tôi muốn tham dự lễ tổng kết.": "sv-school-58",
    "Tôi cần chuẩn bị quà cho cô giáo.": "sv-school-59",
    "Ngày nhà giáo nhà trường tổ chức thế nào?": "sv-school-60",
    "Tôi cần thanh toán học phí ở đâu?": "sv-school-61",
    "Có thể trả học phí qua ngân hàng không?": "sv-school-62",
    "Tôi cần hóa đơn học phí cho công ty.": "sv-school-63",
    "Tôi muốn xin giảm học phí cho con.": "sv-school-64",
    "Gia đình tôi có hai con đang học.": "sv-school-65",
    "Có ưu đãi cho con thứ hai không?": "sv-school-66",
    "Tôi muốn đăng ký bữa trưa bán trú cho con.": "sv-school-67",
    "Thực đơn tuần này có gì ạ?": "sv-school-68",
    "Con tôi bị dị ứng với hải sản.": "sv-school-69",
    "Tôi cần nhà trường lưu ý về bệnh của bé.": "sv-school-70",
    "Bé cần uống thuốc vào giữa buổi.": "sv-school-71",
    "Tôi muốn xin số điện thoại của giáo viên lớp.": "sv-school-72",
    "Tôi muốn tham gia nhóm phụ huynh trên mạng.": "sv-school-73",
    "Hôm nay trường có phát thông báo gì không?": "sv-school-74",
    "Con tôi đi học bị quên cặp sách.": "sv-school-75",
    "Có phòng thất lạc đồ trong trường không?": "sv-school-76",
    "Cảm ơn cô đã chăm sóc các cháu tận tình.": "sv-school-77",
    "Chúc thầy cô nhiều sức khỏe ạ.": "sv-school-78",
    "Có lớp năng khiếu vẽ cuối tuần không?": "sv-school-79",
    "Tôi muốn xem sổ liên lạc của con.": "sv-school-80",
    "Độ ẩm hôm nay cao không?": "sv-weather-06",
    "Có bão đang tới gần không?": "sv-weather-07",
    "Nghe nói cuối tuần có gió mùa về.": "sv-weather-08",
    "Trời sắp mưa rồi, mình về thôi.": "sv-weather-09",
    "Mây đen kéo về phía chân trời kìa.": "sv-weather-10",
    "Sấm chớp ghê quá.": "sv-weather-11",
    "Trời mưa tầm tã suốt cả buổi chiều.": "sv-weather-12",
    "Mưa nhỏ thôi, không cần ô đâu.": "sv-weather-13",
    "Tôi bị ướt hết vì mưa bất chợt.": "sv-weather-14",
    "Trời tạnh mưa rồi, mình đi được rồi.": "sv-weather-15",
    "Có chỗ nào trú mưa gần đây không?": "sv-weather-16",
    "Trời nắng gắt quá, nhớ đội mũ nhé.": "sv-weather-17",
    "Hôm nay nắng đẹp, mình đi biển nhé.": "sv-weather-18",
    "Nắng chiều dịu hẳn rồi.": "sv-weather-19",
    "Trời đang chuyển lạnh nhanh quá.": "sv-weather-20",
    "Buổi sáng se lạnh, mặc thêm áo nhé.": "sv-weather-21",
    "Trời lạnh quá, tôi muốn uống cà phê nóng.": "sv-weather-22",
    "Miền Bắc mùa đông rét lắm phải không?": "sv-weather-23",
    "Trời ẩm làm quần áo khó khô.": "sv-weather-24",
    "Gó thổi mạnh quá, không đi bộ được.": "sv-weather-25",
    "Đêm qua gió to, cây đổ cả cành.": "sv-weather-26",
    "Có cảnh báo lũ trên đài không?": "sv-weather-27",
    "Mưa lớn nên đường ngập rồi.": "sv-weather-28",
    "Đoạn đường này hay ngập vào mùa mưa.": "sv-weather-29",
    "Đi qua chỗ ngập nhớ đi chậm thôi.": "sv-weather-30",
    "Trời có sương mù, tầm nhìn kém.": "sv-weather-31",
    "Có mù dày đặc trên đèo chiều nay.": "sv-weather-32",
    "Nắng chiều đẹp quá, chụp ảnh nhé.": "sv-weather-33",
    "Hoàng hôn hôm nay đỏ rực cả trời.": "sv-weather-34",
    "Trời sao đêm nay đẹp quá.": "sv-weather-35",
    "Mùa mưa ở miền Nam kéo dài mấy tháng?": "sv-weather-36",
    "Mùa khô ở đây hanh lắm.": "sv-weather-37",
    "Hôm nay trời dễ chịu, đi dạo nhé.": "sv-weather-38",
    "Trời ngột ngạt quá, sắp có giông.": "sv-weather-39",
    "Có cầu vồng kìa, đẹp quá!": "sv-weather-40",
    "Hiếm khi Hà Nội có tuyết rơi.": "sv-weather-41",
    "Sa Pa tháng này có lạnh không?": "sv-weather-42",
    "Nên mặc gì khi đi Đà Lạt?": "sv-weather-43",
    "Trời hôm nay nhiệt độ hạ đột ngột.": "sv-weather-44",
    "Tôi cần mua áo mưa vì trời mưa.": "sv-weather-45",
    "Có ô cho thuê ở đây không?": "sv-weather-46",
    "Đừng quên mang ô theo nhé.": "sv-weather-47",
    "Tôi bị cảm vì đi mưa về.": "sv-weather-48",
    "Trời lạnh nên tôi ngủ ngon hơn.": "sv-weather-49",
    "Thời tiết thất thường quá, dễ bị cảm.": "sv-weather-50",
    "Mùa hè năm nay nóng kỷ lục.": "sv-weather-51",
    "Nhiệt độ lên tới ba mươi tám độ.": "sv-weather-52",
    "Ngoài trời nắng chói chang.": "sv-weather-53",
    "Có gió biển mát rượi buổi chiều.": "sv-weather-54",
    "Trời hanh khô làm da nẻ.": "sv-weather-55",
    "Mùa thu Hà Nội đẹp nhất năm.": "sv-weather-56",
    "Trời mưa phùn làm đường trơn.": "sv-weather-57",
    "Đường trơn quá, đi cẩn thận nhé.": "sv-weather-58",
    "Mưa đá rơi làm vỡ kính xe.": "sv-weather-59",
    "Có cảnh báo lũ quét ở vùng núi.": "sv-weather-60",
    "Đài dự báo mai nhiệt độ giảm ba độ.": "sv-weather-61",
    "Trời mát mẻ, thích hợp đi dã ngoại.": "sv-weather-62",
    "Mùa này hay có mưa rào buổi chiều.": "sv-weather-63",
    "Tôi thích ngắm mưa từ cửa sổ.": "sv-weather-64",
    "Trên núi thời tiết thay đổi nhanh lắm.": "sv-weather-65",
    "Mang theo áo ấm kẻo lạnh nhé.": "sv-weather-66",
    "Mấy hôm nay nắng nóng liên tục.": "sv-weather-67",
    "Trời gió mát, không nóng chút nào.": "sv-weather-68",
    "Cây cối tươi tốt nhờ mưa nhiều.": "sv-weather-69",
    "Mùa này hoa phượng nở đỏ rực.": "sv-weather-70",
    "Nắng sớm rất tốt cho sức khỏe.": "sv-weather-71",
    "Trời mưa nên kế hoạch đi chơi hoãn lại.": "sv-weather-72",
    "Ngày mai trời quang mây tạnh.": "sv-weather-73",
    "Có phải mùa mưa sắp tới rồi không?": "sv-weather-74",
    "Tôi nghe nói tuần sau có áp thấp nhiệt đới.": "sv-weather-75",
    "Bão sẽ đổ bộ vào miền Trung tối nay.": "sv-weather-76",
    "Cần chuẩn bị gì trước khi bão vào?": "sv-weather-77",
    "Tôi sẽ dán băng dính lên cửa kính.": "sv-weather-78",
    "Trời hửng nắng sau cơn mưa rồi.": "sv-weather-79",
    "Cảm ơn anh đã nhắc tôi mang áo mưa.": "sv-weather-80",
    "Thứ Sáu tuần này bạn rảnh không?": "sv-time-06",
    "Hẹn gặp lúc hai giờ chiều nhé.": "sv-time-07",
    "Tôi đến muộn mười phút, xin lỗi nhé.": "sv-time-08",
    "Tôi sẽ đến đúng giờ.": "sv-time-09",
    "Cuộc hẹn kéo dài khoảng một tiếng.": "sv-time-10",
    "Có thể dời lịch sang tuần sau không?": "sv-time-11",
    "Tôi cần đổi giờ hẹn được không?": "sv-time-12",
    "Hẹn nào cũng được vào chiều thứ Tư.": "sv-time-13",
    "Tôi muốn xác nhận lại lịch hẹn.": "sv-time-14",
    "Xin nhắc tôi trước giờ hẹn một ngày.": "sv-time-15",
    "Còn bao lâu nữa thì bắt đầu?": "sv-time-16",
    "Tôi còn khoảng năm phút nữa là tới.": "sv-time-17",
    "Cứ từ từ, tôi còn thời gian.": "sv-time-18",
    "Tôi đã đợi ba mươi phút rồi.": "sv-time-19",
    "Xin lỗi vì để anh chờ lâu.": "sv-time-20",
    "Tôi cần đặt lịch khám vào sáng sớm.": "sv-time-21",
    "Phòng khám nhận bệnh đến mấy giờ?": "sv-time-22",
    "Giờ làm việc của công ty là mấy giờ?": "sv-time-23",
    "Văn phòng đóng cửa lúc mấy giờ?": "sv-time-24",
    "Tôi đến vào giờ nghỉ trưa có được không?": "sv-time-25",
    "Cuối tuần công ty có làm việc không?": "sv-time-26",
    "Ngày nghỉ lễ năm nay kéo dài mấy ngày?": "sv-time-27",
    "Tết năm nay vào ngày nào?": "sv-time-28",
    "Còn mấy ngày nữa đến cuối tuần?": "sv-time-29",
    "Tôi cần hoàn thành trước thứ Sáu.": "sv-time-30",
    "Hạn cuối là thứ Hai tuần sau.": "sv-time-31",
    "Tôi sẽ gửi báo cáo vào cuối ngày.": "sv-time-32",
    "Chúng tôi họp định kỳ mỗi tháng một lần.": "sv-time-33",
    "Buổi họp bắt đầu đúng giờ nhé.": "sv-time-34",
    "Tôi đã đặt báo thức để dậy sớm.": "sv-time-35",
    "Đừng quên hẹn của anh lúc ba giờ nhé.": "sv-time-36",
    "Bây giờ đã quá giờ rồi phải không?": "sv-time-37",
    "Còn mười phút nữa là tới giờ. .": "sv-time-38",
    "Tôi cần đi vào lúc tám giờ sáng mai.": "sv-time-39",
    "Ngày mốt tôi mới rảnh.": "sv-time-40",
    "Hôm qua tôi đã gửi thư rồi.": "sv-time-41",
    "Tuần trước chúng ta đã họp rồi.": "sv-time-42",
    "Tháng sau tôi sẽ chuyển nhà.": "sv-time-43",
    "Năm sau tôi dự định đi du học.": "sv-time-44",
    "Tôi sinh ngày mười tháng ba.": "sv-time-45",
    "Sinh nhật bạn là ngày nào?": "sv-time-46",
    "Tôi cần đặt vé cho ngày hai mươi lăm.": "sv-time-47",
    "Ngày đó có sự kiện gì không?": "sv-time-48",
    "Buổi biểu diễn bắt đầu lúc bảy giờ tối.": "sv-time-49",
    "Tôi cần có mặt trước nửa tiếng.": "sv-time-50",
    "Giờ mở cửa là từ sáu giờ sáng.": "sv-time-51",
    "Cửa hàng nghỉ ngày Chủ nhật.": "sv-time-52",
    "Ngày lễ cửa hàng có mở không?": "sv-time-53",
    "Tôi sẽ về quê vào dịp tết.": "sv-time-54",
    "Năm mới còn mấy tuần nữa?": "sv-time-55",
    "Tôi cần đặt lịch trước một tuần.": "sv-time-56",
    "Cuộc họp đã bị hoãn rồi phải không?": "sv-time-57",
    "Buổi hẹn được chuyển sang ngày mai.": "sv-time-58",
    "Tôi rảnh từ sau ba giờ chiều.": "sv-time-59",
    "Có thể sớm hơn nửa tiếng không?": "sv-time-60",
    "Xin lỗi, tôi bận vào giờ đó.": "sv-time-61",
    "Mình ăn tối lúc bảy giờ nhé.": "sv-time-62",
    "Tôi sẽ gọi trước khi tới nửa tiếng.": "sv-time-63",
    "Đúng giờ là phép lịch sự.": "sv-time-64",
    "Tôi cần kiểm tra lịch trước khi xác nhận.": "sv-time-65",
    "Lịch của tôi đã kín cả tuần.": "sv-time-66",
    "Có lịch vào chiều mai không?": "sv-time-67",
    "Tôi muốn hẹn lịch cho cả nhóm.": "sv-time-68",
    "Nhóm mình họp vào chiều thứ Tư nhé.": "sv-time-69",
    "Kỳ nghỉ kéo dài đến ngày mùng sáu.": "sv-time-70",
    "Tôi cần làm việc thêm hai tiếng tối nay.": "sv-time-71",
    "Đừng đến quá muộn nhé.": "sv-time-72",
    "Tôi sẽ đến hơi trễ một chút.": "sv-time-73",
    "Có ai biết chính xác giờ tàu đến không?": "sv-time-74",
    "Bây giờ là quá nửa đêm rồi.": "sv-time-75",
    "Sáng mai tôi phải dậy từ năm giờ.": "sv-time-76",
    "Cuối tuần tôi dành thời gian cho gia đình.": "sv-time-77",
    "Chúng tôi sẽ gặp nhau vào tuần sau.": "sv-time-78",
    "Cảm ơn, vậy hẹn ai cũng được.": "sv-time-79",
    "Tôi cần đặt lịch trước bao lâu?": "sv-time-80",
    "Tôi có thể chụp ảnh tác phẩm không?": "sv-culture-06",
    "Nhà hát hoạt động vào tối thứ Bảy không?": "sv-culture-07",
    "Tôi muốn đặt vé xem cải lương.": "sv-culture-08",
    "Có phụ đề tiếng Anh cho vở kịch không?": "sv-culture-09",
    "Tôi muốn xem hát chầu văn.": "sv-culture-10",
    "Ở đây có hội đình vào tháng nào?": "sv-culture-11",
    "Lễ hội đền diễn ra vào ngày nào?": "sv-culture-12",
    "Có bắn pháo hoa đêm nay không?": "sv-culture-13",
    "Pháo hoa bắn ở đâu cho đẹp nhỉ?": "sv-culture-14",
    "Tôi muốn đi xem đêm nhạc truyền thống.": "sv-culture-15",
    "Vé xem ca nhạc còn không ạ?": "sv-culture-16",
    "Nhóm nhạc này hay quá nhỉ.": "sv-culture-17",
    "Tôi muốn học một lớp nấu ăn kiểu Việt.": "sv-culture-18",
    "Lớp học nấu ăn này có đưa đón không?": "sv-culture-19",
    "Tôi muốn học làm bánh xèo.": "sv-culture-20",
    "Có lớp thư pháp cho khách du lịch không?": "sv-culture-21",
    "Tôi muốn xem cách làm tranh Đông Hồ.": "sv-culture-22",
    "Nghệ nhân có hay ở làng gốm không?": "sv-culture-23",
    "Tôi muốn tham quan làng nghề lụa.": "sv-culture-24",
    "Có thể xem quy trình dệt lụa không?": "sv-culture-25",
    "Tôi muốn mua một bức tranh dân gian.": "sv-culture-26",
    "Tranh này vẽ tay phải không?": "sv-culture-27",
    "Bức tranh này của họa sĩ nào?": "sv-culture-28",
    "Tác phẩm này có bản giới hạn không?": "sv-culture-29",
    "Tôi muốn xem lễ cúng tổ tiên.": "sv-culture-30",
    "Phong tục này có từ thời nào?": "sv-culture-31",
    "Người Việt thờ cúng tổ tiên thế nào?": "sv-culture-32",
    "Tôi muốn làm cúng vào ngày rằm.": "sv-culture-33",
    "Ngày rằm tháng Giêng có lễ gì không?": "sv-culture-34",
    "Tôi muốn đi chùa cầu an đầu năm.": "sv-culture-35",
    "Chùa này có gì đặc biệt?": "sv-culture-36",
    "Tôi nên mặc gì khi vào chùa?": "sv-culture-37",
    "Tôi cần cởi giày ở điện chính không?": "sv-culture-38",
    "Có được chụp ảnh tượng Phật không?": "sv-culture-39",
    "Tôi muốn thắp hương trong chính điện.": "sv-culture-40",
    "Mua nhang thắp ở đâu ạ?": "sv-culture-41",
    "Tôi muốn đi xem văn nghệ tại quảng trường.": "sv-culture-42",
    "Đêm nay có biểu diễn nhạc nước không?": "sv-culture-43",
    "Phố đi bộ có hoạt động gì tối nay?": "sv-culture-44",
    "Có trò chơi dân gian ở phố cổ không?": "sv-culture-45",
    "Tôi muốn nhảy múa sạp cùng mọi người.": "sv-culture-46",
    "Các bạn mặc trang phục truyền thống đẹp quá.": "sv-culture-47",
    "Trang phục này tên là gì ạ?": "sv-culture-48",
    "Áo này có phải áo tứ thân không?": "sv-culture-49",
    "Tôi muốn thuê áo dài chụp ảnh.": "sv-culture-50",
    "Có tiệm cho thuê áo dài gần đây không?": "sv-culture-51",
    "Chụp ảnh ở phố cổ rất đẹp.": "sv-culture-52",
    "Tôi muốn xem làm nón lá.": "sv-culture-53",
    "Nón lá này giá bao nhiêu?": "sv-culture-54",
    "Có thể xem quy trình làm gốm không?": "sv-culture-55",
    "Tôi muốn nặn thử một chiếc bát.": "sv-culture-56",
    "Bảo tàng mở cửa từ mấy giờ?": "sv-culture-57",
    "Vé vào bảo tàng có gồm thuyết minh không?": "sv-culture-58",
    "Có bản thuyết minh tiếng Hàn cho triển lãm không?": "sv-culture-59",
    "Tôi muốn đi xem chiếu bóng ngoài trời.": "sv-culture-60",
    "Rạp chiếu phim có phim đang chiếu gì?": "sv-culture-61",
    "Phim đó có phụ đề tiếng Việt không?": "sv-culture-62",
    "Suất chiếu tối nay còn ghế không?": "sv-culture-63",
    "Tôi muốn mua bắp và nước ở rạp.": "sv-culture-64",
    "Thư viện có tổ chức đêm thơ không?": "sv-culture-65",
    "Tôi muốn nghe kể chuyện dân gian.": "sv-culture-66",
    "Có buổi tọa đàm về văn hóa không?": "sv-culture-67",
    "Tôi muốn tham gia lễ hội âm nhạc.": "sv-culture-68",
    "Vé lễ hội mua ở đâu?": "sv-culture-69",
    "Lễ hội có màn bắn pháo hoa cuối không?": "sv-culture-70",
    "Tôi muốn xem múa lân dịp Trung Thu.": "sv-culture-71",
    "Hôm nay là thứ Hai.": "pt-b-67-ex1",
    "Hôm nay là thứ Bảy, mình được nghỉ.": "pt-b-67-ex2",
    "Bạn có thể chụp giúp tôi một tấm ảnh không?": "pt-t-71-ex1",
    "Bạn có thể chụp giúp tôi một tấm ảnh ở đây không?": "pt-t-71-ex2",
    "Chúng tôi chưa nhận được thanh toán của quý công ty.": "pt-p-67-ex1",
    "Chúng tôi chưa nhận được thanh toán, xin anh kiểm tra lại giúp.": "pt-p-67-ex2",
    "Bạn có muốn uống một ly cà phê ở quán cà phê sáng mai không?": "pt-qu-067-ex1",
    "Bạn có muốn uống một ly cà phê ở quán cà phê sân vườn sáng mai không?": "pt-qu-067-ex2",
    "Rõ ràng là, quyển sách này thú vị hơn.": "pt-op-067-ex1",
    "Rõ ràng là, cái điện thoại này thú vị hơn.": "pt-op-067-ex2",
    "Năm ngoái tôi đến bảo tàng để xem triển lãm nên thấy ngại.": "pt-st-067-ex1",
    "Năm ngoái tôi đến trung tâm thương mại để mua sắm nên thấy ngại.": "pt-st-067-ex2",
    "Cuối tuần này mình uống sinh tố xoài ở quán sinh tố nhé?": "pt-so-067-ex1",
    "Cuối tuần này mình uống sinh tố xoài ở quán nước trái cây nhé?": "pt-so-067-ex2",
    "Tôi sẽ làm bản báo giá sáng mai.": "pt-wo-067-ex1",
    "Em sẽ làm bản báo giá sáng mai.": "pt-wo-067-ex2",
    "Tôi hay thấy bình tĩnh vào buổi chiều ở công viên.": "pt-em-067-ex1",
    "Tôi hay thấy bình tĩnh vào buổi chiều ở nhà bạn.": "pt-em-067-ex2",
    "Tôi tính mua cái điện thoại vì nó tốt.": "pt-sh-067-ex1",
    "Tôi tính mua đôi giày vì nó tốt.": "pt-sh-067-ex2",
    "Tôi bị đau lưng từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-064-ex1",
    "Tôi bị đau lưng từ sáng hôm kia nên phải đến phòng khám.": "pt-he-064-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở trường bây giờ.": "pt-ph-064-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở công viên bây giờ.": "pt-ph-064-ex2",
    "Tôi tin là cái áo này nhẹ hơn cái kia nhiều.": "pt-cmp-064-ex1",
    "Tôi tin là chai nước này nhẹ hơn cái kia nhiều.": "pt-cmp-064-ex2",
    "Nếu chị rảnh sáng mai, chị nên đi hồ Hoàn Kiếm một lần.": "pt-cond-063-ex1",
    "Nếu chị rảnh sáng mai, chị nên đi bệnh viện một lần.": "pt-cond-063-ex2",
    "Theo tôi thì bạn nên thử thêm vào buổi chiều.": "pt-adv-063-ex1",
    "Theo tôi thì bạn nên chọn thêm vào buổi chiều.": "pt-adv-063-ex2",
    "Sau khi thử xong, tôi sẽ đọc sách vào buổi chiều.": "pt-seq-063-ex1",
    "Sau khi chọn xong, tôi sẽ đọc sách vào buổi chiều.": "pt-seq-063-ex2",
    "Bây giờ là hai giờ.": "pt-b-68-ex1",
    "Bây giờ là bảy giờ tối.": "pt-b-68-ex2",
    "Chỗ này chụp ảnh đẹp quá, dừng lại nhé.": "pt-t-72-ex1",
    "Chỗ này chụp ảnh đẹp quá, ánh sáng buổi chiều tuyệt lắm.": "pt-t-72-ex2",
    "Tôi muốn xin lỗi vì sự bất tiện này.": "pt-p-68-ex1",
    "Tôi muốn xin lỗi vì sự bất tiện này và xin bù lại bằng một bữa tối.": "pt-p-68-ex2",
    "Bạn có muốn uống một ly cà phê ở quán cà phê cuối tuần không?": "pt-qu-068-ex1",
    "Bạn có muốn uống một ly cà phê ở quán cà phê sân vườn cuối tuần không?": "pt-qu-068-ex2",
    "Rõ ràng là, cái ghế này thoải mái hơn.": "pt-op-068-ex1",
    "Rõ ràng là, cái áo này thoải mái hơn.": "pt-op-068-ex2",
    "Năm ngoái tôi đến chợ hoa để mua hoa nên thấy tự tin.": "pt-st-068-ex1",
    "Năm ngoái tôi đến công viên để tập thể dục nên thấy tự tin.": "pt-st-068-ex2",
    "Cuối tuần này mình ăn tối ở nhà hàng nhé?": "pt-so-068-ex1",
    "Cuối tuần này mình ăn tối ở quán ăn gia đình nhé?": "pt-so-068-ex2",
    "Tôi sẽ làm bản báo giá chiều nay.": "pt-wo-068-ex1",
    "Em sẽ làm bản báo giá chiều nay.": "pt-wo-068-ex2",
    "Tôi hay thấy bình tĩnh vào buổi tối ở nhà bạn.": "pt-em-068-ex1",
    "Tôi hay thấy bình tĩnh vào buổi tối ở buổi tiệc.": "pt-em-068-ex2",
    "Tôi tính mua cái ghế vì nó chắc.": "pt-sh-068-ex1",
    "Tôi tính mua cái bàn vì nó chắc.": "pt-sh-068-ex2",
    "Tôi bị đau răng từ hôm qua nên phải đến phòng khám.": "pt-he-065-ex1",
    "Tôi bị đau răng từ hôm qua nên phải đến nhà thuốc.": "pt-he-065-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở công viên ngay bây giờ.": "pt-ph-065-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở sân bay ngay bây giờ.": "pt-ph-065-ex2",
    "Tôi tin là cái bút này tiện hơn cái kia nhiều.": "pt-cmp-065-ex1",
    "Tôi tin là cái ghế này tiện hơn cái kia nhiều.": "pt-cmp-065-ex2",
    "Nếu chị rảnh chiều nay, chị nên đi trường đại học một lần.": "pt-cond-064-ex1",
    "Nếu chị rảnh chiều nay, chị nên đi khách sạn một lần.": "pt-cond-064-ex2",
    "Theo tôi thì bạn nên mang thêm vào buổi tối.": "pt-adv-064-ex1",
    "Theo tôi thì bạn nên gặp thêm vào buổi tối.": "pt-adv-064-ex2",
    "Sau khi mang xong, tôi sẽ đọc sách vào buổi tối.": "pt-seq-064-ex1",
    "Sau khi dọn xong, tôi sẽ đọc sách vào buổi tối.": "pt-seq-064-ex2",
    "Ngày mai tôi đi Hội An.": "pt-b-69-ex1",
    "Ngày mai tôi đi sân bay.": "pt-b-69-ex2",
    "Mình nghỉ một chút nhé, mệt quá rồi.": "pt-t-73-ex1",
    "Mình nghỉ một chút nhé, uống gì đó đã.": "pt-t-73-ex2",
    "Tôi rất tiếc vì không thể tham dự buổi lễ.": "pt-p-69-ex1",
    "Tôi rất tiếc vì không thể nhận lời lúc này.": "pt-p-69-ex2",
    "Bạn có muốn ăn bún chả ở quán bún chả hôm nay không?": "pt-qu-069-ex1",
    "Bạn có muốn ăn bún chả ở quán bún chả Hà Nội hôm nay không?": "pt-qu-069-ex2",
    "Rõ ràng là, cái túi này gọn hơn.": "pt-op-069-ex1",
    "Rõ ràng là, cái ví này gọn hơn.": "pt-op-069-ex2",
    "Năm ngoái tôi đến thư viện để đọc sách nên thấy bình tĩnh.": "pt-st-069-ex1",
    "Năm ngoái tôi đến chợ Bến Thành để mua quà nên thấy bình tĩnh.": "pt-st-069-ex2",
    "Cuối tuần này mình xem phim mới ở rạp chiếu phim nhé?": "pt-so-069-ex1",
    "Cuối tuần này mình xem phim mới ở rạp phim trong trung tâm thương mại nhé?": "pt-so-069-ex2",
    "Tôi sẽ làm bản báo giá tuần sau.": "pt-wo-069-ex1",
    "Em sẽ làm bản báo giá tuần sau.": "pt-wo-069-ex2",
    "Tôi hay thấy bình tĩnh vào cuối tuần ở buổi tiệc.": "pt-em-069-ex1",
    "Tôi hay thấy bình tĩnh vào cuối tuần ở cuộc họp.": "pt-em-069-ex2",
    "Tôi tính mua cái túi vì nó rộng.": "pt-sh-069-ex1",
    "Tôi tính mua cái áo vì nó rộng.": "pt-sh-069-ex2",
    "Tôi bị đau răng từ sáng nay nên phải đến nhà thuốc.": "pt-he-066-ex1",
    "Tôi bị đau răng từ sáng nay nên phải đến bệnh viện.": "pt-he-066-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở sân bay hôm nay.": "pt-ph-066-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở khách sạn hôm nay.": "pt-ph-066-ex2",
    "Tôi tin là cái bàn này an toàn hơn cái kia nhiều.": "pt-cmp-066-ex1",
    "Tôi tin là cái túi này an toàn hơn cái kia nhiều.": "pt-cmp-066-ex2",
    "Nếu chị rảnh tuần sau, chị nên đi nhà ga một lần.": "pt-cond-065-ex1",
    "Nếu chị rảnh tuần sau, chị nên đi bến xe một lần.": "pt-cond-065-ex2",
    "Theo tôi thì bạn nên ăn thêm vào cuối tuần.": "pt-adv-065-ex1",
    "Theo tôi thì bạn nên uống thêm vào cuối tuần.": "pt-adv-065-ex2",
    "Sau khi ăn xong, tôi sẽ đọc sách vào cuối tuần.": "pt-seq-065-ex1",
    "Sau khi uống xong, tôi sẽ đọc sách vào cuối tuần.": "pt-seq-065-ex2",
    "Hôm qua tôi gặp bạn cũ.": "pt-b-70-ex1",
    "Hôm qua tôi ăn phở ở phố cổ.": "pt-b-70-ex2",
    "Tôi khát nước quá, có chỗ nào bán nước không?": "pt-t-74-ex1",
    "Tôi khát nước quá, mình vào quán này đi.": "pt-t-74-ex2",
    "Rất mong anh thông cảm cho sự chậm trễ này.": "pt-p-70-ex1",
    "Rất mong chị thông cảm, chúng tôi sẽ sớm xử lý.": "pt-p-70-ex2",
    "Bạn có muốn ăn bún chả ở quán bún chả tối nay không?": "pt-qu-070-ex1",
    "Bạn có muốn ăn bún chả ở quán bún chả Hà Nội tối nay không?": "pt-qu-070-ex2",
    "Rõ ràng là, cái ghế này chắc hơn.": "pt-op-070-ex1",
    "Rõ ràng là, cái bàn này chắc hơn.": "pt-op-070-ex2",
    "Năm ngoái tôi đến hồ bơi để đi bơi nên thấy căng thẳng.": "pt-st-070-ex1",
    "Năm ngoái tôi đến nhà hát để xem kịch nên thấy căng thẳng.": "pt-st-070-ex2",
    "Cuối tuần này mình đi dạo ở bờ hồ nhé?": "pt-so-070-ex1",
    "Cuối tuần này mình đi dạo ở phố đi bộ nhé?": "pt-so-070-ex2",
    "Tôi sẽ làm bản báo giá trước thứ Sáu.": "pt-wo-070-ex1",
    "Em sẽ làm bản báo giá trước thứ Sáu.": "pt-wo-070-ex2",
    "Tôi hay thấy bình tĩnh vào ngày nghỉ ở cuộc họp.": "pt-em-070-ex1",
    "Tôi hay thấy bình tĩnh vào ngày nghỉ ở sân bay.": "pt-em-070-ex2",
    "Tôi tính mua cái áo vì nó vừa.": "pt-sh-070-ex1",
    "Tôi tính mua đôi giày vì nó vừa.": "pt-sh-070-ex2",
    "Tôi bị đau răng từ tối qua nên phải đến bệnh viện.": "pt-he-067-ex1",
    "Tôi bị đau răng từ tối qua nên phải đến phòng khám.": "pt-he-067-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở khách sạn lát nữa.": "pt-ph-067-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở nhà bạn lát nữa.": "pt-ph-067-ex2",
    "Tôi tin là cái điện thoại này dễ dùng hơn cái kia nhiều.": "pt-cmp-067-ex1",
    "Tôi tin là cái ví này dễ dùng hơn cái kia nhiều.": "pt-cmp-067-ex2",
    "Nếu chị rảnh ngày mai, chị nên đi sân bay một lần.": "pt-cond-066-ex1",
    "Nếu chị rảnh ngày mai, chị nên đi bưu điện một lần.": "pt-cond-066-ex2",
    "Theo tôi thì bạn nên mua thêm vào ngày nghỉ.": "pt-adv-066-ex1",
    "Theo tôi thì bạn nên xem thêm vào ngày nghỉ.": "pt-adv-066-ex2",
    "Sau khi mua xong, tôi sẽ đọc sách vào ngày nghỉ.": "pt-seq-066-ex1",
    "Sau khi xem xong, tôi sẽ đọc sách vào ngày nghỉ.": "pt-seq-066-ex2",
    "Tối nay bạn làm gì, đi cà phê nhé?": "pt-b-71-ex1",
    "Tối nay bạn làm gì, có bận không?": "pt-b-71-ex2",
    "Có chỗ ngồi không ạ, chúng tôi hai người.": "pt-t-75-ex1",
    "Có chỗ ngồi ngoài trời không ạ?": "pt-t-75-ex2",
    "Nếu có thắc mắc gì, xin liên hệ với tôi qua email.": "pt-p-71-ex1",
    "Nếu có thắc mắc gì, xin liên hệ với tôi bất cứ lúc nào.": "pt-p-71-ex2",
    "Bạn có muốn ăn bún chả ở quán bún chả sáng mai không?": "pt-qu-071-ex1",
    "Bạn có muốn ăn bún chả ở quán bún chả Hà Nội sáng mai không?": "pt-qu-071-ex2",
    "Rõ ràng là, cái áo này mới hơn.": "pt-op-071-ex1",
    "Rõ ràng là, cái điện thoại này mới hơn.": "pt-op-071-ex2",
    "Năm ngoái tôi đến bãi biển để uống nước dừa nên thấy hào hứng.": "pt-st-071-ex1",
    "Năm ngoái tôi đến đường ven hồ để đi xe đạp nên thấy hào hứng.": "pt-st-071-ex2",
    "Cuối tuần này mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-071-ex1",
    "Cuối tuần này mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-071-ex2",
    "Tôi sẽ làm bản báo giá ngày mai.": "pt-wo-071-ex1",
    "Em sẽ làm bản báo giá ngày mai.": "pt-wo-071-ex2",
    "Tôi hay thấy bình tĩnh mỗi tối ở sân bay.": "pt-em-071-ex1",
    "Tôi hay thấy bình tĩnh mỗi tối ở bệnh viện.": "pt-em-071-ex2",
    "Tôi tính mua cái áo vì nó sạch.": "pt-sh-071-ex1",
    "Tôi tính mua cái bàn vì nó sạch.": "pt-sh-071-ex2",
    "Tôi bị đau răng từ hôm kia nên phải đến phòng khám.": "pt-he-068-ex1",
    "Tôi bị đau răng từ hôm kia nên phải đến nhà thuốc.": "pt-he-068-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở nhà bạn sáng mai.": "pt-ph-068-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở thư viện sáng mai.": "pt-ph-068-ex2",
    "Tôi tin là chìa khóa này nhanh hơn cái kia nhiều.": "pt-cmp-068-ex1",
    "Tôi tin là hộ chiếu này nhanh hơn cái kia nhiều.": "pt-cmp-068-ex2",
    "Nếu chị rảnh hôm nào, chị nên đi ngân hàng một lần.": "pt-cond-067-ex1",
    "Nếu chị rảnh hôm nào, chị nên đi nhà thuốc một lần.": "pt-cond-067-ex2",
    "Theo tôi thì bạn nên đọc thêm mỗi sáng.": "pt-adv-067-ex1",
    "Theo tôi thì bạn nên viết thêm mỗi sáng.": "pt-adv-067-ex2",
    "Sau khi đọc xong, tôi sẽ đọc sách tối nay.": "pt-seq-067-ex1",
    "Sau khi viết xong, tôi sẽ đọc sách tối nay.": "pt-seq-067-ex2",
    "Chúng ta đi chợ nhé.": "pt-b-72-ex1",
    "Chúng ta đi ăn phở nhé.": "pt-b-72-ex2",
    "Tôi ngồi đây được không ạ?": "pt-t-76-ex1",
    "Tôi ngồi đây được không, cái ghế này còn trống?": "pt-t-76-ex2",
    "Xin anh giữ liên lạc nhé.": "pt-p-72-ex1",
    "Xin chị giữ liên lạc nhé, có gì mình trao đổi thêm.": "pt-p-72-ex2",
    "Bạn có muốn ăn bún chả ở quán bún chả cuối tuần không?": "pt-qu-072-ex1",
    "Bạn có muốn ăn bún chả ở quán bún chả Hà Nội cuối tuần không?": "pt-qu-072-ex2",
    "Rõ ràng là, cái điện thoại này tốt hơn.": "pt-op-072-ex1",
    "Rõ ràng là, cái áo này tốt hơn.": "pt-op-072-ex2",
    "Năm ngoái tôi đến ngân hàng để đổi tiền nên thấy nhẹ nhõm.": "pt-st-072-ex1",
    "Năm ngoái tôi đến bưu điện để gửi bưu kiện nên thấy nhẹ nhõm.": "pt-st-072-ex2",
    "Cuối tuần này mình chụp ảnh ở phố đi bộ nhé?": "pt-so-072-ex1",
    "Cuối tuần này mình chụp ảnh ở phố cổ nhé?": "pt-so-072-ex2",
    "Tôi sẽ làm bản báo giá tháng này.": "pt-wo-072-ex1",
    "Em sẽ làm bản báo giá tháng này.": "pt-wo-072-ex2",
    "Tôi hay thấy bình tĩnh vào sáng chủ nhật ở bệnh viện.": "pt-em-072-ex1",
    "Tôi hay thấy bình tĩnh vào sáng chủ nhật ở đám cưới.": "pt-em-072-ex2",
    "Tôi tính mua cái ghế vì nó êm.": "pt-sh-072-ex1",
    "Tôi tính mua đôi giày vì nó êm.": "pt-sh-072-ex2",
    "Tôi bị đau răng từ tuần trước nên phải đến nhà thuốc.": "pt-he-069-ex1",
    "Tôi bị đau răng từ tuần trước nên phải đến bệnh viện.": "pt-he-069-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở thư viện chiều nay.": "pt-ph-069-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở quán ăn chiều nay.": "pt-ph-069-ex2",
    "Tôi tin là cái ô này chắc hơn cái kia nhiều.": "pt-cmp-069-ex1",
    "Tôi tin là quyển sách này chắc hơn cái kia nhiều.": "pt-cmp-069-ex2",
    "Nếu chị rảnh sáng chủ nhật, chị nên đi siêu thị một lần.": "pt-cond-068-ex1",
    "Nếu chị rảnh sáng chủ nhật, chị nên đi công viên một lần.": "pt-cond-068-ex2",
    "Theo tôi thì bạn nên tìm thêm mỗi tối.": "pt-adv-068-ex1",
    "Theo tôi thì bạn nên gọi thêm mỗi tối.": "pt-adv-068-ex2",
    "Sau khi tìm xong, tôi sẽ đọc sách chiều mai.": "pt-seq-068-ex1",
    "Sau khi gọi xong, tôi sẽ đọc sách chiều mai.": "pt-seq-068-ex2",
    "Mình gọi bún chả nhé.": "pt-b-73-ex1",
    "Mình gọi thêm nước ngọt nhé.": "pt-b-73-ex2",
    "Thời tiết hôm nay thế nào, có nắng không?": "pt-t-77-ex1",
    "Thời tiết hôm nay thế nào, đi biển được không?": "pt-t-77-ex2",
    "Anh có thể gửi cho tôi báo giá bằng email không?": "pt-p-73-ex1",
    "Chị có thể gửi cho tôi bản hợp đồng bằng email không?": "pt-p-73-ex2",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm hôm nay không?": "pt-qu-073-ex1",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm Sài Gòn hôm nay không?": "pt-qu-073-ex2",
    "Tôi nghĩ, quyển sách này hay hơn.": "pt-op-073-ex1",
    "Tôi nghĩ, cái điện thoại này hay hơn.": "pt-op-073-ex2",
    "Hồi nhỏ tôi đến nhà ga để mua vé tàu nên thấy vui.": "pt-st-073-ex1",
    "Hồi nhỏ tôi đến tiệm cắt tóc để cắt tóc nên thấy vui.": "pt-st-073-ex2",
    "Cuối tuần này mình xem triển lãm ở bảo tàng nhé?": "pt-so-073-ex1",
    "Cuối tuần này mình xem triển lãm ở phòng tranh nhé?": "pt-so-073-ex2",
    "Tôi sẽ gửi mail xác nhận sáng mai.": "pt-wo-073-ex1",
    "Em sẽ gửi mail xác nhận sáng mai.": "pt-wo-073-ex2",
    "Tôi hay thấy căng thẳng vào buổi sáng ở công viên.": "pt-em-073-ex1",
    "Tôi hay thấy căng thẳng vào buổi sáng ở nhà bạn.": "pt-em-073-ex2",
    "Mỗi sáng tôi hay mua rau ở chợ.": "pt-sh-073-ex1",
    "Mỗi sáng tôi hay mua rau ở chợ đầu mối.": "pt-sh-073-ex2",
    "Tôi bị đau răng từ trưa nay nên phải đến bệnh viện.": "pt-he-070-ex1",
    "Tôi bị đau răng từ trưa nay nên phải đến phòng khám.": "pt-he-070-ex2",
    "Tôi sẽ đọc tin tức trên mạng ở quán ăn tối nay.": "pt-ph-070-ex1",
    "Tôi sẽ đọc tin tức trên mạng ở bến xe tối nay.": "pt-ph-070-ex2",
    "Tôi tin là cái áo này mới hơn cái kia nhiều.": "pt-cmp-070-ex1",
    "Tôi tin là chai nước này mới hơn cái kia nhiều.": "pt-cmp-070-ex2",
    "Nếu em rảnh cuối tuần này, em nên đi bảo tàng một lần.": "pt-cond-069-ex1",
    "Nếu em rảnh cuối tuần này, em nên đi chợ Bến Thành một lần.": "pt-cond-069-ex2",
    "Theo tôi thì bạn nên hỏi thêm trước khi ngủ.": "pt-adv-069-ex1",
    "Theo tôi thì bạn nên đặt thêm trước khi ngủ.": "pt-adv-069-ex2",
    "Sau khi hỏi xong, tôi sẽ đọc sách sáng chủ nhật.": "pt-seq-069-ex1",
    "Sau khi đặt xong, tôi sẽ đọc sách sáng chủ nhật.": "pt-seq-069-ex2",
    "Bạn giúp tôi được không, mình bị lạc.": "pt-b-74-ex1",
    "Bạn giúp tôi được không, chỉ đường giúp mình.": "pt-b-74-ex2",
    "Ngày mai có mưa không nhỉ?": "pt-t-78-ex1",
    "Ngày mai có mưa không, cần mang áo mưa không?": "pt-t-78-ex2",
    "Tôi đã nhận được email của anh, cảm ơn anh.": "pt-p-74-ex1",
    "Tôi đã nhận được email của chị và sẽ phản hồi sớm.": "pt-p-74-ex2",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm tối nay không?": "pt-qu-074-ex1",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm Sài Gòn tối nay không?": "pt-qu-074-ex2",
    "Tôi nghĩ, cái áo này rẻ hơn.": "pt-op-074-ex1",
    "Tôi nghĩ, cái túi này rẻ hơn.": "pt-op-074-ex2",
    "Hồi nhỏ tôi đến tiệm giặt ủi để giặt quần áo nên thấy buồn.": "pt-st-074-ex1",
    "Hồi nhỏ tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy buồn.": "pt-st-074-ex2",
    "Cuối tuần này mình mua sắm ở trung tâm thương mại nhé?": "pt-so-074-ex1",
    "Cuối tuần này mình mua sắm ở siêu thị nhé?": "pt-so-074-ex2",
    "Tôi sẽ gửi mail xác nhận chiều nay.": "pt-wo-074-ex1",
    "Em sẽ gửi mail xác nhận chiều nay.": "pt-wo-074-ex2",
    "Tôi hay thấy căng thẳng vào buổi trưa ở nhà bạn.": "pt-em-074-ex1",
    "Tôi hay thấy căng thẳng vào buổi trưa ở buổi tiệc.": "pt-em-074-ex2",
    "Mỗi sáng tôi hay mua đồ ăn ở siêu thị.": "pt-sh-074-ex1",
    "Mỗi sáng tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-074-ex2",
    "Tôi bị đau răng từ chiều qua nên phải đến phòng khám.": "pt-he-071-ex1",
    "Tôi bị đau răng từ chiều qua nên phải đến nhà thuốc.": "pt-he-071-ex2",
    "Tôi sẽ gọi video cho gia đình ở bến xe bây giờ.": "pt-ph-071-ex1",
    "Tôi sẽ gọi video cho gia đình ở rạp chiếu phim bây giờ.": "pt-ph-071-ex2",
    "Tôi tin là cái bút này tốt hơn cái kia nhiều.": "pt-cmp-071-ex1",
    "Tôi tin là cái ghế này tốt hơn cái kia nhiều.": "pt-cmp-071-ex2",
    "Nếu em rảnh tối nay, em nên đi hồ Hoàn Kiếm một lần.": "pt-cond-070-ex1",
    "Nếu em rảnh tối nay, em nên đi bệnh viện một lần.": "pt-cond-070-ex2",
    "Theo tôi thì bạn nên gửi thêm sau bữa ăn.": "pt-adv-070-ex1",
    "Theo tôi thì bạn nên sửa thêm sau bữa ăn.": "pt-adv-070-ex2",
    "Sau khi gửi xong, tôi sẽ đọc sách cuối tuần này.": "pt-seq-070-ex1",
    "Sau khi sửa xong, tôi sẽ đọc sách cuối tuần này.": "pt-seq-070-ex2",
    "Tôi giúp bạn nhé, nặng quá.": "pt-b-75-ex1",
    "Tôi giúp bạn nhé, mình rảnh mà.": "pt-b-75-ex2",
    "Trời mưa rồi, mình mang áo mưa nhé.": "pt-t-79-ex1",
    "Trời mưa to, mình mang áo mưa nhé, kẻo ướt.": "pt-t-79-ex2",
    "Tôi sẽ sớm phản hồi anh về đề nghị này.": "pt-p-75-ex1",
    "Tôi sẽ sớm phản hồi chị bằng email chính thức.": "pt-p-75-ex2",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm sáng mai không?": "pt-qu-075-ex1",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm Sài Gòn sáng mai không?": "pt-qu-075-ex2",
    "Tôi nghĩ, cái áo này đẹp hơn.": "pt-op-075-ex1",
    "Tôi nghĩ, cái túi này đẹp hơn.": "pt-op-075-ex2",
    "Hồi nhỏ tôi đến phòng khám răng để khám răng nên thấy mệt.": "pt-st-075-ex1",
    "Hồi nhỏ tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy mệt.": "pt-st-075-ex2",
    "Cuối tuần này mình mua hoa ở chợ hoa nhé?": "pt-so-075-ex1",
    "Cuối tuần này mình mua hoa ở tiệm hoa nhé?": "pt-so-075-ex2",
    "Tôi sẽ gửi mail xác nhận tuần sau.": "pt-wo-075-ex1",
    "Em sẽ gửi mail xác nhận tuần sau.": "pt-wo-075-ex2",
    "Tôi hay thấy căng thẳng vào buổi chiều ở buổi tiệc.": "pt-em-075-ex1",
    "Tôi hay thấy căng thẳng vào buổi chiều ở cuộc họp.": "pt-em-075-ex2",
    "Mỗi sáng tôi hay mua sách ở hiệu sách.": "pt-sh-075-ex1",
    "Mỗi sáng tôi hay mua sách ở nhà sách cũ.": "pt-sh-075-ex2",
    "Tôi bị đau răng từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-072-ex1",
    "Tôi bị đau răng từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-072-ex2",
    "Tôi sẽ gọi video cho gia đình ở rạp chiếu phim ngay bây giờ.": "pt-ph-072-ex1",
    "Tôi sẽ gọi video cho gia đình ở nhà ngay bây giờ.": "pt-ph-072-ex2",
    "Tôi tin là cái bàn này gọn hơn cái kia nhiều.": "pt-cmp-072-ex1",
    "Tôi tin là cái túi này gọn hơn cái kia nhiều.": "pt-cmp-072-ex2",
    "Nếu em rảnh sáng mai, em nên đi trường đại học một lần.": "pt-cond-071-ex1",
    "Nếu em rảnh sáng mai, em nên đi khách sạn một lần.": "pt-cond-071-ex2",
    "Theo tôi thì bạn nên thử thêm sau giờ làm.": "pt-adv-071-ex1",
    "Theo tôi thì bạn nên chọn thêm sau giờ làm.": "pt-adv-071-ex2",
    "Sau khi thử xong, tôi sẽ đọc sách chiều thứ Sáu.": "pt-seq-071-ex1",
    "Sau khi chọn xong, tôi sẽ đọc sách chiều thứ Sáu.": "pt-seq-071-ex2",
    "Để tôi mở cửa.": "pt-b-76-ex1",
    "Để tôi trả tiền.": "pt-b-76-ex2",
    "Tôi đi bộ ra đó được không?": "pt-t-80-ex1",
    "Tôi đi bộ ra đó được không, hay phải đi xe?": "pt-t-80-ex2",
    "Cảm ơn anh đã hợp tác trong dự án này.": "pt-p-76-ex1",
    "Cảm ơn chị đã hợp tác tích cực thời gian qua.": "pt-p-76-ex2",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm cuối tuần không?": "pt-qu-076-ex1",
    "Bạn có muốn ăn cơm tấm ở quán cơm tấm Sài Gòn cuối tuần không?": "pt-qu-076-ex2",
    "Tôi nghĩ, cái túi này tiện hơn.": "pt-op-076-ex1",
    "Tôi nghĩ, cái điện thoại này tiện hơn.": "pt-op-076-ex2",
    "Hồi nhỏ tôi đến quán phở để ăn một tô phở nên thấy lo.": "pt-st-076-ex1",
    "Hồi nhỏ tôi đến quán cà phê để uống một ly cà phê nên thấy lo.": "pt-st-076-ex2",
    "Cuối tuần này mình tập thể dục ở công viên nhé?": "pt-so-076-ex1",
    "Cuối tuần này mình tập thể dục ở phòng tập gym nhé?": "pt-so-076-ex2",
    "Tôi sẽ gửi mail xác nhận trước thứ Sáu.": "pt-wo-076-ex1",
    "Em sẽ gửi mail xác nhận trước thứ Sáu.": "pt-wo-076-ex2",
    "Tôi hay thấy căng thẳng vào buổi tối ở cuộc họp.": "pt-em-076-ex1",
    "Tôi hay thấy căng thẳng vào buổi tối ở sân bay.": "pt-em-076-ex2",
    "Mỗi sáng tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-076-ex1",
    "Mỗi sáng tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-076-ex2",
    "Tôi bị mất ngủ từ hôm qua nên phải đến bệnh viện.": "pt-he-073-ex1",
    "Tôi bị mất ngủ từ hôm qua nên phải đến phòng khám.": "pt-he-073-ex2",
    "Tôi sẽ gọi video cho gia đình ở nhà hôm nay.": "pt-ph-073-ex1",
    "Tôi sẽ gọi video cho gia đình ở văn phòng hôm nay.": "pt-ph-073-ex2",
    "Tôi thấy ăn ở bến xe này rẻ hơn nhiều.": "pt-cmp-073-ex1",
    "Tôi thấy uống ở sân bay này rẻ hơn nhiều.": "pt-cmp-073-ex2",
    "Nếu em rảnh chiều nay, em nên đi nhà ga một lần.": "pt-cond-072-ex1",
    "Nếu em rảnh chiều nay, em nên đi bến xe một lần.": "pt-cond-072-ex2",
    "Theo tôi thì bạn nên mang thêm lúc rảnh rỗi.": "pt-adv-072-ex1",
    "Theo tôi thì bạn nên gặp thêm lúc rảnh rỗi.": "pt-adv-072-ex2",
    "Sau khi mang xong, tôi sẽ đọc sách tối thứ Bảy.": "pt-seq-072-ex1",
    "Sau khi dọn xong, tôi sẽ đọc sách tối thứ Bảy.": "pt-seq-072-ex2",
    "Tôi thử cái áo này được không?": "pt-b-77-ex1",
    "Tôi thử món đặc sản này.": "pt-b-77-ex2",
    "Đi bộ mất bao lâu anh?": "pt-t-81-ex1",
    "Đi bộ mất bao lâu, mình không gọi xe đâu.": "pt-t-81-ex2",
    "Rất mong được anh hồi âm sớm.": "pt-p-77-ex1",
    "Rất mong được chị hồi âm trước cuối tuần.": "pt-p-77-ex2",
    "Bạn có muốn ăn bánh mì ở quán bánh mì hôm nay không?": "pt-qu-077-ex1",
    "Bạn có muốn ăn bánh mì ở xe bánh mì hôm nay không?": "pt-qu-077-ex2",
    "Tôi nghĩ, cái điện thoại này nhanh hơn.": "pt-op-077-ex1",
    "Tôi nghĩ, cái máy tính này nhanh hơn.": "pt-op-077-ex2",
    "Hồi nhỏ tôi đến quán bún chả để ăn bún chả nên thấy hồi hộp.": "pt-st-077-ex1",
    "Hồi nhỏ tôi đến quán cơm tấm để ăn cơm tấm nên thấy hồi hộp.": "pt-st-077-ex2",
    "Cuối tuần này mình đọc sách ở thư viện nhé?": "pt-so-077-ex1",
    "Cuối tuần này mình đọc sách ở quán cà phê sách nhé?": "pt-so-077-ex2",
    "Tôi sẽ gửi mail xác nhận ngày mai.": "pt-wo-077-ex1",
    "Em sẽ gửi mail xác nhận ngày mai.": "pt-wo-077-ex2",
    "Tôi hay thấy căng thẳng vào cuối tuần ở sân bay.": "pt-em-077-ex1",
    "Tôi hay thấy căng thẳng vào cuối tuần ở bệnh viện.": "pt-em-077-ex2",
    "Mỗi sáng tôi hay mua giày ở tiệm giày.": "pt-sh-077-ex1",
    "Mỗi sáng tôi hay mua giày ở tiệm giày dép.": "pt-sh-077-ex2",
    "Tôi bị mất ngủ từ sáng nay nên phải đến phòng khám.": "pt-he-074-ex1",
    "Tôi bị mất ngủ từ sáng nay nên phải đến nhà thuốc.": "pt-he-074-ex2",
    "Tôi sẽ gọi video cho gia đình ở văn phòng lát nữa.": "pt-ph-074-ex1",
    "Tôi sẽ gọi video cho gia đình ở quán cà phê lát nữa.": "pt-ph-074-ex2",
    "Tôi thấy mua ở bến xe này đẹp hơn nhiều.": "pt-cmp-074-ex1",
    "Tôi thấy xem ở sân bay này đẹp hơn nhiều.": "pt-cmp-074-ex2",
    "Nếu em rảnh tuần sau, em nên đi sân bay một lần.": "pt-cond-073-ex1",
    "Nếu em rảnh tuần sau, em nên đi bưu điện một lần.": "pt-cond-073-ex2",
    "Đừng ăn quá muộn nữa, hãy nghỉ ngơi đi.": "pt-adv-073-ex1",
    "Đừng uống quá muộn nữa, hãy nghỉ ngơi đi.": "pt-adv-073-ex2",
    "Sau khi ăn xong, tôi sẽ đi dạo vào buổi sáng.": "pt-seq-073-ex1",
    "Sau khi uống xong, tôi sẽ đi dạo vào buổi sáng.": "pt-seq-073-ex2",
    "Bạn thấy món này thế nào?": "pt-b-78-ex1",
    "Bạn thấy khách sạn này thế nào?": "pt-b-78-ex2",
    "Có chỗ gửi xe không ạ?": "pt-t-82-ex1",
    "Có chỗ gửi xe máy không ạ?": "pt-t-82-ex2",
    "Tôi xin phép được chúc anh nhiều may mắn.": "pt-p-78-ex1",
    "Tôi xin phép được chúc chị thượng lộ bình an.": "pt-p-78-ex2",
    "Bạn có muốn ăn bánh mì ở quán bánh mì tối nay không?": "pt-qu-078-ex1",
    "Bạn có muốn ăn bánh mì ở xe bánh mì tối nay không?": "pt-qu-078-ex2",
    "Tôi nghĩ, quyển sách này dễ hơn.": "pt-op-078-ex1",
    "Tôi nghĩ, cái điện thoại này dễ hơn.": "pt-op-078-ex2",
    "Hồi nhỏ tôi đến quán bánh mì để ăn bánh mì nên thấy thoải mái.": "pt-st-078-ex1",
    "Hồi nhỏ tôi đến quán trà đá để uống trà đá nên thấy thoải mái.": "pt-st-078-ex2",
    "Cuối tuần này mình mua quà ở chợ Bến Thành nhé?": "pt-so-078-ex1",
    "Cuối tuần này mình mua quà ở chợ đêm nhé?": "pt-so-078-ex2",
    "Tôi sẽ gửi mail xác nhận tháng này.": "pt-wo-078-ex1",
    "Em sẽ gửi mail xác nhận tháng này.": "pt-wo-078-ex2",
    "Tôi hay thấy căng thẳng vào ngày nghỉ ở bệnh viện.": "pt-em-078-ex1",
    "Tôi hay thấy căng thẳng vào ngày nghỉ ở đám cưới.": "pt-em-078-ex2",
    "Mỗi sáng tôi hay mua thuốc ở nhà thuốc.": "pt-sh-078-ex1",
    "Mỗi sáng tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-078-ex2",
    "Tôi bị mất ngủ từ tối qua nên phải đến nhà thuốc.": "pt-he-075-ex1",
    "Tôi bị mất ngủ từ tối qua nên phải đến bệnh viện.": "pt-he-075-ex2",
    "Tôi sẽ gọi video cho gia đình ở quán cà phê sáng mai.": "pt-ph-075-ex1",
    "Tôi sẽ gọi video cho gia đình ở trường sáng mai.": "pt-ph-075-ex2",
    "Tôi thấy đọc ở bến xe này bền hơn nhiều.": "pt-cmp-075-ex1",
    "Tôi thấy viết ở sân bay này bền hơn nhiều.": "pt-cmp-075-ex2",
    "Nếu em rảnh ngày mai, em nên đi ngân hàng một lần.": "pt-cond-074-ex1",
    "Nếu em rảnh ngày mai, em nên đi nhà thuốc một lần.": "pt-cond-074-ex2",
    "Đừng mua quá muộn nữa, hãy uống thêm nước đi.": "pt-adv-074-ex1",
    "Đừng xem quá muộn nữa, hãy uống thêm nước đi.": "pt-adv-074-ex2",
    "Sau khi mua xong, tôi sẽ đi dạo vào buổi trưa.": "pt-seq-074-ex1",
    "Sau khi xem xong, tôi sẽ đi dạo vào buổi trưa.": "pt-seq-074-ex2",
    "Tôi thấy quán này sạch.": "pt-b-79-ex1",
    "Tôi thấy hơi đắt.": "pt-b-79-ex2",
    "Tôi đỗ xe ở đây được không ạ?": "pt-t-83-ex1",
    "Tôi đỗ xe ở đây được không, có bị phạt không?": "pt-t-83-ex2",
    "Chúc anh thành công trong công việc mới.": "pt-p-79-ex1",
    "Chúc chị thành công với dự án lần này.": "pt-p-79-ex2",
    "Bạn có muốn ăn bánh mì ở quán bánh mì sáng mai không?": "pt-qu-079-ex1",
    "Bạn có muốn ăn bánh mì ở xe bánh mì sáng mai không?": "pt-qu-079-ex2",
    "Tôi nghĩ, quyển sách này thú vị hơn.": "pt-op-079-ex1",
    "Tôi nghĩ, cái điện thoại này thú vị hơn.": "pt-op-079-ex2",
    "Hồi nhỏ tôi đến quán sinh tố để uống sinh tố xoài nên thấy ngại.": "pt-st-079-ex1",
    "Hồi nhỏ tôi đến nhà hàng để ăn tối nên thấy ngại.": "pt-st-079-ex2",
    "Cuối tuần này mình đi bơi ở hồ bơi nhé?": "pt-so-079-ex1",
    "Cuối tuần này mình đi bơi ở bể bơi công cộng nhé?": "pt-so-079-ex2",
    "Tôi sẽ hoàn thành bản dịch sáng mai.": "pt-wo-079-ex1",
    "Em sẽ hoàn thành bản dịch sáng mai.": "pt-wo-079-ex2",
    "Tôi hay thấy căng thẳng mỗi tối ở đám cưới.": "pt-em-079-ex1",
    "Tôi hay thấy căng thẳng mỗi tối ở lớp học.": "pt-em-079-ex2",
    "Mỗi sáng tôi hay uống cà phê ở quán cà phê.": "pt-sh-079-ex1",
    "Mỗi sáng tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-079-ex2",
    "Tôi bị mất ngủ từ hôm kia nên phải đến bệnh viện.": "pt-he-076-ex1",
    "Tôi bị mất ngủ từ hôm kia nên phải đến phòng khám.": "pt-he-076-ex2",
    "Tôi sẽ gọi video cho gia đình ở trường chiều nay.": "pt-ph-076-ex1",
    "Tôi sẽ gọi video cho gia đình ở công viên chiều nay.": "pt-ph-076-ex2",
    "Tôi thấy tìm ở bến xe này nhẹ hơn nhiều.": "pt-cmp-076-ex1",
    "Tôi thấy gọi ở sân bay này nhẹ hơn nhiều.": "pt-cmp-076-ex2",
    "Nếu em rảnh hôm nào, em nên đi siêu thị một lần.": "pt-cond-075-ex1",
    "Nếu em rảnh hôm nào, em nên đi công viên một lần.": "pt-cond-075-ex2",
    "Đừng đọc quá muộn nữa, hãy ngủ sớm đi.": "pt-adv-075-ex1",
    "Đừng viết quá muộn nữa, hãy ngủ sớm đi.": "pt-adv-075-ex2",
    "Sau khi đọc xong, tôi sẽ đi dạo vào buổi chiều.": "pt-seq-075-ex1",
    "Sau khi viết xong, tôi sẽ đi dạo vào buổi chiều.": "pt-seq-075-ex2",
    "Vì trời mưa nên mình ở nhà.": "pt-b-80-ex1",
    "Vì mệt nên tôi ngủ sớm.": "pt-b-80-ex2",
    "Cây xăng gần nhất ở đâu ạ?": "pt-t-84-ex1",
    "Cây xăng gần nhất ở đâu, xe mình sắp hết xăng.": "pt-t-84-ex2",
    "Xin gửi lời chào thân ái đến gia đình anh.": "pt-p-80-ex1",
    "Xin gửi lời chào thân ái đến toàn thể đồng nghiệp.": "pt-p-80-ex2",
    "Bạn có muốn ăn bánh mì ở quán bánh mì cuối tuần không?": "pt-qu-080-ex1",
    "Bạn có muốn ăn bánh mì ở xe bánh mì cuối tuần không?": "pt-qu-080-ex2",
    "Tôi nghĩ, cái ghế này thoải mái hơn.": "pt-op-080-ex1",
    "Tôi nghĩ, cái áo này thoải mái hơn.": "pt-op-080-ex2",
    "Hồi nhỏ tôi đến rạp chiếu phim để xem phim mới nên thấy tự tin.": "pt-st-080-ex1",
    "Hồi nhỏ tôi đến bờ hồ để đi dạo nên thấy tự tin.": "pt-st-080-ex2",
    "Cuối tuần này mình xem kịch ở nhà hát nhé?": "pt-so-080-ex1",
    "Cuối tuần này mình xem kịch ở sân khấu kịch nhé?": "pt-so-080-ex2",
    "Tôi sẽ hoàn thành bản dịch chiều nay.": "pt-wo-080-ex1",
    "Em sẽ hoàn thành bản dịch chiều nay.": "pt-wo-080-ex2",
    "Tôi hay thấy căng thẳng vào sáng chủ nhật ở lớp học.": "pt-em-080-ex1",
    "Tôi hay thấy căng thẳng vào sáng chủ nhật ở nhà bà.": "pt-em-080-ex2",
    "Mỗi sáng tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-080-ex1",
    "Mỗi sáng tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-080-ex2",
    "Tôi bị mất ngủ từ tuần trước nên phải đến phòng khám.": "pt-he-077-ex1",
    "Tôi bị mất ngủ từ tuần trước nên phải đến nhà thuốc.": "pt-he-077-ex2",
    "Tôi sẽ gọi video cho gia đình ở công viên tối nay.": "pt-ph-077-ex1",
    "Tôi sẽ gọi video cho gia đình ở sân bay tối nay.": "pt-ph-077-ex2",
    "Tôi thấy hỏi ở bến xe này tiện hơn nhiều.": "pt-cmp-077-ex1",
    "Tôi thấy đặt ở sân bay này tiện hơn nhiều.": "pt-cmp-077-ex2",
    "Nếu em rảnh sáng chủ nhật, em nên đi bảo tàng một lần.": "pt-cond-076-ex1",
    "Nếu em rảnh sáng chủ nhật, em nên đi chợ Bến Thành một lần.": "pt-cond-076-ex2",
    "Đừng tìm quá muộn nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-076-ex1",
    "Đừng gọi quá muộn nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-076-ex2",
    "Sau khi tìm xong, tôi sẽ đi dạo vào buổi tối.": "pt-seq-076-ex1",
    "Sau khi gọi xong, tôi sẽ đi dạo vào buổi tối.": "pt-seq-076-ex2",
    "Nếu rảnh thì đi cà phê nhé.": "pt-b-81-ex1",
    "Nếu trời nắng thì đi biển.": "pt-b-81-ex2",
    "Xe của tôi bị hỏng rồi, giúp tôi với.": "pt-t-85-ex1",
    "Xe của tôi bị hỏng rồi, có tiệm sửa gần đây không?": "pt-t-85-ex2",
    "Anh có muốn uống thêm trà không?": "pt-p-81-ex1",
    "Chị có muốn nghỉ một chút không?": "pt-p-81-ex2",
    "Bạn có muốn uống trà đá ở quán trà đá hôm nay không?": "pt-qu-081-ex1",
    "Bạn có muốn uống trà đá ở quán nước vỉa hè hôm nay không?": "pt-qu-081-ex2",
    "Tôi nghĩ, cái túi này gọn hơn.": "pt-op-081-ex1",
    "Tôi nghĩ, cái ví này gọn hơn.": "pt-op-081-ex2",
    "Hồi nhỏ tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy bình tĩnh.": "pt-st-081-ex1",
    "Hồi nhỏ tôi đến phố đi bộ để chụp ảnh nên thấy bình tĩnh.": "pt-st-081-ex2",
    "Tối thứ Sáu mình ăn một tô phở ở quán phở nhé?": "pt-so-081-ex1",
    "Tối thứ Sáu mình ăn một tô phở ở quán phở bò nhé?": "pt-so-081-ex2",
    "Tôi sẽ hoàn thành bản dịch tuần sau.": "pt-wo-081-ex1",
    "Em sẽ hoàn thành bản dịch tuần sau.": "pt-wo-081-ex2",
    "Tôi hay thấy hào hứng vào buổi sáng ở buổi tiệc.": "pt-em-081-ex1",
    "Tôi hay thấy hào hứng vào buổi sáng ở cuộc họp.": "pt-em-081-ex2",
    "Mỗi sáng tôi hay mua hoa ở chợ hoa.": "pt-sh-081-ex1",
    "Mỗi sáng tôi hay mua hoa ở tiệm hoa.": "pt-sh-081-ex2",
    "Tôi bị mất ngủ từ trưa nay nên phải đến nhà thuốc.": "pt-he-078-ex1",
    "Tôi bị mất ngủ từ trưa nay nên phải đến bệnh viện.": "pt-he-078-ex2",
    "Tôi sẽ kiểm tra email công việc ở sân bay bây giờ.": "pt-ph-078-ex1",
    "Tôi sẽ kiểm tra email công việc ở khách sạn bây giờ.": "pt-ph-078-ex2",
    "Tôi thấy gửi ở bến xe này an toàn hơn nhiều.": "pt-cmp-078-ex1",
    "Tôi thấy sửa ở sân bay này an toàn hơn nhiều.": "pt-cmp-078-ex2",
    "Nếu chúng ta rảnh cuối tuần này, chúng ta nên đi hồ Hoàn Kiếm một lần.": "pt-cond-077-ex1",
    "Nếu chúng ta rảnh cuối tuần này, chúng ta nên đi bệnh viện một lần.": "pt-cond-077-ex2",
    "Đừng hỏi quá muộn nữa, hãy nói với người thân đi.": "pt-adv-077-ex1",
    "Đừng đặt quá muộn nữa, hãy nói với người thân đi.": "pt-adv-077-ex2",
    "Sau khi hỏi xong, tôi sẽ đi dạo vào cuối tuần.": "pt-seq-077-ex1",
    "Sau khi đặt xong, tôi sẽ đi dạo vào cuối tuần.": "pt-seq-077-ex2",
    "Tôi gọi bạn khi đến nơi.": "pt-b-82-ex1",
    "Tôi hay nghe nhạc khi đi xe buýt.": "pt-b-82-ex2",
    "Làm ơn gọi cứu hộ giúp tôi.": "pt-t-86-ex1",
    "Làm ơn gọi cứu hộ giúp tôi, xe bị chết máy.": "pt-t-86-ex2",
    "Tôi có thể giúp gì cho anh không ạ?": "pt-p-82-ex1",
    "Tôi có thể giúp gì cho chị không ạ, chị cần tìm món gì?": "pt-p-82-ex2",
    "Bạn có muốn uống trà đá ở quán trà đá tối nay không?": "pt-qu-082-ex1",
    "Bạn có muốn uống trà đá ở quán nước vỉa hè tối nay không?": "pt-qu-082-ex2",
    "Tôi nghĩ, cái ghế này chắc hơn.": "pt-op-082-ex1",
    "Tôi nghĩ, cái bàn này chắc hơn.": "pt-op-082-ex2",
    "Hồi nhỏ tôi đến bảo tàng để xem triển lãm nên thấy căng thẳng.": "pt-st-082-ex1",
    "Hồi nhỏ tôi đến trung tâm thương mại để mua sắm nên thấy căng thẳng.": "pt-st-082-ex2",
    "Tối thứ Sáu mình uống một ly cà phê ở quán cà phê nhé?": "pt-so-082-ex1",
    "Tối thứ Sáu mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "pt-so-082-ex2",
    "Tôi sẽ hoàn thành bản dịch trước thứ Sáu.": "pt-wo-082-ex1",
    "Em sẽ hoàn thành bản dịch trước thứ Sáu.": "pt-wo-082-ex2",
    "Tôi hay thấy hào hứng vào buổi trưa ở cuộc họp.": "pt-em-082-ex1",
    "Tôi hay thấy hào hứng vào buổi trưa ở sân bay.": "pt-em-082-ex2",
    "Mỗi sáng tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-082-ex1",
    "Mỗi sáng tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-082-ex2",
    "Đèn ông sao bán ở đâu ạ?": "sv-culture-72",
    "Tôi muốn mua đèn lồng làm quà.": "sv-culture-73",
    "Phố đèn lồng đẹp nhất vào lúc nào?": "sv-culture-74",
    "Có lớp dạy đàn tranh cho người mới không?": "sv-culture-75",
    "Tôi muốn học hát một bài dân ca.": "sv-culture-76",
    "Đây là điệu múa truyền thống của dân tộc gì?": "sv-culture-77",
    "Tôi rất thích nét văn hóa này.": "sv-culture-78",
    "Cảm ơn anh đã giới thiệu văn hóa Việt Nam.": "sv-culture-79",
    "Tôi muốn xem biểu diễn ca trù.": "sv-culture-80",
    "Sân mở cửa đến mấy giờ tối?": "sv-sports-06",
    "Tôi muốn đăng ký lớp bơi cho con.": "sv-sports-07",
    "Lớp bơi có giáo viên kèm không?": "sv-sports-08",
    "Bể bơi sâu bao nhiêu mét?": "sv-sports-09",
    "Bể bơi có nước ấm không?": "sv-sports-10",
    "Tôi cần thuê kính bơi.": "sv-sports-11",
    "Có mũ bơi cho thuê không?": "sv-sports-12",
    "Tôi muốn mua vé vào bể bơi.": "sv-sports-13",
    "Vé bể bơi trẻ em bao nhiêu tiền?": "sv-sports-14",
    "Tôi muốn tập gym theo tháng.": "sv-sports-15",
    "Phòng gym có huấn luyện viên không?": "sv-sports-16",
    "Gói tập một tháng bao nhiêu?": "sv-sports-17",
    "Tôi muốn đăng ký lớp yoga buổi tối.": "sv-sports-18",
    "Lớp yoga có bao nhiêu người?": "sv-sports-19",
    "Tôi cần thuê thảm tập.": "sv-sports-20",
    "Tôi muốn thử lớp aerobic.": "sv-sports-21",
    "Có lớp thể dục nhịp điệu cho người mới không?": "sv-sports-22",
    "Tôi cần mua dây nhảy.": "sv-sports-23",
    "Tôi muốn chơi bóng chuyền với nhóm.": "sv-sports-24",
    "Hôm nay có đội nào thiếu người không?": "sv-sports-25",
    "Tôi có thể ghép đội đá bóng không?": "sv-sports-26",
    "Sân bóng đá mini thuê theo giờ à?": "sv-sports-27",
    "Giá thuê sân bóng là bao nhiêu?": "sv-sports-28",
    "Có cho thuê giày đinh không?": "sv-sports-29",
    "Tôi muốn đặt sân bóng cho tối mai.": "sv-sports-30",
    "Tôi cần mua nước uống thể thao.": "sv-sports-31",
    "Có chỗ thay đồ ở sân không?": "sv-sports-32",
    "Phòng tắm sau khi tập ở đâu?": "sv-sports-33",
    "Tôi đang chấn thương, cần nghỉ tập.": "sv-sports-34",
    "Tôi bị bong gân khi đá cầu.": "sv-sports-35",
    "Có túi chườm lạnh ở đây không?": "sv-sports-36",
    "Tôi muốn gặp huấn luyện viên.": "sv-sports-37",
    "Lịch tập của đội thế nào?": "sv-sports-38",
    "Buổi tập bắt đầu lúc mấy giờ?": "sv-sports-39",
    "Tôi cần đăng ký giải chạy bộ.": "sv-sports-40",
    "Lệ phí tham gia giải là bao nhiêu?": "sv-sports-41",
    "Có áo số cho người tham gia không?": "sv-sports-42",
    "Tôi muốn thuê xe đạp để đạp quanh hồ.": "sv-sports-43",
    "Xe đạp có nhiều tốc độ không?": "sv-sports-44",
    "Có mũ bảo hiểm kèm theo xe không?": "sv-sports-45",
    "Đường đạp xe quanh hồ dài bao xa?": "sv-sports-46",
    "Tôi muốn chơi bóng bàn ở đâu?": "sv-sports-47",
    "Có bàn bóng bàn công cộng gần đây không?": "sv-sports-48",
    "Tôi cần thuê vợt bóng bàn.": "sv-sports-49",
    "Có lớp võ dạy cho người lớn không?": "sv-sports-50",
    "Tôi muốn học vovinam.": "sv-sports-51",
    "Lớp võ có bắt đầu từ tuần sau không?": "sv-sports-52",
    "Tôi cần mua dụng cụ bảo hộ.": "sv-sports-53",
    "Có bán băng bảo vệ đầu gối không?": "sv-sports-54",
    "Tôi muốn đi câu cá cuối tuần.": "sv-sports-55",
    "Hồ này có cho câu cá không?": "sv-sports-56",
    "Tôi cần mua vé câu cá.": "sv-sports-57",
    "Thuê cần câu theo giờ thế nào?": "sv-sports-58",
    "Tôi muốn xem một trận bóng đá.": "sv-sports-59",
    "Vé xem trận đấu mua ở đâu?": "sv-sports-60",
    "Trận này diễn ra ở sân vận động nào?": "sv-sports-61",
    "Còn vé khán đài A không?": "sv-sports-62",
    "Tôi muốn cổ vũ cho đội chủ nhà.": "sv-sports-63",
    "Trận đấu bắt đầu lúc mấy giờ?": "sv-sports-64",
    "Tôi muốn tham gia trò chơi kéo co.": "sv-sports-65",
    "Hội thi thể thao tổ chức vào dịp nào?": "sv-sports-66",
    "Có hoạt động thể thao cộng đồng tối nay không?": "sv-sports-67",
    "Tôi muốn tham gia nhóm đi bộ buổi sáng.": "sv-sports-68",
    "Nhóm đi bộ tập trung ở đâu?": "sv-sports-69",
    "Tôi cần mua giày chạy bộ tốt.": "sv-sports-70",
    "Cửa hàng đồ thể thao gần đây ở đâu?": "sv-sports-71",
    "Giày này có size của tôi không?": "sv-sports-72",
    "Tôi muốn thử giày trước khi mua.": "sv-sports-73",
    "Có bảo hành cho giày thể thao không?": "sv-sports-74",
    "Tôi muốn tham gia lớp khiêu vũ.": "sv-sports-75",
    "Lớp nhảy hiện đại có đông không?": "sv-sports-76",
    "Tôi cần giãn cơ sau khi chạy.": "sv-sports-77",
    "Có chỗ ngồi nghỉ ở công viên không?": "sv-sports-78",
    "Cảm ơn anh đã cùng tập luyện hôm nay.": "sv-sports-79",
    "Hẹn gặp lại ở sân vào sáng mai.": "sv-sports-80",
    "Cho tôi một cốc bia lạnh.": "sv-nightlife-06",
    "Có loại cocktail nào ngon không?": "sv-nightlife-07",
    "Tôi muốn một ly rượu vang đỏ.": "sv-nightlife-08",
    "Rượu này bao nhiêu độ?": "sv-nightlife-09",
    "Cho tôi một ly nước cam không đường.": "sv-nightlife-10",
    "Có đồ ăn kèm không?": "sv-nightlife-11",
    "Cho tôi một đĩa khoai tây chiên.": "sv-nightlife-12",
    "Chúng tôi muốn ngồi ở ngoài trời.": "sv-nightlife-13",
    "Có bàn cho hai người không?": "sv-nightlife-14",
    "Chúng tôi phải chờ bao lâu?": "sv-nightlife-15",
    "Có thể đổi sang bàn gần cửa sổ không?": "sv-nightlife-16",
    "Nhạc to quá, tôi nghe không rõ.": "sv-nightlife-17",
    "Có thể nhỏ nhạc xuống một chút không?": "sv-nightlife-18",
    "Quán có nhạc sống tối nay không?": "sv-nightlife-19",
    "Mấy giờ ban nhạc bắt đầu chơi?": "sv-nightlife-20",
    "Ở đây có hát karaoke không?": "sv-nightlife-21",
    "Cho tôi đăng ký một phòng karaoke.": "sv-nightlife-22",
    "Phòng này tính theo giờ hay theo phòng?": "sv-nightlife-23",
    "Một giờ bao nhiêu tiền?": "sv-nightlife-24",
    "Cho tôi thêm đá.": "sv-nightlife-25",
    "Cho tôi thêm chanh.": "sv-nightlife-26",
    "Có ống hút không?": "sv-nightlife-27",
    "Ở đây có nước lọc sẵn không?": "sv-nightlife-28",
    "Cho tôi xin tờ khăn giấy.": "sv-nightlife-29",
    "Nhà vệ sinh nằm ở đâu?": "sv-nightlife-30",
    "Có chỗ gửi xe không?": "sv-nightlife-31",
    "Gửi xe mất bao nhiêu tiền?": "sv-nightlife-32",
    "Tính tiền cho tôi.": "sv-nightlife-33",
    "Tổng cộng bao nhiêu?": "sv-nightlife-34",
    "Ở đây có nhận thẻ không?": "sv-nightlife-35",
    "Có trả bằng mã QR được không?": "sv-nightlife-36",
    "Xin lỗi, hình như tính nhầm rồi.": "sv-nightlife-37",
    "Tôi chỉ gọi hai ly thôi.": "sv-nightlife-38",
    "Cho tôi xin hóa đơn riêng của bàn này nhé.": "sv-nightlife-39",
    "Có chia hóa đơn riêng cho từng người được không?": "sv-nightlife-40",
    "Món này có cồn không?": "sv-nightlife-41",
    "Tôi không uống được rượu mạnh.": "sv-nightlife-42",
    "Có loại bia không cồn không?": "sv-nightlife-43",
    "Uống thêm một ly nữa nhé!": "sv-nightlife-44",
    "Một, hai, ba, dzô!": "sv-nightlife-45",
    "Tôi phải về sớm, mai còn đi làm.": "sv-nightlife-46",
    "Không uống được nữa đâu, cảm ơn.": "sv-nightlife-47",
    "Tôi lái xe nên không uống.": "sv-nightlife-48",
    "Gọi giúp tôi một chiếc taxi về nhà.": "sv-nightlife-49",
    "Có xe công nghệ nào chở được năm người không?": "sv-nightlife-50",
    "Tối nay có chương trình giảm giá gì không?": "sv-nightlife-51",
    "Giờ nào là giờ vắng khách nhất?": "sv-nightlife-52",
    "Quán này đông quá, mình sang quán bên kia đi.": "sv-nightlife-53",
    "Có bàn vip không?": "sv-nightlife-54",
    "Đặt trước bàn thì có cần đặt cọc không?": "sv-nightlife-55",
    "Tôi muốn đặt bàn cho tối thứ bảy.": "sv-nightlife-56",
    "Có bàn gần sân khấu không?": "sv-nightlife-57",
    "Chúng tôi đến muộn hơn giờ đặt bàn khoảng hai mươi phút.": "sv-nightlife-58",
    "Bạn có thể giữ bàn cho chúng tôi đến tám rưỡi không?": "sv-nightlife-59",
    "Quán này có quy định mang giày vào không?": "sv-nightlife-60",
    "Tôi để quên điện thoại ở bàn, bạn thấy không?": "sv-nightlife-61",
    "Có người nhặt được ví của tôi không?": "sv-nightlife-62",
    "Nhạc này hay quá, là bài gì vậy?": "sv-nightlife-63",
    "Bạn biết tên ca sĩ hát bài này không?": "sv-nightlife-64",
    "Đèn tối quá, tôi không chụp ảnh rõ.": "sv-nightlife-65",
    "Cho tôi chụp một tấm ảnh chung nhé.": "sv-nightlife-66",
    "Có thể nhờ nhân viên chụp giúp không?": "sv-nightlife-67",
    "Ở gần đây có chỗ nào hay chơi tối không?": "sv-nightlife-68",
    "Phố đêm này có lễ hội gì không?": "sv-nightlife-69",
    "Có chợ đêm nào gần đây không?": "sv-nightlife-70",
    "Chợ đêm này mở đến mấy giờ vậy?": "sv-nightlife-71",
    "Có quán ăn khuya nào quanh đây không?": "sv-nightlife-72",
    "Tôi muốn ăn phở khuya.": "sv-nightlife-73",
    "Có quán bánh mì kẹp nào mở khuya không?": "sv-nightlife-74",
    "Quán này có bán mang về không?": "sv-nightlife-75",
    "Cho tôi gói mang về.": "sv-nightlife-76",
    "Có ghế ngoài vỉa hè không?": "sv-nightlife-77",
    "Ngồi vỉa hè có bị phạt không?": "sv-nightlife-78",
    "Ở đây có quy định gì về giờ đóng cửa không?": "sv-nightlife-79",
    "Mấy giờ quán đóng cửa?": "sv-nightlife-80",
    "Tôi cần gọi cấp cứu.": "sv-nightlife-81",
    "Bạn của tôi bị say rượu rồi.": "sv-nightlife-82",
    "Cho bạn tôi uống chút nước ấm nhé.": "sv-nightlife-83",
    "Có nhân viên y tế ở quán không?": "sv-nightlife-84",
    "Tôi bị đau đầu vì tiếng nhạc quá to.": "sv-nightlife-85",
    "Tôi muốn rời khỏi đây, ồn quá.": "sv-nightlife-86",
    "Cảm ơn hai bạn đã tiếp đón nhiệt tình!": "sv-nightlife-87",
    "Lần sau chúng tôi sẽ quay lại quán này.": "sv-nightlife-88",
    "Trong quán có karaoke sẵn không?": "sv-nightlife-89",
    "Phòng karaoke có điều hòa không?": "sv-nightlife-90",
    "Cho tôi xem danh sách bài hát.": "sv-nightlife-91",
    "Có thể điều chỉnh âm lượng micro được không?": "sv-nightlife-92",
    "Có micro không dây không?": "sv-nightlife-93",
    "Chúng tôi muốn thêm mười lăm phút nữa.": "sv-nightlife-94",
    "Hết giờ rồi, tính tiền phòng giúp tôi.": "sv-nightlife-95",
    "Có tính phí bảo vệ không?": "sv-nightlife-96",
    "Tôi muốn thanh toán bằng chuyển khoản.": "sv-nightlife-97",
    "Cho tôi xin số tài khoản của quán.": "sv-nightlife-98",
    "Cô ấy say rồi, giúp tôi gọi xe về nhà cô ấy nhé.": "sv-nightlife-99",
    "Cảm ơn, tối nay rất vui!": "sv-nightlife-100",
    "Gửi thường mất bao lâu?": "sv-post-06",
    "Có dịch vụ chuyển phát nhanh không?": "sv-post-07",
    "Tôi muốn gửi hàng trong ngày.": "sv-post-08",
    "Phí gửi là bao nhiêu?": "sv-post-09",
    "Gửi đi nước ngoài thì tính thế nào?": "sv-post-10",
    "Tôi muốn gửi bưu kiện đi Đà Lạt.": "sv-post-11",
    "Có tính theo trọng lượng hay theo kích thước?": "sv-post-12",
    "Hộp này có được không hay phải mua hộp mới?": "sv-post-13",
    "Có bán hộp giấy đóng gói không?": "sv-post-14",
    "Cho tôi một cuộn băng keo.": "sv-post-15",
    "Có bọt xốp chống sốc không?": "sv-post-16",
    "Làm ơn gói kỹ giúp tôi.": "sv-post-17",
    "Bên trong có đồ dễ vỡ.": "sv-post-18",
    "Tôi muốn mua bảo hiểm cho bưu kiện.": "sv-post-19",
    "Nếu mất hàng thì được bồi thường thế nào?": "sv-post-20",
    "Cho tôi điền mẫu đơn gửi hàng.": "sv-post-21",
    "Tôi phải ghi địa chỉ người nhận ở đâu?": "sv-post-22",
    "Số điện thoại người gửi tôi ghi ở đâu?": "sv-post-23",
    "Địa chỉ này có đúng chính tả không?": "sv-post-24",
    "Tôi muốn gửi thư bảo đảm có ký nhận.": "sv-post-25",
    "Thư này cần bao nhiêu tem?": "sv-post-26",
    "Mua cho tôi mười con tem.": "sv-post-27",
    "Tem này có giá bao nhiêu?": "sv-post-28",
    "Tôi muốn gửi thư đi Úc.": "sv-post-29",
    "Thư mất khoảng mấy ngày thì tới?": "sv-post-30",
    "Có theo dõi được đơn hàng không?": "sv-post-31",
    "Cho tôi xin mã vận đơn.": "sv-post-32",
    "Tôi muốn kiểm tra tình trạng bưu kiện.": "sv-post-33",
    "Bưu kiện của tôi gửi hôm thứ hai chưa?": "sv-post-34",
    "Hàng chưa đến, tôi muốn phản ánh.": "sv-post-35",
    "Tôi muốn đổi địa chỉ người nhận.": "sv-post-36",
    "Có thể hủy đơn gửi không?": "sv-post-37",
    "Tôi muốn gửi tiền qua bưu điện.": "sv-post-38",
    "Dịch vụ chuyển tiền có nhanh không?": "sv-post-39",
    "Người nhận cần giấy tờ gì để nhận tiền?": "sv-post-40",
    "Tôi không mang căn cước, có được không?": "sv-post-41",
    "Tôi đến nhận bưu kiện.": "sv-post-42",
    "Đây là giấy báo nhận hàng của tôi.": "sv-post-43",
    "Bưu kiện của tôi nặng gần mười ký.": "sv-post-44",
    "Tôi có thể mang xe đến lấy hàng không?": "sv-post-45",
    "Bên giao hàng có đến lấy tại nhà không?": "sv-post-46",
    "Phí lấy hàng tận nơi là bao nhiêu?": "sv-post-47",
    "Tôi muốn hẹn giờ giao hàng.": "sv-post-48",
    "Người nhận không có nhà, xin giao lại chiều mai.": "sv-post-49",
    "Có thể giao vào giờ hành chính không?": "sv-post-50",
    "Địa chỉ nhà tôi hẻm nhỏ, xe tải vào không được.": "sv-post-51",
    "Cho tôi xin số điện thoại bưu cục.": "sv-post-52",
    "Bưu cục này làm việc đến mấy giờ?": "sv-post-53",
    "Chủ nhật bưu cục có mở không?": "sv-post-54",
    "Nghỉ trưa bưu cục có làm việc không?": "sv-post-55",
    "Tôi phải xếp hàng ở quầy nào?": "sv-post-56",
    "Cho tôi số thứ tự.": "sv-post-57",
    "Hàng của tôi bị móp méo.": "sv-post-58",
    "Tôi muốn mở bưu kiện kiểm tra trước khi nhận.": "sv-post-59",
    "Tôi không nhận hàng vì bị vỡ.": "sv-post-60",
    "Hàng này không đúng mô tả.": "sv-post-61",
    "Tôi muốn gửi trả lại hàng.": "sv-post-62",
    "Tôi phải trả phí trả hàng không?": "sv-post-63",
    "Có tính phí lưu kho không?": "sv-post-64",
    "Tôi muốn lấy lại bưu kiện chưa gửi đi.": "sv-post-65",
    "Hóa đơn gửi hàng tôi để quên ở đây.": "sv-post-66",
    "Cho tôi ký tên ở ô nào?": "sv-post-67",
    "Tôi đã đóng gói kỹ rồi.": "sv-post-68",
    "Có giới hạn trọng lượng cho một bưu kiện không?": "sv-post-69",
    "Hàng dễ cháy có gửi được không?": "sv-post-70",
    "Tôi muốn gửi quần áo cho con ở Sài Gòn.": "sv-post-71",
    "Mấy chiếc áo này có vượt quá kích thước không?": "sv-post-72",
    "Có dịch vụ gửi tiết kiệm không?": "sv-post-73",
    "Tôi muốn gửi chuyển phát nhanh hỏa tốc.": "sv-post-74",
    "Chuyển phát nhanh có phát trong ngày chủ nhật không?": "sv-post-75",
    "Bao lâu thì có tin nhắn báo giao hàng?": "sv-post-76",
    "Số điện thoại nào sẽ nhận tin báo?": "sv-post-77",
    "Tôi muốn đóng thêm nắp hộp.": "sv-post-78",
    "Có cần dán nhãn phân loại không?": "sv-post-79",
    "Tôi ghi số điện thoại người nhận bằng bút chì được không?": "sv-post-80",
    "Bút bi ở quầy có dùng chung không?": "sv-post-81",
    "Có chỗ ngồi chờ không?": "sv-post-82",
    "Bưu cục gần nhất ở đâu?": "sv-post-83",
    "Tôi muốn gửi một phong bì tài liệu.": "sv-post-84",
    "Tài liệu này có cần công chứng không?": "sv-post-85",
    "Xin hãy niêm phong phong bì này.": "sv-post-86",
    "Giấy tờ tùy thân của tôi đây.": "sv-post-87",
    "Tôi muốn lấy biên lai.": "sv-post-88",
    "Biên lai ghi sai số điện thoại rồi.": "sv-post-89",
    "Tôi muốn gửi hàng bằng tài khoản của công ty.": "sv-post-90",
    "Có xuất hóa đơn đỏ không?": "sv-post-91",
    "Hàng của tôi đã xuất kho chưa?": "sv-post-92",
    "Đơn này đang ở bưu cục nào?": "sv-post-93",
    "Xin nhắn tin khi hàng về bưu cục.": "sv-post-94",
    "Tôi được giữ hàng tại bưu cục bao nhiêu ngày?": "sv-post-95",
    "Hết hạn lưu kho thì hàng đi đâu?": "sv-post-96",
    "Có cần gọi trước khi đến lấy hàng không?": "sv-post-97",
    "Cảm ơn, phiếu này là của tôi rồi chứ?": "sv-post-98",
    "Tôi muốn gửi hàng gấp trước mười giờ.": "sv-post-99",
    "Có giao hàng đến khách sạn không?": "sv-post-100",
    "Tiền nước một khối bao nhiêu tiền?": "sv-rent-06",
    "Phí quản lý là bao nhiêu?": "sv-rent-07",
    "Phí gửi xe tính thế nào?": "sv-rent-08",
    "Tôi cần đặt cọc bao nhiêu tiền?": "sv-rent-09",
    "Đặt cọc bao nhiêu tháng?": "sv-rent-10",
    "Có hợp đồng thuê nhà không?": "sv-rent-11",
    "Hợp đồng ký tối thiểu bao lâu?": "sv-rent-12",
    "Tôi muốn thuê sáu tháng.": "sv-rent-13",
    "Tôi có thể xem phòng trước không?": "sv-rent-14",
    "Phòng này rộng bao nhiêu mét vuông?": "sv-rent-15",
    "Có ban công không?": "sv-rent-16",
    "Phòng có điều hòa không?": "sv-rent-17",
    "Có nóng lạnh không?": "sv-rent-18",
    "Nhà có thang máy không?": "sv-rent-19",
    "Có chỗ nấu ăn không?": "sv-rent-20",
    "Có máy giặt không?": "sv-rent-21",
    "Có tủ lạnh không?": "sv-rent-22",
    "Giường tủ đã có sẵn chưa?": "sv-rent-23",
    "Nội thất có bị hỏng gì không?": "sv-rent-24",
    "Tôi chụp ảnh hiện trạng được không?": "sv-rent-25",
    "Có được nuôi thú cưng không?": "sv-rent-26",
    "Có được nấu ăn không?": "sv-rent-27",
    "Có quy định giờ giấc gì không?": "sv-rent-28",
    "Quán cà phê dưới nhà có ồn không?": "sv-rent-29",
    "Khu này có an ninh không?": "sv-rent-30",
    "Chủ nhật có bị mất nước không?": "sv-rent-31",
    "Điện sinh hoạt có ổn định không?": "sv-rent-32",
    "Wifi đã có chưa?": "sv-rent-33",
    "Tiền cọc được trả lại khi tôi trả phòng chứ?": "sv-rent-34",
    "Điều kiện gì để được hoàn cọc?": "sv-rent-35",
    "Nếu tôi trả phòng sớm thì sao?": "sv-rent-36",
    "Tôi có thể sơn lại tường được không?": "sv-rent-37",
    "Tôi muốn lắp thêm kệ trong phòng, có được không?": "sv-rent-38",
    "Có cần báo trước khi sửa chữa không?": "sv-rent-39",
    "Đường ống nước bị rò, chủ nhà sửa giúp nhé.": "sv-rent-40",
    "Điều hòa chảy nước, anh sửa giúp tôi.": "sv-rent-41",
    "Vòi nước bị tắc, tôi muốn báo sửa.": "sv-rent-42",
    "Bóng đèn hành lang cháy rồi.": "sv-rent-43",
    "Có thể thay khóa mới không?": "sv-rent-44",
    "Chìa khóa tôi làm mất một cái.": "sv-rent-45",
    "Tôi muốn làm thêm một chìa khóa dự phòng.": "sv-rent-46",
    "Khách đến chơi có được ở lại qua đêm không?": "sv-rent-47",
    "Tôi muốn đăng ký tạm trú.": "sv-rent-48",
    "Chủ nhà có làm giấy tờ tạm trú giúp không?": "sv-rent-49",
    "Cho tôi xin bản sao hợp đồng.": "sv-rent-50",
    "Tôi cần hóa đơn tiền thuê để công ty thanh toán.": "sv-rent-51",
    "Tiền thuê trả vào đầu tháng hay cuối tháng?": "sv-rent-52",
    "Tôi chuyển khoản tiền thuê được không?": "sv-rent-53",
    "Cho tôi xin số tài khoản của anh.": "sv-rent-54",
    "Chậm thanh toán vài ngày có sao không?": "sv-rent-55",
    "Có phụ phí gì ngoài tiền thuê không?": "sv-rent-56",
    "Điện nước tôi tự đi đóng hay chủ nhà thu?": "sv-rent-57",
    "Có đồng hồ điện riêng cho từng phòng không?": "sv-rent-58",
    "Tôi muốn xem chỉ số công tơ điện lúc nhận phòng.": "sv-rent-59",
    "Trong nhà có camera không?": "sv-rent-60",
    "Có thể để xe máy dưới hầm không?": "sv-rent-61",
    "Mỗi phòng được gửi mấy xe?": "sv-rent-62",
    "Nhà này có mấy phòng cho thuê?": "sv-rent-63",
    "Có chung chủ không?": "sv-rent-64",
    "Tôi muốn thuê nguyên căn.": "sv-rent-65",
    "Căn nhà có mấy phòng ngủ?": "sv-rent-66",
    "Nhà vệ sinh riêng hay dùng chung?": "sv-rent-67",
    "Nước nóng dùng bằng bình nóng lạnh phải không?": "sv-rent-68",
    "Khu này gần chợ không?": "sv-rent-69",
    "Gần đây có trạm xe buýt không?": "sv-rent-70",
    "Từ đây đi quận một mất bao lâu?": "sv-rent-71",
    "Tôi muốn nâng cấp hợp đồng lên một năm.": "sv-rent-72",
    "Tôi muốn chuyển sang phòng lớn hơn.": "sv-rent-73",
    "Có phòng nào trống vào tháng sau không?": "sv-rent-74",
    "Tôi muốn giới thiệu bạn tôi đến thuê.": "sv-rent-75",
    "Tôi sắp chuyển đi, cần báo trước bao lâu?": "sv-rent-76",
    "Tôi muốn trả phòng vào cuối tháng.": "sv-rent-77",
    "Chúng ta hẹn giờ bàn giao phòng nhé.": "sv-rent-78",
    "Tôi đã dọn dẹp sạch sẽ trước khi trả phòng.": "sv-rent-79",
    "Tôi muốn chủ nhà kiểm tra hiện trạng cùng tôi.": "sv-rent-80",
    "Có bị trừ tiền gì vào tiền cọc không?": "sv-rent-81",
    "Tôi xin lại tiền cọc bằng chuyển khoản nhé.": "sv-rent-82",
    "Biên bản bàn giao ghi rõ đồ đạc trong phòng.": "sv-rent-83",
    "Máy giặt bị hỏng từ tuần trước.": "sv-rent-84",
    "Tôi muốn báo cáo một vấn đề về điện.": "sv-rent-85",
    "Cầu dao cứ nhảy liên tục.": "sv-rent-86",
    "Phòng bị dột khi trời mưa lớn.": "sv-rent-87",
    "Tường nhà bị ẩm mốc.": "sv-rent-88",
    "Tôi muốn xin chủ nhà đến xem trực tiếp.": "sv-rent-89",
    "Chủ nhà có ở cùng tòa nhà không?": "sv-rent-90",
    "Tôi muốn gọi bảo vệ để hỏi thăm.": "sv-rent-91",
    "Có quy định về tiếng ồn sau mười giờ không?": "sv-rent-92",
    "Tôi muốn thuê chỗ để xe riêng.": "sv-rent-93",
    "Giá này còn thương lượng được không?": "sv-rent-94",
    "Tôi muốn thuê luôn cả chỗ đậu ô tô.": "sv-rent-95",
    "Anh có bớt cho tôi một chút tiền cọc không?": "sv-rent-96",
    "Tôi sẽ chuyển cọc ngay khi ký hợp đồng.": "sv-rent-97",
    "Hôm nay tôi có thể nhận phòng luôn không?": "sv-rent-98",
    "Địa chỉ căn hộ này ghi thế nào?": "sv-rent-99",
    "Cảm ơn anh, tôi sẽ sắp xếp đến xem nhà chiều nay.": "sv-rent-100",
    "Đừng cắt quá ngắn nhé.": "sv-salon-06",
    "Cắt bằng kéo hay bằng máy?": "sv-salon-07",
    "Cắt theo mẫu này giúp tôi.": "sv-salon-08",
    "Kiểu này có hợp với khuôn mặt tôi không?": "sv-salon-09",
    "Tôi muốn gội đầu.": "sv-salon-10",
    "Có gội đầu kèm massage không?": "sv-salon-11",
    "Gội xong có sấy khô không?": "sv-salon-12",
    "Tôi muốn sấy tạo kiểu.": "sv-salon-13",
    "Hấp dầu cho tóc giúp tôi.": "sv-salon-14",
    "Tóc tôi bị khô, có liệu trình nào phù hợp không?": "sv-salon-15",
    "Tôi muốn nhuộm tóc.": "sv-salon-16",
    "Nhuộm màu này có cần tẩy tóc không?": "sv-salon-17",
    "Màu nâu hạt dẻ có hợp không?": "sv-salon-18",
    "Màu này có bền không?": "sv-salon-19",
    "Tôi bị dị ứng da đầu, cần test trước không?": "sv-salon-20",
    "Tôi muốn uốn tóc.": "sv-salon-21",
    "Uốn xoăn lọn lớn nhé.": "sv-salon-22",
    "Uốn duỗi bao nhiêu tiền?": "sv-salon-23",
    "Tôi muốn duỗi thẳng tóc.": "sv-salon-24",
    "Có bảng giá dịch vụ không?": "sv-salon-25",
    "Cắt tóc nam bao nhiêu tiền?": "sv-salon-26",
    "Gội và cắt tổng cộng bao nhiêu?": "sv-salon-27",
    "Có thẻ hội viên không?": "sv-salon-28",
    "Thanh toán bằng chuyển khoản được không?": "sv-salon-29",
    "Cho tôi xin hóa đơn của tiệm nhé.": "sv-salon-30",
    "Tôi phải chờ bao lâu?": "sv-salon-31",
    "Tôi có cần đặt lịch trước không?": "sv-salon-32",
    "Tôi muốn đặt lịch cho thứ bảy.": "sv-salon-33",
    "Tôi có hẹn lúc ba giờ chiều.": "sv-salon-34",
    "Hôm nay còn chỗ trống không?": "sv-salon-35",
    "Tiệm mấy giờ đóng cửa?": "sv-salon-36",
    "Tôi muốn cắt tóc cho con trai tôi.": "sv-salon-37",
    "Bé muốn cắt tóc ngắn gọn.": "sv-salon-38",
    "Bé sợ tiếng máy cắt tóc, làm ơn nhẹ tay nhé.": "sv-salon-39",
    "Tôi muốn cạo râu.": "sv-salon-40",
    "Cạo mặt cho tôi luôn nhé.": "sv-salon-41",
    "Râu này cần tỉa gọn hai bên.": "sv-salon-42",
    "Tôi muốn cắt tóc mái ngang.": "sv-salon-43",
    "Tóc mái cắt hơi ngắn rồi.": "sv-salon-44",
    "Tôi muốn tóc bên này ngắn hơn bên kia một chút.": "sv-salon-45",
    "Hai bên cắt gọn, phía trên để dài.": "sv-salon-46",
    "Để nguyên độ dài phần trên nhé.": "sv-salon-47",
    "Tôi muốn tóc có layer.": "sv-salon-48",
    "Tôi muốn xõa ngang vai.": "sv-salon-49",
    "Cắt xong tôi có thể để vậy về không?": "sv-salon-50",
    "Cần thêm nước dưỡng tóc không?": "sv-salon-51",
    "Hãy dùng dầu gội nhẹ cho da đầu nhạy cảm.": "sv-salon-52",
    "Nước hơi nóng, làm ơn cho ấm vừa thôi.": "sv-salon-53",
    "Khăn hơi nóng, anh xem lại giúp.": "sv-salon-54",
    "Cho tôi xem kết quả phía sau bằng gương.": "sv-salon-55",
    "Có thể cắt thêm một chút ở sau gáy không?": "sv-salon-56",
    "Tóc này sấy khô có xù không?": "sv-salon-57",
    "Tôi muốn tạo xoăn bằng máy sấy.": "sv-salon-58",
    "Tôi muốn ép tóc tự nhiên, không bị cứng.": "sv-salon-59",
    "Hóa chất này có gây hại cho tóc không?": "sv-salon-60",
    "Tôi từng nhuộm tóc một tháng trước.": "sv-salon-61",
    "Tóc tôi mới uốn cách đây hai tuần.": "sv-salon-62",
    "Tôi muốn đổi kiểu tóc cho gọn gàng đi làm.": "sv-salon-63",
    "Tôi muốn kiểu tóc giống trong hình này.": "sv-salon-64",
    "Màu tóc hiện tại có tẩy được đều không?": "sv-salon-65",
    "Tôi muốn nhuộm highlight ở vài lọn.": "sv-salon-66",
    "Nhuộm tóc mất bao lâu?": "sv-salon-67",
    "Có cần gội lại sau khi nhuộm không?": "sv-salon-68",
    "Bao lâu thì nên nhuộm lại?": "sv-salon-69",
    "Tôi muốn gội thảo dược bạc hà.": "sv-salon-70",
    "Gội đầu bằng thảo dược có mát không?": "sv-salon-71",
    "Tiệm có bán dầu gội về nhà không?": "sv-salon-72",
    "Sản phẩm này dùng được cho tóc nhuộm không?": "sv-salon-73",
    "Tôi muốn mua một chai dầu xả.": "sv-salon-74",
    "Keo tạo kiểu này giữ được bao lâu?": "sv-salon-75",
    "Có xịt giữ nếp tóc không?": "sv-salon-76",
    "Tôi muốn là tóc thẳng tự nhiên.": "sv-salon-77",
    "Làm ơn đừng xịt nước hoa mạnh nhé.": "sv-salon-78",
    "Tôi có da đầu nhạy cảm.": "sv-salon-79",
    "Tôi bị gàu, có cách nào xử lý không?": "sv-salon-80",
    "Tôi muốn tư vấn kiểu tóc phù hợp.": "sv-salon-81",
    "Tóc tôi mỏng nên cần kiểu làm dày tóc hơn.": "sv-salon-82",
    "Tôi muốn cắt tóc ngắn cho mùa hè.": "sv-salon-83",
    "Tiệm có chỗ gửi xe không?": "sv-salon-84",
    "Nhà vệ sinh ở đâu?": "sv-salon-85",
    "Có nước uống không?": "sv-salon-86",
    "Tôi đổi ý rồi, không uốn nữa.": "sv-salon-87",
    "Cho tôi hủy lịch hẹn chiều nay nhé.": "sv-salon-88",
    "Tôi muốn dời lịch sang ngày mai.": "sv-salon-89",
    "Tiệm có trang điểm kèm không?": "sv-salon-90",
    "Tôi muốn trang điểm nhẹ đi tiệc.": "sv-salon-91",
    "Tôi muốn thử màu này trước trên một lọn tóc.": "sv-salon-92",
    "Như vậy là ổn rồi, cảm ơn anh.": "sv-salon-93",
    "Cho tôi xem lại phần tóc đằng sau lần nữa.": "sv-salon-94",
    "Tôi muốn để tóc tự nhiên không tạo kiểu.": "sv-salon-95",
    "Cắt tóc xong tôi thấy hài lòng lắm.": "sv-salon-96",
    "Lần sau tôi sẽ giới thiệu bạn đến tiệm.": "sv-salon-97",
    "Tôi muốn mua gói chăm sóc tóc ba tháng.": "sv-salon-98",
    "Tiệm này có nhận học viên không?": "sv-salon-99",
    "Cảm ơn, tóc đẹp quá!": "sv-salon-100",
    "Phải ra bến trước giờ khởi hành bao lâu?": "sv-boat-06",
    "Cửa ra bến số mấy?": "sv-boat-07",
    "Bến phà nằm ở đâu?": "sv-boat-08",
    "Tôi đi taxi đến bến phà mất bao lâu?": "sv-boat-09",
    "Mua vé ở quầy nào?": "sv-boat-10",
    "Có bán vé online không?": "sv-boat-11",
    "Vé khứ hồi rẻ hơn không?": "sv-boat-12",
    "Trẻ em có được giảm giá không?": "sv-boat-13",
    "Trẻ dưới bao nhiêu tuổi thì không cần vé?": "sv-boat-14",
    "Vé có ghi số ghế không?": "sv-boat-15",
    "Tôi muốn đổi sang chuyến chiều.": "sv-boat-16",
    "Tôi muốn hoàn vé, có được không?": "sv-boat-17",
    "Phí hoàn vé là bao nhiêu?": "sv-boat-18",
    "Chuyến này đi mất bao lâu?": "sv-boat-19",
    "Tàu có cập bến đúng giờ không?": "sv-boat-20",
    "Trời giông có chạy tàu không?": "sv-boat-21",
    "Sóng có lớn không?": "sv-boat-22",
    "Chuyến hôm nay có bị hoãn không?": "sv-boat-23",
    "Tôi có thể mang xe máy lên phà không?": "sv-boat-24",
    "Giá vé cho xe máy là bao nhiêu?": "sv-boat-25",
    "Ô tô thì tính phí thế nào?": "sv-boat-26",
    "Tôi muốn gửi xe ở bến.": "sv-boat-27",
    "Bãi gửi xe có mái che không?": "sv-boat-28",
    "Chỗ ngồi hạng phổ thông ở đâu?": "sv-boat-29",
    "Có hạng vé nằm không?": "sv-boat-30",
    "Tôi muốn đổi sang vé nằm.": "sv-boat-31",
    "Có phòng riêng trên tàu không?": "sv-boat-32",
    "Trên tàu có bán đồ ăn không?": "sv-boat-33",
    "Nước uống trên tàu có tính phí không?": "sv-boat-34",
    "Nhà vệ sinh trên tàu ở đâu?": "sv-boat-35",
    "Có áo phao không?": "sv-boat-36",
    "Tôi muốn mượn một áo phao cho trẻ em.": "sv-boat-37",
    "Tôi hay bị say sóng, có thuốc không?": "sv-boat-38",
    "Có túi nôn ở đâu?": "sv-boat-39",
    "Tôi cảm thấy chóng mặt.": "sv-boat-40",
    "Xin cho tôi chỗ ngồi gần cửa.": "sv-boat-41",
    "Sau khi ăn sáng, tôi đi làm.": "pt-b-83-ex1",
    "Sau khi tắm, tôi uống trà.": "pt-b-83-ex2",
    "Có cần đặt cọc không ạ?": "pt-t-88-ex1",
    "Có cần đặt cọc không, hay trả cuối kỳ?": "pt-t-88-ex2",
    "Tôi xin phép được phục vụ anh.": "pt-p-83-ex1",
    "Tôi xin phép được phục vụ chị và gia đình.": "pt-p-83-ex2",
    "Bạn có muốn uống trà đá ở quán trà đá sáng mai không?": "pt-qu-083-ex1",
    "Bạn có muốn uống trà đá ở quán nước vỉa hè sáng mai không?": "pt-qu-083-ex2",
    "Tôi nghĩ, cái áo này mới hơn.": "pt-op-083-ex1",
    "Tôi nghĩ, cái điện thoại này mới hơn.": "pt-op-083-ex2",
    "Hồi nhỏ tôi đến chợ hoa để mua hoa nên thấy hào hứng.": "pt-st-083-ex1",
    "Hồi nhỏ tôi đến công viên để tập thể dục nên thấy hào hứng.": "pt-st-083-ex2",
    "Tối thứ Sáu mình ăn bún chả ở quán bún chả nhé?": "pt-so-083-ex1",
    "Tối thứ Sáu mình ăn bún chả ở quán bún chả Hà Nội nhé?": "pt-so-083-ex2",
    "Tôi sẽ hoàn thành bản dịch ngày mai.": "pt-wo-083-ex1",
    "Em sẽ hoàn thành bản dịch ngày mai.": "pt-wo-083-ex2",
    "Tôi hay thấy hào hứng vào buổi chiều ở sân bay.": "pt-em-083-ex1",
    "Tôi hay thấy hào hứng vào buổi chiều ở bệnh viện.": "pt-em-083-ex2",
    "Mỗi sáng tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-083-ex1",
    "Mỗi sáng tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-083-ex2",
    "Tôi bị mất ngủ từ chiều qua nên phải đến bệnh viện.": "pt-he-079-ex1",
    "Tôi bị mất ngủ từ chiều qua nên phải đến phòng khám.": "pt-he-079-ex2",
    "Tôi sẽ kiểm tra email công việc ở khách sạn ngay bây giờ.": "pt-ph-079-ex1",
    "Tôi sẽ kiểm tra email công việc ở nhà bạn ngay bây giờ.": "pt-ph-079-ex2",
    "Tôi thấy thử ở bến xe này dễ dùng hơn nhiều.": "pt-cmp-079-ex1",
    "Tôi thấy chọn ở sân bay này dễ dùng hơn nhiều.": "pt-cmp-079-ex2",
    "Nếu chúng ta rảnh tối nay, chúng ta nên đi trường đại học một lần.": "pt-cond-078-ex1",
    "Nếu chúng ta rảnh tối nay, chúng ta nên đi khách sạn một lần.": "pt-cond-078-ex2",
    "Đừng gửi quá muộn nữa, hãy đi khám bác sĩ đi.": "pt-adv-078-ex1",
    "Đừng sửa quá muộn nữa, hãy đi khám bác sĩ đi.": "pt-adv-078-ex2",
    "Sau khi gửi xong, tôi sẽ đi dạo vào ngày nghỉ.": "pt-seq-078-ex1",
    "Sau khi sửa xong, tôi sẽ đi dạo vào ngày nghỉ.": "pt-seq-078-ex2",
    "Trước khi đi, nhớ khóa cửa.": "pt-b-84-ex1",
    "Trước khi ngủ, nhớ đánh răng.": "pt-b-84-ex2",
    "Tôi có thể đổi vé sang ngày mai không?": "pt-t-89-ex1",
    "Tôi có thể đổi vé sang chuyến chiều không?": "pt-t-89-ex2",
    "Xin lỗi, tôi sẽ làm ngay bây giờ.": "pt-p-84-ex1",
    "Xin lỗi, tôi sẽ làm ngay bây giờ, chỉ vài phút thôi.": "pt-p-84-ex2",
    "Bạn có muốn uống trà đá ở quán trà đá cuối tuần không?": "pt-qu-084-ex1",
    "Bạn có muốn uống trà đá ở quán nước vỉa hè cuối tuần không?": "pt-qu-084-ex2",
    "Tôi nghĩ, cái điện thoại này tốt hơn.": "pt-op-084-ex1",
    "Tôi nghĩ, cái áo này tốt hơn.": "pt-op-084-ex2",
    "Hồi nhỏ tôi đến thư viện để đọc sách nên thấy nhẹ nhõm.": "pt-st-084-ex1",
    "Hồi nhỏ tôi đến chợ Bến Thành để mua quà nên thấy nhẹ nhõm.": "pt-st-084-ex2",
    "Tối thứ Sáu mình ăn cơm tấm ở quán cơm tấm nhé?": "pt-so-084-ex1",
    "Tối thứ Sáu mình ăn cơm tấm ở quán cơm tấm Sài Gòn nhé?": "pt-so-084-ex2",
    "Tôi sẽ hoàn thành bản dịch tháng này.": "pt-wo-084-ex1",
    "Em sẽ hoàn thành bản dịch tháng này.": "pt-wo-084-ex2",
    "Tôi hay thấy hào hứng vào buổi tối ở bệnh viện.": "pt-em-084-ex1",
    "Tôi hay thấy hào hứng vào buổi tối ở đám cưới.": "pt-em-084-ex2",
    "Mỗi sáng tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-084-ex1",
    "Mỗi sáng tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-084-ex2",
    "Tôi bị mất ngủ từ sáng hôm kia nên phải đến phòng khám.": "pt-he-080-ex1",
    "Tôi bị mất ngủ từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-080-ex2",
    "Tôi sẽ kiểm tra email công việc ở nhà bạn hôm nay.": "pt-ph-080-ex1",
    "Tôi sẽ kiểm tra email công việc ở thư viện hôm nay.": "pt-ph-080-ex2",
    "Tôi thấy mang ở bến xe này nhanh hơn nhiều.": "pt-cmp-080-ex1",
    "Tôi thấy gặp ở sân bay này nhanh hơn nhiều.": "pt-cmp-080-ex2",
    "Nếu chúng ta rảnh sáng mai, chúng ta nên đi nhà ga một lần.": "pt-cond-079-ex1",
    "Nếu chúng ta rảnh sáng mai, chúng ta nên đi bến xe một lần.": "pt-cond-079-ex2",
    "Đừng thử quá muộn nữa, hãy thư giãn đầu óc đi.": "pt-adv-079-ex1",
    "Đừng chọn quá muộn nữa, hãy thư giãn đầu óc đi.": "pt-adv-079-ex2",
    "Sau khi thử xong, tôi sẽ đi dạo tối nay.": "pt-seq-079-ex1",
    "Sau khi chọn xong, tôi sẽ đi dạo tối nay.": "pt-seq-079-ex2",
    "Tôi đi ăn với bạn.": "pt-b-85-ex1",
    "Tôi nói chuyện với mẹ mỗi tối.": "pt-b-85-ex2",
    "Hoàn tiền được không ạ?": "pt-t-90-ex1",
    "Hoàn tiền được không, tôi đổi kế hoạch rồi.": "pt-t-90-ex2",
    "Tôi xin nhắc lại thời hạn là thứ Sáu.": "pt-p-85-ex1",
    "Tôi xin nhắc lại: ai cũng cần gửi báo cáo trước ngày mười.": "pt-p-85-ex2",
    "Bạn có muốn uống sinh tố xoài ở quán sinh tố hôm nay không?": "pt-qu-085-ex1",
    "Bạn có muốn uống sinh tố xoài ở quán nước trái cây hôm nay không?": "pt-qu-085-ex2",
    "Cá nhân tôi, quyển sách này hay hơn.": "pt-op-085-ex1",
    "Cá nhân tôi, cái điện thoại này hay hơn.": "pt-op-085-ex2",
    "Lần đầu tiên tôi đến hồ bơi để đi bơi nên thấy vui.": "pt-st-085-ex1",
    "Lần đầu tiên tôi đến nhà hát để xem kịch nên thấy vui.": "pt-st-085-ex2",
    "Tối thứ Sáu mình ăn bánh mì ở quán bánh mì nhé?": "pt-so-085-ex1",
    "Tối thứ Sáu mình ăn bánh mì ở xe bánh mì nhé?": "pt-so-085-ex2",
    "Tôi sẽ kiểm tra lại số liệu sáng mai.": "pt-wo-085-ex1",
    "Em sẽ kiểm tra lại số liệu sáng mai.": "pt-wo-085-ex2",
    "Tôi hay thấy hào hứng vào cuối tuần ở đám cưới.": "pt-em-085-ex1",
    "Tôi hay thấy hào hứng vào cuối tuần ở lớp học.": "pt-em-085-ex2",
    "Mỗi tối tôi hay mua rau ở chợ.": "pt-sh-085-ex1",
    "Mỗi tối tôi hay mua rau ở chợ đầu mối.": "pt-sh-085-ex2",
    "Tôi bị dị ứng từ hôm qua nên phải đến nhà thuốc.": "pt-he-081-ex1",
    "Tôi bị dị ứng từ hôm qua nên phải đến bệnh viện.": "pt-he-081-ex2",
    "Tôi sẽ kiểm tra email công việc ở thư viện lát nữa.": "pt-ph-081-ex1",
    "Tôi sẽ kiểm tra email công việc ở quán ăn lát nữa.": "pt-ph-081-ex2",
    "Tôi thấy ăn ở bến xe này chắc hơn nhiều.": "pt-cmp-081-ex1",
    "Tôi thấy uống ở sân bay này chắc hơn nhiều.": "pt-cmp-081-ex2",
    "Nếu chúng ta rảnh chiều nay, chúng ta nên đi sân bay một lần.": "pt-cond-080-ex1",
    "Nếu chúng ta rảnh chiều nay, chúng ta nên đi bưu điện một lần.": "pt-cond-080-ex2",
    "Đừng mang quá muộn nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-080-ex1",
    "Đừng gặp quá muộn nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-080-ex2",
    "Sau khi mang xong, tôi sẽ đi dạo chiều mai.": "pt-seq-080-ex1",
    "Sau khi dọn xong, tôi sẽ đi dạo chiều mai.": "pt-seq-080-ex2",
    "Ai cao nhất trong nhóm?": "pt-b-87-ex1",
    "Ai đến sớm nhất?": "pt-b-87-ex2",
    "Tôi muốn hủy đặt phòng ngày mai.": "pt-t-91-ex1",
    "Tôi muốn hủy đặt phòng, có mất phí không?": "pt-t-91-ex2",
    "Như đã trình bày, chi phí sẽ giảm mười phần trăm.": "pt-p-86-ex1",
    "Như đã trình bày, tiến độ đang rất tốt.": "pt-p-86-ex2",
    "Bạn có muốn uống sinh tố xoài ở quán sinh tố tối nay không?": "pt-qu-086-ex1",
    "Bạn có muốn uống sinh tố xoài ở quán nước trái cây tối nay không?": "pt-qu-086-ex2",
    "Cá nhân tôi, cái áo này rẻ hơn.": "pt-op-086-ex1",
    "Cá nhân tôi, cái túi này rẻ hơn.": "pt-op-086-ex2",
    "Lần đầu tiên tôi đến bãi biển để uống nước dừa nên thấy buồn.": "pt-st-086-ex1",
    "Lần đầu tiên tôi đến đường ven hồ để đi xe đạp nên thấy buồn.": "pt-st-086-ex2",
    "Tối thứ Sáu mình uống trà đá ở quán trà đá nhé?": "pt-so-086-ex1",
    "Tối thứ Sáu mình uống trà đá ở quán nước vỉa hè nhé?": "pt-so-086-ex2",
    "Tôi sẽ kiểm tra lại số liệu chiều nay.": "pt-wo-086-ex1",
    "Em sẽ kiểm tra lại số liệu chiều nay.": "pt-wo-086-ex2",
    "Tôi hay thấy hào hứng vào ngày nghỉ ở lớp học.": "pt-em-086-ex1",
    "Tôi hay thấy hào hứng vào ngày nghỉ ở nhà bà.": "pt-em-086-ex2",
    "Mỗi tối tôi hay mua đồ ăn ở siêu thị.": "pt-sh-086-ex1",
    "Mỗi tối tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-086-ex2",
    "Tôi bị dị ứng từ sáng nay nên phải đến bệnh viện.": "pt-he-082-ex1",
    "Tôi bị dị ứng từ sáng nay nên phải đến phòng khám.": "pt-he-082-ex2",
    "Tôi sẽ kiểm tra email công việc ở quán ăn sáng mai.": "pt-ph-082-ex1",
    "Tôi sẽ kiểm tra email công việc ở bến xe sáng mai.": "pt-ph-082-ex2",
    "Tôi thấy mua ở bến xe này mới hơn nhiều.": "pt-cmp-082-ex1",
    "Tôi thấy xem ở sân bay này mới hơn nhiều.": "pt-cmp-082-ex2",
    "Nếu chúng ta rảnh tuần sau, chúng ta nên đi ngân hàng một lần.": "pt-cond-081-ex1",
    "Nếu chúng ta rảnh tuần sau, chúng ta nên đi nhà thuốc một lần.": "pt-cond-081-ex2",
    "Đừng ăn quá sức nữa, hãy nghỉ ngơi đi.": "pt-adv-081-ex1",
    "Đừng uống quá sức nữa, hãy nghỉ ngơi đi.": "pt-adv-081-ex2",
    "Sau khi ăn xong, tôi sẽ đi dạo sáng chủ nhật.": "pt-seq-081-ex1",
    "Sau khi uống xong, tôi sẽ đi dạo sáng chủ nhật.": "pt-seq-081-ex2",
    "Cái nào ngon hơn?": "pt-b-88-ex1",
    "Cái nào rẻ hơn?": "pt-b-88-ex2",
    "Bao giờ tôi nhận được hàng ạ?": "pt-t-92-ex1",
    "Bao giờ tôi nhận được hàng, giao đến khách sạn được không?": "pt-t-92-ex2",
    "Về vấn đề này, tôi xin có ý kiến.": "pt-p-87-ex1",
    "Về vấn đề này, tôi xin có ý kiến ngắn gọn.": "pt-p-87-ex2",
    "Bạn có muốn uống sinh tố xoài ở quán sinh tố sáng mai không?": "pt-qu-087-ex1",
    "Bạn có muốn uống sinh tố xoài ở quán nước trái cây sáng mai không?": "pt-qu-087-ex2",
    "Cá nhân tôi, cái áo này đẹp hơn.": "pt-op-087-ex1",
    "Cá nhân tôi, cái túi này đẹp hơn.": "pt-op-087-ex2",
    "Lần đầu tiên tôi đến ngân hàng để đổi tiền nên thấy mệt.": "pt-st-087-ex1",
    "Lần đầu tiên tôi đến bưu điện để gửi bưu kiện nên thấy mệt.": "pt-st-087-ex2",
    "Tối thứ Sáu mình uống sinh tố xoài ở quán sinh tố nhé?": "pt-so-087-ex1",
    "Tối thứ Sáu mình uống sinh tố xoài ở quán nước trái cây nhé?": "pt-so-087-ex2",
    "Tôi sẽ kiểm tra lại số liệu tuần sau.": "pt-wo-087-ex1",
    "Em sẽ kiểm tra lại số liệu tuần sau.": "pt-wo-087-ex2",
    "Tôi hay thấy hào hứng mỗi tối ở nhà bà.": "pt-em-087-ex1",
    "Tôi hay thấy hào hứng mỗi tối ở thư viện.": "pt-em-087-ex2",
    "Mỗi tối tôi hay mua sách ở hiệu sách.": "pt-sh-087-ex1",
    "Mỗi tối tôi hay mua sách ở nhà sách cũ.": "pt-sh-087-ex2",
    "Tôi bị dị ứng từ tối qua nên phải đến phòng khám.": "pt-he-083-ex1",
    "Tôi bị dị ứng từ tối qua nên phải đến nhà thuốc.": "pt-he-083-ex2",
    "Tôi sẽ kiểm tra email công việc ở bến xe chiều nay.": "pt-ph-083-ex1",
    "Tôi sẽ kiểm tra email công việc ở rạp chiếu phim chiều nay.": "pt-ph-083-ex2",
    "Tôi thấy đọc ở bến xe này tốt hơn nhiều.": "pt-cmp-083-ex1",
    "Tôi thấy viết ở sân bay này tốt hơn nhiều.": "pt-cmp-083-ex2",
    "Nếu chúng ta rảnh ngày mai, chúng ta nên đi siêu thị một lần.": "pt-cond-082-ex1",
    "Nếu chúng ta rảnh ngày mai, chúng ta nên đi công viên một lần.": "pt-cond-082-ex2",
    "Đừng mua quá sức nữa, hãy uống thêm nước đi.": "pt-adv-082-ex1",
    "Đừng xem quá sức nữa, hãy uống thêm nước đi.": "pt-adv-082-ex2",
    "Sau khi mua xong, tôi sẽ đi dạo cuối tuần này.": "pt-seq-082-ex1",
    "Sau khi xem xong, tôi sẽ đi dạo cuối tuần này.": "pt-seq-082-ex2",
    "Tôi thích trà hơn cà phê.": "pt-b-89-ex1",
    "Tôi thích biển hơn núi.": "pt-b-89-ex2",
    "Cho tôi xin số điện thoại của khách sạn.": "pt-t-94-ex1",
    "Cho tôi xin số điện thoại để liên lạc nhé.": "pt-t-94-ex2",
    "Tôi xin phép được tóm tắt lại ba điểm chính.": "pt-p-88-ex1",
    "Tôi xin phép được tóm tắt lại nội dung vừa trao đổi.": "pt-p-88-ex2",
    "Bạn có muốn uống sinh tố xoài ở quán sinh tố cuối tuần không?": "pt-qu-088-ex1",
    "Bạn có muốn uống sinh tố xoài ở quán nước trái cây cuối tuần không?": "pt-qu-088-ex2",
    "Cá nhân tôi, cái túi này tiện hơn.": "pt-op-088-ex1",
    "Cá nhân tôi, cái điện thoại này tiện hơn.": "pt-op-088-ex2",
    "Lần đầu tiên tôi đến nhà ga để mua vé tàu nên thấy lo.": "pt-st-088-ex1",
    "Lần đầu tiên tôi đến tiệm cắt tóc để cắt tóc nên thấy lo.": "pt-st-088-ex2",
    "Tối thứ Sáu mình ăn tối ở nhà hàng nhé?": "pt-so-088-ex1",
    "Tối thứ Sáu mình ăn tối ở quán ăn gia đình nhé?": "pt-so-088-ex2",
    "Tôi sẽ kiểm tra lại số liệu trước thứ Sáu.": "pt-wo-088-ex1",
    "Em sẽ kiểm tra lại số liệu trước thứ Sáu.": "pt-wo-088-ex2",
    "Tôi hay thấy hào hứng vào sáng chủ nhật ở thư viện.": "pt-em-088-ex1",
    "Tôi hay thấy hào hứng vào sáng chủ nhật ở nhà.": "pt-em-088-ex2",
    "Mỗi tối tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-088-ex1",
    "Mỗi tối tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-088-ex2",
    "Tôi bị dị ứng từ hôm kia nên phải đến nhà thuốc.": "pt-he-084-ex1",
    "Tôi bị dị ứng từ hôm kia nên phải đến bệnh viện.": "pt-he-084-ex2",
    "Tôi sẽ kiểm tra email công việc ở rạp chiếu phim tối nay.": "pt-ph-084-ex1",
    "Tôi sẽ kiểm tra email công việc ở nhà tối nay.": "pt-ph-084-ex2",
    "Tôi thấy tìm ở bến xe này gọn hơn nhiều.": "pt-cmp-084-ex1",
    "Tôi thấy gọi ở sân bay này gọn hơn nhiều.": "pt-cmp-084-ex2",
    "Nếu chúng ta rảnh hôm nào, chúng ta nên đi bảo tàng một lần.": "pt-cond-083-ex1",
    "Nếu chúng ta rảnh hôm nào, chúng ta nên đi chợ Bến Thành một lần.": "pt-cond-083-ex2",
    "Đừng đọc quá sức nữa, hãy ngủ sớm đi.": "pt-adv-083-ex1",
    "Đừng viết quá sức nữa, hãy ngủ sớm đi.": "pt-adv-083-ex2",
    "Sau khi đọc xong, tôi sẽ đi dạo chiều thứ Sáu.": "pt-seq-083-ex1",
    "Sau khi viết xong, tôi sẽ đi dạo chiều thứ Sáu.": "pt-seq-083-ex2",
    "Cái này giống cái kia quá.": "pt-b-90-ex1",
    "Cái này giống cái kia, đúng không?": "pt-b-90-ex2",
    "Tôi gửi địa chỉ qua tin nhắn nhé, anh xem giúp.": "pt-t-95-ex1",
    "Tôi gửi địa chỉ qua tin nhắn nhé, có gì gọi mình.": "pt-t-95-ex2",
    "Xin anh cho biết ý kiến của mình.": "pt-p-89-ex1",
    "Xin chị cho biết ý kiến của mình về phương án này.": "pt-p-89-ex2",
    "Bạn có muốn ăn tối ở nhà hàng hôm nay không?": "pt-qu-089-ex1",
    "Bạn có muốn ăn tối ở quán ăn gia đình hôm nay không?": "pt-qu-089-ex2",
    "Cá nhân tôi, cái điện thoại này nhanh hơn.": "pt-op-089-ex1",
    "Cá nhân tôi, cái máy tính này nhanh hơn.": "pt-op-089-ex2",
    "Lần đầu tiên tôi đến tiệm giặt ủi để giặt quần áo nên thấy hồi hộp.": "pt-st-089-ex1",
    "Lần đầu tiên tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy hồi hộp.": "pt-st-089-ex2",
    "Tối thứ Sáu mình xem phim mới ở rạp chiếu phim nhé?": "pt-so-089-ex1",
    "Tối thứ Sáu mình xem phim mới ở rạp phim trong trung tâm thương mại nhé?": "pt-so-089-ex2",
    "Tôi sẽ kiểm tra lại số liệu ngày mai.": "pt-wo-089-ex1",
    "Em sẽ kiểm tra lại số liệu ngày mai.": "pt-wo-089-ex2",
    "Tôi hay thấy nhẹ nhõm vào buổi sáng ở sân bay.": "pt-em-089-ex1",
    "Tôi hay thấy nhẹ nhõm vào buổi sáng ở bệnh viện.": "pt-em-089-ex2",
    "Mỗi tối tôi hay mua giày ở tiệm giày.": "pt-sh-089-ex1",
    "Mỗi tối tôi hay mua giày ở tiệm giày dép.": "pt-sh-089-ex2",
    "Tôi bị dị ứng từ tuần trước nên phải đến bệnh viện.": "pt-he-085-ex1",
    "Tôi bị dị ứng từ tuần trước nên phải đến phòng khám.": "pt-he-085-ex2",
    "Tôi sẽ chụp ảnh màn hình ở nhà bây giờ.": "pt-ph-085-ex1",
    "Tôi sẽ chụp ảnh màn hình ở văn phòng bây giờ.": "pt-ph-085-ex2",
    "Tôi nghĩ hỏi ở bến xe này rẻ hơn nhiều.": "pt-cmp-085-ex1",
    "Tôi nghĩ đặt ở sân bay này rẻ hơn nhiều.": "pt-cmp-085-ex2",
    "Nếu chúng ta rảnh sáng chủ nhật, chúng ta nên đi hồ Hoàn Kiếm một lần.": "pt-cond-084-ex1",
    "Nếu chúng ta rảnh sáng chủ nhật, chúng ta nên đi bệnh viện một lần.": "pt-cond-084-ex2",
    "Đừng tìm quá sức nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-084-ex1",
    "Đừng gọi quá sức nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-084-ex2",
    "Sau khi tìm xong, tôi sẽ đi dạo tối thứ Bảy.": "pt-seq-084-ex1",
    "Sau khi gọi xong, tôi sẽ đi dạo tối thứ Bảy.": "pt-seq-084-ex2",
    "Cái này khác cái kia màu.": "pt-b-91-ex1",
    "Cái này khác cái kia giá.": "pt-b-91-ex2",
    "Tôi không quen ăn cay, làm nhẹ thôi nhé.": "pt-t-97-ex1",
    "Tôi không quen ăn cay, có món nào không cay không?": "pt-t-97-ex2",
    "Cảm ơn ý kiến quý báu của anh.": "pt-p-90-ex1",
    "Cảm ơn ý kiến quý báu của chị, chúng tôi sẽ ghi nhận.": "pt-p-90-ex2",
    "Bạn có muốn ăn tối ở nhà hàng tối nay không?": "pt-qu-090-ex1",
    "Bạn có muốn ăn tối ở quán ăn gia đình tối nay không?": "pt-qu-090-ex2",
    "Cá nhân tôi, quyển sách này dễ hơn.": "pt-op-090-ex1",
    "Cá nhân tôi, cái điện thoại này dễ hơn.": "pt-op-090-ex2",
    "Lần đầu tiên tôi đến phòng khám răng để khám răng nên thấy thoải mái.": "pt-st-090-ex1",
    "Lần đầu tiên tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy thoải mái.": "pt-st-090-ex2",
    "Tối thứ Sáu mình đi dạo ở bờ hồ nhé?": "pt-so-090-ex1",
    "Tối thứ Sáu mình đi dạo ở phố đi bộ nhé?": "pt-so-090-ex2",
    "Tôi sẽ kiểm tra lại số liệu tháng này.": "pt-wo-090-ex1",
    "Em sẽ kiểm tra lại số liệu tháng này.": "pt-wo-090-ex2",
    "Tôi hay thấy nhẹ nhõm vào buổi trưa ở bệnh viện.": "pt-em-090-ex1",
    "Tôi hay thấy nhẹ nhõm vào buổi trưa ở đám cưới.": "pt-em-090-ex2",
    "Mỗi tối tôi hay mua thuốc ở nhà thuốc.": "pt-sh-090-ex1",
    "Mỗi tối tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-090-ex2",
    "Tôi bị dị ứng từ trưa nay nên phải đến phòng khám.": "pt-he-086-ex1",
    "Tôi bị dị ứng từ trưa nay nên phải đến nhà thuốc.": "pt-he-086-ex2",
    "Tôi sẽ chụp ảnh màn hình ở văn phòng ngay bây giờ.": "pt-ph-086-ex1",
    "Tôi sẽ chụp ảnh màn hình ở quán cà phê ngay bây giờ.": "pt-ph-086-ex2",
    "Tôi nghĩ gửi ở bến xe này đẹp hơn nhiều.": "pt-cmp-086-ex1",
    "Tôi nghĩ sửa ở sân bay này đẹp hơn nhiều.": "pt-cmp-086-ex2",
    "Nếu cả nhà rảnh cuối tuần này, cả nhà nên đi trường đại học một lần.": "pt-cond-085-ex1",
    "Nếu cả nhà rảnh cuối tuần này, cả nhà nên đi khách sạn một lần.": "pt-cond-085-ex2",
    "Đừng hỏi quá sức nữa, hãy nói với người thân đi.": "pt-adv-085-ex1",
    "Đừng đặt quá sức nữa, hãy nói với người thân đi.": "pt-adv-085-ex2",
    "Sau khi hỏi xong, tôi sẽ gọi điện cho mẹ vào buổi sáng.": "pt-seq-085-ex1",
    "Sau khi đặt xong, tôi sẽ gọi điện cho mẹ vào buổi sáng.": "pt-seq-085-ex2",
    "Ở đây có nhiều quán ăn ngon.": "pt-b-92-ex1",
    "Ở đây có nhiều cây xanh.": "pt-b-92-ex2",
    "Tôi ăn chay, có món nào phù hợp không ạ?": "pt-t-98-ex1",
    "Tôi ăn chay, không ăn thịt và hải sản.": "pt-t-98-ex2",
    "Tôi sẽ báo cáo kết quả cho anh vào thứ Năm.": "pt-p-91-ex1",
    "Tôi sẽ báo cáo kết quả cho chị vào cuối tuần.": "pt-p-91-ex2",
    "Bạn có muốn ăn tối ở nhà hàng sáng mai không?": "pt-qu-091-ex1",
    "Bạn có muốn ăn tối ở quán ăn gia đình sáng mai không?": "pt-qu-091-ex2",
    "Cá nhân tôi, quyển sách này thú vị hơn.": "pt-op-091-ex1",
    "Cá nhân tôi, cái điện thoại này thú vị hơn.": "pt-op-091-ex2",
    "Lần đầu tiên tôi đến quán phở để ăn một tô phở nên thấy ngại.": "pt-st-091-ex1",
    "Lần đầu tiên tôi đến quán cà phê để uống một ly cà phê nên thấy ngại.": "pt-st-091-ex2",
    "Tối thứ Sáu mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-091-ex1",
    "Tối thứ Sáu mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-091-ex2",
    "Tôi sẽ xin nghỉ phép sáng mai.": "pt-wo-091-ex1",
    "Em sẽ xin nghỉ phép sáng mai.": "pt-wo-091-ex2",
    "Tôi hay thấy nhẹ nhõm vào buổi chiều ở đám cưới.": "pt-em-091-ex1",
    "Tôi hay thấy nhẹ nhõm vào buổi chiều ở lớp học.": "pt-em-091-ex2",
    "Mỗi tối tôi hay uống cà phê ở quán cà phê.": "pt-sh-091-ex1",
    "Mỗi tối tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-091-ex2",
    "Tôi bị dị ứng từ chiều qua nên phải đến nhà thuốc.": "pt-he-087-ex1",
    "Tôi bị dị ứng từ chiều qua nên phải đến bệnh viện.": "pt-he-087-ex2",
    "Tôi sẽ chụp ảnh màn hình ở quán cà phê hôm nay.": "pt-ph-087-ex1",
    "Tôi sẽ chụp ảnh màn hình ở trường hôm nay.": "pt-ph-087-ex2",
    "Tôi nghĩ thử ở bến xe này bền hơn nhiều.": "pt-cmp-087-ex1",
    "Tôi nghĩ chọn ở sân bay này bền hơn nhiều.": "pt-cmp-087-ex2",
    "Nếu cả nhà rảnh tối nay, cả nhà nên đi nhà ga một lần.": "pt-cond-086-ex1",
    "Nếu cả nhà rảnh tối nay, cả nhà nên đi bến xe một lần.": "pt-cond-086-ex2",
    "Đừng gửi quá sức nữa, hãy đi khám bác sĩ đi.": "pt-adv-086-ex1",
    "Đừng sửa quá sức nữa, hãy đi khám bác sĩ đi.": "pt-adv-086-ex2",
    "Sau khi gửi xong, tôi sẽ gọi điện cho mẹ vào buổi trưa.": "pt-seq-086-ex1",
    "Sau khi sửa xong, tôi sẽ gọi điện cho mẹ vào buổi trưa.": "pt-seq-086-ex2",
    "Không có phòng nào trống.": "pt-b-93-ex1",
    "Không có xe nào ở đây.": "pt-b-93-ex2",
    "Chỗ này có chỗ cho trẻ em không ạ?": "pt-t-99-ex1",
    "Chỗ này có ghế cho trẻ em không?": "pt-t-99-ex2",
    "Xin anh đợi trong giây lát.": "pt-p-92-ex1",
    "Xin chị đợi trong giây lát, tôi sẽ gọi quản lý.": "pt-p-92-ex2",
    "Bạn có muốn ăn tối ở nhà hàng cuối tuần không?": "pt-qu-092-ex1",
    "Bạn có muốn ăn tối ở quán ăn gia đình cuối tuần không?": "pt-qu-092-ex2",
    "Cá nhân tôi, cái ghế này thoải mái hơn.": "pt-op-092-ex1",
    "Cá nhân tôi, cái áo này thoải mái hơn.": "pt-op-092-ex2",
    "Lần đầu tiên tôi đến quán bún chả để ăn bún chả nên thấy tự tin.": "pt-st-092-ex1",
    "Lần đầu tiên tôi đến quán cơm tấm để ăn cơm tấm nên thấy tự tin.": "pt-st-092-ex2",
    "Tối thứ Sáu mình chụp ảnh ở phố đi bộ nhé?": "pt-so-092-ex1",
    "Tối thứ Sáu mình chụp ảnh ở phố cổ nhé?": "pt-so-092-ex2",
    "Tôi sẽ xin nghỉ phép chiều nay.": "pt-wo-092-ex1",
    "Em sẽ xin nghỉ phép chiều nay.": "pt-wo-092-ex2",
    "Tôi hay thấy nhẹ nhõm vào buổi tối ở lớp học.": "pt-em-092-ex1",
    "Tôi hay thấy nhẹ nhõm vào buổi tối ở nhà bà.": "pt-em-092-ex2",
    "Mỗi tối tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-092-ex1",
    "Mỗi tối tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-092-ex2",
    "Tôi bị dị ứng từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-088-ex1",
    "Tôi bị dị ứng từ sáng hôm kia nên phải đến phòng khám.": "pt-he-088-ex2",
    "Tôi sẽ chụp ảnh màn hình ở trường lát nữa.": "pt-ph-088-ex1",
    "Tôi sẽ chụp ảnh màn hình ở công viên lát nữa.": "pt-ph-088-ex2",
    "Tôi nghĩ mang ở bến xe này nhẹ hơn nhiều.": "pt-cmp-088-ex1",
    "Tôi nghĩ gặp ở sân bay này nhẹ hơn nhiều.": "pt-cmp-088-ex2",
    "Nếu cả nhà rảnh sáng mai, cả nhà nên đi sân bay một lần.": "pt-cond-087-ex1",
    "Nếu cả nhà rảnh sáng mai, cả nhà nên đi bưu điện một lần.": "pt-cond-087-ex2",
    "Đừng thử quá sức nữa, hãy thư giãn đầu óc đi.": "pt-adv-087-ex1",
    "Đừng chọn quá sức nữa, hãy thư giãn đầu óc đi.": "pt-adv-087-ex2",
    "Sau khi thử xong, tôi sẽ gọi điện cho mẹ vào buổi chiều.": "pt-seq-087-ex1",
    "Sau khi chọn xong, tôi sẽ gọi điện cho mẹ vào buổi chiều.": "pt-seq-087-ex2",
    "Mọi người đều thích món này.": "pt-b-94-ex1",
    "Mọi người đều nói nó ngon.": "pt-b-94-ex2",
    "Cảm ơn, chúc anh chị một ngày vui vẻ!": "pt-t-100-ex1",
    "Cảm ơn, chúc anh chị một ngày vui vẻ và đông khách.": "pt-t-100-ex2",
    "Anh có thể chờ tôi vài phút không ạ?": "pt-p-93-ex1",
    "Chị có thể chờ tôi vài phút không ạ, tôi đang kết thúc cuộc gọi.": "pt-p-93-ex2",
    "Bạn có muốn xem phim mới ở rạp chiếu phim hôm nay không?": "pt-qu-093-ex1",
    "Bạn có muốn xem phim mới ở rạp phim trong trung tâm thương mại hôm nay không?": "pt-qu-093-ex2",
    "Cá nhân tôi, cái túi này gọn hơn.": "pt-op-093-ex1",
    "Cá nhân tôi, cái ví này gọn hơn.": "pt-op-093-ex2",
    "Lần đầu tiên tôi đến quán bánh mì để ăn bánh mì nên thấy bình tĩnh.": "pt-st-093-ex1",
    "Lần đầu tiên tôi đến quán trà đá để uống trà đá nên thấy bình tĩnh.": "pt-st-093-ex2",
    "Tối thứ Sáu mình xem triển lãm ở bảo tàng nhé?": "pt-so-093-ex1",
    "Tối thứ Sáu mình xem triển lãm ở phòng tranh nhé?": "pt-so-093-ex2",
    "Tôi sẽ xin nghỉ phép tuần sau.": "pt-wo-093-ex1",
    "Em sẽ xin nghỉ phép tuần sau.": "pt-wo-093-ex2",
    "Tôi hay thấy nhẹ nhõm vào cuối tuần ở nhà bà.": "pt-em-093-ex1",
    "Tôi hay thấy nhẹ nhõm vào cuối tuần ở thư viện.": "pt-em-093-ex2",
    "Mỗi tối tôi hay mua hoa ở chợ hoa.": "pt-sh-093-ex1",
    "Mỗi tối tôi hay mua hoa ở tiệm hoa.": "pt-sh-093-ex2",
    "Tôi bị mệt mỏi từ hôm qua nên phải đến phòng khám.": "pt-he-089-ex1",
    "Tôi bị mệt mỏi từ hôm qua nên phải đến nhà thuốc.": "pt-he-089-ex2",
    "Tôi sẽ chụp ảnh màn hình ở công viên sáng mai.": "pt-ph-089-ex1",
    "Tôi sẽ chụp ảnh màn hình ở sân bay sáng mai.": "pt-ph-089-ex2",
    "Tôi nghĩ ăn ở bến xe này tiện hơn nhiều.": "pt-cmp-089-ex1",
    "Tôi nghĩ uống ở sân bay này tiện hơn nhiều.": "pt-cmp-089-ex2",
    "Nếu cả nhà rảnh chiều nay, cả nhà nên đi ngân hàng một lần.": "pt-cond-088-ex1",
    "Nếu cả nhà rảnh chiều nay, cả nhà nên đi nhà thuốc một lần.": "pt-cond-088-ex2",
    "Đừng mang quá sức nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-088-ex1",
    "Đừng gặp quá sức nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-088-ex2",
    "Sau khi mang xong, tôi sẽ gọi điện cho mẹ vào buổi tối.": "pt-seq-088-ex1",
    "Sau khi dọn xong, tôi sẽ gọi điện cho mẹ vào buổi tối.": "pt-seq-088-ex2",
    "Tôi không biết anh ấy là ai.": "pt-b-95-ex1",
    "Tôi không biết nên đi đâu.": "pt-b-95-ex2",
    "Xin lỗi, tôi phải đi trước một chút.": "pt-p-94-ex1",
    "Xin lỗi, tôi phải đi trước một chút để đón khách.": "pt-p-94-ex2",
    "Bạn có muốn xem phim mới ở rạp chiếu phim tối nay không?": "pt-qu-094-ex1",
    "Bạn có muốn xem phim mới ở rạp phim trong trung tâm thương mại tối nay không?": "pt-qu-094-ex2",
    "Cá nhân tôi, cái ghế này chắc hơn.": "pt-op-094-ex1",
    "Cá nhân tôi, cái bàn này chắc hơn.": "pt-op-094-ex2",
    "Lần đầu tiên tôi đến quán sinh tố để uống sinh tố xoài nên thấy căng thẳng.": "pt-st-094-ex1",
    "Lần đầu tiên tôi đến nhà hàng để ăn tối nên thấy căng thẳng.": "pt-st-094-ex2",
    "Tối thứ Sáu mình mua sắm ở trung tâm thương mại nhé?": "pt-so-094-ex1",
    "Tối thứ Sáu mình mua sắm ở siêu thị nhé?": "pt-so-094-ex2",
    "Tôi sẽ xin nghỉ phép trước thứ Sáu.": "pt-wo-094-ex1",
    "Em sẽ xin nghỉ phép trước thứ Sáu.": "pt-wo-094-ex2",
    "Tôi hay thấy nhẹ nhõm vào ngày nghỉ ở thư viện.": "pt-em-094-ex1",
    "Tôi hay thấy nhẹ nhõm vào ngày nghỉ ở nhà.": "pt-em-094-ex2",
    "Mỗi tối tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-094-ex1",
    "Mỗi tối tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-094-ex2",
    "Tôi bị mệt mỏi từ sáng nay nên phải đến nhà thuốc.": "pt-he-090-ex1",
    "Tôi bị mệt mỏi từ sáng nay nên phải đến bệnh viện.": "pt-he-090-ex2",
    "Tôi sẽ chụp ảnh màn hình ở sân bay chiều nay.": "pt-ph-090-ex1",
    "Tôi sẽ chụp ảnh màn hình ở khách sạn chiều nay.": "pt-ph-090-ex2",
    "Tôi nghĩ mua ở bến xe này an toàn hơn nhiều.": "pt-cmp-090-ex1",
    "Tôi nghĩ xem ở sân bay này an toàn hơn nhiều.": "pt-cmp-090-ex2",
    "Nếu cả nhà rảnh tuần sau, cả nhà nên đi siêu thị một lần.": "pt-cond-089-ex1",
    "Nếu cả nhà rảnh tuần sau, cả nhà nên đi công viên một lần.": "pt-cond-089-ex2",
    "Đừng ăn mỗi ngày nữa, hãy nghỉ ngơi đi.": "pt-adv-089-ex1",
    "Đừng uống mỗi ngày nữa, hãy nghỉ ngơi đi.": "pt-adv-089-ex2",
    "Sau khi ăn xong, tôi sẽ gọi điện cho mẹ vào cuối tuần.": "pt-seq-089-ex1",
    "Sau khi uống xong, tôi sẽ gọi điện cho mẹ vào cuối tuần.": "pt-seq-089-ex2",
    "Bạn có biết quán này không?": "pt-b-96-ex1",
    "Bạn có biết nói tiếng Anh không?": "pt-b-96-ex2",
    "Tôi xin phép được bắt đầu buổi giới thiệu.": "pt-p-95-ex1",
    "Tôi xin phép được bắt đầu phần thảo luận.": "pt-p-95-ex2",
    "Bạn có muốn xem phim mới ở rạp chiếu phim sáng mai không?": "pt-qu-095-ex1",
    "Bạn có muốn xem phim mới ở rạp phim trong trung tâm thương mại sáng mai không?": "pt-qu-095-ex2",
    "Cá nhân tôi, cái áo này mới hơn.": "pt-op-095-ex1",
    "Cá nhân tôi, cái điện thoại này mới hơn.": "pt-op-095-ex2",
    "Lần đầu tiên tôi đến rạp chiếu phim để xem phim mới nên thấy hào hứng.": "pt-st-095-ex1",
    "Lần đầu tiên tôi đến bờ hồ để đi dạo nên thấy hào hứng.": "pt-st-095-ex2",
    "Tối thứ Sáu mình mua hoa ở chợ hoa nhé?": "pt-so-095-ex1",
    "Tối thứ Sáu mình mua hoa ở tiệm hoa nhé?": "pt-so-095-ex2",
    "Tôi sẽ xin nghỉ phép ngày mai.": "pt-wo-095-ex1",
    "Em sẽ xin nghỉ phép ngày mai.": "pt-wo-095-ex2",
    "Tôi hay thấy nhẹ nhõm mỗi tối ở nhà.": "pt-em-095-ex1",
    "Tôi hay thấy nhẹ nhõm mỗi tối ở trường.": "pt-em-095-ex2",
    "Mỗi tối tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-095-ex1",
    "Mỗi tối tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-095-ex2",
    "Tôi bị mệt mỏi từ tối qua nên phải đến bệnh viện.": "pt-he-091-ex1",
    "Tôi bị mệt mỏi từ tối qua nên phải đến phòng khám.": "pt-he-091-ex2",
    "Tôi sẽ chụp ảnh màn hình ở khách sạn tối nay.": "pt-ph-091-ex1",
    "Tôi sẽ chụp ảnh màn hình ở nhà bạn tối nay.": "pt-ph-091-ex2",
    "Tôi nghĩ đọc ở bến xe này dễ dùng hơn nhiều.": "pt-cmp-091-ex1",
    "Tôi nghĩ viết ở sân bay này dễ dùng hơn nhiều.": "pt-cmp-091-ex2",
    "Nếu cả nhà rảnh ngày mai, cả nhà nên đi bảo tàng một lần.": "pt-cond-090-ex1",
    "Nếu cả nhà rảnh ngày mai, cả nhà nên đi chợ Bến Thành một lần.": "pt-cond-090-ex2",
    "Đừng mua mỗi ngày nữa, hãy uống thêm nước đi.": "pt-adv-090-ex1",
    "Đừng xem mỗi ngày nữa, hãy uống thêm nước đi.": "pt-adv-090-ex2",
    "Sau khi mua xong, tôi sẽ gọi điện cho mẹ vào ngày nghỉ.": "pt-seq-090-ex1",
    "Sau khi xem xong, tôi sẽ gọi điện cho mẹ vào ngày nghỉ.": "pt-seq-090-ex2",
    "Làm ơn cho tôi biết chuyến tàu mấy giờ.": "pt-b-97-ex1",
    "Làm ơn cho tôi biết cổng số mấy.": "pt-b-97-ex2",
    "Hẹn gặp lại anh vào thứ Ba tới.": "pt-p-96-ex1",
    "Hẹn gặp lại chị vào buổi họp tháng sau.": "pt-p-96-ex2",
    "Bạn có muốn xem phim mới ở rạp chiếu phim cuối tuần không?": "pt-qu-096-ex1",
    "Bạn có muốn xem phim mới ở rạp phim trong trung tâm thương mại cuối tuần không?": "pt-qu-096-ex2",
    "Cá nhân tôi, cái điện thoại này tốt hơn.": "pt-op-096-ex1",
    "Cá nhân tôi, cái áo này tốt hơn.": "pt-op-096-ex2",
    "Lần đầu tiên tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy nhẹ nhõm.": "pt-st-096-ex1",
    "Lần đầu tiên tôi đến phố đi bộ để chụp ảnh nên thấy nhẹ nhõm.": "pt-st-096-ex2",
    "Tối thứ Sáu mình tập thể dục ở công viên nhé?": "pt-so-096-ex1",
    "Tối thứ Sáu mình tập thể dục ở phòng tập gym nhé?": "pt-so-096-ex2",
    "Tôi sẽ xin nghỉ phép tháng này.": "pt-wo-096-ex1",
    "Em sẽ xin nghỉ phép tháng này.": "pt-wo-096-ex2",
    "Tôi hay thấy nhẹ nhõm vào sáng chủ nhật ở trường.": "pt-em-096-ex1",
    "Tôi hay thấy nhẹ nhõm vào sáng chủ nhật ở công ty.": "pt-em-096-ex2",
    "Mỗi tối tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-096-ex1",
    "Mỗi tối tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-096-ex2",
    "Tôi bị mệt mỏi từ hôm kia nên phải đến phòng khám.": "pt-he-092-ex1",
    "Tôi bị mệt mỏi từ hôm kia nên phải đến nhà thuốc.": "pt-he-092-ex2",
    "Tôi sẽ sạc pin điện thoại ở nhà bạn bây giờ.": "pt-ph-092-ex1",
    "Tôi sẽ sạc pin điện thoại ở thư viện bây giờ.": "pt-ph-092-ex2",
    "Tôi nghĩ tìm ở bến xe này nhanh hơn nhiều.": "pt-cmp-092-ex1",
    "Tôi nghĩ gọi ở sân bay này nhanh hơn nhiều.": "pt-cmp-092-ex2",
    "Nếu cả nhà rảnh hôm nào, cả nhà nên đi hồ Hoàn Kiếm một lần.": "pt-cond-091-ex1",
    "Nếu cả nhà rảnh hôm nào, cả nhà nên đi bệnh viện một lần.": "pt-cond-091-ex2",
    "Đừng đọc mỗi ngày nữa, hãy ngủ sớm đi.": "pt-adv-091-ex1",
    "Đừng viết mỗi ngày nữa, hãy ngủ sớm đi.": "pt-adv-091-ex2",
    "Sau khi đọc xong, tôi sẽ gọi điện cho mẹ tối nay.": "pt-seq-091-ex1",
    "Sau khi viết xong, tôi sẽ gọi điện cho mẹ tối nay.": "pt-seq-091-ex2",
    "Tôi không muốn đi bây giờ.": "pt-b-98-ex1",
    "Tôi không muốn ăn đồ ngọt.": "pt-b-98-ex2",
    "Rất cảm ơn sự hợp tác của anh.": "pt-p-97-ex1",
    "Rất cảm ơn sự hợp tác của chị trong suốt dự án.": "pt-p-97-ex2",
    "Bạn có muốn đi dạo ở bờ hồ hôm nay không?": "pt-qu-097-ex1",
    "Bạn có muốn đi dạo ở phố đi bộ hôm nay không?": "pt-qu-097-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó yên tĩnh.": "pt-op-097-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó yên tĩnh.": "pt-op-097-ex2",
    "Cách đây vài hôm tôi đến bảo tàng để xem triển lãm nên thấy vui.": "pt-st-097-ex1",
    "Cách đây vài hôm tôi đến trung tâm thương mại để mua sắm nên thấy vui.": "pt-st-097-ex2",
    "Tối thứ Sáu mình đọc sách ở thư viện nhé?": "pt-so-097-ex1",
    "Tối thứ Sáu mình đọc sách ở quán cà phê sách nhé?": "pt-so-097-ex2",
    "Tôi sẽ đăng ký tham dự hội thảo sáng mai.": "pt-wo-097-ex1",
    "Em sẽ đăng ký tham dự hội thảo sáng mai.": "pt-wo-097-ex2",
    "Hôm qua tôi thấy vui ghê ở nhà.": "pt-em-097-ex1",
    "Hôm qua tôi thấy vui ghê ở trường.": "pt-em-097-ex2",
    "Mỗi chiều tôi hay mua rau ở chợ.": "pt-sh-097-ex1",
    "Mỗi chiều tôi hay mua rau ở chợ đầu mối.": "pt-sh-097-ex2",
    "Tôi bị mệt mỏi từ tuần trước nên phải đến nhà thuốc.": "pt-he-093-ex1",
    "Tôi bị mệt mỏi từ tuần trước nên phải đến bệnh viện.": "pt-he-093-ex2",
    "Tôi sẽ sạc pin điện thoại ở thư viện ngay bây giờ.": "pt-ph-093-ex1",
    "Tôi sẽ sạc pin điện thoại ở quán ăn ngay bây giờ.": "pt-ph-093-ex2",
    "Tôi nghĩ hỏi ở bến xe này chắc hơn nhiều.": "pt-cmp-093-ex1",
    "Tôi nghĩ đặt ở sân bay này chắc hơn nhiều.": "pt-cmp-093-ex2",
    "Nếu cả nhà rảnh sáng chủ nhật, cả nhà nên đi trường đại học một lần.": "pt-cond-092-ex1",
    "Nếu cả nhà rảnh sáng chủ nhật, cả nhà nên đi khách sạn một lần.": "pt-cond-092-ex2",
    "Đừng tìm mỗi ngày nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-092-ex1",
    "Đừng gọi mỗi ngày nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-092-ex2",
    "Sau khi tìm xong, tôi sẽ gọi điện cho mẹ chiều mai.": "pt-seq-092-ex1",
    "Sau khi gọi xong, tôi sẽ gọi điện cho mẹ chiều mai.": "pt-seq-092-ex2",
    "Bạn đi đâu đấy?": "pt-b-99-ex1",
    "Bạn đi đâu đấy, cho mình đi cùng với.": "pt-b-99-ex2",
    "Xin chúc anh và gia đình nhiều sức khỏe.": "pt-p-98-ex1",
    "Xin chúc chị và gia đình nhiều sức khỏe, hẹn gặp lại.": "pt-p-98-ex2",
    "Bạn có muốn đi dạo ở bờ hồ tối nay không?": "pt-qu-098-ex1",
    "Bạn có muốn đi dạo ở phố đi bộ tối nay không?": "pt-qu-098-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó rẻ.": "pt-op-098-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó rẻ.": "pt-op-098-ex2",
    "Cách đây vài hôm tôi đến chợ hoa để mua hoa nên thấy buồn.": "pt-st-098-ex1",
    "Cách đây vài hôm tôi đến công viên để tập thể dục nên thấy buồn.": "pt-st-098-ex2",
    "Tối thứ Sáu mình mua quà ở chợ Bến Thành nhé?": "pt-so-098-ex1",
    "Tối thứ Sáu mình mua quà ở chợ đêm nhé?": "pt-so-098-ex2",
    "Tôi sẽ đăng ký tham dự hội thảo chiều nay.": "pt-wo-098-ex1",
    "Em sẽ đăng ký tham dự hội thảo chiều nay.": "pt-wo-098-ex2",
    "Hôm qua tôi thấy buồn ghê ở công ty.": "pt-em-098-ex1",
    "Hôm qua tôi thấy buồn ghê ở quán cà phê.": "pt-em-098-ex2",
    "Mỗi chiều tôi hay mua đồ ăn ở siêu thị.": "pt-sh-098-ex1",
    "Mỗi chiều tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-098-ex2",
    "Tôi bị mệt mỏi từ trưa nay nên phải đến bệnh viện.": "pt-he-094-ex1",
    "Tôi bị mệt mỏi từ trưa nay nên phải đến phòng khám.": "pt-he-094-ex2",
    "Tôi sẽ sạc pin điện thoại ở quán ăn hôm nay.": "pt-ph-094-ex1",
    "Tôi sẽ sạc pin điện thoại ở bến xe hôm nay.": "pt-ph-094-ex2",
    "Tôi nghĩ gửi ở bến xe này mới hơn nhiều.": "pt-cmp-094-ex1",
    "Tôi nghĩ sửa ở sân bay này mới hơn nhiều.": "pt-cmp-094-ex2",
    "Nếu cả nhóm rảnh cuối tuần này, cả nhóm nên đi nhà ga một lần.": "pt-cond-093-ex1",
    "Nếu cả nhóm rảnh cuối tuần này, cả nhóm nên đi bến xe một lần.": "pt-cond-093-ex2",
    "Đừng hỏi mỗi ngày nữa, hãy nói với người thân đi.": "pt-adv-093-ex1",
    "Đừng đặt mỗi ngày nữa, hãy nói với người thân đi.": "pt-adv-093-ex2",
    "Tôi muốn ngồi tầng trên.": "sv-boat-42",
    "Tầng dưới có máy lạnh không?": "sv-boat-43",
    "Tôi muốn ngồi gần lan can để ngắm biển.": "sv-boat-44",
    "Tàu có dừng ở đảo nhỏ không?": "sv-boat-45",
    "Tàu có đưa đón tận khách sạn không?": "sv-boat-46",
    "Có xe đưa đón từ bến vào trung tâm không?": "sv-boat-47",
    "Tôi muốn thuê thuyền đi chơi.": "sv-boat-48",
    "Thuê thuyền cả ngày bao nhiêu tiền?": "sv-boat-49",
    "Tôi muốn đi thuyền thăm làng chài.": "sv-boat-50",
    "Có thuyền đi chợ nổi không?": "sv-boat-51",
    "Chợ nổi họp từ mấy giờ sáng?": "sv-boat-52",
    "Thuyền có chở được sáu người không?": "sv-boat-53",
    "Có xuồng nhỏ đi vào rạch không?": "sv-boat-54",
    "Tôi muốn đi ca nô ra đảo.": "sv-boat-55",
    "Ca nô cao tốc mất bao lâu?": "sv-boat-56",
    "Có áo phao cho trẻ em không?": "sv-boat-57",
    "Tôi muốn xem tour du lịch bằng thuyền.": "sv-boat-58",
    "Tour này có kèm bữa trưa không?": "sv-boat-59",
    "Ai là người lái thuyền?": "sv-boat-60",
    "Tôi muốn chụp ảnh hoàng hôn trên thuyền.": "sv-boat-61",
    "Tàu rời bến rồi, tôi đến trễ rồi.": "sv-boat-62",
    "Có chuyến tàu nào khác sớm hơn không?": "sv-boat-63",
    "Tôi có thể lên tàu ở bến giữa không?": "sv-boat-64",
    "Cho tôi xin danh sách chuyến tàu trong ngày.": "sv-boat-65",
    "Tàu này đi qua mấy đảo?": "sv-boat-66",
    "Tôi muốn đi tàu đêm.": "sv-boat-67",
    "Giường nằm có mền không?": "sv-boat-68",
    "Có ổ điện để sạc điện thoại không?": "sv-boat-69",
    "Có wifi trên tàu không?": "sv-boat-70",
    "Tàu này có điều hòa không?": "sv-boat-71",
    "Tôi muốn đổi chỗ với bạn cùng đi.": "sv-boat-72",
    "Bạn có thể trông giúp tôi hành lý không?": "sv-boat-73",
    "Hành lý tôi để ở quầy gửi được không?": "sv-boat-74",
    "Có phí hành lý quá cước không?": "sv-boat-75",
    "Tôi có thùng mì mang theo.": "sv-boat-76",
    "Có ai bị say sóng không?": "sv-boat-77",
    "Thuyền rung lắc quá, hãy chậm lại.": "sv-boat-78",
    "Tôi muốn xuống thuyền ở bến tới.": "sv-boat-79",
    "Tàu tới bến rồi, làm ơn nhường đường.": "sv-boat-80",
    "Cho tôi hỏi bến xe buýt gần nhất ở đâu?": "sv-boat-81",
    "Tôi muốn đi phà qua sông.": "sv-boat-82",
    "Phà chạy mấy phút một chuyến?": "sv-boat-83",
    "Người đi bộ có phải mua vé phà không?": "sv-boat-84",
    "Tôi đi phà với xe đạp có được không?": "sv-boat-85",
    "Vé phà mua ngay trên phà hay ở bến?": "sv-boat-86",
    "Có cầu tàu khác gần đây không?": "sv-boat-87",
    "Bến phà này đóng mấy giờ?": "sv-boat-88",
    "Có đèn đường ở lối ra bến không?": "sv-boat-89",
    "Có nhà chờ phà không?": "sv-boat-90",
    "Phà có chở hàng ra đảo không?": "sv-boat-91",
    "Tôi muốn gửi đồ lên tàu sớm.": "sv-boat-92",
    "Cho tôi hỏi giờ tàu chạy trong ngày mai.": "sv-boat-93",
    "Tàu nào đi nhanh nhất?": "sv-boat-94",
    "Tôi muốn mua vé hạng thương gia.": "sv-boat-95",
    "Giá vé hạng thương gia chênh bao nhiêu?": "sv-boat-96",
    "Tôi muốn thanh toán bằng thẻ.": "sv-boat-97",
    "Có bảo hiểm cho chuyến đi không?": "sv-boat-98",
    "Tôi sẽ lấy vé tại quầy sau.": "sv-boat-99",
    "Cảm ơn, chuyến đi thật đẹp!": "sv-boat-100",
    "Vé tham quan bao nhiêu tiền?": "sv-temple-06",
    "Chùa có cho chụp ảnh không?": "sv-temple-07",
    "Tôi có được chụp ảnh trong chính điện không?": "sv-temple-08",
    "Tôi phải cởi giày ở đâu?": "sv-temple-09",
    "Tôi phải ăn mặc thế nào khi vào chùa?": "sv-temple-10",
    "Quần ngắn có được vào không?": "sv-temple-11",
    "Tôi mượn được áo choàng không?": "sv-temple-12",
    "Tôi muốn thắp hương.": "sv-temple-13",
    "Chỗ mua hương ở đâu?": "sv-temple-14",
    "Một bó hương bao nhiêu tiền?": "sv-temple-15",
    "Tôi mua một bó hương và đĩa hoa quả.": "sv-temple-16",
    "Có hoa tươi để cúng không?": "sv-temple-17",
    "Tôi muốn dâng hoa lên bàn Phật.": "sv-temple-18",
    "Tôi có thể bỏ tiền vào hòm công đức không?": "sv-temple-19",
    "Hòm công đức ở chỗ nào?": "sv-temple-20",
    "Tôi muốn quyên góp một ít tiền.": "sv-temple-21",
    "Có nhận chuyển khoản không?": "sv-temple-22",
    "Chùa có sổ ghi công đức không?": "sv-temple-23",
    "Tôi muốn viết tên vào sổ công đức.": "sv-temple-24",
    "Thầy ơi, cho con hỏi chút được không?": "sv-temple-25",
    "Tôi muốn xin thầy một lời khuyên.": "sv-temple-26",
    "Tôi muốn cầu an cho gia đình.": "sv-temple-27",
    "Lễ cầu an diễn ra lúc mấy giờ?": "sv-temple-28",
    "Tôi muốn đăng ký làm lễ cầu an.": "sv-temple-29",
    "Lễ cầu siêu cho người đã khuất làm thế nào?": "sv-temple-30",
    "Có lễ cầu siêu vào cuối tuần không?": "sv-temple-31",
    "Tôi muốn làm lễ tạ ơn.": "sv-temple-32",
    "Có lễ rằm vào tối nay không?": "sv-temple-33",
    "Ngày rằm chùa đông không?": "sv-temple-34",
    "Tôi muốn nghe thầy giảng kinh.": "sv-temple-35",
    "Mấy giờ thầy giảng pháp?": "sv-temple-36",
    "Tôi muốn tham gia khóa tu một ngày.": "sv-temple-37",
    "Khóa tu có cần đăng ký trước không?": "sv-temple-38",
    "Tôi muốn ở lại chùa qua đêm được không?": "sv-temple-39",
    "Có phòng cho khách hành hương ở lại không?": "sv-temple-40",
    "Tôi muốn xin xăm.": "sv-temple-41",
    "Ống xăm để ở đâu?": "sv-temple-42",
    "Quẻ này nghĩa là gì?": "sv-temple-43",
    "Nhờ thầy giải quẻ giúp con.": "sv-temple-44",
    "Tôi muốn xin một chiếc bùa bình an.": "sv-temple-45",
    "Bùa này có phải trả tiền không?": "sv-temple-46",
    "Có vòng tay phong thủy không?": "sv-temple-47",
    "Tôi muốn thỉnh một chuỗi hạt.": "sv-temple-48",
    "Chuỗi hạt này làm bằng gỗ gì?": "sv-temple-49",
    "Tôi muốn mua một bức tượng Phật nhỏ.": "sv-temple-50",
    "Tôi muốn cúng dường cho chư tăng.": "sv-temple-51",
    "Có mâm cúng nào để mua không?": "sv-temple-52",
    "Đồ cúng mua ở đâu?": "sv-temple-53",
    "Tôi muốn đặt mâm cúng cho ngày giỗ.": "sv-temple-54",
    "Có nhà bếp nấu cúng không?": "sv-temple-55",
    "Tôi muốn làm lễ tại nhà, thầy có đến được không?": "sv-temple-56",
    "Thầy có thể đến nhà tụng kinh không?": "sv-temple-57",
    "Chi phí cho buổi lễ là bao nhiêu?": "sv-temple-58",
    "Tôi muốn đi lễ chùa đầu năm.": "sv-temple-59",
    "Chùa có tổ chức lễ hội không?": "sv-temple-60",
    "Lễ hội năm nay diễn ra ngày nào?": "sv-temple-61",
    "Có lễ rước kiệu không?": "sv-temple-62",
    "Tôi muốn xem lễ hầu đồng.": "sv-temple-63",
    "Tôi muốn thả đèn hoa đăng.": "sv-temple-64",
    "Mua đèn hoa đăng ở đâu?": "sv-temple-65",
    "Tôi muốn viết điều ước lên đèn.": "sv-temple-66",
    "Có chỗ thả đèn trên hồ không?": "sv-temple-67",
    "Có thể đốt vàng mã ở đây không?": "sv-temple-68",
    "Chỗ đốt vàng mã ở đâu?": "sv-temple-69",
    "Tôi muốn dâng trà và nước cho ông bà.": "sv-temple-70",
    "Tôi muốn cúng cơm cho tổ tiên.": "sv-temple-71",
    "Bàn thờ tổ tiên đặt ở đâu?": "sv-temple-72",
    "Nhà này có thờ thần tài không?": "sv-temple-73",
    "Tôi muốn cúi lạy trước Đức Phật.": "sv-temple-74",
    "Có được quỳ lạy không?": "sv-temple-75",
    "Xin hãy giữ im lặng trong chính điện.": "sv-temple-76",
    "Tôi có thể quay video không?": "sv-temple-77",
    "Tôi muốn mượn một chỗ ngồi để tụng kinh.": "sv-temple-78",
    "Có sách kinh để đọc không?": "sv-temple-79",
    "Tôi muốn nghe tiếng chuông chùa.": "sv-temple-80",
    "Mấy giờ chùa tụng kinh?": "sv-temple-81",
    "Có lễ sám hối vào tối thứ bảy không?": "sv-temple-82",
    "Tôi muốn làm lễ quy y.": "sv-temple-83",
    "Lễ quy y cần chuẩn bị gì?": "sv-temple-84",
    "Tôi muốn đi lễ chùa cùng gia đình.": "sv-temple-85",
    "Có chỗ gửi xe gần chùa không?": "sv-temple-86",
    "Cửa vào chùa ở phía nào?": "sv-temple-87",
    "Tôi muốn đi theo cổng tam quan.": "sv-temple-88",
    "Hướng dẫn viên có dẫn tour chùa không?": "sv-temple-89",
    "Có tờ giới thiệu về chùa không?": "sv-temple-90",
    "Ngôi chùa này xây từ năm nào?": "sv-temple-91",
    "Tôi muốn nghe lịch sử ngôi chùa.": "sv-temple-92",
    "Chùa có bán quần áo lễ không?": "sv-temple-93",
    "Tôi muốn mua một bộ áo dài đi lễ.": "sv-temple-94",
    "Tôi muốn ăn cơm chay ở chùa.": "sv-temple-95",
    "Chùa có nấu cơm chay cho khách không?": "sv-temple-96",
    "Giờ ăn chay là mấy giờ?": "sv-temple-97",
    "Cảm ơn thầy, buổi lễ rất trang nghiêm.": "sv-temple-98",
    "Tôi sẽ quay lại vào ngày rằm.": "sv-temple-99",
    "Xin thầy chỉ đường ra cổng chùa.": "sv-temple-100",
    "Phí giao hàng tới khu này là bao nhiêu?": "sv-delivery-06",
    "Có mã giảm phí giao hàng không?": "sv-delivery-07",
    "Đơn tối thiểu là bao nhiêu?": "sv-delivery-08",
    "Tôi muốn đặt một suất cơm gà.": "sv-delivery-09",
    "Cho tôi thêm phần cơm trắng.": "sv-delivery-10",
    "Món này có cay không?": "sv-delivery-11",
    "Làm ơn cho ít cay thôi.": "sv-delivery-12",
    "Tôi không ăn được hành.": "sv-delivery-13",
    "Tôi bị dị ứng đậu phộng.": "sv-delivery-14",
    "Có thể đổi món này sang món khác không?": "sv-delivery-15",
    "Tôi muốn ghi chú cho quán.": "sv-delivery-16",
    "Ghi chú: không để hành, ít đường.": "sv-delivery-17",
    "Tôi muốn đặt thêm một chai nước.": "sv-delivery-18",
    "Tổng đơn hàng là bao nhiêu?": "sv-delivery-19",
    "Tôi muốn dùng mã giảm giá.": "sv-delivery-20",
    "Mã giảm giá này còn hiệu lực không?": "sv-delivery-21",
    "Có khuyến mãi mua một tặng một không?": "sv-delivery-22",
    "Tôi muốn thanh toán bằng tiền mặt.": "sv-delivery-23",
    "Tôi muốn trả khi nhận hàng.": "sv-delivery-24",
    "Thanh toán bằng ví điện tử được không?": "sv-delivery-25",
    "Tôi đã đặt đơn rồi, giờ sửa thế nào?": "sv-delivery-26",
    "Tôi muốn hủy đơn hàng.": "sv-delivery-27",
    "Đơn của tôi đang ở đâu?": "sv-delivery-28",
    "Bao lâu thì shipper tới?": "sv-delivery-29",
    "Shipper đang giao đến đâu rồi?": "sv-delivery-30",
    "Tài xế giao hàng gọi tôi không được.": "sv-delivery-31",
    "Số điện thoại của tôi ghi đúng chứ?": "sv-delivery-32",
    "Địa chỉ giao hàng hơi khó tìm.": "sv-delivery-33",
    "Tôi gửi vị trí qua tin nhắn nhé.": "sv-delivery-34",
    "Nhà tôi ở cổng sau, gọi khi tới nha.": "sv-delivery-35",
    "Tôi xuống lấy hàng ở sảnh.": "sv-delivery-36",
    "Làm ơn giao ở lễ tân tòa nhà.": "sv-delivery-37",
    "Shipper tới rồi, cảm ơn anh.": "sv-delivery-38",
    "Đơn hàng bị thiếu một món.": "sv-delivery-39",
    "Tôi đặt hai phần mà chỉ nhận được một.": "sv-delivery-40",
    "Món này bị nguội rồi.": "sv-delivery-41",
    "Nước canh bị đổ ra ngoài.": "sv-delivery-42",
    "Đơn hàng không đúng quán.": "sv-delivery-43",
    "Tôi muốn xin hoàn tiền.": "sv-delivery-44",
    "Tôi muốn khiếu nại về đơn hàng này.": "sv-delivery-45",
    "Đánh giá quán này mấy sao?": "sv-delivery-46",
    "Tôi muốn đánh giá năm sao.": "sv-delivery-47",
    "Tôi muốn báo cáo shipper.": "sv-delivery-48",
    "Tôi muốn thêm món yêu thích vào danh sách.": "sv-delivery-49",
    "Quán này có giờ mở cửa thế nào?": "sv-delivery-50",
    "Quán này còn món này không?": "sv-delivery-51",
    "Quán đã hết món rồi.": "sv-delivery-52",
    "Tôi muốn đặt trước cho ngày mai.": "sv-delivery-53",
    "Có thể hẹn giờ giao hàng không?": "sv-delivery-54",
    "Tôi muốn giao vào giờ ăn trưa.": "sv-delivery-55",
    "Đơn của tôi bị huỷ rồi hả?": "sv-delivery-56",
    "Tại sao quán huỷ đơn của tôi?": "sv-delivery-57",
    "Tôi muốn gọi lại cho tổng đài.": "sv-delivery-58",
    "Chat với nhân viên hỗ trợ được không?": "sv-delivery-59",
    "Trợ lý ảo trả lời chậm quá.": "sv-delivery-60",
    "Tôi muốn nói chuyện với người thật.": "sv-delivery-61",
    "Tôi cần đăng nhập lại ứng dụng.": "sv-delivery-62",
    "Tôi quên mật khẩu ứng dụng.": "sv-delivery-63",
    "Tôi muốn đổi địa chỉ mặc định.": "sv-delivery-64",
    "Tôi muốn thêm địa chỉ công ty.": "sv-delivery-65",
    "Ứng dụng bị lỗi, không đặt được đơn.": "sv-delivery-66",
    "Điện thoại tôi không nhận thông báo.": "sv-delivery-67",
    "Tôi muốn bật thông báo đơn hàng.": "sv-delivery-68",
    "Có thể giao lên phòng không?": "sv-delivery-69",
    "Làm ơn giao lên tầng ba giúp tôi.": "sv-delivery-70",
    "Thang máy đang sửa, anh gọi tôi nhé.": "sv-delivery-71",
    "Tôi đặt giao cho hai người ăn.": "sv-delivery-72",
    "Cần thêm thìa và đũa.": "sv-delivery-73",
    "Làm ơn gói đồ ăn kỹ giúp tôi.": "sv-delivery-74",
    "Có túi giữ nhiệt không?": "sv-delivery-75",
    "Tôi muốn đặt đồ uống không đường.": "sv-delivery-76",
    "Trà sữa ít đá, ít đường nhé.": "sv-delivery-77",
    "Cà phê của tôi bị thiếu đường.": "sv-delivery-78",
    "Tôi muốn đặt cơm cho văn phòng.": "sv-delivery-79",
    "Hóa đơn gửi kèm đơn hàng được không?": "sv-delivery-80",
    "Tôi cần xuất hóa đơn công ty.": "sv-delivery-81",
    "Tôi muốn đặt đơn lớn cho mười người.": "sv-delivery-82",
    "Có giảm giá cho đơn nhiều không?": "sv-delivery-83",
    "Tôi muốn đặt đồ ăn chay.": "sv-delivery-84",
    "Quán có món chay không?": "sv-delivery-85",
    "Tôi muốn ăn ít dầu mỡ.": "sv-delivery-86",
    "Có món nào không bột ngọt không?": "sv-delivery-87",
    "Tôi muốn đặt lại đơn y như lần trước.": "sv-delivery-88",
    "Tôi muốn xem lịch sử đơn hàng.": "sv-delivery-89",
    "Đơn hàng gần nhất của tôi bị lỗi thanh toán.": "sv-delivery-90",
    "Tôi bị trừ tiền hai lần cho một đơn.": "sv-delivery-91",
    "Tôi muốn kiểm tra số dư ví.": "sv-delivery-92",
    "Tôi muốn nạp tiền vào ví ứng dụng.": "sv-delivery-93",
    "Tôi muốn xóa ứng dụng này.": "sv-delivery-94",
    "Tôi muốn xóa tài khoản.": "sv-delivery-95",
    "Có thể giao bằng xe công nghệ không?": "sv-delivery-96",
    "Shipper đi đường nào tới đây?": "sv-delivery-97",
    "Đơn hàng của tôi đang chờ xác nhận.": "sv-delivery-98",
    "Cảm ơn, đơn giao rất nhanh!": "sv-delivery-99",
    "Món ăn này ngon lắm, tôi sẽ đặt lại.": "sv-delivery-100",
    "Xe tôi bị chết máy giữa đường.": "sv-accident-06",
    "Không ai bị thương, nhưng xe bị hỏng.": "sv-accident-07",
    "Có người bất tỉnh.": "sv-accident-08",
    "Có người chảy nhiều máu.": "sv-accident-09",
    "Tôi cần băng gạc và nước sạch.": "sv-accident-10",
    "Chân tôi đau quá, chắc bị gãy rồi.": "sv-accident-11",
    "Tay tôi sưng lên rất nhanh.": "sv-accident-12",
    "Đầu tôi va vào kính chắn gió.": "sv-accident-13",
    "Tôi bị choáng nhẹ.": "sv-accident-14",
    "Tôi không cử động được cổ.": "sv-accident-15",
    "Làm ơn giữ yên cho tôi.": "sv-accident-16",
    "Tôi dùng thuốc dị ứng rồi.": "sv-accident-17",
    "Tôi cần gọi công an giao thông.": "sv-accident-18",
    "Số điện thoại cảnh sát là 113 phải không?": "sv-accident-19",
    "Có ai gọi 115 chưa?": "sv-accident-20",
    "Tôi muốn giữ hiện trường nguyên vẹn.": "sv-accident-21",
    "Tôi chụp ảnh hiện trường được không?": "sv-accident-22",
    "Tôi cần thông tin của người gây tai nạn.": "sv-accident-23",
    "Cho tôi xin số điện thoại của anh.": "sv-accident-24",
    "Làm ơn xuất trình giấy phép lái xe.": "sv-accident-25",
    "Tôi có giấy phép lái xe và căn cước.": "sv-accident-26",
    "Giấy tờ xe của tôi trong cốp.": "sv-accident-27",
    "Chúng tôi cần lập biên bản.": "sv-accident-28",
    "Tôi không đồng ý với biên bản này.": "sv-accident-29",
    "Tôi muốn gọi luật sư.": "sv-accident-30",
    "Tôi muốn thông báo cho đại sứ quán.": "sv-accident-31",
    "Tôi là người nước ngoài.": "sv-accident-32",
    "Tôi cần gọi cho bảo hiểm của tôi.": "sv-accident-33",
    "Số điện thoại đường dây nóng bảo hiểm là gì?": "sv-accident-34",
    "Tôi mua bảo hiểm du lịch.": "sv-accident-35",
    "Tôi có bảo hiểm xe.": "sv-accident-36",
    "Hợp đồng bảo hiểm của tôi còn hiệu lực.": "sv-accident-37",
    "Tôi cần mẫu đơn yêu cầu bồi thường.": "sv-accident-38",
    "Ai chịu trách nhiệm trong vụ này?": "sv-accident-39",
    "Tôi muốn khai báo tai nạn với cảnh sát.": "sv-accident-40",
    "Tôi muốn giữ lại hóa đơn bệnh viện.": "sv-accident-41",
    "Chi phí khám bệnh bao nhiêu?": "sv-accident-42",
    "Tôi cần hồ sơ y tế để làm bảo hiểm.": "sv-accident-43",
    "Bác sĩ có thể viết giấy xác nhận thương tích không?": "sv-accident-44",
    "Tôi cần giấy xác nhận của cảnh sát.": "sv-accident-45",
    "Bao lâu thì bảo hiểm trả tiền?": "sv-accident-46",
    "Hãng bảo hiểm từ chối chi trả.": "sv-accident-47",
    "Tôi muốn khiếu nại quyết định của bảo hiểm.": "sv-accident-48",
    "Tôi muốn báo mất phương tiện.": "sv-accident-49",
    "Xe tôi bị trầy một vết dài.": "sv-accident-50",
    "Đèn sau xe tôi bị vỡ.": "sv-accident-51",
    "Cản trước xe bị móp.": "sv-accident-52",
    "Tôi muốn đưa xe vào garage.": "sv-accident-53",
    "Garage này có nhận sửa bảo hiểm không?": "sv-accident-54",
    "Báo giá sửa chữa là bao nhiêu?": "sv-accident-55",
    "Tôi muốn xin báo giá bằng văn bản.": "sv-accident-56",
    "Có xe thay thế trong thời gian sửa không?": "sv-accident-57",
    "Tôi cần gọi cứu hộ kéo xe.": "sv-accident-58",
    "Xe kéo có đến trong bao lâu?": "sv-accident-59",
    "Tôi đỗ xe trong bãi có bị sao không?": "sv-accident-60",
    "Người kia bỏ đi rồi.": "sv-accident-61",
    "Tôi có ghi lại biển số xe của họ.": "sv-accident-62",
    "Tôi có nhân chứng ở đây.": "sv-accident-63",
    "Người chứng kiến có thể cho biết số điện thoại không?": "sv-accident-64",
    "Camera giao thông gần đây có ghi lại không?": "sv-accident-65",
    "Tôi muốn xem lại camera hành trình.": "sv-accident-66",
    "Camera hành trình đã ghi cảnh va chạm.": "sv-accident-67",
    "Đây không phải lỗi của tôi.": "sv-accident-68",
    "Tôi đi đúng phần đường của mình.": "sv-accident-69",
    "Xe kia vượt đèn đỏ.": "sv-accident-70",
    "Họ không giữ khoảng cách nên đâm vào tôi.": "sv-accident-71",
    "Tôi bị té do đường trơn.": "sv-accident-72",
    "Mũ bảo hiểm của tôi đã bị vỡ.": "sv-accident-73",
    "Nếu không đội mũ bảo hiểm thì nguy hiểm lắm.": "sv-accident-74",
    "Tôi có thể đi lại được rồi.": "sv-accident-75",
    "Tôi cần nghỉ ngơi vài ngày.": "sv-accident-76",
    "Bác sĩ dặn tôi kiêng vận động mạnh.": "sv-accident-77",
    "Tôi cần giấy nghỉ ốm cho công ty.": "sv-accident-78",
    "Tôi phải báo cho công ty về tai nạn.": "sv-accident-79",
    "Chuyến đi của tôi bị gián đoạn.": "sv-accident-80",
    "Tôi cần đổi vé máy bay vì tai nạn.": "sv-accident-81",
    "Bảo hiểm có chi trả chi phí điều trị không?": "sv-accident-82",
    "Tôi phải trả tiền viện phí trước.": "sv-accident-83",
    "Tôi muốn lưu hóa đơn gốc.": "sv-accident-84",
    "Xin hãy đóng dấu xác nhận vào hóa đơn.": "sv-accident-85",
    "Có cần bản dịch hóa đơn sang tiếng Anh không?": "sv-accident-86",
    "Tôi muốn nộp hồ sơ bồi thường trực tuyến.": "sv-accident-87",
    "Tôi chưa nhận được tiền bồi thường.": "sv-accident-88",
    "Tôi muốn biết tiến độ giải quyết hồ sơ.": "sv-accident-89",
    "Mã hồ sơ bảo hiểm của tôi là gì?": "sv-accident-90",
    "Làm ơn gửi tôi email xác nhận.": "sv-accident-91",
    "Tôi cần sao kê tài khoản nhận tiền.": "sv-accident-92",
    "Tôi không ký vào giấy tờ nào khi chưa đọc.": "sv-accident-93",
    "Tôi muốn có bản sao biên bản.": "sv-accident-94",
    "Cảm ơn mọi người đã giúp đỡ.": "sv-accident-95",
    "Tôi xin lỗi vì làm phiền mọi người.": "sv-accident-96",
    "Làm ơn chỉ giúp tôi trạm y tế gần nhất.": "sv-accident-97",
    "Tôi cần mua thuốc giảm đau nữa.": "sv-accident-98",
    "Tôi muốn cảnh báo cho những xe phía sau.": "sv-accident-99",
    "Tôi đã gọi điện cho gia đình rồi.": "sv-accident-100",
    "Tôi muốn lấy số thứ tự.": "sv-paperwork-06",
    "Phòng này giải quyết thủ tục gì?": "sv-paperwork-07",
    "Tôi phải điền mẫu đơn nào?": "sv-paperwork-08",
    "Xin cho tôi một tờ khai.": "sv-paperwork-09",
    "Tôi cần hướng dẫn cách điền tờ khai.": "sv-paperwork-10",
    "Ô này tôi phải ghi gì?": "sv-paperwork-11",
    "Tôi ghi địa chỉ thường trú ở đâu?": "sv-paperwork-12",
    "Chữ ký phải ký ở đâu?": "sv-paperwork-13",
    "Tôi có thể viết bằng tiếng Anh không?": "sv-paperwork-14",
    "Có cần công chứng bản sao không?": "sv-paperwork-15",
    "Tôi muốn nộp hồ sơ xin gia hạn hộ chiếu.": "sv-paperwork-16",
    "Hộ chiếu của tôi sắp hết hạn.": "sv-paperwork-17",
    "Hộ chiếu còn hạn mấy tháng?": "sv-paperwork-18",
    "Tôi muốn làm hộ chiếu lần đầu.": "sv-paperwork-19",
    "Tôi cần ảnh thẻ mấy cái?": "sv-paperwork-20",
    "Tiệm chụp ảnh gần đây ở đâu?": "sv-paperwork-21",
    "Ảnh phải nền trắng hay nền xanh?": "sv-paperwork-22",
    "Lệ phí làm hộ chiếu là bao nhiêu?": "sv-paperwork-23",
    "Tôi có thể thanh toán bằng tiền mặt không?": "sv-paperwork-24",
    "Có được nộp hồ sơ online không?": "sv-paperwork-25",
    "Tôi không biết dùng cổng dịch vụ công.": "sv-paperwork-26",
    "Anh giúp tôi tạo tài khoản dịch vụ công nhé.": "sv-paperwork-27",
    "Tôi quên mật khẩu dịch vụ công.": "sv-paperwork-28",
    "Tôi chưa xác minh số điện thoại.": "sv-paperwork-29",
    "Tôi muốn xác minh danh tính trực tuyến.": "sv-paperwork-30",
    "Tôi cần đổi số điện thoại trên hệ thống.": "sv-paperwork-31",
    "Cập nhật thông tin cư trú giúp tôi.": "sv-paperwork-32",
    "Tôi muốn tách hộ khẩu.": "sv-paperwork-33",
    "Tôi muốn nhập hộ khẩu về nhà chồng.": "sv-paperwork-34",
    "Cần những giấy tờ gì để kết hôn?": "sv-paperwork-35",
    "Tôi muốn đăng ký khai sinh cho con.": "sv-paperwork-36",
    "Tôi cần mang theo sổ hộ khẩu không?": "sv-paperwork-37",
    "Tôi muốn xin trích lục khai sinh.": "sv-paperwork-38",
    "Xin cho tôi bản sao trích lục.": "sv-paperwork-39",
    "Tôi muốn đăng ký tạm trú cho người thuê nhà.": "sv-paperwork-40",
    "Chủ nhà có cần đến không?": "sv-paperwork-41",
    "Tôi muốn xác nhận cư trú cho con đi học.": "sv-paperwork-42",
    "Tôi cần giấy xác nhận độc thân.": "sv-paperwork-43",
    "Tôi muốn làm lại giấy đăng ký xe.": "sv-paperwork-44",
    "Giấy phép lái xe của tôi sắp hết hạn.": "sv-paperwork-45",
    "Tôi muốn đổi giấy phép lái xe hạng B.": "sv-paperwork-46",
    "Có bắt buộc khám sức khỏe không?": "sv-paperwork-47",
    "Tôi cần nộp hồ sơ trực tiếp hay qua bưu điện?": "sv-paperwork-48",
    "Bao lâu thì có kết quả?": "sv-paperwork-49",
    "Tôi có thể nhận kết quả qua bưu điện không?": "sv-paperwork-50",
    "Có tin nhắn báo khi hồ sơ tiếp nhận không?": "sv-paperwork-51",
    "Hồ sơ của tôi bị trả lại.": "sv-paperwork-52",
    "Người ta bảo thiếu một giấy tờ.": "sv-paperwork-53",
    "Tôi bổ sung giấy tờ ở đâu?": "sv-paperwork-54",
    "Tôi muốn khiếu nại về việc chậm xử lý.": "sv-paperwork-55",
    "Hồ sơ đã quá hai mươi ngày chưa xong.": "sv-paperwork-56",
    "Tôi muốn gặp người phụ trách hồ sơ.": "sv-paperwork-57",
    "Xin cho tôi số điện thoại của cán bộ tiếp nhận.": "sv-paperwork-58",
    "Cán bộ hướng dẫn tôi rất nhiệt tình.": "sv-paperwork-59",
    "Tôi muốn góp ý về thủ tục hành chính.": "sv-paperwork-60",
    "Tôi cần xác nhận của công an xã.": "sv-paperwork-61",
    "Tôi muốn chứng thực chữ ký.": "sv-paperwork-62",
    "Tôi muốn sao y bản chính.": "sv-paperwork-63",
    "Có được công chứng ngoài giờ hành chính không?": "sv-paperwork-64",
    "Tôi cần bao nhiêu bản sao?": "sv-paperwork-65",
    "Tôi muốn làm giấy ủy quyền cho em trai.": "sv-paperwork-66",
    "Người được ủy quyền có cần có mặt không?": "sv-paperwork-67",
    "Tôi muốn làm giấy khám sức khỏe.": "sv-paperwork-68",
    "Tôi cần giấy xác nhận lý lịch tư pháp.": "sv-paperwork-69",
    "Tôi muốn xin giấy xác nhận tình trạng hôn nhân.": "sv-paperwork-70",
    "Tôi cần giấy chứng nhận đăng ký kinh doanh.": "sv-paperwork-71",
    "Tôi muốn đăng ký mã số thuế cá nhân.": "sv-paperwork-72",
    "Tôi muốn quyết toán thuế.": "sv-paperwork-73",
    "Tôi muốn nộp tờ khai thuế qua mạng.": "sv-paperwork-74",
    "Tôi cần chữ ký số để nộp hồ sơ.": "sv-paperwork-75",
    "Tôi muốn làm thẻ bảo hiểm y tế cho con.": "sv-paperwork-76",
    "Tôi muốn đăng ký nhận trợ cấp thất nghiệp.": "sv-paperwork-77",
    "Tôi cần xác nhận đã nghỉ việc.": "sv-paperwork-78",
    "Tôi muốn xin giấy phép xây dựng.": "sv-paperwork-79",
    "Tôi muốn sang tên xe máy.": "sv-paperwork-80",
    "Tôi muốn chuyển nhượng quyền sử dụng đất.": "sv-paperwork-81",
    "Tôi cần đo đạc lại thửa đất.": "sv-paperwork-82",
    "Giấy tờ này có cần hợp pháp hóa lãnh sự không?": "sv-paperwork-83",
    "Tôi muốn dịch công chứng hộ chiếu.": "sv-paperwork-84",
    "Bản dịch cần bao nhiêu bản?": "sv-paperwork-85",
    "Tôi muốn xin bản chính trả lại.": "sv-paperwork-86",
    "Xin cho tôi giấy hẹn nhận kết quả.": "sv-paperwork-87",
    "Tôi đến nhận kết quả theo giấy hẹn.": "sv-paperwork-88",
    "Hôm nay có nhận hồ sơ vào buổi chiều không?": "sv-paperwork-89",
    "Tôi phải quay lại vào hôm nào?": "sv-paperwork-90",
    "Có phòng chờ mát không?": "sv-paperwork-91",
    "Hàng chờ hôm nay có đông không?": "sv-paperwork-92",
    "Tôi muốn xin tờ khai để mang về điền.": "sv-paperwork-93",
    "Anh có thể kiểm tra hồ sơ giúp tôi không?": "sv-paperwork-94",
    "Tôi muốn bổ sung thêm tài liệu đính kèm.": "sv-paperwork-95",
    "Tôi cần số điện thoại để liên hệ.": "sv-paperwork-96",
    "Tôi có thể đăng ký nhận tin nhắn qua điện thoại không?": "sv-paperwork-97",
    "Cảm ơn anh đã hướng dẫn rất rõ ràng.": "sv-paperwork-98",
    "Tôi muốn lấy số thứ tự tiếp theo.": "sv-paperwork-99",
    "Tôi muốn phản ánh về việc bị từ chối hồ sơ.": "sv-paperwork-100",
    "Bạn đến dự đám cưới của tôi nhé.": "sv-wedding-06",
    "Tiệc cưới tổ chức ở đâu?": "sv-wedding-07",
    "Nhà hàng tiệc cưới nằm ở phố nào?": "sv-wedding-08",
    "Mấy giờ thì khai tiệc?": "sv-wedding-09",
    "Tôi nên đến lúc mấy giờ?": "sv-wedding-10",
    "Có chỗ gửi xe cho khách không?": "sv-wedding-11",
    "Tôi muốn ngồi bàn của bạn bè cô dâu.": "sv-wedding-12",
    "Bàn này còn chỗ không?": "sv-wedding-13",
    "Cho tôi hỏi bàn số mấy là bàn nhà trai?": "sv-wedding-14",
    "Cô dâu chú rể đang đứng ở đâu?": "sv-wedding-15",
    "Tôi muốn chúc cô dâu chú rể.": "sv-wedding-16",
    "Cho tôi chụp ảnh cùng cô dâu chú rể.": "sv-wedding-17",
    "Tôi nên để phong bì mừng ở đâu?": "sv-wedding-18",
    "Có hòm đựng phong bì không?": "sv-wedding-19",
    "Tôi muốn ghi tên vào sổ mừng cưới.": "sv-wedding-20",
    "Mừng cưới bao nhiêu thì hợp lý?": "sv-wedding-21",
    "Tôi mừng bằng hiện vật được không?": "sv-wedding-22",
    "Tôi mang quà đến cho đôi bạn trẻ.": "sv-wedding-23",
    "Quà này gửi cho ai nhận?": "sv-wedding-24",
    "Tôi có thể giúp gì cho gia đình không?": "sv-wedding-25",
    "Cần người pha trà không?": "sv-wedding-26",
    "Tôi muốn giúp bày mâm quả.": "sv-wedding-27",
    "Hoa cưới đã đến chưa?": "sv-wedding-28",
    "Xe rước dâu đã tới chưa?": "sv-wedding-29",
    "Đoàn nhà trai đến rồi.": "sv-wedding-30",
    "Nhà gái đã chuẩn bị xong chưa?": "sv-wedding-31",
    "Mình đi đón dâu thôi.": "sv-wedding-32",
    "Mấy giờ mình làm lễ gia tiên?": "sv-wedding-33",
    "Tôi muốn vào nhà chào bố mẹ cô dâu.": "sv-wedding-34",
    "Bố mẹ cô dâu có vui không?": "sv-wedding-35",
    "Hai bên gia đình ra mắt nhau chưa?": "sv-wedding-36",
    "Mời hai bác lên nhận trà.": "sv-wedding-37",
    "Cô dâu dâng trà cho bố mẹ chồng.": "sv-wedding-38",
    "Anh có thể rót rượu giúp tôi không?": "sv-wedding-39",
    "Cho tôi một ly rượu để chúc mừng.": "sv-wedding-40",
    "Chúng tôi nâng ly thôi!": "sv-wedding-41",
    "Xin mời cả bàn cùng nâng ly.": "sv-wedding-42",
    "Mời mọi người ăn tự nhiên nhé.": "sv-wedding-43",
    "Món này ăn với cơm rất ngon.": "sv-wedding-44",
    "Có món chay cho khách ăn chay không?": "sv-wedding-45",
    "Tôi không ăn được thịt bò.": "sv-wedding-46",
    "Cho tôi thêm ghế cho bạn tôi nhé.": "sv-wedding-47",
    "Bàn này thêm một người được không?": "sv-wedding-48",
    "Chúng tôi đến muộn một chút, xin lỗi nhé.": "sv-wedding-49",
    "Xin lỗi, tôi phải về sớm.": "sv-wedding-50",
    "Tôi chúc hai bạn được nhiều sức khỏe.": "sv-wedding-51",
    "Mong hai bạn luôn yêu thương nhau.": "sv-wedding-52",
    "Chúc hai bạn sớm có quà quý!": "sv-wedding-53",
    "Tôi chúc đôi trẻ đầu bạc răng long.": "sv-wedding-54",
    "Chúc hai bạn thành công trong công việc.": "sv-wedding-55",
    "Chúc chú rể luôn chiều chuộng cô dâu nhé.": "sv-wedding-56",
    "Chúc cô dâu ngày càng xinh đẹp.": "sv-wedding-57",
    "Tôi chụp ảnh kỷ niệm với cô dâu được không?": "sv-wedding-58",
    "Mình chụp một tấm ảnh gia đình đi.": "sv-wedding-59",
    "Thợ chụp ảnh đang đứng ở đâu?": "sv-wedding-60",
    "Phim cưới được chiếu lúc mấy giờ?": "sv-wedding-61",
    "MC sắp mời cô dâu chú rể lên sân khấu.": "sv-wedding-62",
    "Cô dâu thay váy lần hai rồi.": "sv-wedding-63",
    "Đến tiết mục ném hoa rồi!": "sv-wedding-64",
    "Bạn có muốn lên bắt hoa không?": "sv-wedding-65",
    "Ở đây có ban nhạc chơi nhạc mừng.": "sv-wedding-66",
    "Cảm ơn bạn nhiều, giúp mình lắm rồi.": "pt-b-100-ex1",
    "Cảm ơn bạn nhiều, hẹn gặp lại.": "pt-b-100-ex2",
    "Kính chúc quý vị một năm mới thịnh vượng và bình an.": "pt-p-99-ex1",
    "Kính chúc quý vị một năm mới thịnh vượng, vạn sự như ý.": "pt-p-99-ex2",
    "Bạn có muốn đi dạo ở bờ hồ sáng mai không?": "pt-qu-099-ex1",
    "Bạn có muốn đi dạo ở phố đi bộ sáng mai không?": "pt-qu-099-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó gần nhà.": "pt-op-099-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó gần nhà.": "pt-op-099-ex2",
    "Cách đây vài hôm tôi đến thư viện để đọc sách nên thấy mệt.": "pt-st-099-ex1",
    "Cách đây vài hôm tôi đến chợ Bến Thành để mua quà nên thấy mệt.": "pt-st-099-ex2",
    "Tối thứ Sáu mình đi bơi ở hồ bơi nhé?": "pt-so-099-ex1",
    "Tối thứ Sáu mình đi bơi ở bể bơi công cộng nhé?": "pt-so-099-ex2",
    "Tôi sẽ đăng ký tham dự hội thảo tuần sau.": "pt-wo-099-ex1",
    "Em sẽ đăng ký tham dự hội thảo tuần sau.": "pt-wo-099-ex2",
    "Hôm qua tôi thấy mệt ghê ở công viên.": "pt-em-099-ex1",
    "Hôm qua tôi thấy mệt ghê ở nhà bạn.": "pt-em-099-ex2",
    "Mỗi chiều tôi hay mua sách ở hiệu sách.": "pt-sh-099-ex1",
    "Mỗi chiều tôi hay mua sách ở nhà sách cũ.": "pt-sh-099-ex2",
    "Tôi bị mệt mỏi từ chiều qua nên phải đến phòng khám.": "pt-he-095-ex1",
    "Tôi bị mệt mỏi từ chiều qua nên phải đến nhà thuốc.": "pt-he-095-ex2",
    "Tôi sẽ sạc pin điện thoại ở bến xe lát nữa.": "pt-ph-095-ex1",
    "Tôi sẽ sạc pin điện thoại ở rạp chiếu phim lát nữa.": "pt-ph-095-ex2",
    "Tôi nghĩ thử ở bến xe này tốt hơn nhiều.": "pt-cmp-095-ex1",
    "Tôi nghĩ chọn ở sân bay này tốt hơn nhiều.": "pt-cmp-095-ex2",
    "Nếu cả nhóm rảnh tối nay, cả nhóm nên đi sân bay một lần.": "pt-cond-094-ex1",
    "Nếu cả nhóm rảnh tối nay, cả nhóm nên đi bưu điện một lần.": "pt-cond-094-ex2",
    "Đừng gửi mỗi ngày nữa, hãy đi khám bác sĩ đi.": "pt-adv-094-ex1",
    "Đừng sửa mỗi ngày nữa, hãy đi khám bác sĩ đi.": "pt-adv-094-ex2",
    "Sau khi hỏi xong, tôi sẽ gọi điện cho mẹ sáng chủ nhật.": "pt-seq-093-ex1",
    "Sau khi đặt xong, tôi sẽ gọi điện cho mẹ sáng chủ nhật.": "pt-seq-093-ex2",
    "Trân trọng cảm ơn anh.": "pt-p-100-ex1",
    "Trân trọng cảm ơn quý công ty đã quan tâm.": "pt-p-100-ex2",
    "Bạn có muốn đi dạo ở bờ hồ cuối tuần không?": "pt-qu-100-ex1",
    "Bạn có muốn đi dạo ở phố đi bộ cuối tuần không?": "pt-qu-100-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó sạch sẽ.": "pt-op-100-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó sạch sẽ.": "pt-op-100-ex2",
    "Cách đây vài hôm tôi đến hồ bơi để đi bơi nên thấy lo.": "pt-st-100-ex1",
    "Cách đây vài hôm tôi đến nhà hát để xem kịch nên thấy lo.": "pt-st-100-ex2",
    "Tối thứ Sáu mình xem kịch ở nhà hát nhé?": "pt-so-100-ex1",
    "Tối thứ Sáu mình xem kịch ở sân khấu kịch nhé?": "pt-so-100-ex2",
    "Tôi sẽ đăng ký tham dự hội thảo trước thứ Sáu.": "pt-wo-100-ex1",
    "Em sẽ đăng ký tham dự hội thảo trước thứ Sáu.": "pt-wo-100-ex2",
    "Hôm qua tôi thấy lo ghê ở buổi tiệc.": "pt-em-100-ex1",
    "Hôm qua tôi thấy lo ghê ở cuộc họp.": "pt-em-100-ex2",
    "Mỗi chiều tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-100-ex1",
    "Mỗi chiều tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-100-ex2",
    "Tôi bị mệt mỏi từ sáng hôm kia nên phải đến nhà thuốc.": "pt-he-096-ex1",
    "Tôi bị mệt mỏi từ sáng hôm kia nên phải đến bệnh viện.": "pt-he-096-ex2",
    "Tôi sẽ sạc pin điện thoại ở rạp chiếu phim sáng mai.": "pt-ph-096-ex1",
    "Tôi sẽ sạc pin điện thoại ở nhà sáng mai.": "pt-ph-096-ex2",
    "Tôi nghĩ mang ở bến xe này gọn hơn nhiều.": "pt-cmp-096-ex1",
    "Tôi nghĩ gặp ở sân bay này gọn hơn nhiều.": "pt-cmp-096-ex2",
    "Nếu cả nhóm rảnh sáng mai, cả nhóm nên đi ngân hàng một lần.": "pt-cond-095-ex1",
    "Nếu cả nhóm rảnh sáng mai, cả nhóm nên đi nhà thuốc một lần.": "pt-cond-095-ex2",
    "Đừng thử mỗi ngày nữa, hãy thư giãn đầu óc đi.": "pt-adv-095-ex1",
    "Đừng chọn mỗi ngày nữa, hãy thư giãn đầu óc đi.": "pt-adv-095-ex2",
    "Sau khi gửi xong, tôi sẽ gọi điện cho mẹ cuối tuần này.": "pt-seq-094-ex1",
    "Sau khi sửa xong, tôi sẽ gọi điện cho mẹ cuối tuần này.": "pt-seq-094-ex2",
    "Bạn có muốn ngắm cảnh ở hồ Hoàn Kiếm hôm nay không?": "pt-qu-101-ex1",
    "Bạn có muốn ngắm cảnh ở cầu Long Biên hôm nay không?": "pt-qu-101-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó đông vui.": "pt-op-101-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó đông vui.": "pt-op-101-ex2",
    "Cách đây vài hôm tôi đến bãi biển để uống nước dừa nên thấy hồi hộp.": "pt-st-101-ex1",
    "Cách đây vài hôm tôi đến đường ven hồ để đi xe đạp nên thấy hồi hộp.": "pt-st-101-ex2",
    "Chiều chủ nhật mình ăn một tô phở ở quán phở nhé?": "pt-so-101-ex1",
    "Chiều chủ nhật mình ăn một tô phở ở quán phở bò nhé?": "pt-so-101-ex2",
    "Tôi sẽ đăng ký tham dự hội thảo ngày mai.": "pt-wo-101-ex1",
    "Em sẽ đăng ký tham dự hội thảo ngày mai.": "pt-wo-101-ex2",
    "Hôm qua tôi thấy hồi hộp ghê ở sân bay.": "pt-em-101-ex1",
    "Hôm qua tôi thấy hồi hộp ghê ở bệnh viện.": "pt-em-101-ex2",
    "Mỗi chiều tôi hay mua giày ở tiệm giày.": "pt-sh-101-ex1",
    "Mỗi chiều tôi hay mua giày ở tiệm giày dép.": "pt-sh-101-ex2",
    "Tôi thấy lo khi bị đau đầu vào buổi sáng.": "pt-he-097-ex1",
    "Tôi thấy lo khi bị đau đầu vào buổi tối.": "pt-he-097-ex2",
    "Tôi sẽ sạc pin điện thoại ở nhà chiều nay.": "pt-ph-097-ex1",
    "Tôi sẽ sạc pin điện thoại ở văn phòng chiều nay.": "pt-ph-097-ex2",
    "Theo tôi thì ăn ở bến xe này rẻ hơn nhiều.": "pt-cmp-097-ex1",
    "Theo tôi thì uống ở sân bay này rẻ hơn nhiều.": "pt-cmp-097-ex2",
    "Nếu cả nhóm rảnh chiều nay, cả nhóm nên đi siêu thị một lần.": "pt-cond-096-ex1",
    "Nếu cả nhóm rảnh chiều nay, cả nhóm nên đi công viên một lần.": "pt-cond-096-ex2",
    "Đừng mang mỗi ngày nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-096-ex1",
    "Đừng gặp mỗi ngày nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-096-ex2",
    "Sau khi thử xong, tôi sẽ gọi điện cho mẹ chiều thứ Sáu.": "pt-seq-095-ex1",
    "Sau khi chọn xong, tôi sẽ gọi điện cho mẹ chiều thứ Sáu.": "pt-seq-095-ex2",
    "Bạn có muốn ngắm cảnh ở hồ Hoàn Kiếm tối nay không?": "pt-qu-102-ex1",
    "Bạn có muốn ngắm cảnh ở cầu Long Biên tối nay không?": "pt-qu-102-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì nhân viên ở đó thân thiện.": "pt-op-102-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì nhân viên ở đó thân thiện.": "pt-op-102-ex2",
    "Cách đây vài hôm tôi đến ngân hàng để đổi tiền nên thấy thoải mái.": "pt-st-102-ex1",
    "Cách đây vài hôm tôi đến bưu điện để gửi bưu kiện nên thấy thoải mái.": "pt-st-102-ex2",
    "Chiều chủ nhật mình uống một ly cà phê ở quán cà phê nhé?": "pt-so-102-ex1",
    "Chiều chủ nhật mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "pt-so-102-ex2",
    "Tôi sẽ đăng ký tham dự hội thảo tháng này.": "pt-wo-102-ex1",
    "Em sẽ đăng ký tham dự hội thảo tháng này.": "pt-wo-102-ex2",
    "Hôm qua tôi thấy thoải mái ghê ở đám cưới.": "pt-em-102-ex1",
    "Hôm qua tôi thấy thoải mái ghê ở lớp học.": "pt-em-102-ex2",
    "Mỗi chiều tôi hay mua thuốc ở nhà thuốc.": "pt-sh-102-ex1",
    "Mỗi chiều tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-102-ex2",
    "Tôi thấy lo khi bị sốt vào buổi sáng.": "pt-he-098-ex1",
    "Tôi thấy lo khi bị sốt vào buổi tối.": "pt-he-098-ex2",
    "Tôi sẽ sạc pin điện thoại ở văn phòng tối nay.": "pt-ph-098-ex1",
    "Tôi sẽ sạc pin điện thoại ở quán cà phê tối nay.": "pt-ph-098-ex2",
    "Theo tôi thì mua ở bến xe này đẹp hơn nhiều.": "pt-cmp-098-ex1",
    "Theo tôi thì xem ở sân bay này đẹp hơn nhiều.": "pt-cmp-098-ex2",
    "Nếu cả nhóm rảnh tuần sau, cả nhóm nên đi bảo tàng một lần.": "pt-cond-097-ex1",
    "Nếu cả nhóm rảnh tuần sau, cả nhóm nên đi chợ Bến Thành một lần.": "pt-cond-097-ex2",
    "Đừng ăn cả ngày nữa, hãy nghỉ ngơi đi.": "pt-adv-097-ex1",
    "Đừng uống cả ngày nữa, hãy nghỉ ngơi đi.": "pt-adv-097-ex2",
    "Sau khi mang xong, tôi sẽ gọi điện cho mẹ tối thứ Bảy.": "pt-seq-096-ex1",
    "Sau khi dọn xong, tôi sẽ gọi điện cho mẹ tối thứ Bảy.": "pt-seq-096-ex2",
    "Bạn có muốn ngắm cảnh ở hồ Hoàn Kiếm sáng mai không?": "pt-qu-103-ex1",
    "Bạn có muốn ngắm cảnh ở cầu Long Biên sáng mai không?": "pt-qu-103-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó có nhiều món ngon.": "pt-op-103-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó có nhiều món ngon.": "pt-op-103-ex2",
    "Cách đây vài hôm tôi đến nhà ga để mua vé tàu nên thấy ngại.": "pt-st-103-ex1",
    "Cách đây vài hôm tôi đến tiệm cắt tóc để cắt tóc nên thấy ngại.": "pt-st-103-ex2",
    "Chiều chủ nhật mình ăn bún chả ở quán bún chả nhé?": "pt-so-103-ex1",
    "Chiều chủ nhật mình ăn bún chả ở quán bún chả Hà Nội nhé?": "pt-so-103-ex2",
    "Tôi sẽ hẹn gặp đối tác sáng mai.": "pt-wo-103-ex1",
    "Em sẽ hẹn gặp đối tác sáng mai.": "pt-wo-103-ex2",
    "Hôm qua tôi thấy ngại ghê ở nhà bà.": "pt-em-103-ex1",
    "Hôm qua tôi thấy ngại ghê ở thư viện.": "pt-em-103-ex2",
    "Mỗi chiều tôi hay uống cà phê ở quán cà phê.": "pt-sh-103-ex1",
    "Mỗi chiều tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-103-ex2",
    "Tôi thấy lo khi bị ho vào buổi sáng.": "pt-he-099-ex1",
    "Tôi thấy lo khi bị ho vào buổi tối.": "pt-he-099-ex2",
    "Tôi sẽ nạp tiền điện thoại ở quán cà phê bây giờ.": "pt-ph-099-ex1",
    "Tôi sẽ nạp tiền điện thoại ở trường bây giờ.": "pt-ph-099-ex2",
    "Theo tôi thì đọc ở bến xe này bền hơn nhiều.": "pt-cmp-099-ex1",
    "Theo tôi thì viết ở sân bay này bền hơn nhiều.": "pt-cmp-099-ex2",
    "Nếu cả nhóm rảnh ngày mai, cả nhóm nên đi hồ Hoàn Kiếm một lần.": "pt-cond-098-ex1",
    "Nếu cả nhóm rảnh ngày mai, cả nhóm nên đi bệnh viện một lần.": "pt-cond-098-ex2",
    "Đừng mua cả ngày nữa, hãy uống thêm nước đi.": "pt-adv-098-ex1",
    "Đừng xem cả ngày nữa, hãy uống thêm nước đi.": "pt-adv-098-ex2",
    "Trước khi ăn vào buổi sáng, tôi luôn rửa tay.": "pt-seq-097-ex1",
    "Trước khi uống vào buổi sáng, tôi luôn rửa tay.": "pt-seq-097-ex2",
    "Bạn có muốn ngắm cảnh ở hồ Hoàn Kiếm cuối tuần không?": "pt-qu-104-ex1",
    "Bạn có muốn ngắm cảnh ở cầu Long Biên cuối tuần không?": "pt-qu-104-ex2",
    "Tôi thích ăn một tô phở ở quán phở vì ở đó mở muộn.": "pt-op-104-ex1",
    "Tôi thích ăn một tô phở ở quán phở bò vì ở đó mở muộn.": "pt-op-104-ex2",
    "Cách đây vài hôm tôi đến tiệm giặt ủi để giặt quần áo nên thấy tự tin.": "pt-st-104-ex1",
    "Cách đây vài hôm tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy tự tin.": "pt-st-104-ex2",
    "Chiều chủ nhật mình ăn cơm tấm ở quán cơm tấm nhé?": "pt-so-104-ex1",
    "Chiều chủ nhật mình ăn cơm tấm ở quán cơm tấm Sài Gòn nhé?": "pt-so-104-ex2",
    "Tôi sẽ hẹn gặp đối tác chiều nay.": "pt-wo-104-ex1",
    "Em sẽ hẹn gặp đối tác chiều nay.": "pt-wo-104-ex2",
    "Hôm qua tôi thấy tự tin ghê ở nhà.": "pt-em-104-ex1",
    "Hôm qua tôi thấy tự tin ghê ở trường.": "pt-em-104-ex2",
    "Mỗi chiều tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-104-ex1",
    "Mỗi chiều tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-104-ex2",
    "Tôi thấy lo khi bị đau họng vào buổi sáng.": "pt-he-100-ex1",
    "Tôi thấy lo khi bị đau họng vào buổi tối.": "pt-he-100-ex2",
    "Tôi sẽ nạp tiền điện thoại ở trường ngay bây giờ.": "pt-ph-100-ex1",
    "Tôi sẽ nạp tiền điện thoại ở công viên ngay bây giờ.": "pt-ph-100-ex2",
    "Theo tôi thì tìm ở bến xe này nhẹ hơn nhiều.": "pt-cmp-100-ex1",
    "Theo tôi thì gọi ở sân bay này nhẹ hơn nhiều.": "pt-cmp-100-ex2",
    "Nếu cả nhóm rảnh hôm nào, cả nhóm nên đi trường đại học một lần.": "pt-cond-099-ex1",
    "Nếu cả nhóm rảnh hôm nào, cả nhóm nên đi khách sạn một lần.": "pt-cond-099-ex2",
    "Đừng đọc cả ngày nữa, hãy ngủ sớm đi.": "pt-adv-099-ex1",
    "Đừng viết cả ngày nữa, hãy ngủ sớm đi.": "pt-adv-099-ex2",
    "Trước khi mua vào buổi trưa, tôi luôn rửa tay.": "pt-seq-098-ex1",
    "Trước khi xem vào buổi trưa, tôi luôn rửa tay.": "pt-seq-098-ex2",
    "Bạn có muốn chụp ảnh ở phố đi bộ hôm nay không?": "pt-qu-105-ex1",
    "Bạn có muốn chụp ảnh ở phố cổ hôm nay không?": "pt-qu-105-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó yên tĩnh.": "pt-op-105-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó yên tĩnh.": "pt-op-105-ex2",
    "Cách đây vài hôm tôi đến phòng khám răng để khám răng nên thấy bình tĩnh.": "pt-st-105-ex1",
    "Cách đây vài hôm tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy bình tĩnh.": "pt-st-105-ex2",
    "Chiều chủ nhật mình ăn bánh mì ở quán bánh mì nhé?": "pt-so-105-ex1",
    "Chiều chủ nhật mình ăn bánh mì ở xe bánh mì nhé?": "pt-so-105-ex2",
    "Tôi sẽ hẹn gặp đối tác tuần sau.": "pt-wo-105-ex1",
    "Em sẽ hẹn gặp đối tác tuần sau.": "pt-wo-105-ex2",
    "Hôm qua tôi thấy bình tĩnh ghê ở công ty.": "pt-em-105-ex1",
    "Hôm qua tôi thấy bình tĩnh ghê ở quán cà phê.": "pt-em-105-ex2",
    "Mỗi chiều tôi hay mua hoa ở chợ hoa.": "pt-sh-105-ex1",
    "Mỗi chiều tôi hay mua hoa ở tiệm hoa.": "pt-sh-105-ex2",
    "Tôi thấy lo khi bị đau bụng vào buổi sáng.": "pt-he-101-ex1",
    "Tôi thấy lo khi bị đau bụng vào buổi tối.": "pt-he-101-ex2",
    "Tôi sẽ nạp tiền điện thoại ở công viên hôm nay.": "pt-ph-101-ex1",
    "Tôi sẽ nạp tiền điện thoại ở sân bay hôm nay.": "pt-ph-101-ex2",
    "Theo tôi thì hỏi ở bến xe này tiện hơn nhiều.": "pt-cmp-101-ex1",
    "Theo tôi thì đặt ở sân bay này tiện hơn nhiều.": "pt-cmp-101-ex2",
    "Nếu cả nhóm rảnh sáng chủ nhật, cả nhóm nên đi nhà ga một lần.": "pt-cond-100-ex1",
    "Nếu cả nhóm rảnh sáng chủ nhật, cả nhóm nên đi bến xe một lần.": "pt-cond-100-ex2",
    "Đừng tìm cả ngày nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-100-ex1",
    "Đừng gọi cả ngày nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-100-ex2",
    "Trước khi đọc vào buổi chiều, tôi luôn rửa tay.": "pt-seq-099-ex1",
    "Trước khi viết vào buổi chiều, tôi luôn rửa tay.": "pt-seq-099-ex2",
    "Bạn có muốn chụp ảnh ở phố đi bộ tối nay không?": "pt-qu-106-ex1",
    "Bạn có muốn chụp ảnh ở phố cổ tối nay không?": "pt-qu-106-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó rẻ.": "pt-op-106-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó rẻ.": "pt-op-106-ex2",
    "Cách đây vài hôm tôi đến quán phở để ăn một tô phở nên thấy căng thẳng.": "pt-st-106-ex1",
    "Cách đây vài hôm tôi đến quán cà phê để uống một ly cà phê nên thấy căng thẳng.": "pt-st-106-ex2",
    "Chiều chủ nhật mình uống trà đá ở quán trà đá nhé?": "pt-so-106-ex1",
    "Chiều chủ nhật mình uống trà đá ở quán nước vỉa hè nhé?": "pt-so-106-ex2",
    "Tôi sẽ hẹn gặp đối tác trước thứ Sáu.": "pt-wo-106-ex1",
    "Em sẽ hẹn gặp đối tác trước thứ Sáu.": "pt-wo-106-ex2",
    "Hôm qua tôi thấy căng thẳng ghê ở công viên.": "pt-em-106-ex1",
    "Hôm qua tôi thấy căng thẳng ghê ở nhà bạn.": "pt-em-106-ex2",
    "Mỗi chiều tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-106-ex1",
    "Mỗi chiều tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-106-ex2",
    "Tôi thấy lo khi bị chóng mặt vào buổi sáng.": "pt-he-102-ex1",
    "Tôi thấy lo khi bị chóng mặt vào buổi tối.": "pt-he-102-ex2",
    "Tôi sẽ nạp tiền điện thoại ở sân bay lát nữa.": "pt-ph-102-ex1",
    "Tôi sẽ nạp tiền điện thoại ở khách sạn lát nữa.": "pt-ph-102-ex2",
    "Theo tôi thì gửi ở bến xe này an toàn hơn nhiều.": "pt-cmp-102-ex1",
    "Theo tôi thì sửa ở sân bay này an toàn hơn nhiều.": "pt-cmp-102-ex2",
    "Miễn là tôi gọi trước, tôi có thể mang cho tôi vào buổi sáng.": "pt-cond-101-ex1",
    "Miễn là tôi gọi trước, tôi có thể sửa cho tôi vào buổi sáng.": "pt-cond-101-ex2",
    "Đừng hỏi cả ngày nữa, hãy nói với người thân đi.": "pt-adv-101-ex1",
    "Đừng đặt cả ngày nữa, hãy nói với người thân đi.": "pt-adv-101-ex2",
    "Trước khi tìm vào buổi tối, tôi luôn rửa tay.": "pt-seq-100-ex1",
    "Trước khi gọi vào buổi tối, tôi luôn rửa tay.": "pt-seq-100-ex2",
    "Bạn có muốn chụp ảnh ở phố đi bộ sáng mai không?": "pt-qu-107-ex1",
    "Bạn có muốn chụp ảnh ở phố cổ sáng mai không?": "pt-qu-107-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó gần nhà.": "pt-op-107-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó gần nhà.": "pt-op-107-ex2",
    "Cách đây vài hôm tôi đến quán bún chả để ăn bún chả nên thấy hào hứng.": "pt-st-107-ex1",
    "Cách đây vài hôm tôi đến quán cơm tấm để ăn cơm tấm nên thấy hào hứng.": "pt-st-107-ex2",
    "Chiều chủ nhật mình uống sinh tố xoài ở quán sinh tố nhé?": "pt-so-107-ex1",
    "Chiều chủ nhật mình uống sinh tố xoài ở quán nước trái cây nhé?": "pt-so-107-ex2",
    "Tôi sẽ hẹn gặp đối tác ngày mai.": "pt-wo-107-ex1",
    "Em sẽ hẹn gặp đối tác ngày mai.": "pt-wo-107-ex2",
    "Hôm qua tôi thấy hào hứng ghê ở buổi tiệc.": "pt-em-107-ex1",
    "Hôm qua tôi thấy hào hứng ghê ở cuộc họp.": "pt-em-107-ex2",
    "Mỗi chiều tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-107-ex1",
    "Mỗi chiều tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-107-ex2",
    "Tôi thấy lo khi bị cảm cúm vào buổi sáng.": "pt-he-103-ex1",
    "Tôi thấy lo khi bị cảm cúm vào buổi tối.": "pt-he-103-ex2",
    "Tôi sẽ nạp tiền điện thoại ở khách sạn sáng mai.": "pt-ph-103-ex1",
    "Tôi sẽ nạp tiền điện thoại ở nhà bạn sáng mai.": "pt-ph-103-ex2",
    "Theo tôi thì thử ở bến xe này dễ dùng hơn nhiều.": "pt-cmp-103-ex1",
    "Theo tôi thì chọn ở sân bay này dễ dùng hơn nhiều.": "pt-cmp-103-ex2",
    "Miễn là tôi gọi trước, tôi có thể gửi cho tôi vào buổi trưa.": "pt-cond-102-ex1",
    "Miễn là tôi gọi trước, tôi có thể đặt cho tôi vào buổi trưa.": "pt-cond-102-ex2",
    "Đừng gửi cả ngày nữa, hãy đi khám bác sĩ đi.": "pt-adv-102-ex1",
    "Đừng sửa cả ngày nữa, hãy đi khám bác sĩ đi.": "pt-adv-102-ex2",
    "Trước khi hỏi vào cuối tuần, tôi luôn rửa tay.": "pt-seq-101-ex1",
    "Trước khi đặt vào cuối tuần, tôi luôn rửa tay.": "pt-seq-101-ex2",
    "Bạn có muốn chụp ảnh ở phố đi bộ cuối tuần không?": "pt-qu-108-ex1",
    "Bạn có muốn chụp ảnh ở phố cổ cuối tuần không?": "pt-qu-108-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó sạch sẽ.": "pt-op-108-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó sạch sẽ.": "pt-op-108-ex2",
    "Cách đây vài hôm tôi đến quán bánh mì để ăn bánh mì nên thấy nhẹ nhõm.": "pt-st-108-ex1",
    "Cách đây vài hôm tôi đến quán trà đá để uống trà đá nên thấy nhẹ nhõm.": "pt-st-108-ex2",
    "Chiều chủ nhật mình ăn tối ở nhà hàng nhé?": "pt-so-108-ex1",
    "Chiều chủ nhật mình ăn tối ở quán ăn gia đình nhé?": "pt-so-108-ex2",
    "Tôi sẽ hẹn gặp đối tác tháng này.": "pt-wo-108-ex1",
    "Em sẽ hẹn gặp đối tác tháng này.": "pt-wo-108-ex2",
    "Hôm qua tôi thấy nhẹ nhõm ghê ở sân bay.": "pt-em-108-ex1",
    "Hôm qua tôi thấy nhẹ nhõm ghê ở bệnh viện.": "pt-em-108-ex2",
    "Mỗi chiều tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-108-ex1",
    "Mỗi chiều tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-108-ex2",
    "Tôi thấy lo khi bị đau lưng vào buổi sáng.": "pt-he-104-ex1",
    "Tôi thấy lo khi bị đau lưng vào buổi tối.": "pt-he-104-ex2",
    "Tôi sẽ nạp tiền điện thoại ở nhà bạn chiều nay.": "pt-ph-104-ex1",
    "Tôi sẽ nạp tiền điện thoại ở thư viện chiều nay.": "pt-ph-104-ex2",
    "Theo tôi thì mang ở bến xe này nhanh hơn nhiều.": "pt-cmp-104-ex1",
    "Theo tôi thì gặp ở sân bay này nhanh hơn nhiều.": "pt-cmp-104-ex2",
    "Miễn là tôi gọi trước, tôi có thể chọn cho tôi vào buổi chiều.": "pt-cond-103-ex1",
    "Miễn là tôi gọi trước, tôi có thể tìm cho tôi vào buổi chiều.": "pt-cond-103-ex2",
    "Đừng thử cả ngày nữa, hãy thư giãn đầu óc đi.": "pt-adv-103-ex1",
    "Đừng chọn cả ngày nữa, hãy thư giãn đầu óc đi.": "pt-adv-103-ex2",
    "Trước khi gửi vào ngày nghỉ, tôi luôn rửa tay.": "pt-seq-102-ex1",
    "Trước khi sửa vào ngày nghỉ, tôi luôn rửa tay.": "pt-seq-102-ex2",
    "Bạn có muốn xem triển lãm ở bảo tàng hôm nay không?": "pt-qu-109-ex1",
    "Bạn có muốn xem triển lãm ở phòng tranh hôm nay không?": "pt-qu-109-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó đông vui.": "pt-op-109-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó đông vui.": "pt-op-109-ex2",
    "Mới hôm kia tôi đến quán sinh tố để uống sinh tố xoài nên thấy vui.": "pt-st-109-ex1",
    "Mới hôm kia tôi đến nhà hàng để ăn tối nên thấy vui.": "pt-st-109-ex2",
    "Chiều chủ nhật mình xem phim mới ở rạp chiếu phim nhé?": "pt-so-109-ex1",
    "Chiều chủ nhật mình xem phim mới ở rạp phim trong trung tâm thương mại nhé?": "pt-so-109-ex2",
    "Tôi sẽ gửi lời cảm ơn sáng mai.": "pt-wo-109-ex1",
    "Em sẽ gửi lời cảm ơn sáng mai.": "pt-wo-109-ex2",
    "Sáng nay tôi thấy vui ghê ở đám cưới.": "pt-em-109-ex1",
    "Sáng nay tôi thấy vui ghê ở lớp học.": "pt-em-109-ex2",
    "Cuối tuần tôi hay mua rau ở chợ.": "pt-sh-109-ex1",
    "Cuối tuần tôi hay mua rau ở chợ đầu mối.": "pt-sh-109-ex2",
    "Tôi thấy lo khi bị đau răng vào buổi sáng.": "pt-he-105-ex1",
    "Tôi thấy lo khi bị đau răng vào buổi tối.": "pt-he-105-ex2",
    "Tôi sẽ nạp tiền điện thoại ở thư viện tối nay.": "pt-ph-105-ex1",
    "Tôi sẽ nạp tiền điện thoại ở quán ăn tối nay.": "pt-ph-105-ex2",
    "Theo tôi thì ăn ở bến xe này chắc hơn nhiều.": "pt-cmp-105-ex1",
    "Theo tôi thì uống ở sân bay này chắc hơn nhiều.": "pt-cmp-105-ex2",
    "Miễn là tôi gọi trước, tôi có thể gọi cho tôi vào buổi tối.": "pt-cond-104-ex1",
    "Miễn là tôi gọi trước, tôi có thể kiểm tra cho tôi vào buổi tối.": "pt-cond-104-ex2",
    "Đừng mang cả ngày nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-104-ex1",
    "Đừng gặp cả ngày nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-104-ex2",
    "Trước khi thử tối nay, tôi luôn rửa tay.": "pt-seq-103-ex1",
    "Trước khi chọn tối nay, tôi luôn rửa tay.": "pt-seq-103-ex2",
    "Bạn có muốn xem triển lãm ở bảo tàng tối nay không?": "pt-qu-110-ex1",
    "Bạn có muốn xem triển lãm ở phòng tranh tối nay không?": "pt-qu-110-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì nhân viên ở đó thân thiện.": "pt-op-110-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì nhân viên ở đó thân thiện.": "pt-op-110-ex2",
    "Mới hôm kia tôi đến rạp chiếu phim để xem phim mới nên thấy buồn.": "pt-st-110-ex1",
    "Mới hôm kia tôi đến bờ hồ để đi dạo nên thấy buồn.": "pt-st-110-ex2",
    "Chiều chủ nhật mình đi dạo ở bờ hồ nhé?": "pt-so-110-ex1",
    "Chiều chủ nhật mình đi dạo ở phố đi bộ nhé?": "pt-so-110-ex2",
    "Tôi sẽ gửi lời cảm ơn chiều nay.": "pt-wo-110-ex1",
    "Em sẽ gửi lời cảm ơn chiều nay.": "pt-wo-110-ex2",
    "Sáng nay tôi thấy buồn ghê ở nhà bà.": "pt-em-110-ex1",
    "Sáng nay tôi thấy buồn ghê ở thư viện.": "pt-em-110-ex2",
    "Cuối tuần tôi hay mua đồ ăn ở siêu thị.": "pt-sh-110-ex1",
    "Cuối tuần tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-110-ex2",
    "Tôi thấy lo khi bị mất ngủ vào buổi sáng.": "pt-he-106-ex1",
    "Tôi thấy lo khi bị mất ngủ vào buổi tối.": "pt-he-106-ex2",
    "Tôi sẽ quét mã QR ở quán ăn bây giờ.": "pt-ph-106-ex1",
    "Tôi sẽ quét mã QR ở bến xe bây giờ.": "pt-ph-106-ex2",
    "Theo tôi thì mua ở bến xe này mới hơn nhiều.": "pt-cmp-106-ex1",
    "Theo tôi thì xem ở sân bay này mới hơn nhiều.": "pt-cmp-106-ex2",
    "Miễn là tôi gọi trước, tôi có thể chuẩn bị cho tôi vào cuối tuần.": "pt-cond-105-ex1",
    "Miễn là tôi gọi trước, tôi có thể dọn cho tôi vào cuối tuần.": "pt-cond-105-ex2",
    "Đừng ăn đến khuya nữa, hãy nghỉ ngơi đi.": "pt-adv-105-ex1",
    "Đừng uống đến khuya nữa, hãy nghỉ ngơi đi.": "pt-adv-105-ex2",
    "Trước khi mang chiều mai, tôi luôn rửa tay.": "pt-seq-104-ex1",
    "Trước khi dọn chiều mai, tôi luôn rửa tay.": "pt-seq-104-ex2",
    "Bạn có muốn xem triển lãm ở bảo tàng sáng mai không?": "pt-qu-111-ex1",
    "Bạn có muốn xem triển lãm ở phòng tranh sáng mai không?": "pt-qu-111-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó có nhiều món ngon.": "pt-op-111-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó có nhiều món ngon.": "pt-op-111-ex2",
    "Mới hôm kia tôi đến hồ Hoàn Kiếm để ngắm cảnh nên thấy mệt.": "pt-st-111-ex1",
    "Mới hôm kia tôi đến phố đi bộ để chụp ảnh nên thấy mệt.": "pt-st-111-ex2",
    "Chiều chủ nhật mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-111-ex1",
    "Chiều chủ nhật mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-111-ex2",
    "Tôi sẽ gửi lời cảm ơn tuần sau.": "pt-wo-111-ex1",
    "Em sẽ gửi lời cảm ơn tuần sau.": "pt-wo-111-ex2",
    "Sáng nay tôi thấy mệt ghê ở nhà.": "pt-em-111-ex1",
    "Sáng nay tôi thấy mệt ghê ở trường.": "pt-em-111-ex2",
    "Cuối tuần tôi hay mua sách ở hiệu sách.": "pt-sh-111-ex1",
    "Cuối tuần tôi hay mua sách ở nhà sách cũ.": "pt-sh-111-ex2",
    "Tôi thấy lo khi bị dị ứng vào buổi sáng.": "pt-he-107-ex1",
    "Tôi thấy lo khi bị dị ứng vào buổi tối.": "pt-he-107-ex2",
    "Tôi sẽ quét mã QR ở bến xe ngay bây giờ.": "pt-ph-107-ex1",
    "Tôi sẽ quét mã QR ở rạp chiếu phim ngay bây giờ.": "pt-ph-107-ex2",
    "Theo tôi thì đọc ở bến xe này tốt hơn nhiều.": "pt-cmp-107-ex1",
    "Theo tôi thì viết ở sân bay này tốt hơn nhiều.": "pt-cmp-107-ex2",
    "Miễn là tôi gọi trước, tôi có thể xách cho tôi vào ngày nghỉ.": "pt-cond-106-ex1",
    "Miễn là tôi gọi trước, tôi có thể ghi cho tôi vào ngày nghỉ.": "pt-cond-106-ex2",
    "Đừng mua đến khuya nữa, hãy uống thêm nước đi.": "pt-adv-106-ex1",
    "Đừng xem đến khuya nữa, hãy uống thêm nước đi.": "pt-adv-106-ex2",
    "Trước khi ăn sáng chủ nhật, tôi luôn rửa tay.": "pt-seq-105-ex1",
    "Trước khi uống sáng chủ nhật, tôi luôn rửa tay.": "pt-seq-105-ex2",
    "Bạn có muốn xem triển lãm ở bảo tàng cuối tuần không?": "pt-qu-112-ex1",
    "Bạn có muốn xem triển lãm ở phòng tranh cuối tuần không?": "pt-qu-112-ex2",
    "Tôi thích uống một ly cà phê ở quán cà phê vì ở đó mở muộn.": "pt-op-112-ex1",
    "Tôi thích uống một ly cà phê ở quán cà phê sân vườn vì ở đó mở muộn.": "pt-op-112-ex2",
    "Mới hôm kia tôi đến bảo tàng để xem triển lãm nên thấy lo.": "pt-st-112-ex1",
    "Mới hôm kia tôi đến trung tâm thương mại để mua sắm nên thấy lo.": "pt-st-112-ex2",
    "Chiều chủ nhật mình chụp ảnh ở phố đi bộ nhé?": "pt-so-112-ex1",
    "Chiều chủ nhật mình chụp ảnh ở phố cổ nhé?": "pt-so-112-ex2",
    "Tôi sẽ gửi lời cảm ơn trước thứ Sáu.": "pt-wo-112-ex1",
    "Em sẽ gửi lời cảm ơn trước thứ Sáu.": "pt-wo-112-ex2",
    "Sáng nay tôi thấy lo ghê ở công ty.": "pt-em-112-ex1",
    "Sáng nay tôi thấy lo ghê ở quán cà phê.": "pt-em-112-ex2",
    "Cuối tuần tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-112-ex1",
    "Cuối tuần tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-112-ex2",
    "Tôi thấy lo khi bị mệt mỏi vào buổi sáng.": "pt-he-108-ex1",
    "Tôi thấy lo khi bị mệt mỏi vào buổi tối.": "pt-he-108-ex2",
    "Tôi sẽ quét mã QR ở rạp chiếu phim hôm nay.": "pt-ph-108-ex1",
    "Tôi sẽ quét mã QR ở nhà hôm nay.": "pt-ph-108-ex2",
    "Theo tôi thì tìm ở bến xe này gọn hơn nhiều.": "pt-cmp-108-ex1",
    "Theo tôi thì gọi ở sân bay này gọn hơn nhiều.": "pt-cmp-108-ex2",
    "Miễn là tôi gọi trước, tôi có thể dịch cho tôi mỗi sáng.": "pt-cond-107-ex1",
    "Miễn là tôi gọi trước, tôi có thể chụp cho tôi mỗi sáng.": "pt-cond-107-ex2",
    "Đừng đọc đến khuya nữa, hãy ngủ sớm đi.": "pt-adv-107-ex1",
    "Đừng viết đến khuya nữa, hãy ngủ sớm đi.": "pt-adv-107-ex2",
    "Trước khi mua cuối tuần này, tôi luôn rửa tay.": "pt-seq-106-ex1",
    "Trước khi xem cuối tuần này, tôi luôn rửa tay.": "pt-seq-106-ex2",
    "Bạn có muốn mua sắm ở trung tâm thương mại hôm nay không?": "pt-qu-113-ex1",
    "Bạn có muốn mua sắm ở siêu thị hôm nay không?": "pt-qu-113-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó yên tĩnh.": "pt-op-113-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó yên tĩnh.": "pt-op-113-ex2",
    "Mới hôm kia tôi đến chợ hoa để mua hoa nên thấy hồi hộp.": "pt-st-113-ex1",
    "Mới hôm kia tôi đến công viên để tập thể dục nên thấy hồi hộp.": "pt-st-113-ex2",
    "Chiều chủ nhật mình xem triển lãm ở bảo tàng nhé?": "pt-so-113-ex1",
    "Chiều chủ nhật mình xem triển lãm ở phòng tranh nhé?": "pt-so-113-ex2",
    "Tôi sẽ gửi lời cảm ơn ngày mai.": "pt-wo-113-ex1",
    "Em sẽ gửi lời cảm ơn ngày mai.": "pt-wo-113-ex2",
    "Sáng nay tôi thấy hồi hộp ghê ở công viên.": "pt-em-113-ex1",
    "Sáng nay tôi thấy hồi hộp ghê ở nhà bạn.": "pt-em-113-ex2",
    "Cuối tuần tôi hay mua giày ở tiệm giày.": "pt-sh-113-ex1",
    "Cuối tuần tôi hay mua giày ở tiệm giày dép.": "pt-sh-113-ex2",
    "Tôi thấy mệt khi bị đau đầu vào buổi sáng.": "pt-he-109-ex1",
    "Tôi thấy mệt khi bị đau đầu vào buổi tối.": "pt-he-109-ex2",
    "Tôi sẽ quét mã QR ở nhà lát nữa.": "pt-ph-109-ex1",
    "Tôi sẽ quét mã QR ở văn phòng lát nữa.": "pt-ph-109-ex2",
    "Nói thật thì hỏi ở bến xe này rẻ hơn nhiều.": "pt-cmp-109-ex1",
    "Nói thật thì đặt ở sân bay này rẻ hơn nhiều.": "pt-cmp-109-ex2",
    "Miễn là tôi gọi trước, tôi có thể đọc cho tôi mỗi tối.": "pt-cond-108-ex1",
    "Miễn là tôi gọi trước, tôi có thể nấu cho tôi mỗi tối.": "pt-cond-108-ex2",
    "Đừng tìm đến khuya nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-108-ex1",
    "Đừng gọi đến khuya nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-108-ex2",
    "Trước khi đọc chiều thứ Sáu, tôi luôn rửa tay.": "pt-seq-107-ex1",
    "Trước khi viết chiều thứ Sáu, tôi luôn rửa tay.": "pt-seq-107-ex2",
    "Bạn có muốn mua sắm ở trung tâm thương mại tối nay không?": "pt-qu-114-ex1",
    "Bạn có muốn mua sắm ở siêu thị tối nay không?": "pt-qu-114-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó rẻ.": "pt-op-114-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó rẻ.": "pt-op-114-ex2",
    "Mới hôm kia tôi đến thư viện để đọc sách nên thấy thoải mái.": "pt-st-114-ex1",
    "Mới hôm kia tôi đến chợ Bến Thành để mua quà nên thấy thoải mái.": "pt-st-114-ex2",
    "Chiều chủ nhật mình mua sắm ở trung tâm thương mại nhé?": "pt-so-114-ex1",
    "Chiều chủ nhật mình mua sắm ở siêu thị nhé?": "pt-so-114-ex2",
    "Tôi sẽ gửi lời cảm ơn tháng này.": "pt-wo-114-ex1",
    "Em sẽ gửi lời cảm ơn tháng này.": "pt-wo-114-ex2",
    "Sáng nay tôi thấy thoải mái ghê ở buổi tiệc.": "pt-em-114-ex1",
    "Sáng nay tôi thấy thoải mái ghê ở cuộc họp.": "pt-em-114-ex2",
    "Cuối tuần tôi hay mua thuốc ở nhà thuốc.": "pt-sh-114-ex1",
    "Cuối tuần tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-114-ex2",
    "Tôi thấy mệt khi bị sốt vào buổi sáng.": "pt-he-110-ex1",
    "Tôi thấy mệt khi bị sốt vào buổi tối.": "pt-he-110-ex2",
    "Tôi sẽ quét mã QR ở văn phòng sáng mai.": "pt-ph-110-ex1",
    "Tôi sẽ quét mã QR ở quán cà phê sáng mai.": "pt-ph-110-ex2",
    "Nói thật thì gửi ở bến xe này đẹp hơn nhiều.": "pt-cmp-110-ex1",
    "Nói thật thì sửa ở sân bay này đẹp hơn nhiều.": "pt-cmp-110-ex2",
    "Miễn là tôi gọi trước, tôi có thể mang cho tôi trước khi ngủ.": "pt-cond-109-ex1",
    "Miễn là tôi gọi trước, tôi có thể sửa cho tôi trước khi ngủ.": "pt-cond-109-ex2",
    "Đừng hỏi đến khuya nữa, hãy nói với người thân đi.": "pt-adv-109-ex1",
    "Đừng đặt đến khuya nữa, hãy nói với người thân đi.": "pt-adv-109-ex2",
    "Trước khi tìm tối thứ Bảy, tôi luôn rửa tay.": "pt-seq-108-ex1",
    "Trước khi gọi tối thứ Bảy, tôi luôn rửa tay.": "pt-seq-108-ex2",
    "Bạn có muốn mua sắm ở trung tâm thương mại sáng mai không?": "pt-qu-115-ex1",
    "Bạn có muốn mua sắm ở siêu thị sáng mai không?": "pt-qu-115-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó gần nhà.": "pt-op-115-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó gần nhà.": "pt-op-115-ex2",
    "Mới hôm kia tôi đến hồ bơi để đi bơi nên thấy ngại.": "pt-st-115-ex1",
    "Mới hôm kia tôi đến nhà hát để xem kịch nên thấy ngại.": "pt-st-115-ex2",
    "Chiều chủ nhật mình mua hoa ở chợ hoa nhé?": "pt-so-115-ex1",
    "Chiều chủ nhật mình mua hoa ở tiệm hoa nhé?": "pt-so-115-ex2",
    "Tôi sẽ chốt đơn hàng sáng mai.": "pt-wo-115-ex1",
    "Em sẽ chốt đơn hàng sáng mai.": "pt-wo-115-ex2",
    "Sáng nay tôi thấy ngại ghê ở sân bay.": "pt-em-115-ex1",
    "Sáng nay tôi thấy ngại ghê ở bệnh viện.": "pt-em-115-ex2",
    "Cuối tuần tôi hay uống cà phê ở quán cà phê.": "pt-sh-115-ex1",
    "Cuối tuần tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-115-ex2",
    "Tôi thấy mệt khi bị ho vào buổi sáng.": "pt-he-111-ex1",
    "Tôi thấy mệt khi bị ho vào buổi tối.": "pt-he-111-ex2",
    "Tôi sẽ quét mã QR ở quán cà phê chiều nay.": "pt-ph-111-ex1",
    "Tôi sẽ quét mã QR ở trường chiều nay.": "pt-ph-111-ex2",
    "Nói thật thì thử ở bến xe này bền hơn nhiều.": "pt-cmp-111-ex1",
    "Nói thật thì chọn ở sân bay này bền hơn nhiều.": "pt-cmp-111-ex2",
    "Miễn là tôi gọi trước, tôi có thể gửi cho tôi sau bữa ăn.": "pt-cond-110-ex1",
    "Miễn là tôi gọi trước, tôi có thể đặt cho tôi sau bữa ăn.": "pt-cond-110-ex2",
    "Đừng gửi đến khuya nữa, hãy đi khám bác sĩ đi.": "pt-adv-110-ex1",
    "Đừng sửa đến khuya nữa, hãy đi khám bác sĩ đi.": "pt-adv-110-ex2",
    "Trước khi hỏi vào buổi sáng, tôi luôn uống nước.": "pt-seq-109-ex1",
    "Trước khi đặt vào buổi sáng, tôi luôn uống nước.": "pt-seq-109-ex2",
    "Bạn có muốn mua sắm ở trung tâm thương mại cuối tuần không?": "pt-qu-116-ex1",
    "Bạn có muốn mua sắm ở siêu thị cuối tuần không?": "pt-qu-116-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó sạch sẽ.": "pt-op-116-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó sạch sẽ.": "pt-op-116-ex2",
    "Mới hôm kia tôi đến bãi biển để uống nước dừa nên thấy tự tin.": "pt-st-116-ex1",
    "Mới hôm kia tôi đến đường ven hồ để đi xe đạp nên thấy tự tin.": "pt-st-116-ex2",
    "Chiều chủ nhật mình tập thể dục ở công viên nhé?": "pt-so-116-ex1",
    "Chiều chủ nhật mình tập thể dục ở phòng tập gym nhé?": "pt-so-116-ex2",
    "Tôi sẽ chốt đơn hàng chiều nay.": "pt-wo-116-ex1",
    "Em sẽ chốt đơn hàng chiều nay.": "pt-wo-116-ex2",
    "Sáng nay tôi thấy tự tin ghê ở đám cưới.": "pt-em-116-ex1",
    "Sáng nay tôi thấy tự tin ghê ở lớp học.": "pt-em-116-ex2",
    "Cuối tuần tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-116-ex1",
    "Cuối tuần tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-116-ex2",
    "Tôi thấy mệt khi bị đau họng vào buổi sáng.": "pt-he-112-ex1",
    "Tôi thấy mệt khi bị đau họng vào buổi tối.": "pt-he-112-ex2",
    "Tôi sẽ quét mã QR ở trường tối nay.": "pt-ph-112-ex1",
    "Tôi sẽ quét mã QR ở công viên tối nay.": "pt-ph-112-ex2",
    "Nói thật thì mang ở bến xe này nhẹ hơn nhiều.": "pt-cmp-112-ex1",
    "Nói thật thì gặp ở sân bay này nhẹ hơn nhiều.": "pt-cmp-112-ex2",
    "Miễn là tôi gọi trước, tôi có thể chọn cho tôi sau giờ làm.": "pt-cond-111-ex1",
    "Miễn là tôi gọi trước, tôi có thể tìm cho tôi sau giờ làm.": "pt-cond-111-ex2",
    "Đừng thử đến khuya nữa, hãy thư giãn đầu óc đi.": "pt-adv-111-ex1",
    "Đừng chọn đến khuya nữa, hãy thư giãn đầu óc đi.": "pt-adv-111-ex2",
    "Trước khi gửi vào buổi trưa, tôi luôn uống nước.": "pt-seq-110-ex1",
    "Trước khi sửa vào buổi trưa, tôi luôn uống nước.": "pt-seq-110-ex2",
    "Bạn có muốn mua hoa ở chợ hoa hôm nay không?": "pt-qu-117-ex1",
    "Bạn có muốn mua hoa ở tiệm hoa hôm nay không?": "pt-qu-117-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó đông vui.": "pt-op-117-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó đông vui.": "pt-op-117-ex2",
    "Mới hôm kia tôi đến ngân hàng để đổi tiền nên thấy bình tĩnh.": "pt-st-117-ex1",
    "Mới hôm kia tôi đến bưu điện để gửi bưu kiện nên thấy bình tĩnh.": "pt-st-117-ex2",
    "Chiều chủ nhật mình đọc sách ở thư viện nhé?": "pt-so-117-ex1",
    "Chiều chủ nhật mình đọc sách ở quán cà phê sách nhé?": "pt-so-117-ex2",
    "Tôi sẽ chốt đơn hàng tuần sau.": "pt-wo-117-ex1",
    "Em sẽ chốt đơn hàng tuần sau.": "pt-wo-117-ex2",
    "Sáng nay tôi thấy bình tĩnh ghê ở nhà bà.": "pt-em-117-ex1",
    "Sáng nay tôi thấy bình tĩnh ghê ở thư viện.": "pt-em-117-ex2",
    "Cuối tuần tôi hay mua hoa ở chợ hoa.": "pt-sh-117-ex1",
    "Cuối tuần tôi hay mua hoa ở tiệm hoa.": "pt-sh-117-ex2",
    "Tôi thấy mệt khi bị đau bụng vào buổi sáng.": "pt-he-113-ex1",
    "Tôi thấy mệt khi bị đau bụng vào buổi tối.": "pt-he-113-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở công viên bây giờ.": "pt-ph-113-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở sân bay bây giờ.": "pt-ph-113-ex2",
    "Nói thật thì ăn ở bến xe này tiện hơn nhiều.": "pt-cmp-113-ex1",
    "Nói thật thì uống ở sân bay này tiện hơn nhiều.": "pt-cmp-113-ex2",
    "Miễn là tôi gọi trước, tôi có thể gọi cho tôi lúc rảnh rỗi.": "pt-cond-112-ex1",
    "Miễn là tôi gọi trước, tôi có thể kiểm tra cho tôi lúc rảnh rỗi.": "pt-cond-112-ex2",
    "Đừng mang đến khuya nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-112-ex1",
    "Đừng gặp đến khuya nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-112-ex2",
    "Trước khi thử vào buổi chiều, tôi luôn uống nước.": "pt-seq-111-ex1",
    "Trước khi chọn vào buổi chiều, tôi luôn uống nước.": "pt-seq-111-ex2",
    "Ca sĩ hát hay quá!": "sv-wedding-67",
    "Mình khiêu vũ chung nhé?": "sv-wedding-68",
    "Tôi muốn xin số điện thoại của bạn.": "sv-wedding-69",
    "Kết bạn trên mạng xã hội với tôi nhé.": "sv-wedding-70",
    "Hôm nay đám cưới vui quá!": "sv-wedding-71",
    "Đám cưới được tổ chức long trọng thật.": "sv-wedding-72",
    "Cô dâu hôm nay đẹp lắm.": "sv-wedding-73",
    "Chú rể trông thật chỉnh tề.": "sv-wedding-74",
    "Thiệp cưới được thiết kế rất đẹp.": "sv-wedding-75",
    "Tôi giữ thiệp cưới của bạn làm kỷ niệm.": "sv-wedding-76",
    "Tôi muốn cảm ơn bố mẹ hai bên đã mời tôi.": "sv-wedding-77",
    "Gia đình bạn đãi tiệc rất chu đáo.": "sv-wedding-78",
    "Có cần tôi ở lại dọn dẹp không?": "sv-wedding-79",
    "Tôi giúp dọn bàn giúp nhé.": "sv-wedding-80",
    "Xin phép tôi về trước nhé.": "sv-wedding-81",
    "Hẹn gặp lại ở tiệc mừng bên nhà trai.": "sv-wedding-82",
    "Bạn đi đám cưới bên nhà gái hay nhà trai?": "sv-wedding-83",
    "Tiệc nhà trai tổ chức vào tối mai.": "sv-wedding-84",
    "Đám cưới ở quê tổ chức ba ngày.": "sv-wedding-85",
    "Tối nay còn tiệc rượu ở nhà cô dâu.": "sv-wedding-86",
    "Nhà trai có mời cả họ hàng xa.": "sv-wedding-87",
    "Họ hàng hai bên đông vui quá.": "sv-wedding-88",
    "Tôi chưa quen mấy người bên này.": "sv-wedding-89",
    "Bạn giới thiệu giúp tôi với cô dâu nhé.": "sv-wedding-90",
    "Tôi là bạn học của chú rể.": "sv-wedding-91",
    "Tôi là đồng nghiệp của cô dâu.": "sv-wedding-92",
    "Tôi đến từ nước ngoài, tôi là bạn của chú rể.": "sv-wedding-93",
    "Tôi rất vui được tham dự đám cưới này.": "sv-wedding-94",
    "Phong tục cưới hỏi Việt Nam thật thú vị.": "sv-wedding-95",
    "Tôi muốn tìm hiểu về lễ ăn hỏi.": "sv-wedding-96",
    "Lễ rước dâu đi qua mấy con phố.": "sv-wedding-97",
    "Ở đây người ta mừng cưới bằng tiền mặt phải không?": "sv-wedding-98",
    "Tôi sẽ gửi quà cưới sau.": "sv-wedding-99",
    "Chúc mừng hạnh phúc, hẹn gặp lại!": "sv-wedding-100",
    "Giá này áp dụng cho đơn hàng tối thiểu bao nhiêu?": "sv-business-06",
    "Tôi muốn hỏi về chính sách chiết khấu.": "sv-business-07",
    "Nếu đặt một nghìn cái thì giá có giảm không?": "sv-business-08",
    "Thời gian sản xuất là bao lâu?": "sv-business-09",
    "Giao hàng mất bao nhiêu ngày?": "sv-business-10",
    "Có thể giao theo từng đợt không?": "sv-business-11",
    "Phương thức thanh toán là gì ạ?": "sv-business-12",
    "Bên tôi sẽ thanh toán bằng hình thức chuyển khoản.": "sv-business-13",
    "Ai chịu phí vận chuyển quốc tế?": "sv-business-14",
    "Chúng tôi cần xem mẫu thực tế trước khi ký.": "sv-business-15",
    "Có thể gửi mẫu cho chúng tôi qua bưu điện không?": "sv-business-16",
    "Phí gửi mẫu bên nào trả?": "sv-business-17",
    "Mẫu này có sẵn hàng không?": "sv-business-18",
    "Tôi muốn xin thêm mẫu của màu khác.": "sv-business-19",
    "Có thể tùy chỉnh logo theo yêu cầu không?": "sv-business-20",
    "Bên tôi cần in tên công ty lên sản phẩm.": "sv-business-21",
    "Hàng mẫu có bảo hành không?": "sv-business-22",
    "Tôi muốn kiểm tra chất lượng trước khi nhập hàng.": "sv-business-23",
    "Có được cử người đến nhà máy kiểm tra không?": "sv-business-24",
    "Tôi muốn hỏi về tiêu chuẩn chất lượng.": "sv-business-25",
    "Sản phẩm có giấy chứng nhận không?": "sv-business-26",
    "Hợp đồng dự kiến bao nhiêu trang?": "sv-business-27",
    "Điều khoản giao hàng ghi thế nào?": "sv-business-28",
    "Chúng tôi muốn ký hợp đồng dài hạn một năm.": "sv-business-29",
    "Tôi cần phê duyệt của cấp trên trước khi ký.": "sv-business-30",
    "Chúng tôi sẽ xem xét và trả lời trước thứ Sáu.": "sv-business-31",
    "Hôm nay tôi chưa thể quyết định ngay.": "sv-business-32",
    "Tôi muốn sắp xếp buổi họp trực tuyến tuần sau.": "sv-business-33",
    "Anh có thể gửi cho tôi danh mục sản phẩm không?": "sv-business-34",
    "Bên tôi có thêm vài câu hỏi kỹ thuật.": "sv-business-35",
    "Bộ phận kỹ thuật sẽ liên hệ lại với anh.": "sv-business-36",
    "Người liên hệ của bên anh là ai?": "sv-business-37",
    "Cho tôi xin số điện thoại và email công việc.": "sv-business-38",
    "Tôi có thể gửi đơn hàng qua email được không?": "sv-business-39",
    "Đơn hàng thử nghiệm đã được xác nhận chưa?": "sv-business-40",
    "Chúng tôi muốn thay đổi số lượng đơn hàng.": "sv-business-41",
    "Tôi muốn giảm số lượng xuống năm trăm.": "sv-business-42",
    "Có thể bổ sung thêm vào đơn hàng đã đặt không?": "sv-business-43",
    "Hàng bị thiếu so với đơn hàng.": "sv-business-44",
    "Lô hàng này bị lỗi hàng loạt.": "sv-business-45",
    "Tôi cần anh kiểm tra lại lô hàng tháng trước.": "sv-business-46",
    "Hàng giao chậm ba ngày so với hợp đồng.": "sv-business-47",
    "Chúng tôi phải bồi thường cho khách vì giao trễ.": "sv-business-48",
    "Anh có phương án khắc phục chưa?": "sv-business-49",
    "Tôi muốn yêu cầu giảm giá cho đơn hàng tiếp theo.": "sv-business-50",
    "Chúng tôi muốn gia hạn thanh toán thêm mười ngày.": "sv-business-51",
    "Tôi có thể thanh toán theo ba đợt không?": "sv-business-52",
    "Hóa đơn xuất ngày nào ạ?": "sv-business-53",
    "Cho tôi xin hóa đơn điện tử gửi qua email.": "sv-business-54",
    "Hợp đồng cần đính kèm phụ lục không?": "sv-business-55",
    "Chúng tôi cần hai bản gốc hợp đồng.": "sv-business-56",
    "Bên anh đã ký xong chưa?": "sv-business-57",
    "Tôi sẽ chuyển lại hợp đồng đã ký hôm nay.": "sv-business-58",
    "Hẹn gặp anh ở buổi hội chợ ngành nhé.": "sv-business-59",
    "Gian hàng của anh ở hội chợ năm nay ở đâu?": "sv-business-60",
    "Tôi muốn đặt lịch tham quan nhà máy.": "sv-business-61",
    "Anh có thể đón tôi ở khách sạn không?": "sv-business-62",
    "Chúng tôi cần phiên dịch khi làm việc không?": "sv-business-63",
    "Thư ký của tôi sẽ liên hệ để đặt lịch.": "sv-business-64",
    "Tôi muốn gửi thư mời hợp tác chính thức.": "sv-business-65",
    "Chúng tôi rất mong hai bên hợp tác lâu dài.": "sv-business-66",
    "Đây là lần đầu tôi làm việc với công ty bên anh.": "sv-business-67",
    "Tôi đã xem trang web của công ty bên anh.": "sv-business-68",
    "Sản phẩm của bên anh đã có mặt ở Việt Nam chưa?": "sv-business-69",
    "Bên anh có văn phòng đại diện tại Việt Nam không?": "sv-business-70",
    "Tôi cần xác nhận lại địa chỉ giao hàng.": "sv-business-71",
    "Kho của chúng tôi ở Bình Dương.": "sv-business-72",
    "Xe tải bên anh có vào được ngõ này không?": "sv-business-73",
    "Có cần cẩu để dỡ hàng không?": "sv-business-74",
    "Hàng sẽ được đóng thùng thế nào?": "sv-business-75",
    "Mỗi thùng có bao nhiêu sản phẩm?": "sv-business-76",
    "Tổng trọng lượng lô hàng là bao nhiêu?": "sv-business-77",
    "Bên anh có hỗ trợ lắp đặt không?": "sv-business-78",
    "Có tài liệu hướng dẫn sử dụng tiếng Việt không?": "sv-business-79",
    "Nhân viên bên tôi cần được đào tạo sử dụng.": "sv-business-80",
    "Tôi muốn biết giá bảo trì hằng năm.": "sv-business-81",
    "Phụ tùng thay thế có sẵn không?": "sv-business-82",
    "Tôi cần báo giá lại vì ngân sách đã đổi.": "sv-business-83",
    "Ngân sách năm nay của chúng tôi có giới hạn.": "sv-business-84",
    "Anh có thể đề xuất phương án phù hợp ngân sách không?": "sv-business-85",
    "Bên tôi đang nhận được nhiều báo giá khác.": "sv-business-86",
    "Chúng tôi sẽ so sánh các phương án.": "sv-business-87",
    "Tôi sẽ phản hồi cho anh vào đầu tuần.": "sv-business-88",
    "Cảm ơn anh đã dành thời gian giới thiệu sản phẩm.": "sv-business-89",
    "Buổi làm việc hôm nay rất hiệu quả.": "sv-business-90",
    "Tôi mong chúng ta sớm ký được hợp đồng.": "sv-business-91",
    "Chúng tôi cần một dự án thử nghiệm trước.": "sv-business-92",
    "Nếu thử nghiệm tốt, chúng tôi sẽ đặt hàng đều.": "sv-business-93",
    "Anh gửi giúp tôi phiên bản hợp đồng tiếng Anh.": "sv-business-94",
    "Chúng tôi cần bản hợp đồng có song ngữ.": "sv-business-95",
    "Ai là người có thẩm quyền ký bên anh?": "sv-business-96",
    "Chúng tôi cần con dấu công ty trên hợp đồng.": "sv-business-97",
    "Hẹn anh sáng thứ Ba tại văn phòng chúng tôi.": "sv-business-98",
    "Anh nhớ mang theo thẻ ra vào tòa nhà nhé.": "sv-business-99",
    "Lối vào văn phòng ở tầng trệt, anh báo lễ tân nhé.": "sv-business-100",
    "Tôi tốt nghiệp đại học chuyên ngành ngôn ngữ.": "sv-interview-06",
    "Tôi có hai năm kinh nghiệm ở vị trí tương tự.": "sv-interview-07",
    "Tôi từng làm việc tại một công ty thương mại điện tử.": "sv-interview-08",
    "Công việc hiện tại của tôi là quản lý đơn hàng.": "sv-interview-09",
    "Tôi phụ trách chăm sóc khách hàng quốc tế.": "sv-interview-10",
    "Tôi có thể giới thiệu đôi nét về bản thân được không?": "sv-interview-11",
    "Điểm mạnh lớn nhất của tôi là sự kiên nhẫn.": "sv-interview-12",
    "Tôi làm việc có kế hoạch và đúng hẹn.": "sv-interview-13",
    "Tôi học nhanh và tiếp thu phản hồi tốt.": "sv-interview-14",
    "Điểm yếu của tôi là giao tiếp trước đám đông.": "sv-interview-15",
    "Tôi đang cải thiện điểm yếu bằng cách tham gia câu lạc bộ.": "sv-interview-16",
    "Tôi thích làm việc theo nhóm.": "sv-interview-17",
    "Tôi có thể làm việc dưới áp lực cao.": "sv-interview-18",
    "Tôi sẵn sàng tăng ca khi dự án cần.": "sv-interview-19",
    "Tôi có thể bắt đầu làm việc từ đầu tháng sau.": "sv-interview-20",
    "Tôi đang tìm môi trường phát triển lâu dài.": "sv-interview-21",
    "Vì sao anh muốn ứng tuyển vào công ty chúng tôi?": "sv-interview-22",
    "Tôi muốn đóng góp cho thị trường nước ngoài của công ty.": "sv-interview-23",
    "Tôi đã tìm hiểu về sản phẩm của công ty.": "sv-interview-24",
    "Tôi ấn tượng với văn hóa làm việc ở đây.": "sv-interview-25",
    "Anh có thể kể một tình huống khó khăn đã từng xử lý không?": "sv-interview-26",
    "Khi khách hàng phàn nàn, tôi lắng nghe và tìm giải pháp.": "sv-interview-27",
    "Tôi từng giải quyết một đơn hàng giao nhầm.": "sv-interview-28",
    "Tôi báo cáo vấn đề cho cấp trên ngay khi phát hiện.": "sv-interview-29",
    "Tôi không ngại học thêm kỹ năng mới.": "sv-interview-30",
    "Tôi đang học tiếng Việt để làm việc tốt hơn.": "sv-interview-31",
    "Tôi nói được tiếng Anh và tiếng Hàn.": "sv-interview-32",
    "Tôi có thể sử dụng máy tính văn phòng thành thạo.": "sv-interview-33",
    "Tôi quen làm việc với bảng tính và báo cáo.": "sv-interview-34",
    "Kỹ năng giao tiếp của tôi khá tốt.": "sv-interview-35",
    "Tôi mong muốn được đào tạo thêm nghiệp vụ.": "sv-interview-36",
    "Mức lương mong muốn của tôi là khoảng mười lăm triệu.": "sv-interview-37",
    "Tôi có thể thương lượng về mức lương.": "sv-interview-38",
    "Tôi quan tâm đến phúc lợi và bảo hiểm.": "sv-interview-39",
    "Công ty có xét tăng lương hằng năm không?": "sv-interview-40",
    "Chế độ làm việc từ xa của công ty thế nào?": "sv-interview-41",
    "Giờ làm việc bắt đầu từ mấy giờ?": "sv-interview-42",
    "Có phụ cấp ăn trưa không ạ?": "sv-interview-43",
    "Vị trí này có đi công tác nước ngoài không?": "sv-interview-44",
    "Anh có thể mô tả công việc hằng ngày không?": "sv-interview-45",
    "Người quản lý trực tiếp của vị trí này là ai?": "sv-interview-46",
    "Nhóm của tôi có bao nhiêu người?": "sv-interview-47",
    "Tôi sẽ được hướng dẫn trong thời gian thử việc chứ?": "sv-interview-48",
    "Thời gian thử việc là mấy tháng?": "sv-interview-49",
    "Khi nào tôi có thể nhận kết quả phỏng vấn?": "sv-interview-50",
    "Tôi nên liên hệ ai để hỏi kết quả?": "sv-interview-51",
    "Cảm ơn anh đã dành thời gian phỏng vấn tôi.": "sv-interview-52",
    "Tôi rất mong có cơ hội làm việc tại công ty.": "sv-interview-53",
    "Tôi cần chuẩn bị giấy tờ gì nếu được nhận?": "sv-interview-54",
    "Tôi có thể gửi thêm tài liệu tham khảo không?": "sv-interview-55",
    "Tôi xin phép hỏi lại câu vừa rồi.": "sv-interview-56",
    "Anh có thể nói chậm hơn một chút không?": "sv-interview-57",
    "Xin lỗi, tôi chưa nghe rõ câu hỏi.": "sv-interview-58",
    "Tôi muốn xin một phút để suy nghĩ.": "sv-interview-59",
    "Câu trả lời của tôi có lẽ chưa rõ ý.": "sv-interview-60",
    "Đây là sản phẩm tôi từng làm ở công ty cũ.": "sv-interview-61",
    "Tôi tự tay thực hiện dự án này từ đầu.": "sv-interview-62",
    "Tôi làm việc với khách hàng Nhật mỗi ngày.": "sv-interview-63",
    "Tôi quen với quy trình báo giá và hợp đồng.": "sv-interview-64",
    "Tôi từng đạt danh hiệu nhân viên xuất sắc.": "sv-interview-65",
    "Tôi được đồng nghiệp tin tưởng giao việc quan trọng.": "sv-interview-66",
    "Tôi không sợ bắt đầu lại từ vị trí thấp hơn.": "sv-interview-67",
    "Tôi muốn học hỏi từ những người có kinh nghiệm.": "sv-interview-68",
    "Tôi có tinh thần trách nhiệm cao.": "sv-interview-69",
    "Tôi chú ý đến chi tiết nhỏ trong công việc.": "sv-interview-70",
    "Tôi biết quản lý thời gian hợp lý.": "sv-interview-71",
    "Tôi có thể làm nhiều việc cùng lúc.": "sv-interview-72",
    "Tôi luôn đúng hạn khi được giao việc.": "sv-interview-73",
    "Tôi từng giao tiếp với đối tác nước ngoài.": "sv-interview-74",
    "Tôi có kinh nghiệm xử lý khiếu nại khách hàng.": "sv-interview-75",
    "Tôi giữ được bình tĩnh khi khách nóng tính.": "sv-interview-76",
    "Tôi thích đề xuất ý tưởng cải tiến quy trình.": "sv-interview-77",
    "Tôi có thể làm việc theo ca nếu cần.": "sv-interview-78",
    "Tôi sẵn sàng học tiếng Trung thêm cho công việc.": "sv-interview-79",
    "Tôi ước tính sẽ gắn bó với công ty lâu dài.": "sv-interview-80",
    "Mục tiêu năm năm của tôi là trở thành trưởng nhóm.": "sv-interview-81",
    "Tôi muốn phát triển thành chuyên gia trong ngành.": "sv-interview-82",
    "Tôi tin rằng thái độ quan trọng hơn kinh nghiệm.": "sv-interview-83",
    "Tôi luôn chuẩn bị kỹ trước khi họp.": "sv-interview-84",
    "Tôi ghi chú cẩn thận trong mọi cuộc họp.": "sv-interview-85",
    "Tôi không ngại hỏi khi chưa hiểu.": "sv-interview-86",
    "Tôi thích công việc có tính thử thách.": "sv-interview-87",
    "Tôi từng là lớp trưởng thời đại học.": "sv-interview-88",
    "Tôi tham gia tình nguyện dạy tiếng Anh.": "sv-interview-89",
    "Tôi từng làm thêm ở quán cà phê khi đi học.": "sv-interview-90",
    "Tôi biết dùng phần mềm quản lý khách hàng.": "sv-interview-91",
    "Tôi đã thi lấy chứng chỉ tiếng Hàn.": "sv-interview-92",
    "Xin lỗi, tôi cần đi trước vì có cuộc hẹn khác.": "sv-interview-93",
    "Tôi có thể để lại số điện thoại liên hệ.": "sv-interview-94",
    "Anh có thể gửi thông tin vị trí qua email không?": "sv-interview-95",
    "Tôi muốn hỏi về lộ trình thăng tiến.": "sv-interview-96",
    "Công ty có hỗ trợ học phí không ạ?": "sv-interview-97",
    "Tôi rất vui được tham dự buổi phỏng vấn hôm nay.": "sv-interview-98",
    "Tôi mong nhận được phản hồi sớm.": "sv-interview-99",
    "Tạm biệt anh, chúc anh một ngày tốt lành.": "sv-interview-100",
    "Phòng tập có đông vào buổi tối không?": "sv-gym-06",
    "Có tủ khóa cho hội viên không?": "sv-gym-07",
    "Tôi cần mang khăn và nước uống chứ?": "sv-gym-08",
    "Tôi nên mặc gì khi tập?": "sv-gym-09",
    "Có cần giày riêng không?": "sv-gym-10",
    "Tôi muốn thuê huấn luyện viên cá nhân.": "sv-gym-11",
    "Một buổi tập với huấn luyện viên giá bao nhiêu?": "sv-gym-12",
    "Huấn luyện viên có nói tiếng Anh không?": "sv-gym-13",
    "Tôi muốn đăng ký lớp thể hình cơ bản.": "sv-gym-14",
    "Tôi mới tập lần đầu, nên bắt đầu thế nào?": "sv-gym-15",
    "Tôi muốn được đo chỉ số cơ thể.": "sv-gym-16",
    "Tôi muốn giảm cân nhưng không biết bắt đầu từ đâu.": "sv-gym-17",
    "Tôi muốn tăng cơ bắp vùng tay.": "sv-gym-18",
    "Huấn luyện viên thiết kế giáo án riêng cho tôi không?": "sv-gym-19",
    "Tôi cần khởi động bao lâu trước khi tập?": "sv-gym-20",
    "Máy chạy bộ này dùng thế nào?": "sv-gym-21",
    "Làm sao để tăng tốc độ trên máy chạy bộ?": "sv-gym-22",
    "Tôi muốn đạp xe tại chỗ mười phút.": "sv-gym-23",
    "Máy đạp xe bị kêu cót két.": "sv-gym-24",
    "Máy này điều chỉnh được độ dốc không?": "sv-gym-25",
    "Tôi nên dùng máy nào để tập ngực?": "sv-gym-26",
    "Dụng cụ tạ này nặng bao nhiêu?": "sv-gym-27",
    "Tôi muốn tập với tạ nhẹ trước.": "sv-gym-28",
    "Có ai chỉ giúp tôi cách cầm tạ đúng không?": "sv-gym-29",
    "Tôi sợ tập sai động tác dễ chấn thương.": "sv-gym-30",
    "Huấn luyện viên kiểm tra động tác giúp tôi nhé.": "sv-gym-31",
    "Tôi muốn tập xà đơn nhưng tay còn yếu.": "sv-gym-32",
    "Tôi muốn đăng ký lớp yoga flow.": "sv-gym-33",
    "Lớp yoga buổi sáng còn chỗ không?": "sv-gym-34",
    "Lớp Pilates có máy riêng không?": "sv-gym-35",
    "Tôi muốn tham gia lớp spinning.": "sv-gym-36",
    "Lớp spinning tối nay bắt đầu lúc mấy giờ?": "sv-gym-37",
    "Có lớp cardio cường độ cao không?": "sv-gym-38",
    "Tôi có thể chuyển lớp nếu không theo được không?": "sv-gym-39",
    "Tôi muốn bảo lưu gói tập một tháng.": "sv-gym-40",
    "Tôi bị ốm nên muốn tạm dừng gói tập.": "sv-gym-41",
    "Gói tập có bị mất phí khi bảo lưu không?": "sv-gym-42",
    "Tôi muốn đổi huấn luyện viên.": "sv-gym-43",
    "Tôi muốn hủy gói tập vì chuyển nhà.": "sv-gym-44",
    "Tôi có thể chuyển hội viên sang phòng tập khác không?": "sv-gym-45",
    "Tôi cần xuất trình thẻ hội viên khi vào chứ?": "sv-gym-46",
    "Quên thẻ hội viên thì sao ạ?": "sv-gym-47",
    "Phòng tắm nữ ở phía nào?": "sv-gym-48",
    "Có máy sấy tóc trong phòng thay đồ không?": "sv-gym-49",
    "Locker bị kẹt, nhờ anh giúp.": "sv-gym-50",
    "Tôi để quên khăn trong tủ khóa.": "sv-gym-51",
    "Tôi muốn mua nước tăng lực tại quầy.": "sv-gym-52",
    "Ở đây có bán bột protein không?": "sv-gym-53",
    "Tôi nên ăn gì sau khi tập?": "sv-gym-54",
    "Tôi nên uống bao nhiêu nước khi tập?": "sv-gym-55",
    "Tôi bị chuột rút khi tập, xử lý thế nào?": "sv-gym-56",
    "Tôi bị đau cơ sau buổi tập đầu.": "sv-gym-57",
    "Tôi bị đau khớp gối khi squat.": "sv-gym-58",
    "Có thể tập tiếp khi còn đau không?": "sv-gym-59",
    "Tôi cần rửa tay trước khi dùng tạ.": "sv-gym-60",
    "Nhớ lau máy sau khi dùng nhé.": "sv-gym-61",
    "Tôi muốn đặt máy chạy bộ ba mươi phút.": "sv-gym-62",
    "Phòng tập yêu cầu đeo khăn khi dùng máy.": "sv-gym-63",
    "Tôi muốn đăng ký mục tiêu giảm năm ký.": "sv-gym-64",
    "Tôi muốn ghi lại cân nặng mỗi tuần.": "sv-gym-65",
    "Cân đo thành phần cơ thể ở đâu?": "sv-gym-66",
    "Tôi muốn đo huyết áp sau khi chạy.": "sv-gym-67",
    "Tôi cần nghỉ bao lâu giữa các hiệp?": "sv-gym-68",
    "Huấn luyện viên bảo tôi hít vào khi hạ tạ.": "sv-gym-69",
    "Tôi muốn tập cơ bụng và cơ lưng.": "sv-gym-70",
    "Tôi muốn tập giãn cơ cuối buổi.": "sv-gym-71",
    "Có máy massage thư giãn không?": "sv-gym-72",
    "Phòng xông hơi mở đến mấy giờ?": "sv-gym-73",
    "Tôi muốn đặt lịch xông hơi buổi tối.": "sv-gym-74",
    "Phòng tập có chỗ gửi xe không?": "sv-gym-75",
    "Tôi đi bộ đến phòng tập mất mười phút.": "sv-gym-76",
    "Tôi muốn đăng ký lớp khiêu vũ giảm cân.": "sv-gym-77",
    "Lớp boxing cho người mới có không?": "sv-gym-78",
    "Tôi muốn học cách đấm bốc cơ bản.": "sv-gym-79",
    "Có lớp muay thái không ạ?": "sv-gym-80",
    "Tôi cần quấn băng tay khi tập boxing không?": "sv-gym-81",
    "Tôi muốn tập nhóm ba người với bạn.": "sv-gym-82",
    "Bạn có muốn cùng tôi tập không?": "sv-gym-83",
    "Tôi đặt lịch tập với huấn luyện viên vào sáu giờ sáng.": "sv-gym-84",
    "Tôi muốn đổi lịch tập sang chiều thứ Năm.": "sv-gym-85",
    "Tôi đến muộn mười phút có sao không?": "sv-gym-86",
    "Tôi sẽ vắng buổi tập hôm nay.": "sv-gym-87",
    "Có thể đặt lịch bù không ạ?": "sv-gym-88",
    "Hôm nay phòng tập đóng à?": "sv-gym-89",
    "Phòng tập nghỉ vào ngày lễ nào?": "sv-gym-90",
    "Nhạc trong phòng to quá.": "sv-gym-91",
    "Máy lạnh có thể mát hơn không?": "sv-gym-92",
    "Tôi muốn bật quạt lớn hơn.": "sv-gym-93",
    "Có khăn giấy để lau mồ hôi không?": "sv-gym-94",
    "Tôi bị trầy tay khi dùng thanh đòn.": "sv-gym-95",
    "Tôi cần băng cá nhân dán vết thương.": "sv-gym-96",
    "Tôi muốn biết lộ trình tập cho người mới trong một tháng.": "sv-gym-97",
    "Tôi sẽ cố gắng duy trì tập ba buổi mỗi tuần.": "sv-gym-98",
    "Cảm ơn huấn luyện viên đã chỉ dẫn tận tình.": "sv-gym-99",
    "Hẹn gặp lại ở buổi tập tối mai.": "sv-gym-100",
    "Còn ghế gần lối đi không ạ?": "sv-cinema-06",
    "Ghế đôi giá bao nhiêu?": "sv-cinema-07",
    "Vé hạng thường và hạng VIP khác nhau thế nào?": "sv-cinema-08",
    "Có phim nào đang hot không ạ?": "sv-cinema-09",
    "Phim này thuộc thể loại gì?": "sv-cinema-10",
    "Có bản lồng tiếng Việt không?": "sv-cinema-11",
    "Có bản thuyết minh tiếng Việt không?": "sv-cinema-12",
    "Phim có phụ đề tiếng Anh không?": "sv-cinema-13",
    "Tôi nghe tiếng Việt còn yếu, có phụ đề không?": "sv-cinema-14",
    "Rạp có thuê kính 3D không?": "sv-cinema-15",
    "Kính 3D có tính thêm phí không?": "sv-cinema-16",
    "Suất chiếu 3D mấy giờ bắt đầu?": "sv-cinema-17",
    "Tôi nên chọn hàng ghế nào xem 3D đẹp nhất?": "sv-cinema-18",
    "Phòng chiếu IMAX nằm ở tầng mấy?": "sv-cinema-19",
    "Rạp này có âm thanh vòm không?": "sv-cinema-20",
    "Tôi muốn đặt vé trước trên ứng dụng.": "sv-cinema-21",
    "Tôi đã đặt vé online, giờ nhận vé ở đâu?": "sv-cinema-22",
    "Tôi cần xuất trình mã QR đặt vé chứ?": "sv-cinema-23",
    "Cho tôi xin mã đặt vé.": "sv-cinema-24",
    "Vé đã in xong chưa ạ?": "sv-cinema-25",
    "Tôi muốn đổi suất chiếu sang giờ muộn hơn.": "sv-cinema-26",
    "Vé đã mua có được trả lại tiền không?": "sv-cinema-27",
    "Tôi bị trễ giờ chiếu, còn vào được không?": "sv-cinema-28",
    "Phòng chiếu số bảy ở phía nào?": "sv-cinema-29",
    "Bắp rang vị nào ngon nhất?": "sv-cinema-30",
    "Cho tôi một bắp lớn vị caramel.": "sv-cinema-31",
    "Nước ngọt cho tôi ít đá.": "sv-cinema-32",
    "Bắp và nước có combo không?": "sv-cinema-33",
    "Tôi muốn mua combo hai bắp một nước.": "sv-cinema-34",
    "Có đồ ăn mặn bán ở quầy không?": "sv-cinema-35",
    "Tôi có được mang đồ ăn từ ngoài vào không?": "sv-cinema-36",
    "Rạp có bán trà không đường không?": "sv-cinema-37",
    "Cho tôi xin ống hút giấy.": "sv-cinema-38",
    "Quầy bắp đóng lúc mấy giờ?": "sv-cinema-39",
    "Trong phòng chiếu có bật điều hòa không?": "sv-cinema-40",
    "Tôi nên mặc áo khoác vì phòng lạnh không?": "sv-cinema-41",
    "Trong rạp có được phép chụp ảnh không?": "sv-cinema-42",
    "Quay phim trong rạp bị cấm phải không?": "sv-cinema-43",
    "Điện thoại nên để chế độ im lặng.": "sv-cinema-44",
    "Làm ơn giữ yên lặng giúp tôi.": "sv-cinema-45",
    "Có người nói chuyện to quá, nhờ nhân viên nhắc.": "sv-cinema-46",
    "Ghế của tôi bị ai ngồi rồi.": "sv-cinema-47",
    "Xin lỗi, anh ngồi nhầm ghế của tôi.": "sv-cinema-48",
    "Cho tôi đi qua, ghế của tôi ở giữa hàng.": "sv-cinema-49",
    "Phòng chiếu tối quá, tôi không thấy lối.": "sv-cinema-50",
    "Có đèn nhỏ chỉ đường ở bậc thang không?": "sv-cinema-51",
    "Tôi muốn đi vệ sinh, lối ra ở đâu ạ?": "sv-cinema-52",
    "Quay lại phòng chiếu có cần kiểm tra vé không?": "sv-cinema-53",
    "Phim bắt đầu lúc mấy giờ chính xác?": "sv-cinema-54",
    "Còn bao lâu nữa thì phim chiếu?": "sv-cinema-55",
    "Trailer trước phim kéo dài bao lâu?": "sv-cinema-56",
    "Phim có cảnh đáng sợ không?": "sv-cinema-57",
    "Tôi không thích phim kinh dị.": "sv-cinema-58",
    "Anh thích phim hành động hay phim hài?": "sv-cinema-59",
    "Phim này được đánh giá mấy sao?": "sv-cinema-60",
    "Diễn viên chính là ai?": "sv-cinema-61",
    "Đạo diễn của phim này là ai?": "sv-cinema-62",
    "Phim này quay ở Việt Nam phải không?": "sv-cinema-63",
    "Phim này có phần hai không?": "sv-cinema-64",
    "Kết thúc phim có vui hay buồn?": "sv-cinema-65",
    "Phim hay quá, tôi muốn xem lại lần nữa.": "sv-cinema-66",
    "Cảnh cuối phim tôi không hiểu lắm.": "sv-cinema-67",
    "Anh có thể giải thích phần kết giúp tôi không?": "sv-cinema-68",
    "Tôi thích phần phụ đề của phim.": "sv-cinema-69",
    "Phim có bài hát hay quá.": "sv-cinema-70",
    "Tôi muốn nghe lại bài nhạc cuối phim.": "sv-cinema-71",
    "Hôm nay chiếu phim đặc biệt gì không?": "sv-cinema-72",
    "Rạp có tổ chức tuần lễ phim Hàn không?": "sv-cinema-73",
    "Có rạp chiếu phim ngoài trời gần đây không?": "sv-cinema-74",
    "Tôi muốn đặt chỗ cho nhóm mười người.": "sv-cinema-75",
    "Có giảm giá cho buổi chiếu sáng thứ Ba không?": "sv-cinema-76",
    "Thứ Tư có ưu đãi vé không ạ?": "sv-cinema-77",
    "Hội viên thẻ xanh được giảm giá chứ?": "sv-cinema-78",
    "Tôi muốn mua thẻ hội viên rạp phim.": "sv-cinema-79",
    "Tích điểm xem phim thế nào ạ?": "sv-cinema-80",
    "Vé xem phim hết bao nhiêu tiền?": "sv-cinema-81",
    "Có phụ thu cho phim dài hơn hai tiếng không?": "sv-cinema-82",
    "Tôi trả bằng thẻ tín dụng được không?": "sv-cinema-83",
    "Máy bán vé tự động bị lỗi.": "sv-cinema-84",
    "Nhân viên ơi, máy bán vé không nhả tiền thừa.": "sv-cinema-85",
    "Tôi muốn hủy suất chiếu đã đặt.": "sv-cinema-86",
    "Cho tôi xin hóa đơn vé.": "sv-cinema-87",
    "Ghế của tôi bị dính nước.": "sv-cinema-88",
    "Máy chiếu trong phòng bị mờ.": "sv-cinema-89",
    "Phòng này có mùi lạ quá.": "sv-cinema-90",
    "Tôi muốn đổi sang phòng chiếu khác.": "sv-cinema-91",
    "Rạp có xe lăn cho người khuyết tật không?": "sv-cinema-92",
    "Gửi xe khi xem phim có mất tiền không?": "sv-cinema-93",
    "Bãi đỗ xe của rạp nằm ở đâu?": "sv-cinema-94",
    "Tôi có thể mua bắp mang về không?": "sv-cinema-95",
    "Rạp mở cửa trước giờ chiếu bao lâu?": "sv-cinema-96",
    "Phim chiếu đến mấy giờ thì hết?": "sv-cinema-97",
    "Có phòng chờ cho khách đến sớm không?": "sv-cinema-98",
    "Cảm ơn anh, buổi xem phim thật vui.": "sv-cinema-99",
    "Hẹn gặp lại ở suất chiếu cuối tuần.": "sv-cinema-100",
    "Thịt này có tươi không ạ?": "sv-market-06",
    "Thịt này để được mấy ngày trong tủ lạnh?": "sv-market-07",
    "Cho tôi một con cá rô phi làm sạch.": "sv-market-08",
    "Cá này cân xong nhờ chị làm sạch giúp.": "sv-market-09",
    "Tôm này bao nhiêu một ký?": "sv-market-10",
    "Tôm có chắc thịt không?": "sv-market-11",
    "Cua này còn sống không?": "sv-market-12",
    "Mực này mới về sáng nay phải không?": "sv-market-13",
    "Cho tôi một ký rau muống.": "sv-market-14",
    "Rau này mới hái à chị?": "sv-market-15",
    "Rau có bị phun thuốc nhiều không?": "sv-market-16",
    "Cải này tính theo bó hay theo ký?": "sv-market-17",
    "Cho tôi hai bó hành lá.": "sv-market-18",
    "Chị bán cho tôi ba quả cà chua chín.": "sv-market-19",
    "Gừng này bao nhiêu tiền một lạng?": "sv-market-20",
    "Tôi cần một củ tỏi to.": "sv-market-21",
    "Bán cho tôi một lạng ớt tươi.": "sv-market-22",
    "Trái cây hôm nay có gì ngon?": "sv-market-23",
    "Xoài này chín chưa chị?": "sv-market-24",
    "Nhãn này ngọt không ạ?": "sv-market-25",
    "Cho tôi một cân vải thiều.": "sv-market-26",
    "Dưa hấu này đỏ ruột không ạ?": "sv-market-27",
    "Chị chọn giúp tôi quả bưởi ngon.": "sv-market-28",
    "Có thanh long ruột đỏ không?": "sv-market-29",
    "Có bán sầu riêng cả múi không?": "sv-market-30",
    "Trứng gà này một chục bao nhiêu?": "sv-market-31",
    "Trứng vịt lộn bán theo quả à chị?": "sv-market-32",
    "Cho tôi một chục trứng gà ta.": "sv-market-33",
    "Có đậu phụ nóng không ạ?": "sv-market-34",
    "Bún này có bán nửa ký không?": "sv-market-35",
    "Cho tôi năm nghìn đồng hành phi.": "sv-market-36",
    "Tôi muốn mua một hộp bánh chưng.": "sv-market-37",
    "Hôm nay có gì tươi mới về không chị?": "sv-market-38",
    "Tôi đi chợ sớm cho có hàng tươi.": "sv-market-39",
    "Chợ chiều nay còn hàng không?": "sv-market-40",
    "Cân giúp tôi chỗ này xem đủ ký chưa.": "sv-market-41",
    "Cân này có chuẩn không chị?": "sv-market-42",
    "Cho tôi thêm mấy cọng ngò.": "sv-market-43",
    "Tính tiền giúp tôi tất cả nhé.": "sv-market-44",
    "Tất cả hết bao nhiêu tiền chị?": "sv-market-45",
    "Chị tính cả tiền túi nữa à?": "sv-market-46",
    "Tôi trả tiền mặt nhé chị.": "sv-market-47",
    "Có nhận chuyển khoản không chị?": "sv-market-48",
    "Chị thối tiền cho tôi hai trăm nghìn.": "sv-market-49",
    "Chị có tiền lẻ không?": "sv-market-50",
    "Đắt quá chị ơi, bớt cho tôi chút đi.": "sv-market-51",
    "Bớt cho tôi năm nghìn nhé chị.": "sv-market-52",
    "Mua hai ký chị giảm giá giúp nhé.": "sv-market-53",
    "Giá bán buôn hôm nay là bao nhiêu?": "sv-market-54",
    "Hàng này giá bao nhiêu một ký rưỡi?": "sv-market-55",
    "Chị bán giá này là giá thật rồi à?": "sv-market-56",
    "Tôi thấy chỗ khác bán rẻ hơn.": "sv-market-57",
    "Thôi chị bán cho tôi giá đó đi.": "sv-market-58",
    "Tôi mua nhiều chị có bớt không?": "sv-market-59",
    "Vậy tôi lấy một ký thôi.": "sv-market-60",
    "Tiền thừa chị gửi lại giúp tôi nhé.": "sv-market-61",
    "Chị ơi, tôi xin thêm túi nilon.": "sv-market-62",
    "Có túi to đựng đồ không chị?": "sv-market-63",
    "Đồ này nặng quá chị chở giúp được không?": "sv-market-64",
    "Chợ có chỗ gửi xe không ạ?": "sv-market-65",
    "Vé gửi xe bao nhiêu tiền?": "sv-market-66",
    "Chợ có nhà vệ sinh công cộng không?": "sv-market-67",
    "Chợ bán đến mấy giờ chiều?": "sv-market-68",
    "Ngày mai chợ có họp không?": "sv-market-69",
    "Chợ có họp ngày rằm không?": "sv-market-70",
    "Có hàng bán đồ khô gần đây không?": "sv-market-71",
    "Tôi muốn mua nắm hạt tiêu đen.": "sv-market-72",
    "Bột nghệ này có phải nghệ tươi không?": "sv-market-73",
    "Cho tôi một chai nước mắm ngon.": "sv-market-74",
    "Nước mắm này loại mấy độ đạm?": "sv-market-75",
    "Có mắm tép loại chua không chị?": "sv-market-76",
    "Tôi muốn mua hai mươi nghìn đồng tương bần.": "sv-market-77",
    "Có cà pháo muối không chị?": "sv-market-78",
    "Cho tôi một lọ dưa cải chua.": "sv-market-79",
    "Một ký giá đỗ bao nhiêu ạ?": "sv-market-80",
    "Giá này còn non quá, tôi lấy cái khác.": "sv-market-81",
    "Chị bán có bánh mì nóng không?": "sv-market-82",
    "Có quán ăn sáng gần đây không chị?": "sv-market-83",
    "Tôi muốn ăn bún bò ở trong chợ.": "sv-market-84",
    "Tôi ăn chay nên không ăn thịt.": "sv-market-85",
    "Có rau cải chay không ạ?": "sv-market-86",
    "Chị cho tôi trái cây không thuốc bảo quản.": "sv-market-87",
    "Tôi muốn mua hải sản tươi cho bữa tối.": "sv-market-88",
    "Chợ này có bán đồ ngoài tỉnh không?": "sv-market-89",
    "Chị là người bán thường hôm trước đúng không?": "sv-market-90",
    "Tôi hay mua chỗ chị nên tính rẻ chút nhé.": "sv-market-91",
    "Bạn có muốn mua hoa ở chợ hoa tối nay không?": "pt-qu-118-ex1",
    "Bạn có muốn mua hoa ở tiệm hoa tối nay không?": "pt-qu-118-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì nhân viên ở đó thân thiện.": "pt-op-118-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì nhân viên ở đó thân thiện.": "pt-op-118-ex2",
    "Mới hôm kia tôi đến nhà ga để mua vé tàu nên thấy căng thẳng.": "pt-st-118-ex1",
    "Mới hôm kia tôi đến tiệm cắt tóc để cắt tóc nên thấy căng thẳng.": "pt-st-118-ex2",
    "Chiều chủ nhật mình mua quà ở chợ Bến Thành nhé?": "pt-so-118-ex1",
    "Chiều chủ nhật mình mua quà ở chợ đêm nhé?": "pt-so-118-ex2",
    "Tôi sẽ chốt đơn hàng trước thứ Sáu.": "pt-wo-118-ex1",
    "Em sẽ chốt đơn hàng trước thứ Sáu.": "pt-wo-118-ex2",
    "Sáng nay tôi thấy căng thẳng ghê ở nhà.": "pt-em-118-ex1",
    "Sáng nay tôi thấy căng thẳng ghê ở trường.": "pt-em-118-ex2",
    "Cuối tuần tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-118-ex1",
    "Cuối tuần tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-118-ex2",
    "Tôi thấy mệt khi bị chóng mặt vào buổi sáng.": "pt-he-114-ex1",
    "Tôi thấy mệt khi bị chóng mặt vào buổi tối.": "pt-he-114-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở sân bay ngay bây giờ.": "pt-ph-114-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở khách sạn ngay bây giờ.": "pt-ph-114-ex2",
    "Nói thật thì mua ở bến xe này an toàn hơn nhiều.": "pt-cmp-114-ex1",
    "Nói thật thì xem ở sân bay này an toàn hơn nhiều.": "pt-cmp-114-ex2",
    "Miễn là bạn gọi trước, bạn có thể chuẩn bị cho tôi vào buổi sáng.": "pt-cond-113-ex1",
    "Miễn là bạn gọi trước, bạn có thể dọn cho tôi vào buổi sáng.": "pt-cond-113-ex2",
    "Đừng ăn quá nhiều nữa, hãy nghỉ ngơi đi.": "pt-adv-113-ex1",
    "Đừng uống quá nhiều nữa, hãy nghỉ ngơi đi.": "pt-adv-113-ex2",
    "Trước khi mang vào buổi tối, tôi luôn uống nước.": "pt-seq-112-ex1",
    "Trước khi dọn vào buổi tối, tôi luôn uống nước.": "pt-seq-112-ex2",
    "Bạn có muốn mua hoa ở chợ hoa sáng mai không?": "pt-qu-119-ex1",
    "Bạn có muốn mua hoa ở tiệm hoa sáng mai không?": "pt-qu-119-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó có nhiều món ngon.": "pt-op-119-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó có nhiều món ngon.": "pt-op-119-ex2",
    "Mới hôm kia tôi đến tiệm giặt ủi để giặt quần áo nên thấy hào hứng.": "pt-st-119-ex1",
    "Mới hôm kia tôi đến tiệm sửa điện thoại để sửa điện thoại nên thấy hào hứng.": "pt-st-119-ex2",
    "Chiều chủ nhật mình đi bơi ở hồ bơi nhé?": "pt-so-119-ex1",
    "Chiều chủ nhật mình đi bơi ở bể bơi công cộng nhé?": "pt-so-119-ex2",
    "Tôi sẽ chốt đơn hàng ngày mai.": "pt-wo-119-ex1",
    "Em sẽ chốt đơn hàng ngày mai.": "pt-wo-119-ex2",
    "Sáng nay tôi thấy hào hứng ghê ở công ty.": "pt-em-119-ex1",
    "Sáng nay tôi thấy hào hứng ghê ở quán cà phê.": "pt-em-119-ex2",
    "Cuối tuần tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-119-ex1",
    "Cuối tuần tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-119-ex2",
    "Tôi thấy mệt khi bị cảm cúm vào buổi sáng.": "pt-he-115-ex1",
    "Tôi thấy mệt khi bị cảm cúm vào buổi tối.": "pt-he-115-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở khách sạn hôm nay.": "pt-ph-115-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở nhà bạn hôm nay.": "pt-ph-115-ex2",
    "Nói thật thì đọc ở bến xe này dễ dùng hơn nhiều.": "pt-cmp-115-ex1",
    "Nói thật thì viết ở sân bay này dễ dùng hơn nhiều.": "pt-cmp-115-ex2",
    "Miễn là bạn gọi trước, bạn có thể xách cho tôi vào buổi trưa.": "pt-cond-114-ex1",
    "Miễn là bạn gọi trước, bạn có thể ghi cho tôi vào buổi trưa.": "pt-cond-114-ex2",
    "Đừng mua quá nhiều nữa, hãy uống thêm nước đi.": "pt-adv-114-ex1",
    "Đừng xem quá nhiều nữa, hãy uống thêm nước đi.": "pt-adv-114-ex2",
    "Trước khi ăn vào cuối tuần, tôi luôn uống nước.": "pt-seq-113-ex1",
    "Trước khi uống vào cuối tuần, tôi luôn uống nước.": "pt-seq-113-ex2",
    "Bạn có muốn mua hoa ở chợ hoa cuối tuần không?": "pt-qu-120-ex1",
    "Bạn có muốn mua hoa ở tiệm hoa cuối tuần không?": "pt-qu-120-ex2",
    "Tôi thích ăn bún chả ở quán bún chả vì ở đó mở muộn.": "pt-op-120-ex1",
    "Tôi thích ăn bún chả ở quán bún chả Hà Nội vì ở đó mở muộn.": "pt-op-120-ex2",
    "Mới hôm kia tôi đến phòng khám răng để khám răng nên thấy nhẹ nhõm.": "pt-st-120-ex1",
    "Mới hôm kia tôi đến trung tâm tiếng Anh để học tiếng Anh nên thấy nhẹ nhõm.": "pt-st-120-ex2",
    "Chiều chủ nhật mình xem kịch ở nhà hát nhé?": "pt-so-120-ex1",
    "Chiều chủ nhật mình xem kịch ở sân khấu kịch nhé?": "pt-so-120-ex2",
    "Tôi sẽ chốt đơn hàng tháng này.": "pt-wo-120-ex1",
    "Em sẽ chốt đơn hàng tháng này.": "pt-wo-120-ex2",
    "Sáng nay tôi thấy nhẹ nhõm ghê ở công viên.": "pt-em-120-ex1",
    "Sáng nay tôi thấy nhẹ nhõm ghê ở nhà bạn.": "pt-em-120-ex2",
    "Cuối tuần tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-120-ex1",
    "Cuối tuần tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-120-ex2",
    "Tôi thấy mệt khi bị đau lưng vào buổi sáng.": "pt-he-116-ex1",
    "Tôi thấy mệt khi bị đau lưng vào buổi tối.": "pt-he-116-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở nhà bạn lát nữa.": "pt-ph-116-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở thư viện lát nữa.": "pt-ph-116-ex2",
    "Nói thật thì tìm ở bến xe này nhanh hơn nhiều.": "pt-cmp-116-ex1",
    "Nói thật thì gọi ở sân bay này nhanh hơn nhiều.": "pt-cmp-116-ex2",
    "Miễn là bạn gọi trước, bạn có thể dịch cho tôi vào buổi chiều.": "pt-cond-115-ex1",
    "Miễn là bạn gọi trước, bạn có thể chụp cho tôi vào buổi chiều.": "pt-cond-115-ex2",
    "Đừng đọc quá nhiều nữa, hãy ngủ sớm đi.": "pt-adv-115-ex1",
    "Đừng viết quá nhiều nữa, hãy ngủ sớm đi.": "pt-adv-115-ex2",
    "Trước khi mua vào ngày nghỉ, tôi luôn uống nước.": "pt-seq-114-ex1",
    "Trước khi xem vào ngày nghỉ, tôi luôn uống nước.": "pt-seq-114-ex2",
    "Bạn có muốn tập thể dục ở công viên hôm nay không?": "pt-qu-121-ex1",
    "Bạn có muốn tập thể dục ở phòng tập gym hôm nay không?": "pt-qu-121-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó yên tĩnh.": "pt-op-121-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó yên tĩnh.": "pt-op-121-ex2",
    "Lúc đó tôi thấy vui vì chợ Bến Thành đông quá.": "pt-st-121-ex1",
    "Lúc đó tôi thấy vui vì siêu thị đông quá.": "pt-st-121-ex2",
    "Tối thứ Bảy mình ăn một tô phở ở quán phở nhé?": "pt-so-121-ex1",
    "Tối thứ Bảy mình ăn một tô phở ở quán phở bò nhé?": "pt-so-121-ex2",
    "Anh nhớ gửi báo cáo trước thứ Sáu nhé.": "pt-wo-121-ex1",
    "Chị nhớ gửi báo cáo trước thứ Sáu nhé.": "pt-wo-121-ex2",
    "Chiều qua tôi thấy vui ghê ở buổi tiệc.": "pt-em-121-ex1",
    "Chiều qua tôi thấy vui ghê ở cuộc họp.": "pt-em-121-ex2",
    "Sáng chủ nhật tôi hay mua rau ở chợ.": "pt-sh-121-ex1",
    "Sáng chủ nhật tôi hay mua rau ở chợ đầu mối.": "pt-sh-121-ex2",
    "Tôi thấy mệt khi bị đau răng vào buổi sáng.": "pt-he-117-ex1",
    "Tôi thấy mệt khi bị đau răng vào buổi tối.": "pt-he-117-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở thư viện sáng mai.": "pt-ph-117-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở quán ăn sáng mai.": "pt-ph-117-ex2",
    "Nói thật thì hỏi ở bến xe này chắc hơn nhiều.": "pt-cmp-117-ex1",
    "Nói thật thì đặt ở sân bay này chắc hơn nhiều.": "pt-cmp-117-ex2",
    "Miễn là bạn gọi trước, bạn có thể đọc cho tôi vào buổi tối.": "pt-cond-116-ex1",
    "Miễn là bạn gọi trước, bạn có thể nấu cho tôi vào buổi tối.": "pt-cond-116-ex2",
    "Đừng tìm quá nhiều nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-116-ex1",
    "Đừng gọi quá nhiều nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-116-ex2",
    "Trước khi đọc tối nay, tôi luôn uống nước.": "pt-seq-115-ex1",
    "Trước khi viết tối nay, tôi luôn uống nước.": "pt-seq-115-ex2",
    "Bạn có muốn tập thể dục ở công viên tối nay không?": "pt-qu-122-ex1",
    "Bạn có muốn tập thể dục ở phòng tập gym tối nay không?": "pt-qu-122-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó rẻ.": "pt-op-122-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó rẻ.": "pt-op-122-ex2",
    "Lúc đó tôi thấy hào hứng vì chợ Bến Thành đông quá.": "pt-st-122-ex1",
    "Lúc đó tôi thấy hào hứng vì siêu thị đông quá.": "pt-st-122-ex2",
    "Tối thứ Bảy mình uống một ly cà phê ở quán cà phê nhé?": "pt-so-122-ex1",
    "Tối thứ Bảy mình uống một ly cà phê ở quán cà phê sân vườn nhé?": "pt-so-122-ex2",
    "Anh nhớ gửi báo cáo sáng mai nhé.": "pt-wo-122-ex1",
    "Chị nhớ gửi báo cáo sáng mai nhé.": "pt-wo-122-ex2",
    "Chiều qua tôi thấy buồn ghê ở sân bay.": "pt-em-122-ex1",
    "Chiều qua tôi thấy buồn ghê ở bệnh viện.": "pt-em-122-ex2",
    "Sáng chủ nhật tôi hay mua đồ ăn ở siêu thị.": "pt-sh-122-ex1",
    "Sáng chủ nhật tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-122-ex2",
    "Tôi thấy mệt khi bị mất ngủ vào buổi sáng.": "pt-he-118-ex1",
    "Tôi thấy mệt khi bị mất ngủ vào buổi tối.": "pt-he-118-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở quán ăn chiều nay.": "pt-ph-118-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở bến xe chiều nay.": "pt-ph-118-ex2",
    "Nói thật thì gửi ở bến xe này mới hơn nhiều.": "pt-cmp-118-ex1",
    "Nói thật thì sửa ở sân bay này mới hơn nhiều.": "pt-cmp-118-ex2",
    "Miễn là bạn gọi trước, bạn có thể mang cho tôi vào cuối tuần.": "pt-cond-117-ex1",
    "Miễn là bạn gọi trước, bạn có thể sửa cho tôi vào cuối tuần.": "pt-cond-117-ex2",
    "Đừng hỏi quá nhiều nữa, hãy nói với người thân đi.": "pt-adv-117-ex1",
    "Đừng đặt quá nhiều nữa, hãy nói với người thân đi.": "pt-adv-117-ex2",
    "Trước khi tìm chiều mai, tôi luôn uống nước.": "pt-seq-116-ex1",
    "Trước khi gọi chiều mai, tôi luôn uống nước.": "pt-seq-116-ex2",
    "Bạn có muốn tập thể dục ở công viên sáng mai không?": "pt-qu-123-ex1",
    "Bạn có muốn tập thể dục ở phòng tập gym sáng mai không?": "pt-qu-123-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó gần nhà.": "pt-op-123-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó gần nhà.": "pt-op-123-ex2",
    "Lúc đó tôi thấy mệt vì chợ Bến Thành đông quá.": "pt-st-123-ex1",
    "Lúc đó tôi thấy mệt vì siêu thị đông quá.": "pt-st-123-ex2",
    "Tối thứ Bảy mình ăn bún chả ở quán bún chả nhé?": "pt-so-123-ex1",
    "Tối thứ Bảy mình ăn bún chả ở quán bún chả Hà Nội nhé?": "pt-so-123-ex2",
    "Anh nhớ gửi báo cáo chiều nay nhé.": "pt-wo-123-ex1",
    "Chị nhớ gửi báo cáo chiều nay nhé.": "pt-wo-123-ex2",
    "Chiều qua tôi thấy mệt ghê ở đám cưới.": "pt-em-123-ex1",
    "Chiều qua tôi thấy mệt ghê ở lớp học.": "pt-em-123-ex2",
    "Sáng chủ nhật tôi hay mua sách ở hiệu sách.": "pt-sh-123-ex1",
    "Sáng chủ nhật tôi hay mua sách ở nhà sách cũ.": "pt-sh-123-ex2",
    "Tôi thấy mệt khi bị dị ứng vào buổi sáng.": "pt-he-119-ex1",
    "Tôi thấy mệt khi bị dị ứng vào buổi tối.": "pt-he-119-ex2",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở bến xe tối nay.": "pt-ph-119-ex1",
    "Tôi sẽ học tiếng Anh qua ứng dụng ở rạp chiếu phim tối nay.": "pt-ph-119-ex2",
    "Nói thật thì thử ở bến xe này tốt hơn nhiều.": "pt-cmp-119-ex1",
    "Nói thật thì chọn ở sân bay này tốt hơn nhiều.": "pt-cmp-119-ex2",
    "Miễn là bạn gọi trước, bạn có thể gửi cho tôi vào ngày nghỉ.": "pt-cond-118-ex1",
    "Miễn là bạn gọi trước, bạn có thể đặt cho tôi vào ngày nghỉ.": "pt-cond-118-ex2",
    "Đừng gửi quá nhiều nữa, hãy đi khám bác sĩ đi.": "pt-adv-118-ex1",
    "Đừng sửa quá nhiều nữa, hãy đi khám bác sĩ đi.": "pt-adv-118-ex2",
    "Trước khi hỏi sáng chủ nhật, tôi luôn uống nước.": "pt-seq-117-ex1",
    "Trước khi đặt sáng chủ nhật, tôi luôn uống nước.": "pt-seq-117-ex2",
    "Bạn có muốn tập thể dục ở công viên cuối tuần không?": "pt-qu-124-ex1",
    "Bạn có muốn tập thể dục ở phòng tập gym cuối tuần không?": "pt-qu-124-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó sạch sẽ.": "pt-op-124-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó sạch sẽ.": "pt-op-124-ex2",
    "Lúc đó tôi thấy lo vì chợ Bến Thành đông quá.": "pt-st-124-ex1",
    "Lúc đó tôi thấy lo vì siêu thị đông quá.": "pt-st-124-ex2",
    "Tối thứ Bảy mình ăn cơm tấm ở quán cơm tấm nhé?": "pt-so-124-ex1",
    "Tối thứ Bảy mình ăn cơm tấm ở quán cơm tấm Sài Gòn nhé?": "pt-so-124-ex2",
    "Anh nhớ gửi báo cáo ngày mai nhé.": "pt-wo-124-ex1",
    "Chị nhớ gửi báo cáo ngày mai nhé.": "pt-wo-124-ex2",
    "Chiều qua tôi thấy lo ghê ở nhà bà.": "pt-em-124-ex1",
    "Chiều qua tôi thấy lo ghê ở thư viện.": "pt-em-124-ex2",
    "Sáng chủ nhật tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-124-ex1",
    "Sáng chủ nhật tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-124-ex2",
    "Tôi thấy mệt khi bị mệt mỏi vào buổi sáng.": "pt-he-120-ex1",
    "Tôi thấy mệt khi bị mệt mỏi vào buổi tối.": "pt-he-120-ex2",
    "Tôi sẽ trả lời tin nhắn ở rạp chiếu phim bây giờ.": "pt-ph-120-ex1",
    "Tôi sẽ trả lời tin nhắn ở nhà bây giờ.": "pt-ph-120-ex2",
    "Nói thật thì mang ở bến xe này gọn hơn nhiều.": "pt-cmp-120-ex1",
    "Nói thật thì gặp ở sân bay này gọn hơn nhiều.": "pt-cmp-120-ex2",
    "Miễn là bạn gọi trước, bạn có thể chọn cho tôi mỗi sáng.": "pt-cond-119-ex1",
    "Miễn là bạn gọi trước, bạn có thể tìm cho tôi mỗi sáng.": "pt-cond-119-ex2",
    "Đừng thử quá nhiều nữa, hãy thư giãn đầu óc đi.": "pt-adv-119-ex1",
    "Đừng chọn quá nhiều nữa, hãy thư giãn đầu óc đi.": "pt-adv-119-ex2",
    "Trước khi gửi cuối tuần này, tôi luôn uống nước.": "pt-seq-118-ex1",
    "Trước khi sửa cuối tuần này, tôi luôn uống nước.": "pt-seq-118-ex2",
    "Bạn có muốn đọc sách ở thư viện hôm nay không?": "pt-qu-125-ex1",
    "Bạn có muốn đọc sách ở quán cà phê sách hôm nay không?": "pt-qu-125-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó đông vui.": "pt-op-125-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó đông vui.": "pt-op-125-ex2",
    "Lúc đó tôi thấy căng thẳng vì chợ Bến Thành đông quá.": "pt-st-125-ex1",
    "Lúc đó tôi thấy căng thẳng vì siêu thị đông quá.": "pt-st-125-ex2",
    "Tối thứ Bảy mình ăn bánh mì ở quán bánh mì nhé?": "pt-so-125-ex1",
    "Tối thứ Bảy mình ăn bánh mì ở xe bánh mì nhé?": "pt-so-125-ex2",
    "Anh nhớ gửi báo cáo trước khi tan làm nhé.": "pt-wo-125-ex1",
    "Chị nhớ gửi báo cáo trước khi tan làm nhé.": "pt-wo-125-ex2",
    "Chiều qua tôi thấy hồi hộp ghê ở nhà.": "pt-em-125-ex1",
    "Chiều qua tôi thấy hồi hộp ghê ở trường.": "pt-em-125-ex2",
    "Sáng chủ nhật tôi hay mua giày ở tiệm giày.": "pt-sh-125-ex1",
    "Sáng chủ nhật tôi hay mua giày ở tiệm giày dép.": "pt-sh-125-ex2",
    "Tôi thấy khó chịu khi bị đau đầu vào buổi sáng.": "pt-he-121-ex1",
    "Tôi thấy khó chịu khi bị đau đầu vào buổi tối.": "pt-he-121-ex2",
    "Tôi sẽ trả lời tin nhắn ở nhà ngay bây giờ.": "pt-ph-121-ex1",
    "Tôi sẽ trả lời tin nhắn ở văn phòng ngay bây giờ.": "pt-ph-121-ex2",
    "Thật ra thì ăn ở bến xe này rẻ hơn nhiều.": "pt-cmp-121-ex1",
    "Thật ra thì uống ở sân bay này rẻ hơn nhiều.": "pt-cmp-121-ex2",
    "Miễn là bạn gọi trước, bạn có thể gọi cho tôi mỗi tối.": "pt-cond-120-ex1",
    "Miễn là bạn gọi trước, bạn có thể kiểm tra cho tôi mỗi tối.": "pt-cond-120-ex2",
    "Đừng mang quá nhiều nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-120-ex1",
    "Đừng gặp quá nhiều nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-120-ex2",
    "Trước khi thử chiều thứ Sáu, tôi luôn uống nước.": "pt-seq-119-ex1",
    "Trước khi chọn chiều thứ Sáu, tôi luôn uống nước.": "pt-seq-119-ex2",
    "Bạn có muốn đọc sách ở thư viện tối nay không?": "pt-qu-126-ex1",
    "Bạn có muốn đọc sách ở quán cà phê sách tối nay không?": "pt-qu-126-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì nhân viên ở đó thân thiện.": "pt-op-126-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì nhân viên ở đó thân thiện.": "pt-op-126-ex2",
    "Lúc đó tôi thấy hồi hộp vì chợ Bến Thành đông quá.": "pt-st-126-ex1",
    "Lúc đó tôi thấy hồi hộp vì siêu thị đông quá.": "pt-st-126-ex2",
    "Tối thứ Bảy mình uống trà đá ở quán trà đá nhé?": "pt-so-126-ex1",
    "Tối thứ Bảy mình uống trà đá ở quán nước vỉa hè nhé?": "pt-so-126-ex2",
    "Anh nhớ kiểm tra lại hợp đồng trước thứ Sáu nhé.": "pt-wo-126-ex1",
    "Chị nhớ kiểm tra lại hợp đồng trước thứ Sáu nhé.": "pt-wo-126-ex2",
    "Chiều qua tôi thấy thoải mái ghê ở công ty.": "pt-em-126-ex1",
    "Chiều qua tôi thấy thoải mái ghê ở quán cà phê.": "pt-em-126-ex2",
    "Sáng chủ nhật tôi hay mua thuốc ở nhà thuốc.": "pt-sh-126-ex1",
    "Sáng chủ nhật tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-126-ex2",
    "Tôi thấy khó chịu khi bị sốt vào buổi sáng.": "pt-he-122-ex1",
    "Tôi thấy khó chịu khi bị sốt vào buổi tối.": "pt-he-122-ex2",
    "Tôi sẽ trả lời tin nhắn ở văn phòng hôm nay.": "pt-ph-122-ex1",
    "Tôi sẽ trả lời tin nhắn ở quán cà phê hôm nay.": "pt-ph-122-ex2",
    "Thật ra thì mua ở bến xe này đẹp hơn nhiều.": "pt-cmp-122-ex1",
    "Thật ra thì xem ở sân bay này đẹp hơn nhiều.": "pt-cmp-122-ex2",
    "Miễn là bạn gọi trước, bạn có thể chuẩn bị cho tôi trước khi ngủ.": "pt-cond-121-ex1",
    "Miễn là bạn gọi trước, bạn có thể dọn cho tôi trước khi ngủ.": "pt-cond-121-ex2",
    "Đừng ăn liên tục nữa, hãy nghỉ ngơi đi.": "pt-adv-121-ex1",
    "Đừng uống liên tục nữa, hãy nghỉ ngơi đi.": "pt-adv-121-ex2",
    "Trước khi mang tối thứ Bảy, tôi luôn uống nước.": "pt-seq-120-ex1",
    "Trước khi dọn tối thứ Bảy, tôi luôn uống nước.": "pt-seq-120-ex2",
    "Bạn có muốn đọc sách ở thư viện sáng mai không?": "pt-qu-127-ex1",
    "Bạn có muốn đọc sách ở quán cà phê sách sáng mai không?": "pt-qu-127-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó có nhiều món ngon.": "pt-op-127-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó có nhiều món ngon.": "pt-op-127-ex2",
    "Lúc đó tôi thấy vui vì thư viện yên tĩnh quá.": "pt-st-127-ex1",
    "Lúc đó tôi thấy vui vì công viên yên tĩnh quá.": "pt-st-127-ex2",
    "Tối thứ Bảy mình uống sinh tố xoài ở quán sinh tố nhé?": "pt-so-127-ex1",
    "Tối thứ Bảy mình uống sinh tố xoài ở quán nước trái cây nhé?": "pt-so-127-ex2",
    "Anh nhớ kiểm tra lại hợp đồng sáng mai nhé.": "pt-wo-127-ex1",
    "Chị nhớ kiểm tra lại hợp đồng sáng mai nhé.": "pt-wo-127-ex2",
    "Chiều qua tôi thấy ngại ghê ở công viên.": "pt-em-127-ex1",
    "Chiều qua tôi thấy ngại ghê ở nhà bạn.": "pt-em-127-ex2",
    "Sáng chủ nhật tôi hay uống cà phê ở quán cà phê.": "pt-sh-127-ex1",
    "Sáng chủ nhật tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-127-ex2",
    "Tôi thấy khó chịu khi bị ho vào buổi sáng.": "pt-he-123-ex1",
    "Tôi thấy khó chịu khi bị ho vào buổi tối.": "pt-he-123-ex2",
    "Tôi sẽ trả lời tin nhắn ở quán cà phê lát nữa.": "pt-ph-123-ex1",
    "Tôi sẽ trả lời tin nhắn ở trường lát nữa.": "pt-ph-123-ex2",
    "Thật ra thì đọc ở bến xe này bền hơn nhiều.": "pt-cmp-123-ex1",
    "Thật ra thì viết ở sân bay này bền hơn nhiều.": "pt-cmp-123-ex2",
    "Miễn là bạn gọi trước, bạn có thể xách cho tôi sau bữa ăn.": "pt-cond-122-ex1",
    "Miễn là bạn gọi trước, bạn có thể ghi cho tôi sau bữa ăn.": "pt-cond-122-ex2",
    "Đừng mua liên tục nữa, hãy uống thêm nước đi.": "pt-adv-122-ex1",
    "Đừng xem liên tục nữa, hãy uống thêm nước đi.": "pt-adv-122-ex2",
    "Trước khi ăn vào buổi sáng, tôi luôn nghỉ một lát.": "pt-seq-121-ex1",
    "Trước khi uống vào buổi sáng, tôi luôn nghỉ một lát.": "pt-seq-121-ex2",
    "Bạn có muốn đọc sách ở thư viện cuối tuần không?": "pt-qu-128-ex1",
    "Bạn có muốn đọc sách ở quán cà phê sách cuối tuần không?": "pt-qu-128-ex2",
    "Tôi thích ăn cơm tấm ở quán cơm tấm vì ở đó mở muộn.": "pt-op-128-ex1",
    "Tôi thích ăn cơm tấm ở quán cơm tấm Sài Gòn vì ở đó mở muộn.": "pt-op-128-ex2",
    "Lúc đó tôi thấy thoải mái vì thư viện yên tĩnh quá.": "pt-st-128-ex1",
    "Lúc đó tôi thấy thoải mái vì công viên yên tĩnh quá.": "pt-st-128-ex2",
    "Tối thứ Bảy mình ăn tối ở nhà hàng nhé?": "pt-so-128-ex1",
    "Tối thứ Bảy mình ăn tối ở quán ăn gia đình nhé?": "pt-so-128-ex2",
    "Anh nhớ kiểm tra lại hợp đồng chiều nay nhé.": "pt-wo-128-ex1",
    "Chị nhớ kiểm tra lại hợp đồng chiều nay nhé.": "pt-wo-128-ex2",
    "Chiều qua tôi thấy tự tin ghê ở buổi tiệc.": "pt-em-128-ex1",
    "Chiều qua tôi thấy tự tin ghê ở cuộc họp.": "pt-em-128-ex2",
    "Sáng chủ nhật tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-128-ex1",
    "Sáng chủ nhật tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-128-ex2",
    "Tôi thấy khó chịu khi bị đau họng vào buổi sáng.": "pt-he-124-ex1",
    "Tôi thấy khó chịu khi bị đau họng vào buổi tối.": "pt-he-124-ex2",
    "Tôi sẽ trả lời tin nhắn ở trường sáng mai.": "pt-ph-124-ex1",
    "Tôi sẽ trả lời tin nhắn ở công viên sáng mai.": "pt-ph-124-ex2",
    "Thật ra thì tìm ở bến xe này nhẹ hơn nhiều.": "pt-cmp-124-ex1",
    "Thật ra thì gọi ở sân bay này nhẹ hơn nhiều.": "pt-cmp-124-ex2",
    "Miễn là bạn gọi trước, bạn có thể dịch cho tôi sau giờ làm.": "pt-cond-123-ex1",
    "Miễn là bạn gọi trước, bạn có thể chụp cho tôi sau giờ làm.": "pt-cond-123-ex2",
    "Đừng đọc liên tục nữa, hãy ngủ sớm đi.": "pt-adv-123-ex1",
    "Đừng viết liên tục nữa, hãy ngủ sớm đi.": "pt-adv-123-ex2",
    "Trước khi mua vào buổi trưa, tôi luôn nghỉ một lát.": "pt-seq-122-ex1",
    "Trước khi xem vào buổi trưa, tôi luôn nghỉ một lát.": "pt-seq-122-ex2",
    "Bạn có muốn mua quà ở chợ Bến Thành hôm nay không?": "pt-qu-129-ex1",
    "Bạn có muốn mua quà ở chợ đêm hôm nay không?": "pt-qu-129-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó yên tĩnh.": "pt-op-129-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó yên tĩnh.": "pt-op-129-ex2",
    "Lúc đó tôi thấy bình tĩnh vì thư viện yên tĩnh quá.": "pt-st-129-ex1",
    "Lúc đó tôi thấy bình tĩnh vì công viên yên tĩnh quá.": "pt-st-129-ex2",
    "Tối thứ Bảy mình xem phim mới ở rạp chiếu phim nhé?": "pt-so-129-ex1",
    "Tối thứ Bảy mình xem phim mới ở rạp phim trong trung tâm thương mại nhé?": "pt-so-129-ex2",
    "Anh nhớ kiểm tra lại hợp đồng ngày mai nhé.": "pt-wo-129-ex1",
    "Chị nhớ kiểm tra lại hợp đồng ngày mai nhé.": "pt-wo-129-ex2",
    "Chiều qua tôi thấy bình tĩnh ghê ở sân bay.": "pt-em-129-ex1",
    "Chiều qua tôi thấy bình tĩnh ghê ở bệnh viện.": "pt-em-129-ex2",
    "Sáng chủ nhật tôi hay mua hoa ở chợ hoa.": "pt-sh-129-ex1",
    "Sáng chủ nhật tôi hay mua hoa ở tiệm hoa.": "pt-sh-129-ex2",
    "Tôi thấy khó chịu khi bị đau bụng vào buổi sáng.": "pt-he-125-ex1",
    "Tôi thấy khó chịu khi bị đau bụng vào buổi tối.": "pt-he-125-ex2",
    "Tôi sẽ trả lời tin nhắn ở công viên chiều nay.": "pt-ph-125-ex1",
    "Tôi sẽ trả lời tin nhắn ở sân bay chiều nay.": "pt-ph-125-ex2",
    "Thật ra thì hỏi ở bến xe này tiện hơn nhiều.": "pt-cmp-125-ex1",
    "Thật ra thì đặt ở sân bay này tiện hơn nhiều.": "pt-cmp-125-ex2",
    "Miễn là bạn gọi trước, bạn có thể đọc cho tôi lúc rảnh rỗi.": "pt-cond-124-ex1",
    "Miễn là bạn gọi trước, bạn có thể nấu cho tôi lúc rảnh rỗi.": "pt-cond-124-ex2",
    "Đừng tìm liên tục nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-124-ex1",
    "Đừng gọi liên tục nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-124-ex2",
    "Trước khi đọc vào buổi chiều, tôi luôn nghỉ một lát.": "pt-seq-123-ex1",
    "Trước khi viết vào buổi chiều, tôi luôn nghỉ một lát.": "pt-seq-123-ex2",
    "Bạn có muốn mua quà ở chợ Bến Thành tối nay không?": "pt-qu-130-ex1",
    "Bạn có muốn mua quà ở chợ đêm tối nay không?": "pt-qu-130-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó rẻ.": "pt-op-130-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó rẻ.": "pt-op-130-ex2",
    "Lúc đó tôi thấy nhẹ nhõm vì thư viện yên tĩnh quá.": "pt-st-130-ex1",
    "Lúc đó tôi thấy nhẹ nhõm vì công viên yên tĩnh quá.": "pt-st-130-ex2",
    "Tối thứ Bảy mình đi dạo ở bờ hồ nhé?": "pt-so-130-ex1",
    "Tối thứ Bảy mình đi dạo ở phố đi bộ nhé?": "pt-so-130-ex2",
    "Anh nhớ kiểm tra lại hợp đồng trước khi tan làm nhé.": "pt-wo-130-ex1",
    "Chị nhớ kiểm tra lại hợp đồng trước khi tan làm nhé.": "pt-wo-130-ex2",
    "Chiều qua tôi thấy căng thẳng ghê ở đám cưới.": "pt-em-130-ex1",
    "Chiều qua tôi thấy căng thẳng ghê ở lớp học.": "pt-em-130-ex2",
    "Sáng chủ nhật tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-130-ex1",
    "Sáng chủ nhật tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-130-ex2",
    "Tôi thấy khó chịu khi bị chóng mặt vào buổi sáng.": "pt-he-126-ex1",
    "Tôi thấy khó chịu khi bị chóng mặt vào buổi tối.": "pt-he-126-ex2",
    "Tôi sẽ trả lời tin nhắn ở sân bay tối nay.": "pt-ph-126-ex1",
    "Tôi sẽ trả lời tin nhắn ở khách sạn tối nay.": "pt-ph-126-ex2",
    "Thật ra thì gửi ở bến xe này an toàn hơn nhiều.": "pt-cmp-126-ex1",
    "Thật ra thì sửa ở sân bay này an toàn hơn nhiều.": "pt-cmp-126-ex2",
    "Miễn là anh gọi trước, anh có thể mang cho tôi vào buổi sáng.": "pt-cond-125-ex1",
    "Miễn là anh gọi trước, anh có thể sửa cho tôi vào buổi sáng.": "pt-cond-125-ex2",
    "Đừng hỏi liên tục nữa, hãy nói với người thân đi.": "pt-adv-125-ex1",
    "Đừng đặt liên tục nữa, hãy nói với người thân đi.": "pt-adv-125-ex2",
    "Trước khi tìm vào buổi tối, tôi luôn nghỉ một lát.": "pt-seq-124-ex1",
    "Trước khi gọi vào buổi tối, tôi luôn nghỉ một lát.": "pt-seq-124-ex2",
    "Bạn có muốn mua quà ở chợ Bến Thành sáng mai không?": "pt-qu-131-ex1",
    "Bạn có muốn mua quà ở chợ đêm sáng mai không?": "pt-qu-131-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó gần nhà.": "pt-op-131-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó gần nhà.": "pt-op-131-ex2",
    "Lúc đó tôi thấy tự tin vì thư viện yên tĩnh quá.": "pt-st-131-ex1",
    "Lúc đó tôi thấy tự tin vì công viên yên tĩnh quá.": "pt-st-131-ex2",
    "Tối thứ Bảy mình ngắm cảnh ở hồ Hoàn Kiếm nhé?": "pt-so-131-ex1",
    "Tối thứ Bảy mình ngắm cảnh ở cầu Long Biên nhé?": "pt-so-131-ex2",
    "Anh nhớ gọi cho khách hàng trước thứ Sáu nhé.": "pt-wo-131-ex1",
    "Chị nhớ gọi cho khách hàng trước thứ Sáu nhé.": "pt-wo-131-ex2",
    "Chiều qua tôi thấy hào hứng ghê ở nhà bà.": "pt-em-131-ex1",
    "Chiều qua tôi thấy hào hứng ghê ở thư viện.": "pt-em-131-ex2",
    "Sáng chủ nhật tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-131-ex1",
    "Sáng chủ nhật tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-131-ex2",
    "Tôi thấy khó chịu khi bị cảm cúm vào buổi sáng.": "pt-he-127-ex1",
    "Tôi thấy khó chịu khi bị cảm cúm vào buổi tối.": "pt-he-127-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở khách sạn bây giờ.": "pt-ph-127-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở nhà bạn bây giờ.": "pt-ph-127-ex2",
    "Thật ra thì thử ở bến xe này dễ dùng hơn nhiều.": "pt-cmp-127-ex1",
    "Thật ra thì chọn ở sân bay này dễ dùng hơn nhiều.": "pt-cmp-127-ex2",
    "Miễn là anh gọi trước, anh có thể gửi cho tôi vào buổi trưa.": "pt-cond-126-ex1",
    "Miễn là anh gọi trước, anh có thể đặt cho tôi vào buổi trưa.": "pt-cond-126-ex2",
    "Đừng gửi liên tục nữa, hãy đi khám bác sĩ đi.": "pt-adv-126-ex1",
    "Đừng sửa liên tục nữa, hãy đi khám bác sĩ đi.": "pt-adv-126-ex2",
    "Trước khi hỏi vào cuối tuần, tôi luôn nghỉ một lát.": "pt-seq-125-ex1",
    "Trước khi đặt vào cuối tuần, tôi luôn nghỉ một lát.": "pt-seq-125-ex2",
    "Bạn có muốn mua quà ở chợ Bến Thành cuối tuần không?": "pt-qu-132-ex1",
    "Bạn có muốn mua quà ở chợ đêm cuối tuần không?": "pt-qu-132-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó sạch sẽ.": "pt-op-132-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó sạch sẽ.": "pt-op-132-ex2",
    "Lúc đó tôi thấy buồn vì thư viện yên tĩnh quá.": "pt-st-132-ex1",
    "Lúc đó tôi thấy buồn vì công viên yên tĩnh quá.": "pt-st-132-ex2",
    "Tối thứ Bảy mình chụp ảnh ở phố đi bộ nhé?": "pt-so-132-ex1",
    "Tối thứ Bảy mình chụp ảnh ở phố cổ nhé?": "pt-so-132-ex2",
    "Anh nhớ gọi cho khách hàng sáng mai nhé.": "pt-wo-132-ex1",
    "Chị nhớ gọi cho khách hàng sáng mai nhé.": "pt-wo-132-ex2",
    "Chiều qua tôi thấy nhẹ nhõm ghê ở nhà.": "pt-em-132-ex1",
    "Chiều qua tôi thấy nhẹ nhõm ghê ở trường.": "pt-em-132-ex2",
    "Sáng chủ nhật tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-132-ex1",
    "Sáng chủ nhật tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-132-ex2",
    "Tôi thấy khó chịu khi bị đau lưng vào buổi sáng.": "pt-he-128-ex1",
    "Tôi thấy khó chịu khi bị đau lưng vào buổi tối.": "pt-he-128-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở nhà bạn ngay bây giờ.": "pt-ph-128-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở thư viện ngay bây giờ.": "pt-ph-128-ex2",
    "Thật ra thì mang ở bến xe này nhanh hơn nhiều.": "pt-cmp-128-ex1",
    "Thật ra thì gặp ở sân bay này nhanh hơn nhiều.": "pt-cmp-128-ex2",
    "Miễn là anh gọi trước, anh có thể chọn cho tôi vào buổi chiều.": "pt-cond-127-ex1",
    "Miễn là anh gọi trước, anh có thể tìm cho tôi vào buổi chiều.": "pt-cond-127-ex2",
    "Đừng thử liên tục nữa, hãy thư giãn đầu óc đi.": "pt-adv-127-ex1",
    "Đừng chọn liên tục nữa, hãy thư giãn đầu óc đi.": "pt-adv-127-ex2",
    "Trước khi gửi vào ngày nghỉ, tôi luôn nghỉ một lát.": "pt-seq-126-ex1",
    "Trước khi sửa vào ngày nghỉ, tôi luôn nghỉ một lát.": "pt-seq-126-ex2",
    "Bạn có muốn đi bơi ở hồ bơi hôm nay không?": "pt-qu-133-ex1",
    "Bạn có muốn đi bơi ở bể bơi công cộng hôm nay không?": "pt-qu-133-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó đông vui.": "pt-op-133-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó đông vui.": "pt-op-133-ex2",
    "Lúc đó tôi thấy mệt vì sân bay xa quá.": "pt-st-133-ex1",
    "Lúc đó tôi thấy mệt vì bảo tàng xa quá.": "pt-st-133-ex2",
    "Tối thứ Bảy mình xem triển lãm ở bảo tàng nhé?": "pt-so-133-ex1",
    "Tối thứ Bảy mình xem triển lãm ở phòng tranh nhé?": "pt-so-133-ex2",
    "Anh nhớ gọi cho khách hàng chiều nay nhé.": "pt-wo-133-ex1",
    "Chị nhớ gọi cho khách hàng chiều nay nhé.": "pt-wo-133-ex2",
    "Tối qua tôi thấy vui ghê ở công ty.": "pt-em-133-ex1",
    "Tối qua tôi thấy vui ghê ở quán cà phê.": "pt-em-133-ex2",
    "Chiều thứ Bảy tôi hay mua rau ở chợ.": "pt-sh-133-ex1",
    "Chiều thứ Bảy tôi hay mua rau ở chợ đầu mối.": "pt-sh-133-ex2",
    "Tôi thấy khó chịu khi bị đau răng vào buổi sáng.": "pt-he-129-ex1",
    "Tôi thấy khó chịu khi bị đau răng vào buổi tối.": "pt-he-129-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở thư viện hôm nay.": "pt-ph-129-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở quán ăn hôm nay.": "pt-ph-129-ex2",
    "Thật ra thì ăn ở bến xe này chắc hơn nhiều.": "pt-cmp-129-ex1",
    "Thật ra thì uống ở sân bay này chắc hơn nhiều.": "pt-cmp-129-ex2",
    "Miễn là anh gọi trước, anh có thể gọi cho tôi vào buổi tối.": "pt-cond-128-ex1",
    "Miễn là anh gọi trước, anh có thể kiểm tra cho tôi vào buổi tối.": "pt-cond-128-ex2",
    "Đừng mang liên tục nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-128-ex1",
    "Đừng gặp liên tục nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-128-ex2",
    "Trước khi thử tối nay, tôi luôn nghỉ một lát.": "pt-seq-127-ex1",
    "Trước khi chọn tối nay, tôi luôn nghỉ một lát.": "pt-seq-127-ex2",
    "Bạn có muốn đi bơi ở hồ bơi tối nay không?": "pt-qu-134-ex1",
    "Bạn có muốn đi bơi ở bể bơi công cộng tối nay không?": "pt-qu-134-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì nhân viên ở đó thân thiện.": "pt-op-134-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì nhân viên ở đó thân thiện.": "pt-op-134-ex2",
    "Lúc đó tôi thấy lo vì sân bay xa quá.": "pt-st-134-ex1",
    "Lúc đó tôi thấy lo vì bảo tàng xa quá.": "pt-st-134-ex2",
    "Tối thứ Bảy mình mua sắm ở trung tâm thương mại nhé?": "pt-so-134-ex1",
    "Tối thứ Bảy mình mua sắm ở siêu thị nhé?": "pt-so-134-ex2",
    "Anh nhớ gọi cho khách hàng ngày mai nhé.": "pt-wo-134-ex1",
    "Chị nhớ gọi cho khách hàng ngày mai nhé.": "pt-wo-134-ex2",
    "Tối qua tôi thấy buồn ghê ở công viên.": "pt-em-134-ex1",
    "Tối qua tôi thấy buồn ghê ở nhà bạn.": "pt-em-134-ex2",
    "Chiều thứ Bảy tôi hay mua đồ ăn ở siêu thị.": "pt-sh-134-ex1",
    "Chiều thứ Bảy tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-134-ex2",
    "Tôi thấy khó chịu khi bị mất ngủ vào buổi sáng.": "pt-he-130-ex1",
    "Tôi thấy khó chịu khi bị mất ngủ vào buổi tối.": "pt-he-130-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở quán ăn lát nữa.": "pt-ph-130-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở bến xe lát nữa.": "pt-ph-130-ex2",
    "Thật ra thì mua ở bến xe này mới hơn nhiều.": "pt-cmp-130-ex1",
    "Thật ra thì xem ở sân bay này mới hơn nhiều.": "pt-cmp-130-ex2",
    "Miễn là anh gọi trước, anh có thể chuẩn bị cho tôi vào cuối tuần.": "pt-cond-129-ex1",
    "Miễn là anh gọi trước, anh có thể dọn cho tôi vào cuối tuần.": "pt-cond-129-ex2",
    "Đừng ăn một mình nữa, hãy nghỉ ngơi đi.": "pt-adv-129-ex1",
    "Đừng uống một mình nữa, hãy nghỉ ngơi đi.": "pt-adv-129-ex2",
    "Trước khi mang chiều mai, tôi luôn nghỉ một lát.": "pt-seq-128-ex1",
    "Trước khi dọn chiều mai, tôi luôn nghỉ một lát.": "pt-seq-128-ex2",
    "Bạn có muốn đi bơi ở hồ bơi sáng mai không?": "pt-qu-135-ex1",
    "Bạn có muốn đi bơi ở bể bơi công cộng sáng mai không?": "pt-qu-135-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó có nhiều món ngon.": "pt-op-135-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó có nhiều món ngon.": "pt-op-135-ex2",
    "Lúc đó tôi thấy buồn vì sân bay xa quá.": "pt-st-135-ex1",
    "Lúc đó tôi thấy buồn vì bảo tàng xa quá.": "pt-st-135-ex2",
    "Tối thứ Bảy mình mua hoa ở chợ hoa nhé?": "pt-so-135-ex1",
    "Tối thứ Bảy mình mua hoa ở tiệm hoa nhé?": "pt-so-135-ex2",
    "Anh nhớ gọi cho khách hàng trước khi tan làm nhé.": "pt-wo-135-ex1",
    "Chị nhớ gọi cho khách hàng trước khi tan làm nhé.": "pt-wo-135-ex2",
    "Tối qua tôi thấy mệt ghê ở buổi tiệc.": "pt-em-135-ex1",
    "Tối qua tôi thấy mệt ghê ở cuộc họp.": "pt-em-135-ex2",
    "Chiều thứ Bảy tôi hay mua sách ở hiệu sách.": "pt-sh-135-ex1",
    "Chiều thứ Bảy tôi hay mua sách ở nhà sách cũ.": "pt-sh-135-ex2",
    "Tôi thấy khó chịu khi bị dị ứng vào buổi sáng.": "pt-he-131-ex1",
    "Tôi thấy khó chịu khi bị dị ứng vào buổi tối.": "pt-he-131-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở bến xe sáng mai.": "pt-ph-131-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở rạp chiếu phim sáng mai.": "pt-ph-131-ex2",
    "Thật ra thì đọc ở bến xe này tốt hơn nhiều.": "pt-cmp-131-ex1",
    "Thật ra thì viết ở sân bay này tốt hơn nhiều.": "pt-cmp-131-ex2",
    "Miễn là anh gọi trước, anh có thể xách cho tôi vào ngày nghỉ.": "pt-cond-130-ex1",
    "Miễn là anh gọi trước, anh có thể ghi cho tôi vào ngày nghỉ.": "pt-cond-130-ex2",
    "Đừng mua một mình nữa, hãy uống thêm nước đi.": "pt-adv-130-ex1",
    "Đừng xem một mình nữa, hãy uống thêm nước đi.": "pt-adv-130-ex2",
    "Trước khi ăn sáng chủ nhật, tôi luôn nghỉ một lát.": "pt-seq-129-ex1",
    "Trước khi uống sáng chủ nhật, tôi luôn nghỉ một lát.": "pt-seq-129-ex2",
    "Bạn có muốn đi bơi ở hồ bơi cuối tuần không?": "pt-qu-136-ex1",
    "Bạn có muốn đi bơi ở bể bơi công cộng cuối tuần không?": "pt-qu-136-ex2",
    "Tôi thích ăn bánh mì ở quán bánh mì vì ở đó mở muộn.": "pt-op-136-ex1",
    "Tôi thích ăn bánh mì ở xe bánh mì vì ở đó mở muộn.": "pt-op-136-ex2",
    "Lúc đó tôi thấy căng thẳng vì sân bay xa quá.": "pt-st-136-ex1",
    "Lúc đó tôi thấy căng thẳng vì bảo tàng xa quá.": "pt-st-136-ex2",
    "Tối thứ Bảy mình tập thể dục ở công viên nhé?": "pt-so-136-ex1",
    "Tối thứ Bảy mình tập thể dục ở phòng tập gym nhé?": "pt-so-136-ex2",
    "Anh nhớ đặt lịch họp trước thứ Sáu nhé.": "pt-wo-136-ex1",
    "Chị nhớ đặt lịch họp trước thứ Sáu nhé.": "pt-wo-136-ex2",
    "Tối qua tôi thấy lo ghê ở sân bay.": "pt-em-136-ex1",
    "Tối qua tôi thấy lo ghê ở bệnh viện.": "pt-em-136-ex2",
    "Chiều thứ Bảy tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-136-ex1",
    "Chiều thứ Bảy tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-136-ex2",
    "Tôi thấy khó chịu khi bị mệt mỏi vào buổi sáng.": "pt-he-132-ex1",
    "Tôi thấy khó chịu khi bị mệt mỏi vào buổi tối.": "pt-he-132-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở rạp chiếu phim chiều nay.": "pt-ph-132-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở nhà chiều nay.": "pt-ph-132-ex2",
    "Thật ra thì tìm ở bến xe này gọn hơn nhiều.": "pt-cmp-132-ex1",
    "Thật ra thì gọi ở sân bay này gọn hơn nhiều.": "pt-cmp-132-ex2",
    "Miễn là anh gọi trước, anh có thể dịch cho tôi mỗi sáng.": "pt-cond-131-ex1",
    "Miễn là anh gọi trước, anh có thể chụp cho tôi mỗi sáng.": "pt-cond-131-ex2",
    "Đừng đọc một mình nữa, hãy ngủ sớm đi.": "pt-adv-131-ex1",
    "Đừng viết một mình nữa, hãy ngủ sớm đi.": "pt-adv-131-ex2",
    "Trước khi mua cuối tuần này, tôi luôn nghỉ một lát.": "pt-seq-130-ex1",
    "Trước khi xem cuối tuần này, tôi luôn nghỉ một lát.": "pt-seq-130-ex2",
    "Bạn có muốn xem kịch ở nhà hát hôm nay không?": "pt-qu-137-ex1",
    "Bạn có muốn xem kịch ở sân khấu kịch hôm nay không?": "pt-qu-137-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó yên tĩnh.": "pt-op-137-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó yên tĩnh.": "pt-op-137-ex2",
    "Lúc đó tôi thấy hồi hộp vì sân bay xa quá.": "pt-st-137-ex1",
    "Lúc đó tôi thấy hồi hộp vì bảo tàng xa quá.": "pt-st-137-ex2",
    "Tối thứ Bảy mình đọc sách ở thư viện nhé?": "pt-so-137-ex1",
    "Tối thứ Bảy mình đọc sách ở quán cà phê sách nhé?": "pt-so-137-ex2",
    "Anh nhớ đặt lịch họp sáng mai nhé.": "pt-wo-137-ex1",
    "Chị nhớ đặt lịch họp sáng mai nhé.": "pt-wo-137-ex2",
    "Tối qua tôi thấy hồi hộp ghê ở đám cưới.": "pt-em-137-ex1",
    "Tối qua tôi thấy hồi hộp ghê ở lớp học.": "pt-em-137-ex2",
    "Chiều thứ Bảy tôi hay mua giày ở tiệm giày.": "pt-sh-137-ex1",
    "Chiều thứ Bảy tôi hay mua giày ở tiệm giày dép.": "pt-sh-137-ex2",
    "Tôi thấy buồn khi bị đau đầu vào buổi sáng.": "pt-he-133-ex1",
    "Tôi thấy buồn khi bị đau đầu vào buổi tối.": "pt-he-133-ex2",
    "Tôi sẽ xem bản đồ trên điện thoại ở nhà tối nay.": "pt-ph-133-ex1",
    "Tôi sẽ xem bản đồ trên điện thoại ở văn phòng tối nay.": "pt-ph-133-ex2",
    "Tôi tin là hỏi ở bến xe này rẻ hơn nhiều.": "pt-cmp-133-ex1",
    "Tôi tin là đặt ở sân bay này rẻ hơn nhiều.": "pt-cmp-133-ex2",
    "Miễn là anh gọi trước, anh có thể đọc cho tôi mỗi tối.": "pt-cond-132-ex1",
    "Miễn là anh gọi trước, anh có thể nấu cho tôi mỗi tối.": "pt-cond-132-ex2",
    "Lần sau tôi sẽ lại mua nhà chị.": "sv-market-92",
    "Chị đóng giúp tôi vào hộp xốp.": "sv-market-93",
    "Tôi để quên ví trên quầy chị rồi.": "sv-market-94",
    "Có ai nhặt được túi này không ạ?": "sv-market-95",
    "Chị cho tôi xin số điện thoại để đặt hàng.": "sv-market-96",
    "Tôi muốn đặt năm ký tôm cho ngày mai.": "sv-market-97",
    "Sáng mai chị có hàng tôm không?": "sv-market-98",
    "Cảm ơn chị, hàng rất tươi.": "sv-market-99",
    "Chúc chị buôn may bán đắt nhé.": "sv-market-100",
    "Có nhóm chat của tòa nhà không ạ?": "sv-neighbor-06",
    "Tôi muốn tham gia nhóm chat cư dân.": "sv-neighbor-07",
    "Ban quản lý thông báo sửa thang máy ngày mai.": "sv-neighbor-08",
    "Thang máy tòa B đang bị hỏng.": "sv-neighbor-09",
    "Có thang bộ bên hông tòa nhà không?": "sv-neighbor-10",
    "Tôi gặp chị ở cửa thang máy nhé.": "sv-neighbor-11",
    "Sáng nay có ai để quên chìa khóa ở cửa không?": "sv-neighbor-12",
    "Có người gõ cửa nhà tôi từ tối qua.": "sv-neighbor-13",
    "Hàng xóm tầng trên đi lại ồn quá.": "sv-neighbor-14",
    "Chị có nghe tiếng kéo ghế trên đầu không?": "sv-neighbor-15",
    "Nhà bên cạnh đang sửa nhà từ sáu giờ sáng.": "sv-neighbor-16",
    "Họ thi công quá giờ quy định.": "sv-neighbor-17",
    "Tôi muốn góp ý nhẹ nhàng với hàng xóm.": "sv-neighbor-18",
    "Chị nói giúp tôi với chủ nhà tầng trên nhé.": "sv-neighbor-19",
    "Tiếng chó sủa làm tôi không ngủ được.": "sv-neighbor-20",
    "Nhà hàng xóm hát karaoke khuya quá.": "sv-neighbor-21",
    "Tôi muốn báo ban quản lý về tiếng ồn.": "sv-neighbor-22",
    "Ban quản lý xử lý thế nào ạ?": "sv-neighbor-23",
    "Ai phụ trách tầng này của tòa nhà?": "sv-neighbor-24",
    "Số điện thoại bảo vệ tòa nhà là gì?": "sv-neighbor-25",
    "Có ai trông con giúp tôi buổi tối được không?": "sv-neighbor-26",
    "Chị có biết cô giúp việc nào gần đây không?": "sv-neighbor-27",
    "Tôi muốn nhờ chị trông hộ chậu cây mấy hôm.": "sv-neighbor-28",
    "Chị trông giúp tôi con mèo khi tôi đi vắng nhé.": "sv-neighbor-29",
    "Tôi gửi chìa khóa dự phòng cho chị được không?": "sv-neighbor-30",
    "Nhà tôi bị rò nước từ trần xuống.": "sv-neighbor-31",
    "Nước từ nhà trên chảy xuống phòng tắm nhà tôi.": "sv-neighbor-32",
    "Chị kiểm tra giúp đường ống nhà trên nhé.": "sv-neighbor-33",
    "Đường ống chung bị tắc rồi.": "sv-neighbor-34",
    "Tôi muốn góp tiền sửa cống chung.": "sv-neighbor-35",
    "Cả tầng cùng góp tiền làm lại hành lang.": "sv-neighbor-36",
    "Hành lang có đèn hỏng hai ngày rồi.": "sv-neighbor-37",
    "Bóng đèn hành lang tầng tôi bị cháy.": "sv-neighbor-38",
    "Chuông báo cháy kêu lúc nửa đêm.": "sv-neighbor-39",
    "Sáng nay có báo cháy giả à?": "sv-neighbor-40",
    "Tòa nhà vừa diễn tập phòng cháy chữa cháy.": "sv-neighbor-41",
    "Cửa thoát hiểm tầng tôi bị khóa.": "sv-neighbor-42",
    "Bình chữa cháy hết hạn rồi.": "sv-neighbor-43",
    "Có mùi gas trong hành lang.": "sv-neighbor-44",
    "Tôi gọi bảo vệ ngay lập tức.": "sv-neighbor-45",
    "Cả tòa nhà cúp điện từ trưa.": "sv-neighbor-46",
    "Hôm nay có lịch cắt nước không chị?": "sv-neighbor-47",
    "Nước yếu quá, chắc đang sửa ống.": "sv-neighbor-48",
    "Tôi có thể nhờ chị nhận hàng giúp không?": "sv-neighbor-49",
    "Shipper gửi hàng ở nhà chị được không?": "sv-neighbor-50",
    "Tôi gửi nhờ chị một hộp hàng nhé.": "sv-neighbor-51",
    "Có ai nhận hộ thư của tôi không ạ?": "sv-neighbor-52",
    "Thư của tôi bị gửi nhầm sang nhà chị.": "sv-neighbor-53",
    "Chị cầm giúp tôi cái phong bì này nhé.": "sv-neighbor-54",
    "Tôi muốn mượn chị cái thang.": "sv-neighbor-55",
    "Chị có thùng carton nào không?": "sv-neighbor-56",
    "Tôi mượn chị chìa vặn vít một chút.": "sv-neighbor-57",
    "Cảm ơn chị đã cho tôi mượn đồ.": "sv-neighbor-58",
    "Tôi trả chị cuộn băng keo đây.": "sv-neighbor-59",
    "Hôm nào chị qua nhà tôi uống trà nhé.": "sv-neighbor-60",
    "Tôi có nấu nhiều cơm, chị ăn thử nhé.": "sv-neighbor-61",
    "Chị cho tôi xin ít hành với.": "sv-neighbor-62",
    "Tôi vừa làm bánh, biếu chị một phần.": "sv-neighbor-63",
    "Chị gói bánh này ngon quá.": "sv-neighbor-64",
    "Tết này chị có về quê không?": "sv-neighbor-65",
    "Chị đi vắng thì tôi trông nhà giúp.": "sv-neighbor-66",
    "Tôi về quê mấy ngày, nhờ chị để ý nhà giúp.": "sv-neighbor-67",
    "Có ai đến tìm tôi lúc tôi vắng không chị?": "sv-neighbor-68",
    "Nhà chị có gì cần tôi giúp không?": "sv-neighbor-69",
    "Chiều nay tôi đi chợ, chị cần mua gì không?": "sv-neighbor-70",
    "Tôi mua thêm rau, để chị một bó nhé.": "sv-neighbor-71",
    "Chị có biết chỗ gửi xe tháng gần đây không?": "sv-neighbor-72",
    "Hầm xe hết chỗ đậu rồi.": "sv-neighbor-73",
    "Xe của ai đậu chắn lối ra vậy?": "sv-neighbor-74",
    "Tôi muốn báo xe đậu sai chỗ.": "sv-neighbor-75",
    "Bãi xe có camera an ninh không?": "sv-neighbor-76",
    "Có người lạ vào tòa nhà sáng nay.": "sv-neighbor-77",
    "Tôi thấy có người phát tờ rơi ở cửa.": "sv-neighbor-78",
    "Tôi không dám mở cửa cho người lạ.": "sv-neighbor-79",
    "Tối qua có trộm vào nhà tầng một.": "sv-neighbor-80",
    "Tôi đã báo công an phường rồi.": "sv-neighbor-81",
    "Chúng ta nên lắp thêm camera hành lang.": "sv-neighbor-82",
    "Cửa nhà tôi có vết cạy.": "sv-neighbor-83",
    "Có ai thấy người lạ đi cầu thang không?": "sv-neighbor-84",
    "Tôi muốn lắp chuông cửa có camera.": "sv-neighbor-85",
    "Chị biết thợ sửa ổ khóa nào không?": "sv-neighbor-86",
    "Tôi muốn nhờ bảo vệ kiểm tra camera giúp.": "sv-neighbor-87",
    "Tôi muốn đóng phí quản lý quý này.": "sv-neighbor-88",
    "Phí quản lý đã tăng chưa chị?": "sv-neighbor-89",
    "Ban quản lý thu phí sửa thang máy.": "sv-neighbor-90",
    "Cư dân họp vào tối thứ Sáu này.": "sv-neighbor-91",
    "Chị có đi họp cư dân tối nay không?": "sv-neighbor-92",
    "Tôi muốn góp ý về bãi gửi xe.": "sv-neighbor-93",
    "Tôi muốn đề xuất thêm máy lọc nước hành lang.": "sv-neighbor-94",
    "Hội nghị cư dân đã bầu ban quản lý mới.": "sv-neighbor-95",
    "Tôi muốn đăng ký tạm trú cho khách.": "sv-neighbor-96",
    "Chủ nhà đã ký giấy tạm trú cho tôi chưa?": "sv-neighbor-97",
    "Có chương trình giao lưu cư dân cuối tháng.": "sv-neighbor-98",
    "Rất vui được quen chị, cảm ơn chị nhiều.": "sv-neighbor-99",
    "Hẹn gặp chị ở buổi họp cư dân nhé.": "sv-neighbor-100",
    "Thay săm mới hết bao nhiêu tiền?": "sv-motorbike-06",
    "Lốp này còn đi được bao lâu nữa?": "sv-motorbike-07",
    "Xe tôi bị hỏng đề.": "sv-motorbike-08",
    "Đề mãi mà xe không nổ.": "sv-motorbike-09",
    "Ắc quy của tôi có vẻ yếu.": "sv-motorbike-10",
    "Anh kiểm tra bugi giúp tôi.": "sv-motorbike-11",
    "Xe tôi bị hụt ga.": "sv-motorbike-12",
    "Xe chạy cứ bị giật.": "sv-motorbike-13",
    "Xe kêu có tiếng lạ ở máy.": "sv-motorbike-14",
    "Tiếng nổ máy nghe hơi to.": "sv-motorbike-15",
    "Anh xem giúp tôi bộ lọc gió.": "sv-motorbike-16",
    "Tôi cần thay dầu máy.": "sv-motorbike-17",
    "Dầu máy nên thay loại nào ạ?": "sv-motorbike-18",
    "Anh đổ giúp tôi nửa lít dầu.": "sv-motorbike-19",
    "Xe tôi hao xăng bất thường.": "sv-motorbike-20",
    "Bình xăng bị rò rỉ rồi.": "sv-motorbike-21",
    "Anh siết lại con ốc giúp tôi.": "sv-motorbike-22",
    "Phanh trước của tôi ăn quá gắt.": "sv-motorbike-23",
    "Phanh sau bị mềm, anh kiểm tra giúp.": "sv-motorbike-24",
    "Tôi muốn thay má phanh.": "sv-motorbike-25",
    "Dây curoa bị rạn rồi.": "sv-motorbike-26",
    "Xích xe bị chùng.": "sv-motorbike-27",
    "Anh tăng xích giúp tôi nhé.": "sv-motorbike-28",
    "Nhông xích có cần thay không?": "sv-motorbike-29",
    "Tay ga bị kẹt.": "sv-motorbike-30",
    "Tay lái hơi bị lệch.": "sv-motorbike-31",
    "Xe tôi bị đổ nên trầy một bên.": "sv-motorbike-32",
    "Gương chiếu hậu bị gãy mất rồi.": "sv-motorbike-33",
    "Tôi muốn thay cặp gương mới.": "sv-motorbike-34",
    "Đèn pha không sáng.": "sv-motorbike-35",
    "Đèn hậu bị chập chờn.": "sv-motorbike-36",
    "Còi xe bấm không kêu.": "sv-motorbike-37",
    "Xi nhan trái không nháy.": "sv-motorbike-38",
    "Anh lắp giúp tôi yên xe mới.": "sv-motorbike-39",
    "Yên xe cũ bị rách.": "sv-motorbike-40",
    "Tôi muốn lắp thêm cốp sau.": "sv-motorbike-41",
    "Có lắp được giá đỡ điện thoại không?": "sv-motorbike-42",
    "Tôi cần thay nước làm mát.": "sv-motorbike-43",
    "Xe tôi chạy bị nóng máy.": "sv-motorbike-44",
    "Anh kiểm tra két nước giúp tôi.": "sv-motorbike-45",
    "Xe tôi bị rỉ nước dưới gầm.": "sv-motorbike-46",
    "Thắng đĩa trước kêu rít.": "sv-motorbike-47",
    "Tôi muốn vệ sinh kim phun.": "sv-motorbike-48",
    "Xe phun xăng điện tử gặp lỗi gì à?": "sv-motorbike-49",
    "Anh cắm máy đọc lỗi giúp tôi.": "sv-motorbike-50",
    "Tôi muốn bảo dưỡng toàn bộ xe.": "sv-motorbike-51",
    "Bảo dưỡng định kỳ mất bao nhiêu tiền?": "sv-motorbike-52",
    "Phí kiểm tra là bao nhiêu ạ?": "sv-motorbike-53",
    "Hóa đơn ghi rõ từng hạng mục giúp tôi.": "sv-motorbike-54",
    "Tôi có thể chờ ở đây không?": "sv-motorbike-55",
    "Xe bao lâu thì sửa xong?": "sv-motorbike-56",
    "Tôi cần xe gấp chiều nay, anh cố giúp nhé.": "sv-motorbike-57",
    "Tôi muốn để xe lại qua đêm.": "sv-motorbike-58",
    "Anh gọi tôi khi sửa xong nhé.": "sv-motorbike-59",
    "Giá sửa này có bảo hành không?": "sv-motorbike-60",
    "Bảo hành bao lâu ạ?": "sv-motorbike-61",
    "Hôm trước anh sửa mà xe vẫn bị.": "sv-motorbike-62",
    "Tôi muốn anh kiểm tra lại lần nữa.": "sv-motorbike-63",
    "Xe tôi mua ở đại lý còn bảo hành.": "sv-motorbike-64",
    "Tôi muốn thay nhớt và lọc nhớt.": "sv-motorbike-65",
    "Xe cần thay dầu hộp số không?": "sv-motorbike-66",
    "Xe tay ga cần châm dầu láp.": "sv-motorbike-67",
    "Tôi muốn chỉnh lại galanti.": "sv-motorbike-68",
    "Xe của tôi là xe số.": "sv-motorbike-69",
    "Xe của tôi là xe tay ga.": "sv-motorbike-70",
    "Xe của tôi là xe điện, pin không sạc được.": "sv-motorbike-71",
    "Pin xe điện chai rồi anh ạ.": "sv-motorbike-72",
    "Trạm sạc xe điện gần đây ở đâu?": "sv-motorbike-73",
    "Tôi muốn thay bình ắc quy.": "sv-motorbike-74",
    "Anh có sẵn bình cùng loại không?": "sv-motorbike-75",
    "Anh cho tôi xem giá phụ tùng.": "sv-motorbike-76",
    "Phụ tùng này chính hãng chứ anh?": "sv-motorbike-77",
    "Tôi muốn mua một mũ bảo hiểm mới.": "sv-motorbike-78",
    "Mũ này có tem kiểm định không?": "sv-motorbike-79",
    "Có mũ có quai tai chống ồn không?": "sv-motorbike-80",
    "Tôi muốn mua áo mưa bộ.": "sv-motorbike-81",
    "Có bán bộ đồ sửa xe mini không?": "sv-motorbike-82",
    "Tôi cần mua bơm điện mini.": "sv-motorbike-83",
    "Tôi muốn thuê xe máy cho tuần tới.": "sv-motorbike-84",
    "Xe số tự động có được thuê không?": "sv-motorbike-85",
    "Xe có giấy tờ đầy đủ chứ?": "sv-motorbike-86",
    "Có cần giữ hộ chiếu khi thuê xe không?": "sv-motorbike-87",
    "Tôi muốn thuê xe tay ga đời mới.": "sv-motorbike-88",
    "Xe thuê có bị giới hạn quãng đường không?": "sv-motorbike-89",
    "Nếu xe hỏng giữa đường thì sao?": "sv-motorbike-90",
    "Có số điện thoại cứu hộ xe không?": "sv-motorbike-91",
    "Tôi muốn giao xe tại khách sạn.": "sv-motorbike-92",
    "Tôi trả xe sớm có được hoàn tiền không?": "sv-motorbike-93",
    "Xe bị xước nhỏ thì có sao không?": "sv-motorbike-94",
    "Tôi muốn chụp ảnh xe trước khi nhận.": "sv-motorbike-95",
    "Anh kiểm tra cùng tôi trước khi bàn giao nhé.": "sv-motorbike-96",
    "Tôi muốn đặt thêm mũ bảo hiểm cho khách đi cùng.": "sv-motorbike-97",
    "Cho tôi xin số điện thoại của tiệm sửa.": "sv-motorbike-98",
    "Cảm ơn anh, xe chạy êm hẳn rồi.": "sv-motorbike-99",
    "Hẹn gặp anh ở kỳ bảo dưỡng sau nhé.": "sv-motorbike-100",
    "Tôi muốn xem lễ khai mạc.": "sv-festival-06",
    "Lễ rước kiệu bắt đầu lúc mấy giờ?": "sv-festival-07",
    "Đoàn rước đi qua những phố nào?": "sv-festival-08",
    "Có bắn pháo hoa đêm khai mạc không?": "sv-festival-09",
    "Đêm nào có pháo hoa đẹp nhất?": "sv-festival-10",
    "Chỗ nào xem pháo hoa đẹp nhất?": "sv-festival-11",
    "Tôi muốn đứng gần sân khấu chính.": "sv-festival-12",
    "Sân khấu chính nằm ở đâu?": "sv-festival-13",
    "Chương trình năm nay có gì đặc sắc?": "sv-festival-14",
    "Có màn múa rồng không ạ?": "sv-festival-15",
    "Đội múa lân diễn lúc mấy giờ?": "sv-festival-16",
    "Có thi đấu vật ở lễ hội không?": "sv-festival-17",
    "Tôi muốn xem thi đua thuyền.": "sv-festival-18",
    "Đua thuyền diễn ra trên sông nào?": "sv-festival-19",
    "Có cuộc thi nấu cơm không ạ?": "sv-festival-20",
    "Tôi muốn tham gia trò kéo co.": "sv-festival-21",
    "Có trò bịt mắt bắt dê không?": "sv-festival-22",
    "Trò chơi dân gian ở khu nào?": "sv-festival-23",
    "Có chỗ cho trẻ em chơi không?": "sv-festival-24",
    "Tôi muốn mua đồ lưu niệm của lễ hội.": "sv-festival-25",
    "Áo thêu này là hàng thủ công phải không?": "sv-festival-26",
    "Có bán nón lá kỷ niệm không?": "sv-festival-27",
    "Tôi muốn thử làm đèn lồng giấy.": "sv-festival-28",
    "Có lớp hướng dẫn làm bánh truyền thống không?": "sv-festival-29",
    "Tôi muốn nếm thử đặc sản ở hội chợ.": "sv-festival-30",
    "Món này tên là gì ạ?": "sv-festival-31",
    "Món này ăn kèm với gì?": "sv-festival-32",
    "Quầy đồ ăn nào đông nhất?": "sv-festival-33",
    "Có bán nước uống lạnh ở đây không?": "sv-festival-34",
    "Giá một phần bao nhiêu ạ?": "sv-festival-35",
    "Tôi muốn mua vé xem đêm nhạc.": "sv-festival-36",
    "Vé đứng và vé ngồi khác nhau thế nào?": "sv-festival-37",
    "Sân khấu ngoài trời có ghế không?": "sv-festival-38",
    "Tôi có thể mang ghế xếp theo không?": "sv-festival-39",
    "Lễ hội có tổ chức tour tham quan không?": "sv-festival-40",
    "Tour đi bộ khám phá làng nghề có không?": "sv-festival-41",
    "Hướng dẫn viên nói được tiếng Anh không?": "sv-festival-42",
    "Có bản đồ lễ hội phát cho khách không?": "sv-festival-43",
    "Trạm thông tin ở đâu ạ?": "sv-festival-44",
    "Có nhà vệ sinh tạm trong khu lễ hội không?": "sv-festival-45",
    "Chỗ gửi xe của lễ hội mở đến mấy giờ?": "sv-festival-46",
    "Có xe buýt đưa khách từ bãi xe vào không?": "sv-festival-47",
    "Đường vào lễ hội có bị cấm xe không?": "sv-festival-48",
    "Tôi nên đến trước mấy giờ để có chỗ đẹp?": "sv-festival-49",
    "Lễ hội đông lắm, giữ đồ cẩn thận nhé.": "sv-festival-50",
    "Tôi bị lạc nhóm giữa đám đông.": "sv-festival-51",
    "Hẹn nhau ở cổng chính nhé.": "sv-festival-52",
    "Có loa phát thanh thông báo gì vậy?": "sv-festival-53",
    "Lễ hội có nhà vệ sinh di động không?": "sv-festival-54",
    "Tôi muốn mua áo dài để dự lễ hội.": "sv-festival-55",
    "Có tiệm cho thuê trang phục truyền thống không?": "sv-festival-56",
    "Tôi muốn hóa trang thành nhân vật cổ trang.": "sv-festival-57",
    "Đây là lễ hội tưởng niệm vị anh hùng nào?": "sv-festival-58",
    "Lễ hội này có từ bao giờ?": "sv-festival-59",
    "Lễ hội được công nhận di sản chưa?": "sv-festival-60",
    "Tên gọi khác của lễ hội này là gì?": "sv-festival-61",
    "Người dân địa phương chuẩn bị gì cho lễ hội?": "sv-festival-62",
    "Nhà tôi cũng tham gia làm cỗ cho làng.": "sv-festival-63",
    "Tôi muốn thắp hương ở đình làng.": "sv-festival-64",
    "Có cho dâng lễ không ạ?": "sv-festival-65",
    "Vật dâng lễ gồm những gì?": "sv-festival-66",
    "Lễ hội có kiêng kỵ điều gì không?": "sv-festival-67",
    "Tôi nên ăn mặc kín đáo khi vào đền chứ?": "sv-festival-68",
    "Có được chụp ảnh nghi lễ không?": "sv-festival-69",
    "Tôi muốn quay phim màn rước kiệu.": "sv-festival-70",
    "Xin nhường đường cho đoàn rước nhé.": "sv-festival-71",
    "Đoàn rước có đội nhạc lễ không?": "sv-festival-72",
    "Tiếng trống hội nghe vui quá.": "sv-festival-73",
    "Hát quan họ ở đền năm nay có không?": "sv-festival-74",
    "Tôi muốn nghe hát xẩm ở phố cổ.": "sv-festival-75",
    "Có chương trình múa rối nước tối nay không?": "sv-festival-76",
    "Múa rối nước diễn ở thủy đình nào?": "sv-festival-77",
    "Vé xem múa rối nước bao nhiêu một suất?": "sv-festival-78",
    "Tôi muốn đặt vé trước cho cả nhóm.": "sv-festival-79",
    "Còn chỗ cho buổi biểu diễn tối nay không?": "sv-festival-80",
    "Lễ hội hoa năm nay tổ chức ở đâu?": "sv-festival-81",
    "Đường hoa có dài không ạ?": "sv-festival-82",
    "Tôi muốn chụp ảnh với cổng hoa.": "sv-festival-83",
    "Lễ hội ẩm thực có nhiều món ba miền.": "sv-festival-84",
    "Có gian hàng trái cây miền Tây không?": "sv-festival-85",
    "Hội chợ xuất hiện món đặc sản quê tôi.": "sv-festival-86",
    "Tôi muốn tham gia trò chơi có thưởng.": "sv-festival-87",
    "Trúng thưởng rồi, tôi nhận quà ở đâu?": "sv-festival-88",
    "Lễ hội có bán đèn hoa đăng thả sông không?": "sv-festival-89",
    "Tôi muốn thả một chiếc đèn hoa đăng.": "sv-festival-90",
    "Buổi tối lễ hội lung linh đèn lồng.": "sv-festival-91",
    "Có biểu diễn nhạc nước vào cuối tuần không?": "sv-festival-92",
    "Lễ hội tổ chức hằng năm vào tháng mấy?": "sv-festival-93",
    "Sang năm tôi sẽ quay lại lễ hội này.": "sv-festival-94",
    "Cảm ơn chị đã chỉ đường trong lễ hội.": "sv-festival-95",
    "Mọi người ở đây thân thiện quá.": "sv-festival-96",
    "Tôi rất thích không khí lễ hội Việt Nam.": "sv-festival-97",
    "Chụp giúp tôi tấm ảnh kỷ niệm nhé.": "sv-festival-98",
    "Lễ hội năm nay đông hơn năm ngoái.": "sv-festival-99",
    "Hẹn gặp lại ở lễ hội năm sau.": "sv-festival-100",
    "Tôi nhận được hàng giả phải không?": "sv-complaint-06",
    "Máy này chạy được hai ngày thì hỏng.": "sv-complaint-07",
    "Tôi muốn đổi cái mới.": "sv-complaint-08",
    "Tôi muốn trả lại và lấy lại tiền.": "sv-complaint-09",
    "Tôi có còn hóa đơn đây.": "sv-complaint-10",
    "Chính sách đổi trả của cửa hàng thế nào?": "sv-complaint-11",
    "Cửa hàng cho đổi trong mấy ngày?": "sv-complaint-12",
    "Tôi mua hôm qua mà hôm nay đã hư.": "sv-complaint-13",
    "Bộ phận này bị thiếu.": "sv-complaint-14",
    "Trong hộp không có phụ kiện kèm theo.": "sv-complaint-15",
    "Tôi cần gặp quản lý cửa hàng.": "sv-complaint-16",
    "Ai chịu trách nhiệm kiểm tra hàng trước khi bán?": "sv-complaint-17",
    "Tôi đã gọi tổng đài ba lần mà không được trả lời.": "sv-complaint-18",
    "Nhân viên thái độ không tốt với tôi.": "sv-complaint-19",
    "Tôi muốn phản ánh thái độ phục vụ của nhân viên.": "sv-complaint-20",
    "Tôi chờ quá lâu mà không ai đến giúp.": "sv-complaint-21",
    "Tôi được báo giá một đằng nhưng tính tiền một nẻo.": "sv-complaint-22",
    "Hóa đơn tính thừa một món.": "sv-complaint-23",
    "Tôi không gọi món này, sao vẫn tính tiền?": "sv-complaint-24",
    "Hóa đơn có ghi nhầm giá.": "sv-complaint-25",
    "Tôi muốn kiểm tra lại hóa đơn.": "sv-complaint-26",
    "Tôi yêu cầu xem lại camera.": "sv-complaint-27",
    "Tôi bị trừ tiền hai lần cho một giao dịch.": "sv-complaint-28",
    "Tài khoản bị trừ tiền nhưng đơn không được xác nhận.": "sv-complaint-29",
    "Tôi muốn được hoàn tiền vào thẻ.": "sv-complaint-30",
    "Bao lâu thì tiền hoàn về tài khoản?": "sv-complaint-31",
    "Tôi cần giấy xác nhận hoàn tiền.": "sv-complaint-32",
    "Sản phẩm bảo hành bao lâu ạ?": "sv-complaint-33",
    "Bảo hành có bao gồm phụ tùng thay thế không?": "sv-complaint-34",
    "Tôi còn phiếu bảo hành đây.": "sv-complaint-35",
    "Tôi muốn gửi máy đi bảo hành.": "sv-complaint-36",
    "Máy này bị lỗi ba lần rồi.": "sv-complaint-37",
    "Tôi muốn yêu cầu hoàn tiền hoặc đổi máy mới.": "sv-complaint-38",
    "Tôi muốn nói chuyện với người phụ trách.": "sv-complaint-39",
    "Tôi muốn khiếu nại bằng văn bản.": "sv-complaint-40",
    "Có mẫu đơn khiếu nại không ạ?": "sv-complaint-41",
    "Tôi cần điền thông tin gì vào đơn?": "sv-complaint-42",
    "Tôi gửi đơn khiếu nại qua email được không?": "sv-complaint-43",
    "Tôi muốn giữ lại hàng làm bằng chứng.": "sv-complaint-44",
    "Có ai đến kiểm tra giúp tôi không?": "sv-complaint-45",
    "Tôi đã chụp ảnh hàng bị hư.": "sv-complaint-46",
    "Tôi đã quay video lúc mở hộp.": "sv-complaint-47",
    "Tôi cần biết thời hạn xử lý khiếu nại.": "sv-complaint-48",
    "Tôi muốn gặp người có thẩm quyền giải quyết.": "sv-complaint-49",
    "Nếu không được giải quyết, tôi sẽ báo cơ quan chức năng.": "sv-complaint-50",
    "Tôi sẽ đăng phản hồi trên trang của công ty.": "sv-complaint-51",
    "Tôi muốn để lại đánh giá một sao.": "sv-complaint-52",
    "Dịch vụ thế nào tôi để đánh giá khách quan.": "sv-complaint-53",
    "Tôi mong công ty có câu trả lời rõ ràng.": "sv-complaint-54",
    "Tôi không hài lòng với cách xử lý.": "sv-complaint-55",
    "Tôi yêu cầu được bồi thường thiệt hại.": "sv-complaint-56",
    "Tôi bị mất tiền oan vì sự nhầm lẫn của bên bán.": "sv-complaint-57",
    "Tôi muốn xin lỗi bằng lời nói thôi cũng được.": "sv-complaint-58",
    "Tôi chỉ mong được đổi lại sản phẩm.": "sv-complaint-59",
    "Tôi không muốn làm to chuyện.": "sv-complaint-60",
    "Tôi muốn giải quyết vui vẻ đôi bên.": "sv-complaint-61",
    "Anh có thể thỏa thuận với tôi về mức bồi thường không?": "sv-complaint-62",
    "Tôi đã mất hai ngày chờ đợi.": "sv-complaint-63",
    "Hàng giao đến bị móp hộp.": "sv-complaint-64",
    "Tôi mở hộp thì thiếu một chi tiết.": "sv-complaint-65",
    "Tay cầm sản phẩm bị long ra.": "sv-complaint-66",
    "Đường chỉ áo bị bung ngay lần đầu mặc.": "sv-complaint-67",
    "Giày này bị hở keo rồi.": "sv-complaint-68",
    "Đồ điện này không đúng điện áp Việt Nam.": "sv-complaint-69",
    "Tôi cần phụ tùng thay thế trong thời gian bảo hành.": "sv-complaint-70",
    "Tôi muốn đổi sang sản phẩm khác cùng giá.": "sv-complaint-71",
    "Tôi muốn bù thêm tiền để lấy loại tốt hơn.": "sv-complaint-72",
    "Cửa hàng có nhận đổi hàng đã dùng chưa?": "sv-complaint-73",
    "Tôi đổi trả ở quầy nào?": "sv-complaint-74",
    "Tôi cần xuất trình giấy tờ gì khi đổi trả?": "sv-complaint-75",
    "Tiền trả hàng cho tôi bằng chuyển khoản được không?": "sv-complaint-76",
    "Tôi muốn nhận tiền trả hàng qua tài khoản ngân hàng.": "sv-complaint-77",
    "Tôi gửi hàng trả lại qua bưu điện được không?": "sv-complaint-78",
    "Chi phí gửi trả bên nào chịu?": "sv-complaint-79",
    "Tôi đã gọi mà không ai nghe máy.": "sv-complaint-80",
    "Tôi nhắn tin cho fanpage mà không được trả lời.": "sv-complaint-81",
    "Tôi chờ phản hồi đã ba ngày rồi.": "sv-complaint-82",
    "Tôi muốn gặp quản lý ca hôm nay.": "sv-complaint-83",
    "Tôi muốn có giấy tiếp nhận khiếu nại.": "sv-complaint-84",
    "Tôi cần ghi rõ thời gian hẹn xử lý.": "sv-complaint-85",
    "Tôi sẽ quay lại vào chiều mai.": "sv-complaint-86",
    "Quyền lợi người tiêu dùng của tôi được pháp luật bảo vệ chứ?": "sv-complaint-87",
    "Tôi có thể liên hệ hội bảo vệ người tiêu dùng.": "sv-complaint-88",
    "Tôi muốn hỏi số tổng đài chăm sóc khách hàng.": "sv-complaint-89",
    "Tôi cần nói chuyện với quản lý cấp cao hơn.": "sv-complaint-90",
    "Tôi muốn gửi khiếu nại lên trụ sở chính.": "sv-complaint-91",
    "Tôi đã nhận được lời xin lỗi từ cửa hàng.": "sv-complaint-92",
    "Cửa hàng đã đồng ý đổi hàng cho tôi.": "sv-complaint-93",
    "Tôi nhận được tiền hoàn rồi.": "sv-complaint-94",
    "Cảm ơn anh đã nhanh chóng giải quyết.": "sv-complaint-95",
    "Tôi sẽ không mua ở đây nữa.": "sv-complaint-96",
    "Tôi chỉ hy vọng lần sau tốt hơn.": "sv-complaint-97",
    "Tôi muốn mọi việc kết thúc êm đẹp.": "sv-complaint-98",
    "Tôi cần lưu lại biên lai và tin nhắn.": "sv-complaint-99",
    "Tôi rất mong được nhận câu trả lời trước cuối tuần.": "sv-complaint-100",
    "Mèo bị nôn ba lần từ sáng.": "sv-pet-06",
    "Chó nhà tôi bị tiêu chảy.": "sv-pet-07",
    "Mèo của tôi bị ngứa khắp người.": "sv-pet-08",
    "Chó nhà tôi bị rụng lông nhiều.": "sv-pet-09",
    "Mèo bị đi tiểu ra máu.": "sv-pet-10",
    "Chó nhà tôi đi khập khiễng chân sau.": "sv-pet-11",
    "Mèo nhà tôi bị sưng một bên má.": "sv-pet-12",
    "Tôi thấy có vết cắn trên cổ chó.": "sv-pet-13",
    "Mèo của tôi bị hóc xương.": "sv-pet-14",
    "Chó nhà tôi ăn phải thứ gì lạ.": "sv-pet-15",
    "Mèo nhà tôi khó thở, miệng há ra.": "sv-pet-16",
    "Chó sốt nóng quá anh ơi.": "sv-pet-17",
    "Anh đo nhiệt độ giúp chó nhà tôi nhé.": "sv-pet-18",
    "Bé mèo này bao nhiêu tháng tuổi tiêm vắc-xin được?": "sv-pet-19",
    "Chó con cần tiêm phòng bệnh gì?": "sv-pet-20",
    "Tôi muốn tiêm phòng dại cho chó.": "sv-pet-21",
    "Mũi tiêm này bao lâu phải nhắc lại?": "sv-pet-22",
    "Tôi cần tẩy giun cho mèo.": "sv-pet-23",
    "Thuốc tẩy giun cho mèo uống thế nào?": "sv-pet-24",
    "Tôi muốn triệt sản cho mèo.": "sv-pet-25",
    "Triệt sản cho chó có đau không?": "sv-pet-26",
    "Mèo cần nhịn ăn trước khi gây mê không?": "sv-pet-27",
    "Sau khi triệt sản chó cần chăm sóc thế nào?": "sv-pet-28",
    "Có cần đeo vòng cổ bảo vệ vết thương không?": "sv-pet-29",
    "Tôi muốn xin thuốc bôi cho vết thương.": "sv-pet-30",
    "Chó nhà tôi bị ve, anh có thuốc trị không?": "sv-pet-31",
    "Mèo bị bọ chét nên dùng loại nào?": "sv-pet-32",
    "Thuốc này có hại cho mèo con không?": "sv-pet-33",
    "Tôi cần mua thức ăn hạt cho mèo trưởng thành.": "sv-pet-34",
    "Có thức ăn cho mèo bị bệnh thận không?": "sv-pet-35",
    "Thức ăn ướt này cho mèo mấy tháng được?": "sv-pet-36",
    "Tôi muốn mua cát vệ sinh loại thấm hút tốt.": "sv-pet-37",
    "Cát vệ sinh này có gây dị ứng không?": "sv-pet-38",
    "Tôi cần mua chuồng vận chuyển cho mèo.": "sv-pet-39",
    "Chuồng này có đủ chỗ cho mèo mười ký không?": "sv-pet-40",
    "Tôi muốn mua dây dắt chó cỡ trung.": "sv-pet-41",
    "Vòng cổ này có gắn chip định vị không?": "sv-pet-42",
    "Tôi muốn gắn chip định vị cho mèo.": "sv-pet-43",
    "Chip định vị có cần đăng ký thông tin không?": "sv-pet-44",
    "Tôi muốn làm sổ tiêm chủng cho cún.": "sv-pet-45",
    "Thú cưng có hộ chiếu để đi nước ngoài không?": "sv-pet-46",
    "Tôi cần giấy tờ gì để mang chó đi nước ngoài?": "sv-pet-47",
    "Anh tắm cho mèo giúp tôi được không?": "sv-pet-48",
    "Tắm xong có cần sấy khô không?": "sv-pet-49",
    "Tôi muốn cắt móng cho mèo.": "sv-pet-50",
    "Chó nhà tôi bị mọc móng dài quá.": "sv-pet-51",
    "Anh cắt tỉa lông cho chó giúp tôi.": "sv-pet-52",
    "Tôi muốn đưa mèo đi spa tắm gội.": "sv-pet-53",
    "Mèo sợ tiếng máy sấy lắm.": "sv-pet-54",
    "Chó nhà tôi rất nhát người lạ.": "sv-pet-55",
    "Con mèo này cắn người khi sợ.": "sv-pet-56",
    "Chó của tôi cần được huấn luyện đi vệ sinh đúng chỗ.": "sv-pet-57",
    "Nó hay sủa khi có khách đến.": "sv-pet-58",
    "Có lớp huấn luyện chó con không?": "sv-pet-59",
    "Chó kéo dây khi đi dạo, dạy thế nào?": "sv-pet-60",
    "Tôi muốn dạy chó ngồi và bắt tay.": "sv-pet-61",
    "Tôi cần mua bát ăn đôi cho chó.": "sv-pet-62",
    "Bình nước tự động cho thú cưng giá bao nhiêu?": "sv-pet-63",
    "Tôi muốn mua đệm nằm cho chó.": "sv-pet-64",
    "Mèo nhà tôi cào nát ghế sofa.": "sv-pet-65",
    "Có bình xịt huấn luyện mèo không?": "sv-pet-66",
    "Tôi muốn mua trụ cào móng cho mèo.": "sv-pet-67",
    "Mèo nhà tôi đi vệ sinh sai chỗ.": "sv-pet-68",
    "Có nên cắt tuyến hôi cho chó không?": "sv-pet-69",
    "Mèo bị nôn bãi lông, làm sao ạ?": "sv-pet-70",
    "Tôi cần bàn chải lông cho mèo lông dài.": "sv-pet-71",
    "Lược chải lông này dùng hằng ngày được không?": "sv-pet-72",
    "Tôi muốn hỏi về chế độ ăn cho mèo béo.": "sv-pet-73",
    "Chó nhà tôi ăn quá nhiều, cần giảm cân.": "sv-pet-74",
    "Mèo của tôi uống ít nước quá.": "sv-pet-75",
    "Có máy lọc nước uống cho mèo không?": "sv-pet-76",
    "Tôi muốn nuôi thêm một bé mèo nữa.": "sv-pet-77",
    "Hai con mèo có đánh nhau không?": "sv-pet-78",
    "Tôi cần tìm người nhận nuôi chó con.": "sv-pet-79",
    "Tôi muốn nhận nuôi mèo từ trạm cứu hộ.": "sv-pet-80",
    "Mèo cứu hộ cần khám gì trước khi mang về?": "sv-pet-81",
    "Tôi muốn báo cáo một con mèo bị lạc.": "sv-pet-82",
    "Chú chó này bị bỏ rơi ngoài bãi rác.": "sv-pet-83",
    "Có nhóm cứu hộ động vật gần đây không?": "sv-pet-84",
    "Tôi muốn làm tình nguyện viên trạm cứu hộ.": "sv-pet-85",
    "Tôi muốn đặt lịch khám tổng quát cho chó.": "sv-pet-86",
    "Chi phí khám tổng quát bao nhiêu tiền?": "sv-pet-87",
    "Tôi có thể trả bằng thẻ không?": "sv-pet-88",
    "Phòng khám có giữ thú cưng qua đêm không?": "sv-pet-89",
    "Mèo có cần cách ly sau khi tiêm không?": "sv-pet-90",
    "Bác sĩ thú y có đến nhà khám không?": "sv-pet-91",
    "Chó nhà tôi ghét lồng vận chuyển.": "sv-pet-92",
    "Anh nói tiếng Anh được không?": "sv-pet-93",
    "Anh có thể giải thích đơn thuốc này giúp tôi không?": "sv-pet-94",
    "Thuốc này ngày uống mấy lần?": "sv-pet-95",
    "Liều lượng cho mèo bốn ký là bao nhiêu?": "sv-pet-96",
    "Tôi cần tái khám sau mấy ngày?": "sv-pet-97",
    "Tôi muốn xin kết quả xét nghiệm máu.": "sv-pet-98",
    "Bé mèo nhà tôi khỏe hẳn rồi, cảm ơn anh.": "sv-pet-99",
    "Hẹn gặp lại anh vào lần tiêm nhắc nhé.": "sv-pet-100",
    "Bạn có muốn xem kịch ở nhà hát tối nay không?": "pt-qu-138-ex1",
    "Bạn có muốn xem kịch ở sân khấu kịch tối nay không?": "pt-qu-138-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó rẻ.": "pt-op-138-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó rẻ.": "pt-op-138-ex2",
    "Lúc đó tôi thấy vui vì chợ gần quá.": "pt-st-138-ex1",
    "Lúc đó tôi thấy vui vì công viên gần quá.": "pt-st-138-ex2",
    "Tối thứ Bảy mình mua quà ở chợ Bến Thành nhé?": "pt-so-138-ex1",
    "Tối thứ Bảy mình mua quà ở chợ đêm nhé?": "pt-so-138-ex2",
    "Anh nhớ đặt lịch họp chiều nay nhé.": "pt-wo-138-ex1",
    "Chị nhớ đặt lịch họp chiều nay nhé.": "pt-wo-138-ex2",
    "Tối qua tôi thấy thoải mái ghê ở nhà bà.": "pt-em-138-ex1",
    "Tối qua tôi thấy thoải mái ghê ở thư viện.": "pt-em-138-ex2",
    "Chiều thứ Bảy tôi hay mua thuốc ở nhà thuốc.": "pt-sh-138-ex1",
    "Chiều thứ Bảy tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-138-ex2",
    "Tôi thấy buồn khi bị sốt vào buổi sáng.": "pt-he-134-ex1",
    "Tôi thấy buồn khi bị sốt vào buổi tối.": "pt-he-134-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở văn phòng bây giờ.": "pt-ph-134-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở quán cà phê bây giờ.": "pt-ph-134-ex2",
    "Tôi tin là gửi ở bến xe này đẹp hơn nhiều.": "pt-cmp-134-ex1",
    "Tôi tin là sửa ở sân bay này đẹp hơn nhiều.": "pt-cmp-134-ex2",
    "Miễn là anh gọi trước, anh có thể mang cho tôi trước khi ngủ.": "pt-cond-133-ex1",
    "Miễn là anh gọi trước, anh có thể sửa cho tôi trước khi ngủ.": "pt-cond-133-ex2",
    "Đừng tìm một mình nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-132-ex1",
    "Đừng gọi một mình nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-132-ex2",
    "Trước khi đọc chiều thứ Sáu, tôi luôn nghỉ một lát.": "pt-seq-131-ex1",
    "Trước khi viết chiều thứ Sáu, tôi luôn nghỉ một lát.": "pt-seq-131-ex2",
    "Bạn có muốn xem kịch ở nhà hát sáng mai không?": "pt-qu-139-ex1",
    "Bạn có muốn xem kịch ở sân khấu kịch sáng mai không?": "pt-qu-139-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó gần nhà.": "pt-op-139-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó gần nhà.": "pt-op-139-ex2",
    "Lúc đó tôi thấy thoải mái vì chợ gần quá.": "pt-st-139-ex1",
    "Lúc đó tôi thấy thoải mái vì công viên gần quá.": "pt-st-139-ex2",
    "Tối thứ Bảy mình đi bơi ở hồ bơi nhé?": "pt-so-139-ex1",
    "Tối thứ Bảy mình đi bơi ở bể bơi công cộng nhé?": "pt-so-139-ex2",
    "Anh nhớ đặt lịch họp ngày mai nhé.": "pt-wo-139-ex1",
    "Chị nhớ đặt lịch họp ngày mai nhé.": "pt-wo-139-ex2",
    "Tối qua tôi thấy ngại ghê ở nhà.": "pt-em-139-ex1",
    "Tối qua tôi thấy ngại ghê ở trường.": "pt-em-139-ex2",
    "Chiều thứ Bảy tôi hay uống cà phê ở quán cà phê.": "pt-sh-139-ex1",
    "Chiều thứ Bảy tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-139-ex2",
    "Tôi thấy buồn khi bị ho vào buổi sáng.": "pt-he-135-ex1",
    "Tôi thấy buồn khi bị ho vào buổi tối.": "pt-he-135-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở quán cà phê ngay bây giờ.": "pt-ph-135-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở trường ngay bây giờ.": "pt-ph-135-ex2",
    "Tôi tin là thử ở bến xe này bền hơn nhiều.": "pt-cmp-135-ex1",
    "Tôi tin là chọn ở sân bay này bền hơn nhiều.": "pt-cmp-135-ex2",
    "Miễn là anh gọi trước, anh có thể gửi cho tôi sau bữa ăn.": "pt-cond-134-ex1",
    "Miễn là anh gọi trước, anh có thể đặt cho tôi sau bữa ăn.": "pt-cond-134-ex2",
    "Đừng hỏi một mình nữa, hãy nói với người thân đi.": "pt-adv-133-ex1",
    "Đừng đặt một mình nữa, hãy nói với người thân đi.": "pt-adv-133-ex2",
    "Trước khi tìm tối thứ Bảy, tôi luôn nghỉ một lát.": "pt-seq-132-ex1",
    "Trước khi gọi tối thứ Bảy, tôi luôn nghỉ một lát.": "pt-seq-132-ex2",
    "Bạn có muốn xem kịch ở nhà hát cuối tuần không?": "pt-qu-140-ex1",
    "Bạn có muốn xem kịch ở sân khấu kịch cuối tuần không?": "pt-qu-140-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó sạch sẽ.": "pt-op-140-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó sạch sẽ.": "pt-op-140-ex2",
    "Lúc đó tôi thấy nhẹ nhõm vì chợ gần quá.": "pt-st-140-ex1",
    "Lúc đó tôi thấy nhẹ nhõm vì công viên gần quá.": "pt-st-140-ex2",
    "Tối thứ Bảy mình xem kịch ở nhà hát nhé?": "pt-so-140-ex1",
    "Tối thứ Bảy mình xem kịch ở sân khấu kịch nhé?": "pt-so-140-ex2",
    "Anh nhớ đặt lịch họp trước khi tan làm nhé.": "pt-wo-140-ex1",
    "Chị nhớ đặt lịch họp trước khi tan làm nhé.": "pt-wo-140-ex2",
    "Tối qua tôi thấy tự tin ghê ở công ty.": "pt-em-140-ex1",
    "Tối qua tôi thấy tự tin ghê ở quán cà phê.": "pt-em-140-ex2",
    "Chiều thứ Bảy tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-140-ex1",
    "Chiều thứ Bảy tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-140-ex2",
    "Tôi thấy buồn khi bị đau họng vào buổi sáng.": "pt-he-136-ex1",
    "Tôi thấy buồn khi bị đau họng vào buổi tối.": "pt-he-136-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở trường hôm nay.": "pt-ph-136-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở công viên hôm nay.": "pt-ph-136-ex2",
    "Tôi tin là mang ở bến xe này nhẹ hơn nhiều.": "pt-cmp-136-ex1",
    "Tôi tin là gặp ở sân bay này nhẹ hơn nhiều.": "pt-cmp-136-ex2",
    "Miễn là anh gọi trước, anh có thể chọn cho tôi sau giờ làm.": "pt-cond-135-ex1",
    "Miễn là anh gọi trước, anh có thể tìm cho tôi sau giờ làm.": "pt-cond-135-ex2",
    "Đừng gửi một mình nữa, hãy đi khám bác sĩ đi.": "pt-adv-134-ex1",
    "Đừng sửa một mình nữa, hãy đi khám bác sĩ đi.": "pt-adv-134-ex2",
    "Trước khi hỏi vào buổi sáng, tôi luôn kiểm tra lại.": "pt-seq-133-ex1",
    "Trước khi đặt vào buổi sáng, tôi luôn kiểm tra lại.": "pt-seq-133-ex2",
    "Bạn có muốn uống nước dừa ở bãi biển hôm nay không?": "pt-qu-141-ex1",
    "Bạn có muốn uống nước dừa ở quán nước dừa hôm nay không?": "pt-qu-141-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó đông vui.": "pt-op-141-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó đông vui.": "pt-op-141-ex2",
    "Lúc đó tôi thấy tự tin vì chợ gần quá.": "pt-st-141-ex1",
    "Lúc đó tôi thấy tự tin vì công viên gần quá.": "pt-st-141-ex2",
    "Mình ăn một tô phở ở quán phở bây giờ nhé?": "pt-so-141-ex1",
    "Mình ăn một tô phở ở quán phở bò bây giờ nhé?": "pt-so-141-ex2",
    "Anh nhớ chuẩn bị slide trước thứ Sáu nhé.": "pt-wo-141-ex1",
    "Chị nhớ chuẩn bị slide trước thứ Sáu nhé.": "pt-wo-141-ex2",
    "Tối qua tôi thấy bình tĩnh ghê ở công viên.": "pt-em-141-ex1",
    "Tối qua tôi thấy bình tĩnh ghê ở nhà bạn.": "pt-em-141-ex2",
    "Chiều thứ Bảy tôi hay mua hoa ở chợ hoa.": "pt-sh-141-ex1",
    "Chiều thứ Bảy tôi hay mua hoa ở tiệm hoa.": "pt-sh-141-ex2",
    "Tôi thấy buồn khi bị đau bụng vào buổi sáng.": "pt-he-137-ex1",
    "Tôi thấy buồn khi bị đau bụng vào buổi tối.": "pt-he-137-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở công viên lát nữa.": "pt-ph-137-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở sân bay lát nữa.": "pt-ph-137-ex2",
    "Tôi tin là ăn ở bến xe này tiện hơn nhiều.": "pt-cmp-137-ex1",
    "Tôi tin là uống ở sân bay này tiện hơn nhiều.": "pt-cmp-137-ex2",
    "Miễn là anh gọi trước, anh có thể gọi cho tôi lúc rảnh rỗi.": "pt-cond-136-ex1",
    "Miễn là anh gọi trước, anh có thể kiểm tra cho tôi lúc rảnh rỗi.": "pt-cond-136-ex2",
    "Đừng thử một mình nữa, hãy thư giãn đầu óc đi.": "pt-adv-135-ex1",
    "Đừng chọn một mình nữa, hãy thư giãn đầu óc đi.": "pt-adv-135-ex2",
    "Trước khi gửi vào buổi trưa, tôi luôn kiểm tra lại.": "pt-seq-134-ex1",
    "Trước khi sửa vào buổi trưa, tôi luôn kiểm tra lại.": "pt-seq-134-ex2",
    "Bạn có muốn uống nước dừa ở bãi biển tối nay không?": "pt-qu-142-ex1",
    "Bạn có muốn uống nước dừa ở quán nước dừa tối nay không?": "pt-qu-142-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì nhân viên ở đó thân thiện.": "pt-op-142-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì nhân viên ở đó thân thiện.": "pt-op-142-ex2",
    "Lúc đó tôi thấy bình tĩnh vì chợ gần quá.": "pt-st-142-ex1",
    "Lúc đó tôi thấy bình tĩnh vì công viên gần quá.": "pt-st-142-ex2",
    "Mình uống một ly cà phê ở quán cà phê bây giờ nhé?": "pt-so-142-ex1",
    "Mình uống một ly cà phê ở quán cà phê sân vườn bây giờ nhé?": "pt-so-142-ex2",
    "Anh nhớ chuẩn bị slide sáng mai nhé.": "pt-wo-142-ex1",
    "Chị nhớ chuẩn bị slide sáng mai nhé.": "pt-wo-142-ex2",
    "Tối qua tôi thấy căng thẳng ghê ở buổi tiệc.": "pt-em-142-ex1",
    "Tối qua tôi thấy căng thẳng ghê ở cuộc họp.": "pt-em-142-ex2",
    "Chiều thứ Bảy tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-142-ex1",
    "Chiều thứ Bảy tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-142-ex2",
    "Tôi thấy buồn khi bị chóng mặt vào buổi sáng.": "pt-he-138-ex1",
    "Tôi thấy buồn khi bị chóng mặt vào buổi tối.": "pt-he-138-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở sân bay sáng mai.": "pt-ph-138-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở khách sạn sáng mai.": "pt-ph-138-ex2",
    "Tôi tin là mua ở bến xe này an toàn hơn nhiều.": "pt-cmp-138-ex1",
    "Tôi tin là xem ở sân bay này an toàn hơn nhiều.": "pt-cmp-138-ex2",
    "Miễn là chị gọi trước, chị có thể chuẩn bị cho tôi vào buổi sáng.": "pt-cond-137-ex1",
    "Miễn là chị gọi trước, chị có thể dọn cho tôi vào buổi sáng.": "pt-cond-137-ex2",
    "Đừng mang một mình nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-136-ex1",
    "Đừng gặp một mình nữa, hãy chia sẻ với bạn bè đi.": "pt-adv-136-ex2",
    "Trước khi thử vào buổi chiều, tôi luôn kiểm tra lại.": "pt-seq-135-ex1",
    "Trước khi chọn vào buổi chiều, tôi luôn kiểm tra lại.": "pt-seq-135-ex2",
    "Bạn có muốn uống nước dừa ở bãi biển sáng mai không?": "pt-qu-143-ex1",
    "Bạn có muốn uống nước dừa ở quán nước dừa sáng mai không?": "pt-qu-143-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó có nhiều món ngon.": "pt-op-143-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó có nhiều món ngon.": "pt-op-143-ex2",
    "Lúc đó tôi thấy hào hứng vì chợ gần quá.": "pt-st-143-ex1",
    "Lúc đó tôi thấy hào hứng vì công viên gần quá.": "pt-st-143-ex2",
    "Mình ăn bún chả ở quán bún chả bây giờ nhé?": "pt-so-143-ex1",
    "Mình ăn bún chả ở quán bún chả Hà Nội bây giờ nhé?": "pt-so-143-ex2",
    "Anh nhớ chuẩn bị slide chiều nay nhé.": "pt-wo-143-ex1",
    "Chị nhớ chuẩn bị slide chiều nay nhé.": "pt-wo-143-ex2",
    "Tối qua tôi thấy hào hứng ghê ở sân bay.": "pt-em-143-ex1",
    "Tối qua tôi thấy hào hứng ghê ở bệnh viện.": "pt-em-143-ex2",
    "Chiều thứ Bảy tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-143-ex1",
    "Chiều thứ Bảy tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-143-ex2",
    "Tôi thấy buồn khi bị cảm cúm vào buổi sáng.": "pt-he-139-ex1",
    "Tôi thấy buồn khi bị cảm cúm vào buổi tối.": "pt-he-139-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở khách sạn chiều nay.": "pt-ph-139-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở nhà bạn chiều nay.": "pt-ph-139-ex2",
    "Tôi tin là đọc ở bến xe này dễ dùng hơn nhiều.": "pt-cmp-139-ex1",
    "Tôi tin là viết ở sân bay này dễ dùng hơn nhiều.": "pt-cmp-139-ex2",
    "Miễn là chị gọi trước, chị có thể xách cho tôi vào buổi trưa.": "pt-cond-138-ex1",
    "Miễn là chị gọi trước, chị có thể ghi cho tôi vào buổi trưa.": "pt-cond-138-ex2",
    "Nhờ bạn mang giúp tôi việc này vào buổi sáng được không?": "pt-adv-137-ex1",
    "Nhờ bạn sửa giúp tôi việc này vào buổi sáng được không?": "pt-adv-137-ex2",
    "Trước khi mang vào buổi tối, tôi luôn kiểm tra lại.": "pt-seq-136-ex1",
    "Trước khi dọn vào buổi tối, tôi luôn kiểm tra lại.": "pt-seq-136-ex2",
    "Bạn có muốn uống nước dừa ở bãi biển cuối tuần không?": "pt-qu-144-ex1",
    "Bạn có muốn uống nước dừa ở quán nước dừa cuối tuần không?": "pt-qu-144-ex2",
    "Tôi thích uống trà đá ở quán trà đá vì ở đó mở muộn.": "pt-op-144-ex1",
    "Tôi thích uống trà đá ở quán nước vỉa hè vì ở đó mở muộn.": "pt-op-144-ex2",
    "Lúc đó tôi thấy vui vì hồ Hoàn Kiếm đẹp quá.": "pt-st-144-ex1",
    "Lúc đó tôi thấy vui vì bảo tàng đẹp quá.": "pt-st-144-ex2",
    "Mình ăn cơm tấm ở quán cơm tấm bây giờ nhé?": "pt-so-144-ex1",
    "Mình ăn cơm tấm ở quán cơm tấm Sài Gòn bây giờ nhé?": "pt-so-144-ex2",
    "Anh nhớ chuẩn bị slide ngày mai nhé.": "pt-wo-144-ex1",
    "Chị nhớ chuẩn bị slide ngày mai nhé.": "pt-wo-144-ex2",
    "Tối qua tôi thấy nhẹ nhõm ghê ở đám cưới.": "pt-em-144-ex1",
    "Tối qua tôi thấy nhẹ nhõm ghê ở lớp học.": "pt-em-144-ex2",
    "Chiều thứ Bảy tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-144-ex1",
    "Chiều thứ Bảy tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-144-ex2",
    "Tôi thấy buồn khi bị đau lưng vào buổi sáng.": "pt-he-140-ex1",
    "Tôi thấy buồn khi bị đau lưng vào buổi tối.": "pt-he-140-ex2",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở nhà bạn tối nay.": "pt-ph-140-ex1",
    "Tôi sẽ thanh toán hóa đơn qua điện thoại ở thư viện tối nay.": "pt-ph-140-ex2",
    "Tôi tin là tìm ở bến xe này nhanh hơn nhiều.": "pt-cmp-140-ex1",
    "Tôi tin là gọi ở sân bay này nhanh hơn nhiều.": "pt-cmp-140-ex2",
    "Miễn là chị gọi trước, chị có thể dịch cho tôi vào buổi chiều.": "pt-cond-139-ex1",
    "Miễn là chị gọi trước, chị có thể chụp cho tôi vào buổi chiều.": "pt-cond-139-ex2",
    "Nhờ bạn gửi giúp tôi việc này vào buổi trưa được không?": "pt-adv-138-ex1",
    "Nhờ bạn đặt giúp tôi việc này vào buổi trưa được không?": "pt-adv-138-ex2",
    "Trước khi ăn vào cuối tuần, tôi luôn kiểm tra lại.": "pt-seq-137-ex1",
    "Trước khi uống vào cuối tuần, tôi luôn kiểm tra lại.": "pt-seq-137-ex2",
    "Bạn có muốn đi xe đạp ở đường ven hồ hôm nay không?": "pt-qu-145-ex1",
    "Bạn có muốn đi xe đạp ở bờ sông hôm nay không?": "pt-qu-145-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó yên tĩnh.": "pt-op-145-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó yên tĩnh.": "pt-op-145-ex2",
    "Lúc đó tôi thấy hào hứng vì hồ Hoàn Kiếm đẹp quá.": "pt-st-145-ex1",
    "Lúc đó tôi thấy hào hứng vì bảo tàng đẹp quá.": "pt-st-145-ex2",
    "Mình ăn bánh mì ở quán bánh mì bây giờ nhé?": "pt-so-145-ex1",
    "Mình ăn bánh mì ở xe bánh mì bây giờ nhé?": "pt-so-145-ex2",
    "Anh nhớ chuẩn bị slide trước khi tan làm nhé.": "pt-wo-145-ex1",
    "Chị nhớ chuẩn bị slide trước khi tan làm nhé.": "pt-wo-145-ex2",
    "Tuần trước tôi thấy vui ghê ở nhà bà.": "pt-em-145-ex1",
    "Tuần trước tôi thấy vui ghê ở thư viện.": "pt-em-145-ex2",
    "Tối thứ Sáu tôi hay mua rau ở chợ.": "pt-sh-145-ex1",
    "Tối thứ Sáu tôi hay mua rau ở chợ đầu mối.": "pt-sh-145-ex2",
    "Tôi thấy buồn khi bị đau răng vào buổi sáng.": "pt-he-141-ex1",
    "Tôi thấy buồn khi bị đau răng vào buổi tối.": "pt-he-141-ex2",
    "Tôi thường nhắn tin cho bạn ở thư viện vào buổi sáng.": "pt-ph-141-ex1",
    "Tôi thường nhắn tin cho bạn ở quán ăn vào buổi sáng.": "pt-ph-141-ex2",
    "Tôi tin là hỏi ở bến xe này chắc hơn nhiều.": "pt-cmp-141-ex1",
    "Tôi tin là đặt ở sân bay này chắc hơn nhiều.": "pt-cmp-141-ex2",
    "Miễn là chị gọi trước, chị có thể đọc cho tôi vào buổi tối.": "pt-cond-140-ex1",
    "Miễn là chị gọi trước, chị có thể nấu cho tôi vào buổi tối.": "pt-cond-140-ex2",
    "Nhờ bạn chọn giúp tôi việc này vào buổi chiều được không?": "pt-adv-139-ex1",
    "Nhờ bạn tìm giúp tôi việc này vào buổi chiều được không?": "pt-adv-139-ex2",
    "Trước khi mua vào ngày nghỉ, tôi luôn kiểm tra lại.": "pt-seq-138-ex1",
    "Trước khi xem vào ngày nghỉ, tôi luôn kiểm tra lại.": "pt-seq-138-ex2",
    "Bạn có muốn đi xe đạp ở đường ven hồ tối nay không?": "pt-qu-146-ex1",
    "Bạn có muốn đi xe đạp ở bờ sông tối nay không?": "pt-qu-146-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó rẻ.": "pt-op-146-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó rẻ.": "pt-op-146-ex2",
    "Lúc đó tôi thấy thoải mái vì hồ Hoàn Kiếm đẹp quá.": "pt-st-146-ex1",
    "Lúc đó tôi thấy thoải mái vì bảo tàng đẹp quá.": "pt-st-146-ex2",
    "Mình uống trà đá ở quán trà đá bây giờ nhé?": "pt-so-146-ex1",
    "Mình uống trà đá ở quán nước vỉa hè bây giờ nhé?": "pt-so-146-ex2",
    "Anh nhớ cập nhật tiến độ trước thứ Sáu nhé.": "pt-wo-146-ex1",
    "Chị nhớ cập nhật tiến độ trước thứ Sáu nhé.": "pt-wo-146-ex2",
    "Tuần trước tôi thấy buồn ghê ở nhà.": "pt-em-146-ex1",
    "Tuần trước tôi thấy buồn ghê ở trường.": "pt-em-146-ex2",
    "Tối thứ Sáu tôi hay mua đồ ăn ở siêu thị.": "pt-sh-146-ex1",
    "Tối thứ Sáu tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-146-ex2",
    "Tôi thấy buồn khi bị mất ngủ vào buổi sáng.": "pt-he-142-ex1",
    "Tôi thấy buồn khi bị mất ngủ vào buổi tối.": "pt-he-142-ex2",
    "Tôi thường nhắn tin cho bạn ở quán ăn vào buổi trưa.": "pt-ph-142-ex1",
    "Tôi thường nhắn tin cho bạn ở bến xe vào buổi trưa.": "pt-ph-142-ex2",
    "Tôi tin là gửi ở bến xe này mới hơn nhiều.": "pt-cmp-142-ex1",
    "Tôi tin là sửa ở sân bay này mới hơn nhiều.": "pt-cmp-142-ex2",
    "Miễn là chị gọi trước, chị có thể mang cho tôi vào cuối tuần.": "pt-cond-141-ex1",
    "Miễn là chị gọi trước, chị có thể sửa cho tôi vào cuối tuần.": "pt-cond-141-ex2",
    "Nhờ bạn gọi giúp tôi việc này vào buổi tối được không?": "pt-adv-140-ex1",
    "Nhờ bạn kiểm tra giúp tôi việc này vào buổi tối được không?": "pt-adv-140-ex2",
    "Trước khi đọc tối nay, tôi luôn kiểm tra lại.": "pt-seq-139-ex1",
    "Trước khi viết tối nay, tôi luôn kiểm tra lại.": "pt-seq-139-ex2",
    "Bạn có muốn đi xe đạp ở đường ven hồ sáng mai không?": "pt-qu-147-ex1",
    "Bạn có muốn đi xe đạp ở bờ sông sáng mai không?": "pt-qu-147-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó gần nhà.": "pt-op-147-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó gần nhà.": "pt-op-147-ex2",
    "Lúc đó tôi thấy tự tin vì hồ Hoàn Kiếm đẹp quá.": "pt-st-147-ex1",
    "Lúc đó tôi thấy tự tin vì bảo tàng đẹp quá.": "pt-st-147-ex2",
    "Mình uống sinh tố xoài ở quán sinh tố bây giờ nhé?": "pt-so-147-ex1",
    "Mình uống sinh tố xoài ở quán nước trái cây bây giờ nhé?": "pt-so-147-ex2",
    "Anh nhớ cập nhật tiến độ sáng mai nhé.": "pt-wo-147-ex1",
    "Chị nhớ cập nhật tiến độ sáng mai nhé.": "pt-wo-147-ex2",
    "Tuần trước tôi thấy mệt ghê ở công ty.": "pt-em-147-ex1",
    "Tuần trước tôi thấy mệt ghê ở quán cà phê.": "pt-em-147-ex2",
    "Tối thứ Sáu tôi hay mua sách ở hiệu sách.": "pt-sh-147-ex1",
    "Tối thứ Sáu tôi hay mua sách ở nhà sách cũ.": "pt-sh-147-ex2",
    "Tôi thấy buồn khi bị dị ứng vào buổi sáng.": "pt-he-143-ex1",
    "Tôi thấy buồn khi bị dị ứng vào buổi tối.": "pt-he-143-ex2",
    "Tôi thường nhắn tin cho bạn ở bến xe vào buổi chiều.": "pt-ph-143-ex1",
    "Tôi thường nhắn tin cho bạn ở rạp chiếu phim vào buổi chiều.": "pt-ph-143-ex2",
    "Tôi tin là thử ở bến xe này tốt hơn nhiều.": "pt-cmp-143-ex1",
    "Tôi tin là chọn ở sân bay này tốt hơn nhiều.": "pt-cmp-143-ex2",
    "Miễn là chị gọi trước, chị có thể gửi cho tôi vào ngày nghỉ.": "pt-cond-142-ex1",
    "Miễn là chị gọi trước, chị có thể đặt cho tôi vào ngày nghỉ.": "pt-cond-142-ex2",
    "Nhờ bạn chuẩn bị giúp tôi việc này vào cuối tuần được không?": "pt-adv-141-ex1",
    "Nhờ bạn dọn giúp tôi việc này vào cuối tuần được không?": "pt-adv-141-ex2",
    "Trước khi tìm chiều mai, tôi luôn kiểm tra lại.": "pt-seq-140-ex1",
    "Trước khi gọi chiều mai, tôi luôn kiểm tra lại.": "pt-seq-140-ex2",
    "Bạn có muốn đi xe đạp ở đường ven hồ cuối tuần không?": "pt-qu-148-ex1",
    "Bạn có muốn đi xe đạp ở bờ sông cuối tuần không?": "pt-qu-148-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó sạch sẽ.": "pt-op-148-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó sạch sẽ.": "pt-op-148-ex2",
    "Lúc đó tôi thấy bình tĩnh vì hồ Hoàn Kiếm đẹp quá.": "pt-st-148-ex1",
    "Lúc đó tôi thấy bình tĩnh vì bảo tàng đẹp quá.": "pt-st-148-ex2",
    "Mình ăn tối ở nhà hàng bây giờ nhé?": "pt-so-148-ex1",
    "Mình ăn tối ở quán ăn gia đình bây giờ nhé?": "pt-so-148-ex2",
    "Anh nhớ cập nhật tiến độ chiều nay nhé.": "pt-wo-148-ex1",
    "Chị nhớ cập nhật tiến độ chiều nay nhé.": "pt-wo-148-ex2",
    "Tuần trước tôi thấy lo ghê ở công viên.": "pt-em-148-ex1",
    "Tuần trước tôi thấy lo ghê ở nhà bạn.": "pt-em-148-ex2",
    "Tối thứ Sáu tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-148-ex1",
    "Tối thứ Sáu tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-148-ex2",
    "Tôi thấy buồn khi bị mệt mỏi vào buổi sáng.": "pt-he-144-ex1",
    "Tôi thấy buồn khi bị mệt mỏi vào buổi tối.": "pt-he-144-ex2",
    "Tôi thường nhắn tin cho bạn ở rạp chiếu phim vào buổi tối.": "pt-ph-144-ex1",
    "Tôi thường nhắn tin cho bạn ở nhà vào buổi tối.": "pt-ph-144-ex2",
    "Tôi tin là mang ở bến xe này gọn hơn nhiều.": "pt-cmp-144-ex1",
    "Tôi tin là gặp ở sân bay này gọn hơn nhiều.": "pt-cmp-144-ex2",
    "Miễn là chị gọi trước, chị có thể chọn cho tôi mỗi sáng.": "pt-cond-143-ex1",
    "Miễn là chị gọi trước, chị có thể tìm cho tôi mỗi sáng.": "pt-cond-143-ex2",
    "Nhờ bạn xách giúp tôi việc này vào ngày nghỉ được không?": "pt-adv-142-ex1",
    "Nhờ bạn ghi giúp tôi việc này vào ngày nghỉ được không?": "pt-adv-142-ex2",
    "Trước khi hỏi sáng chủ nhật, tôi luôn kiểm tra lại.": "pt-seq-141-ex1",
    "Trước khi đặt sáng chủ nhật, tôi luôn kiểm tra lại.": "pt-seq-141-ex2",
    "Bạn có muốn đổi tiền ở ngân hàng hôm nay không?": "pt-qu-149-ex1",
    "Bạn có muốn đổi tiền ở quầy đổi tiền ở sân bay hôm nay không?": "pt-qu-149-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó đông vui.": "pt-op-149-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó đông vui.": "pt-op-149-ex2",
    "Lúc đó tôi thấy nhẹ nhõm vì hồ Hoàn Kiếm đẹp quá.": "pt-st-149-ex1",
    "Lúc đó tôi thấy nhẹ nhõm vì bảo tàng đẹp quá.": "pt-st-149-ex2",
    "Mình xem phim mới ở rạp chiếu phim bây giờ nhé?": "pt-so-149-ex1",
    "Mình xem phim mới ở rạp phim trong trung tâm thương mại bây giờ nhé?": "pt-so-149-ex2",
    "Anh nhớ cập nhật tiến độ ngày mai nhé.": "pt-wo-149-ex1",
    "Chị nhớ cập nhật tiến độ ngày mai nhé.": "pt-wo-149-ex2",
    "Tuần trước tôi thấy hồi hộp ghê ở buổi tiệc.": "pt-em-149-ex1",
    "Tuần trước tôi thấy hồi hộp ghê ở cuộc họp.": "pt-em-149-ex2",
    "Tối thứ Sáu tôi hay mua giày ở tiệm giày.": "pt-sh-149-ex1",
    "Tối thứ Sáu tôi hay mua giày ở tiệm giày dép.": "pt-sh-149-ex2",
    "Tôi thấy căng thẳng khi bị đau đầu vào buổi sáng.": "pt-he-145-ex1",
    "Tôi thấy căng thẳng khi bị đau đầu vào buổi tối.": "pt-he-145-ex2",
    "Tôi thường nhắn tin cho bạn ở nhà vào cuối tuần.": "pt-ph-145-ex1",
    "Tôi thường nhắn tin cho bạn ở văn phòng vào cuối tuần.": "pt-ph-145-ex2",
    "Tôi thấy nhà ga này là nơi đẹp nhất trong khu vực.": "pt-cmp-145-ex1",
    "Tôi thấy bến xe này là nơi đẹp nhất trong khu vực.": "pt-cmp-145-ex2",
    "Miễn là chị gọi trước, chị có thể gọi cho tôi mỗi tối.": "pt-cond-144-ex1",
    "Miễn là chị gọi trước, chị có thể kiểm tra cho tôi mỗi tối.": "pt-cond-144-ex2",
    "Nhờ bạn dịch giúp tôi việc này mỗi sáng được không?": "pt-adv-143-ex1",
    "Nhờ bạn chụp giúp tôi việc này mỗi sáng được không?": "pt-adv-143-ex2",
    "Trước khi gửi cuối tuần này, tôi luôn kiểm tra lại.": "pt-seq-142-ex1",
    "Trước khi sửa cuối tuần này, tôi luôn kiểm tra lại.": "pt-seq-142-ex2",
    "Bạn có muốn đổi tiền ở ngân hàng tối nay không?": "pt-qu-150-ex1",
    "Bạn có muốn đổi tiền ở quầy đổi tiền ở sân bay tối nay không?": "pt-qu-150-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì nhân viên ở đó thân thiện.": "pt-op-150-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì nhân viên ở đó thân thiện.": "pt-op-150-ex2",
    "Lúc đó tôi thấy vui vì thư viện sạch quá.": "pt-st-150-ex1",
    "Lúc đó tôi thấy vui vì siêu thị sạch quá.": "pt-st-150-ex2",
    "Mình đi dạo ở bờ hồ bây giờ nhé?": "pt-so-150-ex1",
    "Mình đi dạo ở phố đi bộ bây giờ nhé?": "pt-so-150-ex2",
    "Anh nhớ cập nhật tiến độ trước khi tan làm nhé.": "pt-wo-150-ex1",
    "Chị nhớ cập nhật tiến độ trước khi tan làm nhé.": "pt-wo-150-ex2",
    "Tuần trước tôi thấy thoải mái ghê ở sân bay.": "pt-em-150-ex1",
    "Tuần trước tôi thấy thoải mái ghê ở bệnh viện.": "pt-em-150-ex2",
    "Tối thứ Sáu tôi hay mua thuốc ở nhà thuốc.": "pt-sh-150-ex1",
    "Tối thứ Sáu tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-150-ex2",
    "Tôi thấy căng thẳng khi bị sốt vào buổi sáng.": "pt-he-146-ex1",
    "Tôi thấy căng thẳng khi bị sốt vào buổi tối.": "pt-he-146-ex2",
    "Tôi thường nhắn tin cho bạn ở văn phòng vào ngày nghỉ.": "pt-ph-146-ex1",
    "Tôi thường nhắn tin cho bạn ở quán cà phê vào ngày nghỉ.": "pt-ph-146-ex2",
    "Tôi thấy sân bay này là nơi đông nhất trong khu vực.": "pt-cmp-146-ex1",
    "Tôi thấy bưu điện này là nơi đông nhất trong khu vực.": "pt-cmp-146-ex2",
    "Miễn là chị gọi trước, chị có thể chuẩn bị cho tôi trước khi ngủ.": "pt-cond-145-ex1",
    "Miễn là chị gọi trước, chị có thể dọn cho tôi trước khi ngủ.": "pt-cond-145-ex2",
    "Nhờ bạn đọc giúp tôi việc này mỗi tối được không?": "pt-adv-144-ex1",
    "Nhờ bạn nấu giúp tôi việc này mỗi tối được không?": "pt-adv-144-ex2",
    "Trước khi thử chiều thứ Sáu, tôi luôn kiểm tra lại.": "pt-seq-143-ex1",
    "Trước khi chọn chiều thứ Sáu, tôi luôn kiểm tra lại.": "pt-seq-143-ex2",
    "Bạn có muốn đổi tiền ở ngân hàng sáng mai không?": "pt-qu-151-ex1",
    "Bạn có muốn đổi tiền ở quầy đổi tiền ở sân bay sáng mai không?": "pt-qu-151-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó có nhiều món ngon.": "pt-op-151-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó có nhiều món ngon.": "pt-op-151-ex2",
    "Lúc đó tôi thấy thoải mái vì thư viện sạch quá.": "pt-st-151-ex1",
    "Lúc đó tôi thấy thoải mái vì siêu thị sạch quá.": "pt-st-151-ex2",
    "Mình ngắm cảnh ở hồ Hoàn Kiếm bây giờ nhé?": "pt-so-151-ex1",
    "Mình ngắm cảnh ở cầu Long Biên bây giờ nhé?": "pt-so-151-ex2",
    "Anh nhớ trả lời email trước thứ Sáu nhé.": "pt-wo-151-ex1",
    "Chị nhớ trả lời email trước thứ Sáu nhé.": "pt-wo-151-ex2",
    "Tuần trước tôi thấy ngại ghê ở đám cưới.": "pt-em-151-ex1",
    "Tuần trước tôi thấy ngại ghê ở lớp học.": "pt-em-151-ex2",
    "Tối thứ Sáu tôi hay uống cà phê ở quán cà phê.": "pt-sh-151-ex1",
    "Tối thứ Sáu tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-151-ex2",
    "Tôi thấy căng thẳng khi bị ho vào buổi sáng.": "pt-he-147-ex1",
    "Tôi thấy căng thẳng khi bị ho vào buổi tối.": "pt-he-147-ex2",
    "Tôi thường nhắn tin cho bạn ở quán cà phê mỗi tối.": "pt-ph-147-ex1",
    "Tôi thường nhắn tin cho bạn ở trường mỗi tối.": "pt-ph-147-ex2",
    "Tôi thấy ngân hàng này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-147-ex1",
    "Tôi thấy nhà thuốc này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-147-ex2",
    "Miễn là chị gọi trước, chị có thể xách cho tôi sau bữa ăn.": "pt-cond-146-ex1",
    "Miễn là chị gọi trước, chị có thể ghi cho tôi sau bữa ăn.": "pt-cond-146-ex2",
    "Nhờ bạn mang giúp tôi việc này trước khi ngủ được không?": "pt-adv-145-ex1",
    "Nhờ bạn sửa giúp tôi việc này trước khi ngủ được không?": "pt-adv-145-ex2",
    "Trước khi mang tối thứ Bảy, tôi luôn kiểm tra lại.": "pt-seq-144-ex1",
    "Trước khi dọn tối thứ Bảy, tôi luôn kiểm tra lại.": "pt-seq-144-ex2",
    "Bạn có muốn đổi tiền ở ngân hàng cuối tuần không?": "pt-qu-152-ex1",
    "Bạn có muốn đổi tiền ở quầy đổi tiền ở sân bay cuối tuần không?": "pt-qu-152-ex2",
    "Tôi thích uống sinh tố xoài ở quán sinh tố vì ở đó mở muộn.": "pt-op-152-ex1",
    "Tôi thích uống sinh tố xoài ở quán nước trái cây vì ở đó mở muộn.": "pt-op-152-ex2",
    "Lúc đó tôi thấy nhẹ nhõm vì thư viện sạch quá.": "pt-st-152-ex1",
    "Lúc đó tôi thấy nhẹ nhõm vì siêu thị sạch quá.": "pt-st-152-ex2",
    "Mình chụp ảnh ở phố đi bộ bây giờ nhé?": "pt-so-152-ex1",
    "Mình chụp ảnh ở phố cổ bây giờ nhé?": "pt-so-152-ex2",
    "Anh nhớ trả lời email sáng mai nhé.": "pt-wo-152-ex1",
    "Chị nhớ trả lời email sáng mai nhé.": "pt-wo-152-ex2",
    "Tuần trước tôi thấy tự tin ghê ở nhà bà.": "pt-em-152-ex1",
    "Tuần trước tôi thấy tự tin ghê ở thư viện.": "pt-em-152-ex2",
    "Tối thứ Sáu tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-152-ex1",
    "Tối thứ Sáu tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-152-ex2",
    "Tôi thấy căng thẳng khi bị đau họng vào buổi sáng.": "pt-he-148-ex1",
    "Tôi thấy căng thẳng khi bị đau họng vào buổi tối.": "pt-he-148-ex2",
    "Tôi thường nhắn tin cho bạn ở trường vào sáng chủ nhật.": "pt-ph-148-ex1",
    "Tôi thường nhắn tin cho bạn ở công viên vào sáng chủ nhật.": "pt-ph-148-ex2",
    "Tôi thấy siêu thị này là nơi sạch nhất trong khu vực.": "pt-cmp-148-ex1",
    "Tôi thấy công viên này là nơi sạch nhất trong khu vực.": "pt-cmp-148-ex2",
    "Miễn là chị gọi trước, chị có thể dịch cho tôi sau giờ làm.": "pt-cond-147-ex1",
    "Miễn là chị gọi trước, chị có thể chụp cho tôi sau giờ làm.": "pt-cond-147-ex2",
    "Nhờ bạn gửi giúp tôi việc này sau bữa ăn được không?": "pt-adv-146-ex1",
    "Nhờ bạn đặt giúp tôi việc này sau bữa ăn được không?": "pt-adv-146-ex2",
    "Trước khi ăn vào buổi sáng, tôi luôn hít thở sâu.": "pt-seq-145-ex1",
    "Trước khi uống vào buổi sáng, tôi luôn hít thở sâu.": "pt-seq-145-ex2",
    "Bạn có muốn gửi bưu kiện ở bưu điện hôm nay không?": "pt-qu-153-ex1",
    "Bạn có muốn gửi bưu kiện ở bưu điện trung tâm hôm nay không?": "pt-qu-153-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó yên tĩnh.": "pt-op-153-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó yên tĩnh.": "pt-op-153-ex2",
    "Lúc đó tôi thấy bình tĩnh vì thư viện sạch quá.": "pt-st-153-ex1",
    "Lúc đó tôi thấy bình tĩnh vì siêu thị sạch quá.": "pt-st-153-ex2",
    "Mình xem triển lãm ở bảo tàng bây giờ nhé?": "pt-so-153-ex1",
    "Mình xem triển lãm ở phòng tranh bây giờ nhé?": "pt-so-153-ex2",
    "Anh nhớ trả lời email chiều nay nhé.": "pt-wo-153-ex1",
    "Chị nhớ trả lời email chiều nay nhé.": "pt-wo-153-ex2",
    "Tuần trước tôi thấy bình tĩnh ghê ở nhà.": "pt-em-153-ex1",
    "Tuần trước tôi thấy bình tĩnh ghê ở trường.": "pt-em-153-ex2",
    "Tối thứ Sáu tôi hay mua hoa ở chợ hoa.": "pt-sh-153-ex1",
    "Tối thứ Sáu tôi hay mua hoa ở tiệm hoa.": "pt-sh-153-ex2",
    "Tôi thấy căng thẳng khi bị đau bụng vào buổi sáng.": "pt-he-149-ex1",
    "Tôi thấy căng thẳng khi bị đau bụng vào buổi tối.": "pt-he-149-ex2",
    "Tôi thường gọi cho mẹ ở công viên vào buổi sáng.": "pt-ph-149-ex1",
    "Tôi thường gọi cho mẹ ở sân bay vào buổi sáng.": "pt-ph-149-ex2",
    "Tôi thấy bảo tàng này là nơi nổi tiếng nhất trong khu vực.": "pt-cmp-149-ex1",
    "Tôi thấy chợ Bến Thành này là nơi nổi tiếng nhất trong khu vực.": "pt-cmp-149-ex2",
    "Miễn là chị gọi trước, chị có thể đọc cho tôi lúc rảnh rỗi.": "pt-cond-148-ex1",
    "Miễn là chị gọi trước, chị có thể nấu cho tôi lúc rảnh rỗi.": "pt-cond-148-ex2",
    "Nhờ bạn chọn giúp tôi việc này sau giờ làm được không?": "pt-adv-147-ex1",
    "Nhờ bạn tìm giúp tôi việc này sau giờ làm được không?": "pt-adv-147-ex2",
    "Trước khi mua vào buổi trưa, tôi luôn hít thở sâu.": "pt-seq-146-ex1",
    "Trước khi xem vào buổi trưa, tôi luôn hít thở sâu.": "pt-seq-146-ex2",
    "Bạn có muốn gửi bưu kiện ở bưu điện tối nay không?": "pt-qu-154-ex1",
    "Bạn có muốn gửi bưu kiện ở bưu điện trung tâm tối nay không?": "pt-qu-154-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó rẻ.": "pt-op-154-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó rẻ.": "pt-op-154-ex2",
    "Lúc đó tôi thấy tự tin vì thư viện sạch quá.": "pt-st-154-ex1",
    "Lúc đó tôi thấy tự tin vì siêu thị sạch quá.": "pt-st-154-ex2",
    "Mình mua sắm ở trung tâm thương mại bây giờ nhé?": "pt-so-154-ex1",
    "Mình mua sắm ở siêu thị bây giờ nhé?": "pt-so-154-ex2",
    "Anh nhớ trả lời email ngày mai nhé.": "pt-wo-154-ex1",
    "Chị nhớ trả lời email ngày mai nhé.": "pt-wo-154-ex2",
    "Tuần trước tôi thấy căng thẳng ghê ở công ty.": "pt-em-154-ex1",
    "Tuần trước tôi thấy căng thẳng ghê ở quán cà phê.": "pt-em-154-ex2",
    "Tối thứ Sáu tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-154-ex1",
    "Tối thứ Sáu tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-154-ex2",
    "Tôi thấy căng thẳng khi bị chóng mặt vào buổi sáng.": "pt-he-150-ex1",
    "Tôi thấy căng thẳng khi bị chóng mặt vào buổi tối.": "pt-he-150-ex2",
    "Tôi thường gọi cho mẹ ở sân bay vào buổi trưa.": "pt-ph-150-ex1",
    "Tôi thường gọi cho mẹ ở khách sạn vào buổi trưa.": "pt-ph-150-ex2",
    "Tôi thấy hồ Hoàn Kiếm này là nơi tiện nhất trong khu vực.": "pt-cmp-150-ex1",
    "Tôi thấy bệnh viện này là nơi tiện nhất trong khu vực.": "pt-cmp-150-ex2",
    "Miễn là em gọi trước, em có thể mang cho tôi vào buổi sáng.": "pt-cond-149-ex1",
    "Miễn là em gọi trước, em có thể sửa cho tôi vào buổi sáng.": "pt-cond-149-ex2",
    "Nhờ bạn gọi giúp tôi việc này lúc rảnh rỗi được không?": "pt-adv-148-ex1",
    "Nhờ bạn kiểm tra giúp tôi việc này lúc rảnh rỗi được không?": "pt-adv-148-ex2",
    "Trước khi đọc vào buổi chiều, tôi luôn hít thở sâu.": "pt-seq-147-ex1",
    "Trước khi viết vào buổi chiều, tôi luôn hít thở sâu.": "pt-seq-147-ex2",
    "Bạn có muốn gửi bưu kiện ở bưu điện sáng mai không?": "pt-qu-155-ex1",
    "Bạn có muốn gửi bưu kiện ở bưu điện trung tâm sáng mai không?": "pt-qu-155-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó gần nhà.": "pt-op-155-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó gần nhà.": "pt-op-155-ex2",
    "Lúc đó tôi thấy mệt vì chợ nóng quá.": "pt-st-155-ex1",
    "Lúc đó tôi thấy mệt vì bến xe nóng quá.": "pt-st-155-ex2",
    "Mình mua hoa ở chợ hoa bây giờ nhé?": "pt-so-155-ex1",
    "Mình mua hoa ở tiệm hoa bây giờ nhé?": "pt-so-155-ex2",
    "Anh nhớ trả lời email trước khi tan làm nhé.": "pt-wo-155-ex1",
    "Chị nhớ trả lời email trước khi tan làm nhé.": "pt-wo-155-ex2",
    "Tuần trước tôi thấy hào hứng ghê ở công viên.": "pt-em-155-ex1",
    "Tuần trước tôi thấy hào hứng ghê ở nhà bạn.": "pt-em-155-ex2",
    "Tối thứ Sáu tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-155-ex1",
    "Tối thứ Sáu tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-155-ex2",
    "Tôi thấy căng thẳng khi bị cảm cúm vào buổi sáng.": "pt-he-151-ex1",
    "Tôi thấy căng thẳng khi bị cảm cúm vào buổi tối.": "pt-he-151-ex2",
    "Tôi thường gọi cho mẹ ở khách sạn vào buổi chiều.": "pt-ph-151-ex1",
    "Tôi thường gọi cho mẹ ở nhà bạn vào buổi chiều.": "pt-ph-151-ex2",
    "Tôi thấy trường đại học này là nơi mát nhất trong khu vực.": "pt-cmp-151-ex1",
    "Tôi thấy khách sạn này là nơi mát nhất trong khu vực.": "pt-cmp-151-ex2",
    "Miễn là em gọi trước, em có thể gửi cho tôi vào buổi trưa.": "pt-cond-150-ex1",
    "Miễn là em gọi trước, em có thể đặt cho tôi vào buổi trưa.": "pt-cond-150-ex2",
    "Nhờ anh chuẩn bị giúp tôi việc này vào buổi sáng được không?": "pt-adv-149-ex1",
    "Nhờ anh dọn giúp tôi việc này vào buổi sáng được không?": "pt-adv-149-ex2",
    "Trước khi tìm vào buổi tối, tôi luôn hít thở sâu.": "pt-seq-148-ex1",
    "Trước khi gọi vào buổi tối, tôi luôn hít thở sâu.": "pt-seq-148-ex2",
    "Bạn có muốn gửi bưu kiện ở bưu điện cuối tuần không?": "pt-qu-156-ex1",
    "Bạn có muốn gửi bưu kiện ở bưu điện trung tâm cuối tuần không?": "pt-qu-156-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó sạch sẽ.": "pt-op-156-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó sạch sẽ.": "pt-op-156-ex2",
    "Lúc đó tôi thấy căng thẳng vì chợ nóng quá.": "pt-st-156-ex1",
    "Lúc đó tôi thấy căng thẳng vì bến xe nóng quá.": "pt-st-156-ex2",
    "Mình tập thể dục ở công viên bây giờ nhé?": "pt-so-156-ex1",
    "Mình tập thể dục ở phòng tập gym bây giờ nhé?": "pt-so-156-ex2",
    "Anh nhớ chuyển khoản trước thứ Sáu nhé.": "pt-wo-156-ex1",
    "Chị nhớ chuyển khoản trước thứ Sáu nhé.": "pt-wo-156-ex2",
    "Tuần trước tôi thấy nhẹ nhõm ghê ở buổi tiệc.": "pt-em-156-ex1",
    "Tuần trước tôi thấy nhẹ nhõm ghê ở cuộc họp.": "pt-em-156-ex2",
    "Tối thứ Sáu tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-156-ex1",
    "Tối thứ Sáu tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-156-ex2",
    "Tôi thấy căng thẳng khi bị đau lưng vào buổi sáng.": "pt-he-152-ex1",
    "Tôi thấy căng thẳng khi bị đau lưng vào buổi tối.": "pt-he-152-ex2",
    "Tôi thường gọi cho mẹ ở nhà bạn vào buổi tối.": "pt-ph-152-ex1",
    "Tôi thường gọi cho mẹ ở thư viện vào buổi tối.": "pt-ph-152-ex2",
    "Tôi thấy nhà ga này là nơi lớn nhất trong khu vực.": "pt-cmp-152-ex1",
    "Tôi thấy bến xe này là nơi lớn nhất trong khu vực.": "pt-cmp-152-ex2",
    "Miễn là em gọi trước, em có thể chọn cho tôi vào buổi chiều.": "pt-cond-151-ex1",
    "Miễn là em gọi trước, em có thể tìm cho tôi vào buổi chiều.": "pt-cond-151-ex2",
    "Nhờ anh xách giúp tôi việc này vào buổi trưa được không?": "pt-adv-150-ex1",
    "Nhờ anh ghi giúp tôi việc này vào buổi trưa được không?": "pt-adv-150-ex2",
    "Trước khi hỏi vào cuối tuần, tôi luôn hít thở sâu.": "pt-seq-149-ex1",
    "Trước khi đặt vào cuối tuần, tôi luôn hít thở sâu.": "pt-seq-149-ex2",
    "Bạn có muốn mua vé tàu ở nhà ga hôm nay không?": "pt-qu-157-ex1",
    "Bạn có muốn mua vé tàu ở quầy vé ở ga hôm nay không?": "pt-qu-157-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó đông vui.": "pt-op-157-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó đông vui.": "pt-op-157-ex2",
    "Lúc đó tôi thấy buồn vì chợ nóng quá.": "pt-st-157-ex1",
    "Lúc đó tôi thấy buồn vì bến xe nóng quá.": "pt-st-157-ex2",
    "Mình đọc sách ở thư viện bây giờ nhé?": "pt-so-157-ex1",
    "Mình đọc sách ở quán cà phê sách bây giờ nhé?": "pt-so-157-ex2",
    "Anh nhớ chuyển khoản sáng mai nhé.": "pt-wo-157-ex1",
    "Chị nhớ chuyển khoản sáng mai nhé.": "pt-wo-157-ex2",
    "Năm ngoái tôi thấy vui ghê ở sân bay.": "pt-em-157-ex1",
    "Năm ngoái tôi thấy vui ghê ở bệnh viện.": "pt-em-157-ex2",
    "Vào ngày nghỉ tôi hay mua rau ở chợ.": "pt-sh-157-ex1",
    "Vào ngày nghỉ tôi hay mua rau ở chợ đầu mối.": "pt-sh-157-ex2",
    "Tôi thấy căng thẳng khi bị đau răng vào buổi sáng.": "pt-he-153-ex1",
    "Tôi thấy căng thẳng khi bị đau răng vào buổi tối.": "pt-he-153-ex2",
    "Tôi thường gọi cho mẹ ở thư viện vào cuối tuần.": "pt-ph-153-ex1",
    "Tôi thường gọi cho mẹ ở quán ăn vào cuối tuần.": "pt-ph-153-ex2",
    "Tôi thấy sân bay này là nơi mới nhất trong khu vực.": "pt-cmp-153-ex1",
    "Tôi thấy bưu điện này là nơi mới nhất trong khu vực.": "pt-cmp-153-ex2",
    "Miễn là em gọi trước, em có thể gọi cho tôi vào buổi tối.": "pt-cond-152-ex1",
    "Miễn là em gọi trước, em có thể kiểm tra cho tôi vào buổi tối.": "pt-cond-152-ex2",
    "Nhờ anh dịch giúp tôi việc này vào buổi chiều được không?": "pt-adv-151-ex1",
    "Nhờ anh chụp giúp tôi việc này vào buổi chiều được không?": "pt-adv-151-ex2",
    "Trước khi gửi vào ngày nghỉ, tôi luôn hít thở sâu.": "pt-seq-150-ex1",
    "Trước khi sửa vào ngày nghỉ, tôi luôn hít thở sâu.": "pt-seq-150-ex2",
    "Bạn có muốn mua vé tàu ở nhà ga tối nay không?": "pt-qu-158-ex1",
    "Bạn có muốn mua vé tàu ở quầy vé ở ga tối nay không?": "pt-qu-158-ex2",
    "Tôi thích ăn tối ở nhà hàng vì nhân viên ở đó thân thiện.": "pt-op-158-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì nhân viên ở đó thân thiện.": "pt-op-158-ex2",
    "Lúc đó tôi thấy lo vì chợ nóng quá.": "pt-st-158-ex1",
    "Lúc đó tôi thấy lo vì bến xe nóng quá.": "pt-st-158-ex2",
    "Mình mua quà ở chợ Bến Thành bây giờ nhé?": "pt-so-158-ex1",
    "Mình mua quà ở chợ đêm bây giờ nhé?": "pt-so-158-ex2",
    "Anh nhớ chuyển khoản chiều nay nhé.": "pt-wo-158-ex1",
    "Chị nhớ chuyển khoản chiều nay nhé.": "pt-wo-158-ex2",
    "Năm ngoái tôi thấy buồn ghê ở đám cưới.": "pt-em-158-ex1",
    "Năm ngoái tôi thấy buồn ghê ở lớp học.": "pt-em-158-ex2",
    "Vào ngày nghỉ tôi hay mua đồ ăn ở siêu thị.": "pt-sh-158-ex1",
    "Vào ngày nghỉ tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-158-ex2",
    "Tôi thấy căng thẳng khi bị mất ngủ vào buổi sáng.": "pt-he-154-ex1",
    "Tôi thấy căng thẳng khi bị mất ngủ vào buổi tối.": "pt-he-154-ex2",
    "Tôi thường gọi cho mẹ ở quán ăn vào ngày nghỉ.": "pt-ph-154-ex1",
    "Tôi thường gọi cho mẹ ở bến xe vào ngày nghỉ.": "pt-ph-154-ex2",
    "Tôi thấy ngân hàng này là nơi rộng nhất trong khu vực.": "pt-cmp-154-ex1",
    "Tôi thấy nhà thuốc này là nơi rộng nhất trong khu vực.": "pt-cmp-154-ex2",
    "Miễn là em gọi trước, em có thể chuẩn bị cho tôi vào cuối tuần.": "pt-cond-153-ex1",
    "Miễn là em gọi trước, em có thể dọn cho tôi vào cuối tuần.": "pt-cond-153-ex2",
    "Nhờ anh đọc giúp tôi việc này vào buổi tối được không?": "pt-adv-152-ex1",
    "Nhờ anh nấu giúp tôi việc này vào buổi tối được không?": "pt-adv-152-ex2",
    "Trước khi thử tối nay, tôi luôn hít thở sâu.": "pt-seq-151-ex1",
    "Trước khi chọn tối nay, tôi luôn hít thở sâu.": "pt-seq-151-ex2",
    "Bạn có muốn mua vé tàu ở nhà ga sáng mai không?": "pt-qu-159-ex1",
    "Bạn có muốn mua vé tàu ở quầy vé ở ga sáng mai không?": "pt-qu-159-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó có nhiều món ngon.": "pt-op-159-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó có nhiều món ngon.": "pt-op-159-ex2",
    "Lúc đó tôi thấy ngại vì chợ nóng quá.": "pt-st-159-ex1",
    "Lúc đó tôi thấy ngại vì bến xe nóng quá.": "pt-st-159-ex2",
    "Mình đi bơi ở hồ bơi bây giờ nhé?": "pt-so-159-ex1",
    "Mình đi bơi ở bể bơi công cộng bây giờ nhé?": "pt-so-159-ex2",
    "Anh nhớ chuyển khoản ngày mai nhé.": "pt-wo-159-ex1",
    "Chị nhớ chuyển khoản ngày mai nhé.": "pt-wo-159-ex2",
    "Năm ngoái tôi thấy mệt ghê ở nhà bà.": "pt-em-159-ex1",
    "Năm ngoái tôi thấy mệt ghê ở thư viện.": "pt-em-159-ex2",
    "Vào ngày nghỉ tôi hay mua sách ở hiệu sách.": "pt-sh-159-ex1",
    "Vào ngày nghỉ tôi hay mua sách ở nhà sách cũ.": "pt-sh-159-ex2",
    "Tôi thấy căng thẳng khi bị dị ứng vào buổi sáng.": "pt-he-155-ex1",
    "Tôi thấy căng thẳng khi bị dị ứng vào buổi tối.": "pt-he-155-ex2",
    "Tôi thường gọi cho mẹ ở bến xe mỗi tối.": "pt-ph-155-ex1",
    "Tôi thường gọi cho mẹ ở rạp chiếu phim mỗi tối.": "pt-ph-155-ex2",
    "Tôi thấy siêu thị này là nơi gần nhất trong khu vực.": "pt-cmp-155-ex1",
    "Tôi thấy công viên này là nơi gần nhất trong khu vực.": "pt-cmp-155-ex2",
    "Miễn là em gọi trước, em có thể xách cho tôi vào ngày nghỉ.": "pt-cond-154-ex1",
    "Miễn là em gọi trước, em có thể ghi cho tôi vào ngày nghỉ.": "pt-cond-154-ex2",
    "Nhờ anh mang giúp tôi việc này vào cuối tuần được không?": "pt-adv-153-ex1",
    "Nhờ anh sửa giúp tôi việc này vào cuối tuần được không?": "pt-adv-153-ex2",
    "Trước khi mang chiều mai, tôi luôn hít thở sâu.": "pt-seq-152-ex1",
    "Trước khi dọn chiều mai, tôi luôn hít thở sâu.": "pt-seq-152-ex2",
    "Bạn có muốn mua vé tàu ở nhà ga cuối tuần không?": "pt-qu-160-ex1",
    "Bạn có muốn mua vé tàu ở quầy vé ở ga cuối tuần không?": "pt-qu-160-ex2",
    "Tôi thích ăn tối ở nhà hàng vì ở đó mở muộn.": "pt-op-160-ex1",
    "Tôi thích ăn tối ở quán ăn gia đình vì ở đó mở muộn.": "pt-op-160-ex2",
    "Lúc đó tôi thấy mệt vì rạp chiếu phim lạnh quá.": "pt-st-160-ex1",
    "Lúc đó tôi thấy mệt vì siêu thị lạnh quá.": "pt-st-160-ex2",
    "Mình xem kịch ở nhà hát bây giờ nhé?": "pt-so-160-ex1",
    "Mình xem kịch ở sân khấu kịch bây giờ nhé?": "pt-so-160-ex2",
    "Anh nhớ chuyển khoản trước khi tan làm nhé.": "pt-wo-160-ex1",
    "Chị nhớ chuyển khoản trước khi tan làm nhé.": "pt-wo-160-ex2",
    "Năm ngoái tôi thấy lo ghê ở nhà.": "pt-em-160-ex1",
    "Năm ngoái tôi thấy lo ghê ở trường.": "pt-em-160-ex2",
    "Vào ngày nghỉ tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-160-ex1",
    "Vào ngày nghỉ tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-160-ex2",
    "Tôi thấy căng thẳng khi bị mệt mỏi vào buổi sáng.": "pt-he-156-ex1",
    "Tôi thấy căng thẳng khi bị mệt mỏi vào buổi tối.": "pt-he-156-ex2",
    "Tôi thường gọi cho mẹ ở rạp chiếu phim vào sáng chủ nhật.": "pt-ph-156-ex1",
    "Tôi thường gọi cho mẹ ở nhà vào sáng chủ nhật.": "pt-ph-156-ex2",
    "Tôi thấy bảo tàng này là nơi thú vị nhất trong khu vực.": "pt-cmp-156-ex1",
    "Tôi thấy chợ Bến Thành này là nơi thú vị nhất trong khu vực.": "pt-cmp-156-ex2",
    "Miễn là em gọi trước, em có thể dịch cho tôi mỗi sáng.": "pt-cond-155-ex1",
    "Miễn là em gọi trước, em có thể chụp cho tôi mỗi sáng.": "pt-cond-155-ex2",
    "Nhờ anh gửi giúp tôi việc này vào ngày nghỉ được không?": "pt-adv-154-ex1",
    "Nhờ anh đặt giúp tôi việc này vào ngày nghỉ được không?": "pt-adv-154-ex2",
    "Trước khi ăn sáng chủ nhật, tôi luôn hít thở sâu.": "pt-seq-153-ex1",
    "Trước khi uống sáng chủ nhật, tôi luôn hít thở sâu.": "pt-seq-153-ex2",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc hôm nay không?": "pt-qu-161-ex1",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc nam hôm nay không?": "pt-qu-161-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó yên tĩnh.": "pt-op-161-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó yên tĩnh.": "pt-op-161-ex2",
    "Lúc đó tôi thấy buồn vì rạp chiếu phim lạnh quá.": "pt-st-161-ex1",
    "Lúc đó tôi thấy buồn vì siêu thị lạnh quá.": "pt-st-161-ex2",
    "Mình ăn một tô phở ở quán phở lát nữa nhé?": "pt-so-161-ex1",
    "Mình ăn một tô phở ở quán phở bò lát nữa nhé?": "pt-so-161-ex2",
    "Anh nhớ in tài liệu trước thứ Sáu nhé.": "pt-wo-161-ex1",
    "Chị nhớ in tài liệu trước thứ Sáu nhé.": "pt-wo-161-ex2",
    "Năm ngoái tôi thấy hồi hộp ghê ở công ty.": "pt-em-161-ex1",
    "Năm ngoái tôi thấy hồi hộp ghê ở quán cà phê.": "pt-em-161-ex2",
    "Vào ngày nghỉ tôi hay mua giày ở tiệm giày.": "pt-sh-161-ex1",
    "Vào ngày nghỉ tôi hay mua giày ở tiệm giày dép.": "pt-sh-161-ex2",
    "Tôi thấy hồi hộp khi bị đau đầu vào buổi sáng.": "pt-he-157-ex1",
    "Tôi thấy hồi hộp khi bị đau đầu vào buổi tối.": "pt-he-157-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở nhà vào buổi sáng.": "pt-ph-157-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở văn phòng vào buổi sáng.": "pt-ph-157-ex2",
    "Tôi nghĩ hồ Hoàn Kiếm này là nơi đẹp nhất trong khu vực.": "pt-cmp-157-ex1",
    "Tôi nghĩ bệnh viện này là nơi đẹp nhất trong khu vực.": "pt-cmp-157-ex2",
    "Miễn là em gọi trước, em có thể đọc cho tôi mỗi tối.": "pt-cond-156-ex1",
    "Miễn là em gọi trước, em có thể nấu cho tôi mỗi tối.": "pt-cond-156-ex2",
    "Nhờ anh chọn giúp tôi việc này mỗi sáng được không?": "pt-adv-155-ex1",
    "Nhờ anh tìm giúp tôi việc này mỗi sáng được không?": "pt-adv-155-ex2",
    "Trước khi mua cuối tuần này, tôi luôn hít thở sâu.": "pt-seq-154-ex1",
    "Trước khi xem cuối tuần này, tôi luôn hít thở sâu.": "pt-seq-154-ex2",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc tối nay không?": "pt-qu-162-ex1",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc nam tối nay không?": "pt-qu-162-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó rẻ.": "pt-op-162-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó rẻ.": "pt-op-162-ex2",
    "Lúc đó tôi thấy lo vì rạp chiếu phim lạnh quá.": "pt-st-162-ex1",
    "Lúc đó tôi thấy lo vì siêu thị lạnh quá.": "pt-st-162-ex2",
    "Mình uống một ly cà phê ở quán cà phê lát nữa nhé?": "pt-so-162-ex1",
    "Mình uống một ly cà phê ở quán cà phê sân vườn lát nữa nhé?": "pt-so-162-ex2",
    "Anh nhớ in tài liệu sáng mai nhé.": "pt-wo-162-ex1",
    "Chị nhớ in tài liệu sáng mai nhé.": "pt-wo-162-ex2",
    "Năm ngoái tôi thấy thoải mái ghê ở công viên.": "pt-em-162-ex1",
    "Năm ngoái tôi thấy thoải mái ghê ở nhà bạn.": "pt-em-162-ex2",
    "Vào ngày nghỉ tôi hay mua thuốc ở nhà thuốc.": "pt-sh-162-ex1",
    "Vào ngày nghỉ tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-162-ex2",
    "Tôi thấy hồi hộp khi bị sốt vào buổi sáng.": "pt-he-158-ex1",
    "Tôi thấy hồi hộp khi bị sốt vào buổi tối.": "pt-he-158-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở văn phòng vào buổi trưa.": "pt-ph-158-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở quán cà phê vào buổi trưa.": "pt-ph-158-ex2",
    "Tôi nghĩ trường đại học này là nơi đông nhất trong khu vực.": "pt-cmp-158-ex1",
    "Tôi nghĩ khách sạn này là nơi đông nhất trong khu vực.": "pt-cmp-158-ex2",
    "Miễn là em gọi trước, em có thể mang cho tôi trước khi ngủ.": "pt-cond-157-ex1",
    "Miễn là em gọi trước, em có thể sửa cho tôi trước khi ngủ.": "pt-cond-157-ex2",
    "Nhờ anh gọi giúp tôi việc này mỗi tối được không?": "pt-adv-156-ex1",
    "Nhờ anh kiểm tra giúp tôi việc này mỗi tối được không?": "pt-adv-156-ex2",
    "Trước khi đọc chiều thứ Sáu, tôi luôn hít thở sâu.": "pt-seq-155-ex1",
    "Trước khi viết chiều thứ Sáu, tôi luôn hít thở sâu.": "pt-seq-155-ex2",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc sáng mai không?": "pt-qu-163-ex1",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc nam sáng mai không?": "pt-qu-163-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó gần nhà.": "pt-op-163-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó gần nhà.": "pt-op-163-ex2",
    "Lúc đó tôi thấy ngại vì rạp chiếu phim lạnh quá.": "pt-st-163-ex1",
    "Lúc đó tôi thấy ngại vì siêu thị lạnh quá.": "pt-st-163-ex2",
    "Mình ăn bún chả ở quán bún chả lát nữa nhé?": "pt-so-163-ex1",
    "Mình ăn bún chả ở quán bún chả Hà Nội lát nữa nhé?": "pt-so-163-ex2",
    "Anh nhớ in tài liệu chiều nay nhé.": "pt-wo-163-ex1",
    "Chị nhớ in tài liệu chiều nay nhé.": "pt-wo-163-ex2",
    "Năm ngoái tôi thấy ngại ghê ở buổi tiệc.": "pt-em-163-ex1",
    "Năm ngoái tôi thấy ngại ghê ở cuộc họp.": "pt-em-163-ex2",
    "Vào ngày nghỉ tôi hay uống cà phê ở quán cà phê.": "pt-sh-163-ex1",
    "Vào ngày nghỉ tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-163-ex2",
    "Tôi thấy hồi hộp khi bị ho vào buổi sáng.": "pt-he-159-ex1",
    "Tôi thấy hồi hộp khi bị ho vào buổi tối.": "pt-he-159-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở quán cà phê vào buổi chiều.": "pt-ph-159-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở trường vào buổi chiều.": "pt-ph-159-ex2",
    "Tôi nghĩ nhà ga này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-159-ex1",
    "Tôi nghĩ bến xe này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-159-ex2",
    "Miễn là em gọi trước, em có thể gửi cho tôi sau bữa ăn.": "pt-cond-158-ex1",
    "Miễn là em gọi trước, em có thể đặt cho tôi sau bữa ăn.": "pt-cond-158-ex2",
    "Nhờ anh chuẩn bị giúp tôi việc này trước khi ngủ được không?": "pt-adv-157-ex1",
    "Nhờ anh dọn giúp tôi việc này trước khi ngủ được không?": "pt-adv-157-ex2",
    "Trước khi tìm tối thứ Bảy, tôi luôn hít thở sâu.": "pt-seq-156-ex1",
    "Trước khi gọi tối thứ Bảy, tôi luôn hít thở sâu.": "pt-seq-156-ex2",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc cuối tuần không?": "pt-qu-164-ex1",
    "Bạn có muốn cắt tóc ở tiệm cắt tóc nam cuối tuần không?": "pt-qu-164-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó sạch sẽ.": "pt-op-164-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó sạch sẽ.": "pt-op-164-ex2",
    "Lúc đó tôi thấy thoải mái vì rạp chiếu phim lạnh quá.": "pt-st-164-ex1",
    "Lúc đó tôi thấy thoải mái vì siêu thị lạnh quá.": "pt-st-164-ex2",
    "Mình ăn cơm tấm ở quán cơm tấm lát nữa nhé?": "pt-so-164-ex1",
    "Mình ăn cơm tấm ở quán cơm tấm Sài Gòn lát nữa nhé?": "pt-so-164-ex2",
    "Anh nhớ in tài liệu ngày mai nhé.": "pt-wo-164-ex1",
    "Chị nhớ in tài liệu ngày mai nhé.": "pt-wo-164-ex2",
    "Năm ngoái tôi thấy tự tin ghê ở sân bay.": "pt-em-164-ex1",
    "Năm ngoái tôi thấy tự tin ghê ở bệnh viện.": "pt-em-164-ex2",
    "Vào ngày nghỉ tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-164-ex1",
    "Vào ngày nghỉ tôi hay mua bánh mì ở tiệm bánh mì.": "pt-sh-164-ex2",
    "Tôi thấy hồi hộp khi bị đau họng vào buổi sáng.": "pt-he-160-ex1",
    "Tôi thấy hồi hộp khi bị đau họng vào buổi tối.": "pt-he-160-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở trường vào buổi tối.": "pt-ph-160-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở công viên vào buổi tối.": "pt-ph-160-ex2",
    "Tôi nghĩ sân bay này là nơi sạch nhất trong khu vực.": "pt-cmp-160-ex1",
    "Tôi nghĩ bưu điện này là nơi sạch nhất trong khu vực.": "pt-cmp-160-ex2",
    "Miễn là em gọi trước, em có thể chọn cho tôi sau giờ làm.": "pt-cond-159-ex1",
    "Miễn là em gọi trước, em có thể tìm cho tôi sau giờ làm.": "pt-cond-159-ex2",
    "Nhờ anh xách giúp tôi việc này sau bữa ăn được không?": "pt-adv-158-ex1",
    "Nhờ anh ghi giúp tôi việc này sau bữa ăn được không?": "pt-adv-158-ex2",
    "Trước khi hỏi vào buổi sáng, tôi luôn xem lại lịch.": "pt-seq-157-ex1",
    "Trước khi đặt vào buổi sáng, tôi luôn xem lại lịch.": "pt-seq-157-ex2",
    "Bạn có muốn giặt quần áo ở tiệm giặt ủi hôm nay không?": "pt-qu-165-ex1",
    "Bạn có muốn giặt quần áo ở tiệm giặt tự động hôm nay không?": "pt-qu-165-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó đông vui.": "pt-op-165-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó đông vui.": "pt-op-165-ex2",
    "Lúc đó tôi thấy vui vì chợ rẻ quá.": "pt-st-165-ex1",
    "Lúc đó tôi thấy vui vì quán cơm tấm rẻ quá.": "pt-st-165-ex2",
    "Mình ăn bánh mì ở quán bánh mì lát nữa nhé?": "pt-so-165-ex1",
    "Mình ăn bánh mì ở xe bánh mì lát nữa nhé?": "pt-so-165-ex2",
    "Anh nhớ in tài liệu trước khi tan làm nhé.": "pt-wo-165-ex1",
    "Chị nhớ in tài liệu trước khi tan làm nhé.": "pt-wo-165-ex2",
    "Năm ngoái tôi thấy bình tĩnh ghê ở đám cưới.": "pt-em-165-ex1",
    "Năm ngoái tôi thấy bình tĩnh ghê ở lớp học.": "pt-em-165-ex2",
    "Vào ngày nghỉ tôi hay mua hoa ở chợ hoa.": "pt-sh-165-ex1",
    "Vào ngày nghỉ tôi hay mua hoa ở tiệm hoa.": "pt-sh-165-ex2",
    "Tôi thấy hồi hộp khi bị đau bụng vào buổi sáng.": "pt-he-161-ex1",
    "Tôi thấy hồi hộp khi bị đau bụng vào buổi tối.": "pt-he-161-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở công viên vào cuối tuần.": "pt-ph-161-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở sân bay vào cuối tuần.": "pt-ph-161-ex2",
    "Tôi nghĩ ngân hàng này là nơi nổi tiếng nhất trong khu vực.": "pt-cmp-161-ex1",
    "Tôi nghĩ nhà thuốc này là nơi nổi tiếng nhất trong khu vực.": "pt-cmp-161-ex2",
    "Miễn là em gọi trước, em có thể gọi cho tôi lúc rảnh rỗi.": "pt-cond-160-ex1",
    "Miễn là em gọi trước, em có thể kiểm tra cho tôi lúc rảnh rỗi.": "pt-cond-160-ex2",
    "Nhờ anh dịch giúp tôi việc này sau giờ làm được không?": "pt-adv-159-ex1",
    "Nhờ anh chụp giúp tôi việc này sau giờ làm được không?": "pt-adv-159-ex2",
    "Trước khi gửi vào buổi trưa, tôi luôn xem lại lịch.": "pt-seq-158-ex1",
    "Trước khi sửa vào buổi trưa, tôi luôn xem lại lịch.": "pt-seq-158-ex2",
    "Bạn có muốn giặt quần áo ở tiệm giặt ủi tối nay không?": "pt-qu-166-ex1",
    "Bạn có muốn giặt quần áo ở tiệm giặt tự động tối nay không?": "pt-qu-166-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì nhân viên ở đó thân thiện.": "pt-op-166-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì nhân viên ở đó thân thiện.": "pt-op-166-ex2",
    "Lúc đó tôi thấy thoải mái vì chợ rẻ quá.": "pt-st-166-ex1",
    "Lúc đó tôi thấy thoải mái vì quán cơm tấm rẻ quá.": "pt-st-166-ex2",
    "Mình uống trà đá ở quán trà đá lát nữa nhé?": "pt-so-166-ex1",
    "Mình uống trà đá ở quán nước vỉa hè lát nữa nhé?": "pt-so-166-ex2",
    "Anh nhớ đặt vé máy bay trước thứ Sáu nhé.": "pt-wo-166-ex1",
    "Chị nhớ đặt vé máy bay trước thứ Sáu nhé.": "pt-wo-166-ex2",
    "Năm ngoái tôi thấy căng thẳng ghê ở nhà bà.": "pt-em-166-ex1",
    "Năm ngoái tôi thấy căng thẳng ghê ở thư viện.": "pt-em-166-ex2",
    "Vào ngày nghỉ tôi hay mua trà sữa ở quán trà sữa.": "pt-sh-166-ex1",
    "Vào ngày nghỉ tôi hay mua trà sữa ở quán trà sữa gần trường.": "pt-sh-166-ex2",
    "Tôi thấy hồi hộp khi bị chóng mặt vào buổi sáng.": "pt-he-162-ex1",
    "Tôi thấy hồi hộp khi bị chóng mặt vào buổi tối.": "pt-he-162-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở sân bay vào ngày nghỉ.": "pt-ph-162-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở khách sạn vào ngày nghỉ.": "pt-ph-162-ex2",
    "Tôi nghĩ siêu thị này là nơi tiện nhất trong khu vực.": "pt-cmp-162-ex1",
    "Tôi nghĩ công viên này là nơi tiện nhất trong khu vực.": "pt-cmp-162-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể chuẩn bị cho tôi vào buổi sáng.": "pt-cond-161-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể dọn cho tôi vào buổi sáng.": "pt-cond-161-ex2",
    "Nhờ anh đọc giúp tôi việc này lúc rảnh rỗi được không?": "pt-adv-160-ex1",
    "Nhờ anh nấu giúp tôi việc này lúc rảnh rỗi được không?": "pt-adv-160-ex2",
    "Trước khi thử vào buổi chiều, tôi luôn xem lại lịch.": "pt-seq-159-ex1",
    "Trước khi chọn vào buổi chiều, tôi luôn xem lại lịch.": "pt-seq-159-ex2",
    "Bạn có muốn giặt quần áo ở tiệm giặt ủi sáng mai không?": "pt-qu-167-ex1",
    "Bạn có muốn giặt quần áo ở tiệm giặt tự động sáng mai không?": "pt-qu-167-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó có nhiều món ngon.": "pt-op-167-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó có nhiều món ngon.": "pt-op-167-ex2",
    "Lúc đó tôi thấy hào hứng vì chợ rẻ quá.": "pt-st-167-ex1",
    "Lúc đó tôi thấy hào hứng vì quán cơm tấm rẻ quá.": "pt-st-167-ex2",
    "Mình uống sinh tố xoài ở quán sinh tố lát nữa nhé?": "pt-so-167-ex1",
    "Mình uống sinh tố xoài ở quán nước trái cây lát nữa nhé?": "pt-so-167-ex2",
    "Anh nhớ đặt vé máy bay sáng mai nhé.": "pt-wo-167-ex1",
    "Chị nhớ đặt vé máy bay sáng mai nhé.": "pt-wo-167-ex2",
    "Năm ngoái tôi thấy hào hứng ghê ở nhà.": "pt-em-167-ex1",
    "Năm ngoái tôi thấy hào hứng ghê ở trường.": "pt-em-167-ex2",
    "Vào ngày nghỉ tôi hay ăn cơm tấm ở quán cơm tấm.": "pt-sh-167-ex1",
    "Vào ngày nghỉ tôi hay ăn cơm tấm ở quán cơm tấm gần chợ.": "pt-sh-167-ex2",
    "Tôi thấy hồi hộp khi bị cảm cúm vào buổi sáng.": "pt-he-163-ex1",
    "Tôi thấy hồi hộp khi bị cảm cúm vào buổi tối.": "pt-he-163-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở khách sạn mỗi tối.": "pt-ph-163-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở nhà bạn mỗi tối.": "pt-ph-163-ex2",
    "Tôi nghĩ bảo tàng này là nơi mát nhất trong khu vực.": "pt-cmp-163-ex1",
    "Tôi nghĩ chợ Bến Thành này là nơi mát nhất trong khu vực.": "pt-cmp-163-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể xách cho tôi vào buổi trưa.": "pt-cond-162-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể ghi cho tôi vào buổi trưa.": "pt-cond-162-ex2",
    "Nhờ chị mang giúp tôi việc này vào buổi sáng được không?": "pt-adv-161-ex1",
    "Nhờ chị sửa giúp tôi việc này vào buổi sáng được không?": "pt-adv-161-ex2",
    "Trước khi mang vào buổi tối, tôi luôn xem lại lịch.": "pt-seq-160-ex1",
    "Trước khi dọn vào buổi tối, tôi luôn xem lại lịch.": "pt-seq-160-ex2",
    "Bạn có muốn giặt quần áo ở tiệm giặt ủi cuối tuần không?": "pt-qu-168-ex1",
    "Bạn có muốn giặt quần áo ở tiệm giặt tự động cuối tuần không?": "pt-qu-168-ex2",
    "Tôi thích xem phim mới ở rạp chiếu phim vì ở đó mở muộn.": "pt-op-168-ex1",
    "Tôi thích xem phim mới ở rạp phim trong trung tâm thương mại vì ở đó mở muộn.": "pt-op-168-ex2",
    "Lúc đó tôi thấy nhẹ nhõm vì chợ rẻ quá.": "pt-st-168-ex1",
    "Lúc đó tôi thấy nhẹ nhõm vì quán cơm tấm rẻ quá.": "pt-st-168-ex2",
    "Mình ăn tối ở nhà hàng lát nữa nhé?": "pt-so-168-ex1",
    "Mình ăn tối ở quán ăn gia đình lát nữa nhé?": "pt-so-168-ex2",
    "Anh nhớ đặt vé máy bay chiều nay nhé.": "pt-wo-168-ex1",
    "Chị nhớ đặt vé máy bay chiều nay nhé.": "pt-wo-168-ex2",
    "Năm ngoái tôi thấy nhẹ nhõm ghê ở công ty.": "pt-em-168-ex1",
    "Năm ngoái tôi thấy nhẹ nhõm ghê ở quán cà phê.": "pt-em-168-ex2",
    "Vào ngày nghỉ tôi hay mua đồ gia dụng ở cửa hàng gia dụng.": "pt-sh-168-ex1",
    "Vào ngày nghỉ tôi hay mua đồ gia dụng ở siêu thị điện máy.": "pt-sh-168-ex2",
    "Tôi thấy hồi hộp khi bị đau lưng vào buổi sáng.": "pt-he-164-ex1",
    "Tôi thấy hồi hộp khi bị đau lưng vào buổi tối.": "pt-he-164-ex2",
    "Tôi thường gửi ảnh cho bạn thân ở nhà bạn vào sáng chủ nhật.": "pt-ph-164-ex1",
    "Tôi thường gửi ảnh cho bạn thân ở thư viện vào sáng chủ nhật.": "pt-ph-164-ex2",
    "Tôi nghĩ hồ Hoàn Kiếm này là nơi lớn nhất trong khu vực.": "pt-cmp-164-ex1",
    "Tôi nghĩ bệnh viện này là nơi lớn nhất trong khu vực.": "pt-cmp-164-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể dịch cho tôi vào buổi chiều.": "pt-cond-163-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể chụp cho tôi vào buổi chiều.": "pt-cond-163-ex2",
    "Nhờ chị gửi giúp tôi việc này vào buổi trưa được không?": "pt-adv-162-ex1",
    "Nhờ chị đặt giúp tôi việc này vào buổi trưa được không?": "pt-adv-162-ex2",
    "Trước khi ăn vào cuối tuần, tôi luôn xem lại lịch.": "pt-seq-161-ex1",
    "Trước khi uống vào cuối tuần, tôi luôn xem lại lịch.": "pt-seq-161-ex2",
    "Bạn có muốn sửa điện thoại ở tiệm sửa điện thoại hôm nay không?": "pt-qu-169-ex1",
    "Bạn có muốn sửa điện thoại ở trung tâm bảo hành điện thoại hôm nay không?": "pt-qu-169-ex2",
    "Tôi thích đi dạo ở bờ hồ vì ở đó yên tĩnh.": "pt-op-169-ex1",
    "Tôi thích đi dạo ở phố đi bộ vì ở đó yên tĩnh.": "pt-op-169-ex2",
    "Lúc đó tôi thấy tự tin vì chợ rẻ quá.": "pt-st-169-ex1",
    "Lúc đó tôi thấy tự tin vì quán cơm tấm rẻ quá.": "pt-st-169-ex2",
    "Mình xem phim mới ở rạp chiếu phim lát nữa nhé?": "pt-so-169-ex1",
    "Mình xem phim mới ở rạp phim trong trung tâm thương mại lát nữa nhé?": "pt-so-169-ex2",
    "Anh nhớ đặt vé máy bay ngày mai nhé.": "pt-wo-169-ex1",
    "Chị nhớ đặt vé máy bay ngày mai nhé.": "pt-wo-169-ex2",
    "Hồi nhỏ tôi thấy vui ghê ở công viên.": "pt-em-169-ex1",
    "Hồi nhỏ tôi thấy vui ghê ở nhà bạn.": "pt-em-169-ex2",
    "Sáng thứ Hai tôi hay mua rau ở chợ.": "pt-sh-169-ex1",
    "Sáng thứ Hai tôi hay mua rau ở chợ đầu mối.": "pt-sh-169-ex2",
    "Tôi thấy hồi hộp khi bị đau răng vào buổi sáng.": "pt-he-165-ex1",
    "Tôi thấy hồi hộp khi bị đau răng vào buổi tối.": "pt-he-165-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở thư viện vào buổi sáng.": "pt-ph-165-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở quán ăn vào buổi sáng.": "pt-ph-165-ex2",
    "Tôi nghĩ trường đại học này là nơi mới nhất trong khu vực.": "pt-cmp-165-ex1",
    "Tôi nghĩ khách sạn này là nơi mới nhất trong khu vực.": "pt-cmp-165-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể đọc cho tôi vào buổi tối.": "pt-cond-164-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể nấu cho tôi vào buổi tối.": "pt-cond-164-ex2",
    "Nhờ chị chọn giúp tôi việc này vào buổi chiều được không?": "pt-adv-163-ex1",
    "Nhờ chị tìm giúp tôi việc này vào buổi chiều được không?": "pt-adv-163-ex2",
    "Trước khi mua vào ngày nghỉ, tôi luôn xem lại lịch.": "pt-seq-162-ex1",
    "Trước khi xem vào ngày nghỉ, tôi luôn xem lại lịch.": "pt-seq-162-ex2",
    "Bạn có muốn sửa điện thoại ở tiệm sửa điện thoại tối nay không?": "pt-qu-170-ex1",
    "Bạn có muốn sửa điện thoại ở trung tâm bảo hành điện thoại tối nay không?": "pt-qu-170-ex2",
    "Tôi thích đi dạo ở bờ hồ vì ở đó gần nhà.": "pt-op-170-ex1",
    "Tôi thích đi dạo ở phố đi bộ vì ở đó gần nhà.": "pt-op-170-ex2",
    "Lúc đó tôi thấy buồn vì nhà hàng đắt quá.": "pt-st-170-ex1",
    "Lúc đó tôi thấy buồn vì trung tâm thương mại đắt quá.": "pt-st-170-ex2",
    "Mình đi dạo ở bờ hồ lát nữa nhé?": "pt-so-170-ex1",
    "Mình đi dạo ở phố đi bộ lát nữa nhé?": "pt-so-170-ex2",
    "Anh nhớ đặt vé máy bay trước khi tan làm nhé.": "pt-wo-170-ex1",
    "Chị nhớ đặt vé máy bay trước khi tan làm nhé.": "pt-wo-170-ex2",
    "Hồi nhỏ tôi thấy buồn ghê ở buổi tiệc.": "pt-em-170-ex1",
    "Hồi nhỏ tôi thấy buồn ghê ở cuộc họp.": "pt-em-170-ex2",
    "Sáng thứ Hai tôi hay mua đồ ăn ở siêu thị.": "pt-sh-170-ex1",
    "Sáng thứ Hai tôi hay mua đồ ăn ở siêu thị lớn.": "pt-sh-170-ex2",
    "Tôi thấy hồi hộp khi bị mất ngủ vào buổi sáng.": "pt-he-166-ex1",
    "Tôi thấy hồi hộp khi bị mất ngủ vào buổi tối.": "pt-he-166-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở quán ăn vào buổi trưa.": "pt-ph-166-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở bến xe vào buổi trưa.": "pt-ph-166-ex2",
    "Tôi nghĩ nhà ga này là nơi rộng nhất trong khu vực.": "pt-cmp-166-ex1",
    "Tôi nghĩ bến xe này là nơi rộng nhất trong khu vực.": "pt-cmp-166-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể mang cho tôi vào cuối tuần.": "pt-cond-165-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể sửa cho tôi vào cuối tuần.": "pt-cond-165-ex2",
    "Nhờ chị gọi giúp tôi việc này vào buổi tối được không?": "pt-adv-164-ex1",
    "Nhờ chị kiểm tra giúp tôi việc này vào buổi tối được không?": "pt-adv-164-ex2",
    "Trước khi đọc tối nay, tôi luôn xem lại lịch.": "pt-seq-163-ex1",
    "Trước khi viết tối nay, tôi luôn xem lại lịch.": "pt-seq-163-ex2",
    "Bạn có muốn sửa điện thoại ở tiệm sửa điện thoại sáng mai không?": "pt-qu-171-ex1",
    "Bạn có muốn sửa điện thoại ở trung tâm bảo hành điện thoại sáng mai không?": "pt-qu-171-ex2",
    "Tôi thích đi dạo ở bờ hồ vì ở đó sạch sẽ.": "pt-op-171-ex1",
    "Tôi thích đi dạo ở phố đi bộ vì ở đó sạch sẽ.": "pt-op-171-ex2",
    "Lúc đó tôi thấy lo vì nhà hàng đắt quá.": "pt-st-171-ex1",
    "Lúc đó tôi thấy lo vì trung tâm thương mại đắt quá.": "pt-st-171-ex2",
    "Mình ngắm cảnh ở hồ Hoàn Kiếm lát nữa nhé?": "pt-so-171-ex1",
    "Mình ngắm cảnh ở cầu Long Biên lát nữa nhé?": "pt-so-171-ex2",
    "Anh nhớ sắp xếp lịch làm việc trước thứ Sáu nhé.": "pt-wo-171-ex1",
    "Chị nhớ sắp xếp lịch làm việc trước thứ Sáu nhé.": "pt-wo-171-ex2",
    "Hồi nhỏ tôi thấy mệt ghê ở sân bay.": "pt-em-171-ex1",
    "Hồi nhỏ tôi thấy mệt ghê ở bệnh viện.": "pt-em-171-ex2",
    "Sáng thứ Hai tôi hay mua sách ở hiệu sách.": "pt-sh-171-ex1",
    "Sáng thứ Hai tôi hay mua sách ở nhà sách cũ.": "pt-sh-171-ex2",
    "Tôi thấy hồi hộp khi bị dị ứng vào buổi sáng.": "pt-he-167-ex1",
    "Tôi thấy hồi hộp khi bị dị ứng vào buổi tối.": "pt-he-167-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở bến xe vào buổi chiều.": "pt-ph-167-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở rạp chiếu phim vào buổi chiều.": "pt-ph-167-ex2",
    "Tôi nghĩ sân bay này là nơi gần nhất trong khu vực.": "pt-cmp-167-ex1",
    "Tôi nghĩ bưu điện này là nơi gần nhất trong khu vực.": "pt-cmp-167-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể gửi cho tôi vào ngày nghỉ.": "pt-cond-166-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể đặt cho tôi vào ngày nghỉ.": "pt-cond-166-ex2",
    "Nhờ chị chuẩn bị giúp tôi việc này vào cuối tuần được không?": "pt-adv-165-ex1",
    "Nhờ chị dọn giúp tôi việc này vào cuối tuần được không?": "pt-adv-165-ex2",
    "Trước khi tìm chiều mai, tôi luôn xem lại lịch.": "pt-seq-164-ex1",
    "Trước khi gọi chiều mai, tôi luôn xem lại lịch.": "pt-seq-164-ex2",
    "Bạn có muốn sửa điện thoại ở tiệm sửa điện thoại cuối tuần không?": "pt-qu-172-ex1",
    "Bạn có muốn sửa điện thoại ở trung tâm bảo hành điện thoại cuối tuần không?": "pt-qu-172-ex2",
    "Tôi thích đi dạo ở bờ hồ vì ở đó đông vui.": "pt-op-172-ex1",
    "Tôi thích đi dạo ở phố đi bộ vì ở đó đông vui.": "pt-op-172-ex2",
    "Lúc đó tôi thấy mệt vì nhà hàng đắt quá.": "pt-st-172-ex1",
    "Lúc đó tôi thấy mệt vì trung tâm thương mại đắt quá.": "pt-st-172-ex2",
    "Mình chụp ảnh ở phố đi bộ lát nữa nhé?": "pt-so-172-ex1",
    "Mình chụp ảnh ở phố cổ lát nữa nhé?": "pt-so-172-ex2",
    "Anh nhớ sắp xếp lịch làm việc sáng mai nhé.": "pt-wo-172-ex1",
    "Chị nhớ sắp xếp lịch làm việc sáng mai nhé.": "pt-wo-172-ex2",
    "Hồi nhỏ tôi thấy lo ghê ở đám cưới.": "pt-em-172-ex1",
    "Hồi nhỏ tôi thấy lo ghê ở lớp học.": "pt-em-172-ex2",
    "Sáng thứ Hai tôi hay mua quần áo ở tiệm quần áo.": "pt-sh-172-ex1",
    "Sáng thứ Hai tôi hay mua quần áo ở tiệm quần áo trên phố.": "pt-sh-172-ex2",
    "Tôi thấy hồi hộp khi bị mệt mỏi vào buổi sáng.": "pt-he-168-ex1",
    "Tôi thấy hồi hộp khi bị mệt mỏi vào buổi tối.": "pt-he-168-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở rạp chiếu phim vào buổi tối.": "pt-ph-168-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở nhà vào buổi tối.": "pt-ph-168-ex2",
    "Tôi nghĩ ngân hàng này là nơi thú vị nhất trong khu vực.": "pt-cmp-168-ex1",
    "Tôi nghĩ nhà thuốc này là nơi thú vị nhất trong khu vực.": "pt-cmp-168-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể chọn cho tôi mỗi sáng.": "pt-cond-167-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể tìm cho tôi mỗi sáng.": "pt-cond-167-ex2",
    "Nhờ chị xách giúp tôi việc này vào ngày nghỉ được không?": "pt-adv-166-ex1",
    "Nhờ chị ghi giúp tôi việc này vào ngày nghỉ được không?": "pt-adv-166-ex2",
    "Trước khi hỏi sáng chủ nhật, tôi luôn xem lại lịch.": "pt-seq-165-ex1",
    "Trước khi đặt sáng chủ nhật, tôi luôn xem lại lịch.": "pt-seq-165-ex2",
    "Bạn có muốn khám răng ở phòng khám răng hôm nay không?": "pt-qu-173-ex1",
    "Bạn có muốn khám răng ở bệnh viện răng hàm mặt hôm nay không?": "pt-qu-173-ex2",
    "Tôi thích ngắm cảnh ở hồ Hoàn Kiếm vì ở đó yên tĩnh.": "pt-op-173-ex1",
    "Tôi thích ngắm cảnh ở cầu Long Biên vì ở đó yên tĩnh.": "pt-op-173-ex2",
    "Lúc đó tôi thấy căng thẳng vì nhà hàng đắt quá.": "pt-st-173-ex1",
    "Lúc đó tôi thấy căng thẳng vì trung tâm thương mại đắt quá.": "pt-st-173-ex2",
    "Mình xem triển lãm ở bảo tàng lát nữa nhé?": "pt-so-173-ex1",
    "Mình xem triển lãm ở phòng tranh lát nữa nhé?": "pt-so-173-ex2",
    "Anh nhớ sắp xếp lịch làm việc chiều nay nhé.": "pt-wo-173-ex1",
    "Chị nhớ sắp xếp lịch làm việc chiều nay nhé.": "pt-wo-173-ex2",
    "Hồi nhỏ tôi thấy hồi hộp ghê ở nhà bà.": "pt-em-173-ex1",
    "Hồi nhỏ tôi thấy hồi hộp ghê ở thư viện.": "pt-em-173-ex2",
    "Sáng thứ Hai tôi hay mua giày ở tiệm giày.": "pt-sh-173-ex1",
    "Sáng thứ Hai tôi hay mua giày ở tiệm giày dép.": "pt-sh-173-ex2",
    "Tôi thấy yếu khi bị đau đầu vào buổi sáng.": "pt-he-169-ex1",
    "Tôi thấy yếu khi bị đau đầu vào buổi tối.": "pt-he-169-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở nhà vào cuối tuần.": "pt-ph-169-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở văn phòng vào cuối tuần.": "pt-ph-169-ex2",
    "Theo tôi thì siêu thị này là nơi đẹp nhất trong khu vực.": "pt-cmp-169-ex1",
    "Theo tôi thì công viên này là nơi đẹp nhất trong khu vực.": "pt-cmp-169-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể gọi cho tôi mỗi tối.": "pt-cond-168-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể kiểm tra cho tôi mỗi tối.": "pt-cond-168-ex2",
    "Nhờ chị dịch giúp tôi việc này mỗi sáng được không?": "pt-adv-167-ex1",
    "Nhờ chị chụp giúp tôi việc này mỗi sáng được không?": "pt-adv-167-ex2",
    "Trước khi gửi cuối tuần này, tôi luôn xem lại lịch.": "pt-seq-166-ex1",
    "Trước khi sửa cuối tuần này, tôi luôn xem lại lịch.": "pt-seq-166-ex2",
    "Bạn có muốn khám răng ở phòng khám răng tối nay không?": "pt-qu-174-ex1",
    "Bạn có muốn khám răng ở bệnh viện răng hàm mặt tối nay không?": "pt-qu-174-ex2",
    "Tôi thích ngắm cảnh ở hồ Hoàn Kiếm vì ở đó gần nhà.": "pt-op-174-ex1",
    "Tôi thích ngắm cảnh ở cầu Long Biên vì ở đó gần nhà.": "pt-op-174-ex2",
    "Lúc đó tôi thấy ngại vì nhà hàng đắt quá.": "pt-st-174-ex1",
    "Lúc đó tôi thấy ngại vì trung tâm thương mại đắt quá.": "pt-st-174-ex2",
    "Mình mua sắm ở trung tâm thương mại lát nữa nhé?": "pt-so-174-ex1",
    "Mình mua sắm ở siêu thị lát nữa nhé?": "pt-so-174-ex2",
    "Anh nhớ sắp xếp lịch làm việc ngày mai nhé.": "pt-wo-174-ex1",
    "Chị nhớ sắp xếp lịch làm việc ngày mai nhé.": "pt-wo-174-ex2",
    "Hồi nhỏ tôi thấy thoải mái ghê ở nhà.": "pt-em-174-ex1",
    "Hồi nhỏ tôi thấy thoải mái ghê ở trường.": "pt-em-174-ex2",
    "Sáng thứ Hai tôi hay mua thuốc ở nhà thuốc.": "pt-sh-174-ex1",
    "Sáng thứ Hai tôi hay mua thuốc ở tiệm thuốc tây.": "pt-sh-174-ex2",
    "Tôi thấy yếu khi bị sốt vào buổi sáng.": "pt-he-170-ex1",
    "Tôi thấy yếu khi bị sốt vào buổi tối.": "pt-he-170-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở văn phòng vào ngày nghỉ.": "pt-ph-170-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở quán cà phê vào ngày nghỉ.": "pt-ph-170-ex2",
    "Theo tôi thì bảo tàng này là nơi đông nhất trong khu vực.": "pt-cmp-170-ex1",
    "Theo tôi thì chợ Bến Thành này là nơi đông nhất trong khu vực.": "pt-cmp-170-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể chuẩn bị cho tôi trước khi ngủ.": "pt-cond-169-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể dọn cho tôi trước khi ngủ.": "pt-cond-169-ex2",
    "Nhờ chị đọc giúp tôi việc này mỗi tối được không?": "pt-adv-168-ex1",
    "Nhờ chị nấu giúp tôi việc này mỗi tối được không?": "pt-adv-168-ex2",
    "Trước khi thử chiều thứ Sáu, tôi luôn xem lại lịch.": "pt-seq-167-ex1",
    "Trước khi chọn chiều thứ Sáu, tôi luôn xem lại lịch.": "pt-seq-167-ex2",
    "Bạn có muốn khám răng ở phòng khám răng sáng mai không?": "pt-qu-175-ex1",
    "Bạn có muốn khám răng ở bệnh viện răng hàm mặt sáng mai không?": "pt-qu-175-ex2",
    "Tôi thích ngắm cảnh ở hồ Hoàn Kiếm vì ở đó sạch sẽ.": "pt-op-175-ex1",
    "Tôi thích ngắm cảnh ở cầu Long Biên vì ở đó sạch sẽ.": "pt-op-175-ex2",
    "Lúc đó tôi thấy mệt vì phố đi bộ ồn ào quá.": "pt-st-175-ex1",
    "Lúc đó tôi thấy mệt vì chợ Bến Thành ồn ào quá.": "pt-st-175-ex2",
    "Mình mua hoa ở chợ hoa lát nữa nhé?": "pt-so-175-ex1",
    "Mình mua hoa ở tiệm hoa lát nữa nhé?": "pt-so-175-ex2",
    "Anh nhớ sắp xếp lịch làm việc trước khi tan làm nhé.": "pt-wo-175-ex1",
    "Chị nhớ sắp xếp lịch làm việc trước khi tan làm nhé.": "pt-wo-175-ex2",
    "Hồi nhỏ tôi thấy ngại ghê ở công ty.": "pt-em-175-ex1",
    "Hồi nhỏ tôi thấy ngại ghê ở quán cà phê.": "pt-em-175-ex2",
    "Sáng thứ Hai tôi hay uống cà phê ở quán cà phê.": "pt-sh-175-ex1",
    "Sáng thứ Hai tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-175-ex2",
    "Tôi thấy yếu khi bị ho vào buổi sáng.": "pt-he-171-ex1",
    "Tôi thấy yếu khi bị ho vào buổi tối.": "pt-he-171-ex2",
    "Tôi thường đăng ảnh lên mạng xã hội ở quán cà phê mỗi tối.": "pt-ph-171-ex1",
    "Tôi thường đăng ảnh lên mạng xã hội ở trường mỗi tối.": "pt-ph-171-ex2",
    "Theo tôi thì hồ Hoàn Kiếm này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-171-ex1",
    "Theo tôi thì bệnh viện này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-171-ex2",
    "Miễn là chúng ta gọi trước, chúng ta có thể xách cho tôi sau bữa ăn.": "pt-cond-170-ex1",
    "Miễn là chúng ta gọi trước, chúng ta có thể ghi cho tôi sau bữa ăn.": "pt-cond-170-ex2",
    "Nhờ chị mang giúp tôi việc này trước khi ngủ được không?": "pt-adv-169-ex1",
    "Nhờ chị sửa giúp tôi việc này trước khi ngủ được không?": "pt-adv-169-ex2",
    "Trước khi mang tối thứ Bảy, tôi luôn xem lại lịch.": "pt-seq-168-ex1",
    "Trước khi dọn tối thứ Bảy, tôi luôn xem lại lịch.": "pt-seq-168-ex2",
    "Bạn có muốn khám răng ở phòng khám răng cuối tuần không?": "pt-qu-176-ex1",
    "Bạn có muốn khám răng ở bệnh viện răng hàm mặt cuối tuần không?": "pt-qu-176-ex2",
    "Tôi thích ngắm cảnh ở hồ Hoàn Kiếm vì ở đó đông vui.": "pt-op-176-ex1",
    "Tôi thích ngắm cảnh ở cầu Long Biên vì ở đó đông vui.": "pt-op-176-ex2",
    "Lúc đó tôi thấy căng thẳng vì phố đi bộ ồn ào quá.": "pt-st-176-ex1",
    "Lúc đó tôi thấy căng thẳng vì chợ Bến Thành ồn ào quá.": "pt-st-176-ex2",
    "Mình tập thể dục ở công viên lát nữa nhé?": "pt-so-176-ex1",
    "Mình tập thể dục ở phòng tập gym lát nữa nhé?": "pt-so-176-ex2",
    "Anh nhớ làm bản báo giá trước thứ Sáu nhé.": "pt-wo-176-ex1",
    "Chị nhớ làm bản báo giá trước thứ Sáu nhé.": "pt-wo-176-ex2",
    "Hồi nhỏ tôi thấy tự tin ghê ở công viên.": "pt-em-176-ex1",
    "Hồi nhỏ tôi thấy tự tin ghê ở nhà bạn.": "pt-em-176-ex2"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  function sampleAudioFile(text) {
    var s = String(text == null ? '' : text);
    if (SAMPLE_AUDIO_MAP[s]) return SAMPLE_AUDIO_MAP[s];
    var k = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_MAP[k];
    return b2AudioFor(s) || b2AudioFor(k);
  }
  function stopSampleAudio() {
    sampleAudio.token++;
    sampleAudio.playing = null;
    if (sampleAudio.el) {
      try { sampleAudio.el.onended = null; sampleAudio.el.onerror = null; sampleAudio.el.pause(); } catch (e) {}
      try { sampleAudio.el.currentTime = 0; } catch (e) {}
    }
  }
  function sampleAudioPlay(text, rate, onEnd, onFail, keepLoop) {
    var file = sampleAudioFile(text);
    if (!file) return false;
    rate = rate || 1;
    try {
      if (loop.active && !keepLoop) stopLoop(true);
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      if (!sampleAudio.el) {
        var a = new window.Audio();
        a.preload = 'auto';
        sampleAudio.el = a;
      }
      var el = sampleAudio.el;
      var tok = ++sampleAudio.token;
      var done = false;
      el.onended = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onEnd) onEnd('done'); };
      el.onerror = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onFail) onFail('error'); };
      try { el.pause(); } catch (e) {}
      el.src = file;
      try {
        el.playbackRate = rate; el.defaultPlaybackRate = rate;
        el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true;
      } catch (e) {}
      el.onloadedmetadata = function () { try { el.playbackRate = rate; } catch (e) {} };
      sampleAudio.playing = { text: String(text), file: file, rate: rate };
      sampleAudio.last = { text: String(text), file: file, rate: rate, t: Date.now() };
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (tok === sampleAudio.token) { try { el.playbackRate = rate; } catch (e) {} }
        }, function () {
          if (done || tok !== sampleAudio.token) return;
          done = true; sampleAudio.playing = null;
          if (onFail) onFail('error');
        });
      } else { try { el.playbackRate = rate; } catch (e) {} }
      return true;
    } catch (e) { return false; }
  }
  /* ── smart-voice Web Speech path (kept intact: exact-locale › quality ranking) — used for unmapped text and as MP3 fallback ── */
  function speakTTS(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'vi-VN';
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  /* One phrase for the 3x loop: native MP3 first (kept alive by the loop), speechSynthesis fallback on failure. */
  function speakOnce(text, rate, lang, onEnd) {
    if (isViLang(lang) && sampleAudioFile(text)) {
      if (sampleAudioPlay(text, rate, onEnd, function () { speakRaw(text, rate, lang, onEnd); }, true)) return true;
    }
    speakRaw(text, rate, lang, onEnd);
    return false;
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'vi-VN';
    if (isViLang(lang) && sampleAudioFile(text) && sampleAudioPlay(text, rate, null, function () { speakTTS(text, rate, lang); })) {
      questStep('listen');
      return true;
    }
    return speakTTS(text, rate, lang);
  }
  /* ── /Native sample MP3 ── */

  /* ═══════════════ TTS (Web Speech API — smart voice ranking: exact locale › quality · safe fallback) ═══════════════ */
  var voiceCache = {};
  var voiceNoticeShown = false;
  var VOICE_FALLBACK = {
    en: ['en-us', 'en-gb', 'en-au', 'en-ca'], ko: ['ko-kr'], ja: ['ja-jp'], zh: ['zh-cn', 'zh-tw', 'zh-hk'],
    es: ['es-es', 'es-mx', 'es-419', 'es-us'], fr: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch'], de: ['de-de', 'de-at', 'de-ch'],
    it: ['it-it', 'it-ch'], vi: ['vi-vn'], th: ['th-th'], id: ['id-id'], pt: ['pt-br', 'pt-pt']
  };
  var VOICE_BAD = /espeak|compact|novelty|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|zarvox/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  /* 고품질·자연스러운 보이스 가산점 (Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online) · 로봇 보이스는 감점 */
  function voiceQuality(v) {
    var n = String((v && v.name) || '');
    if (VOICE_BAD.test(n)) return -200;
    var q = 0;
    if (/natural/i.test(n)) q += 60;
    if (/neural/i.test(n)) q += 55;
    if (/premium/i.test(n)) q += 50;
    if (/enhanced/i.test(n)) q += 45;
    if (/wavenet/i.test(n)) q += 45;
    if (/siri/i.test(n)) q += 40;
    if (/google/i.test(n)) q += 35;
    if (/online/i.test(n)) q += 25;
    if (v && v.localService === false) q += 10;
    if (v && v.default) q += 5;
    return q;
  }
  /* 점수 = 로케일 일치(요청 로케일 정확 100 > 같은 언어 우선 지역 70-… > 언어만 45 / 다른 지역 35) + 품질 가산점 */
  function pickVoice(vs, lang) {
    if (!vs || !vs.length) return null;
    var want = String(lang || 'vi-VN').toLowerCase().replace(/_/g, '-');
    var base = want.split('-')[0];
    var pref = VOICE_FALLBACK[base] || [want];
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      var vl = String((v && v.lang) || '').toLowerCase().replace(/_/g, '-');
      if (!vl || vl.split('-')[0] !== base) continue;
      var s = voiceQuality(v);
      if (vl === want) s += 100;
      else { var fi = pref.indexOf(vl); if (fi >= 0) s += 70 - fi * 3; else if (vl === base) s += 45; else s += 35; }
      if (s > bestScore) { bestScore = s; best = v; }
    }
    return best;
  }
  function voiceFor(lang) {
    if (voiceCache[lang] !== undefined) return voiceCache[lang];
    var v = pickVoice(getVoices(), lang);
    if (v) voiceCache[lang] = v;
    return v;
  }
  /* 요청한 언어 접두사 보이스가 아예 없을 때 — 세션당 1회만 가볍게 안내하고 기본 음성으로 계속 재생 */
  function notifyNoVoice() {
    if (voiceNoticeShown) return;
    voiceNoticeShown = true;
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; }); } catch (e) {}
  }
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'vi-VN' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'vi-VN'; u.rate = rate; u.pitch = 1;
    applyVoice(u, u.lang);
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported() && !sampleAudioFile(text)) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakOnce(text, rate, 'vi-VN', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') renderPron();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') { ensureData('vb', function () { if (state.tab === 'vibe') renderVibe(); }); ensureData('rz', function () { if (state.tab === 'vibe') renderVibe(); }); renderVibe(); }
    else if (tab === 'patterns') { ensureData('pat', function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureData('surv', function () { if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') { ensureData('rg', function () { if (state.tab === 'regional') renderRegional(); }); renderRegional(); }
    else if (tab === 'textbook') { ensureData('tb', function () { if (state.tab === 'textbook') renderTextbook(); }); renderTextbook(); }
    else if (tab === 'connectors') { ensureData('con', function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="vi" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="vi" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s) {
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="vi" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="vi" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ NORTH · SOUTH · CENTRAL (100) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(r.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = '🇻🇳 ' + t('dialUs');
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="vi" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="vi" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="vi" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="vi" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('dialUs')) + ' 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="vi" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="vi" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.slot, it.nuance, lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(lv.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="vi" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="vi" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="vi" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.slot) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.nuance) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business Vietnamese ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="vi" translate="no">' + esc(it.en) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="vi" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="vi" translate="no">' + esc(c.guide_en || '') + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="vi" translate="no">' + esc(c.guide_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var isKo = state.lang === 'ko';
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="vi" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (isKo ? '' : ' class="notranslate" lang="vi" translate="no"') + '>' + esc(connEasyText(it)) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="vi" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="vi" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    renderVocBanner();
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>';
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (30) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="vi" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="vi" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(g.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="vi" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="vi-VN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="vi" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="vi-VN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="vi-VN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_vi_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_vi_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 100 Vibe sets (data-vibe.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: prit.tip + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="vi" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 100 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="vi" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="vi" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="vi" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="vi" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="vi" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="vi" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="vi" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="vi" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'transport', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="vi" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="vi" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="vi" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="vi" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇻🇳 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_VI_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'vi-VN',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, it.tip, it.head.split(' · ')[0], 'vi-VN', it.ipa + ' ' + it.tip + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'vi-VN',
          gsL(it, 'm') + ' ' + it.ex + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'vi-VN', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'vi-VN', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: it.nuance };
      var extra = it.formula + ' ' + it.slot + ' ' + it.nuance + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'vi-VN', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'vi-VN', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'vi-VN',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'vi-VN', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', it.tip, it.en, 'vi-VN', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'vi-VN', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'vi-VN', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'vi-VN', it.ex + ' ' + it.easy + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) { try { meta.textContent = fmt('gsTotal', { n: gsIndex().length }); } catch (e) { meta.textContent = ''; } }
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="vi" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ['con', 'vb', 'rz', 'pat', 'surv', 'rg', 'tb'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: it.nuance, meaningLang: 'en-US' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'en-US' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'en-US' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'en-US' }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'vi-VN'; u.rate = rate; u.pitch = 1;
      applyVoice(u, u.lang);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 55 / rate)); };
    // Say one line: a mapped Vietnamese line plays its native sample MP3 (<audio>, playbackRate 1.0x / 0.8x) and advances on real end;
    // everything else (meanings, unmapped lines, MP3 failure) uses TTS with the existing duration estimate.
    function say(text, rate, lang, next) {
      lang = lang || 'vi-VN';
      if (isViLang(lang) && sampleAudioFile(text)) {
        var fired = false, guard = 0;
        var go = function () {
          if (fired || hf.token !== token) return;
          fired = true; if (guard) { window.clearTimeout(guard); guard = 0; }
          next();
        };
        var started = sampleAudioPlay(text, rate, go, function () {
          if (fired || hf.token !== token) return;
          fired = true; if (guard) { window.clearTimeout(guard); guard = 0; }
          hfSpeak(text, rate, lang, token);
          wait(dur(text, rate) + 60, next);
        }, true);
        if (started) {
          guard = window.setTimeout(go, Math.max(2500, dur(text, rate) * 2 + 2000));
          hf.timer = guard;
          return;
        }
      }
      hfSpeak(text, rate, lang, token);
      wait(dur(text, rate), next);
    }
    say(cur.en, 1, 'vi-VN', function () {
      wait(HF_GAP, function () {
        say(cur.mean, 1, cur.meaningLang || 'en-US', function () {
          wait(HF_GAP, function () {
            say(cur.en, 0.8, 'vi-VN', function () {
              wait(250, function () {
                hf.idx++;
                hfNext(token);
              });
            });
          });
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeed = { patterns: 'pat', business: 'biz', humor: 'hum', literal: 'lit', connectors: 'con' }[kind];
    if (hfNeed && !lazyReady(hfNeed)) { ensureData(hfNeed, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'Tôi bị dị ứng đậu phộng nặng.',
    pork: 'Tôi không ăn thịt heo.',
    shellfish: 'Tôi bị dị ứng hải sản.',
    mild: 'Xin làm ít cay thôi.',
    veg: 'Tôi ăn chay.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-vietnamese-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('KHẨN CẤP DU LỊCH', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; g.fillText('Số điện thoại khẩn cấp', PAD, y); y += 86;
    var nums = [['113', 'Công an · Police'], ['114', 'Cứu hỏa · Fire'], ['115', 'Cấp cứu · Ambulance']];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big Vietnamese text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('TÔI CẦN TRÁNH', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Xin đưa tôi đến:', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D Vietnamese-flag Malpopi + MalPop Vietnamese + vi.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('vi.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Chia sẻ với bạn đồng hành · vi.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-vietnamese-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-vietnamese-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop Vietnamese · ' + t('ewShareTitle') + ' · vi.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) speak(it.head.split(' · ')[0], 1, 'vi-VN');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'vi-VN';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // 💘 Rizz quick-open CTA (home surface entry → Vibe tab · Rizz mode)
    if (tgt.closest('[data-open-rizz]')) { gsJump('rizz'); return; }
    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'en';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { /* v2.0 — keep the 16,000 items lazy: extension packs load only when a tab or the search opens */ });

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopVI = {
    state: state,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    stopLoop: stopLoop,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    sampleAudioFile: sampleAudioFile,
    sampleAudioPlay: sampleAudioPlay,
    stopSampleAudio: stopSampleAudio,
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    sampleAudioState: function () {
      var el = sampleAudio.el;
      return {
        last: sampleAudio.last, playing: sampleAudio.playing,
        src: el ? (el.currentSrc || el.src || '') : '',
        rate: el ? el.playbackRate : 0,
        dur: el ? el.duration : 0,
        time: el ? el.currentTime : 0,
        paused: el ? el.paused : true,
        ended: el ? el.ended : false,
        err: el && el.error ? el.error.code : 0
      };
    },
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    ensureData: ensureData,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
