/**
 * i18n-switcher.js — Seletor Bilíngue Discreto PT | EN
 * Alinhado ao Livro Cotocopositivo 2026
 */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'cotoco_lang';
  var listeners = [];

  var PAGE_META = {
    '/': {
      title: '@cotocopositivo — Official Portal • Neuroscience, AI Explains & Well-Being',
      description: 'Official @cotocopositivo ecosystem portal: IA Explica, positivity tools, applied neuroscience, and practical guides.'
    },
    '/index.html': {
      title: '@cotocopositivo — Official Portal • Neuroscience, AI Explains & Well-Being',
      description: 'Official @cotocopositivo ecosystem portal: IA Explica, positivity tools, applied neuroscience, and practical guides.'
    },
    '/desafio-30-dias': {
      title: 'Desafio 30 Dias de Clareza Mental — @cotocopositivo',
      description: 'Practical 5-minute morning protocol: printable A4 PDF Planner + 7 guided audios. Lifetime access for R$ 19,90 (BRL).'
    },
    '/desafio-30-dias.html': {
      title: 'Desafio 30 Dias de Clareza Mental — @cotocopositivo',
      description: 'Practical 5-minute morning protocol: printable A4 PDF Planner + 7 guided audios. Lifetime access for R$ 19,90 (BRL).'
    },
    '/diagnostico-mental': {
      title: '60-Second Mental Clarity Thermometer — @cotocopositivo',
      description: 'Take the 5-question 60s diagnosis on focus, notifications, sleep, procrastination, and priorities.'
    },
    '/diagnostico-mental.html': {
      title: '60-Second Mental Clarity Thermometer — @cotocopositivo',
      description: 'Take the 5-question 60s diagnosis on focus, notifications, sleep, procrastination, and priorities.'
    },
    '/dia-1-gratis': {
      title: 'Free Day 01 — Noise Cleanup & Single Priority • @cotocopositivo',
      description: 'Try Day 01 of the mental clarity protocol directly in your browser for free, no sign-up required.'
    },
    '/dia-1-gratis.html': {
      title: 'Free Day 01 — Noise Cleanup & Single Priority • @cotocopositivo',
      description: 'Try Day 01 of the mental clarity protocol directly in your browser for free, no sign-up required.'
    },
    '/ofertas': {
      title: 'Official Offers & Protocols — @cotocopositivo',
      description: 'Explore official @cotocopositivo protocols in BRL: Desafio 30 Dias (R$ 19,90), free 60s thermometer, and Day 01 sample.'
    },
    '/ofertas.html': {
      title: 'Official Offers & Protocols — @cotocopositivo',
      description: 'Explore official @cotocopositivo protocols in BRL: Desafio 30 Dias (R$ 19,90), free 60s thermometer, and Day 01 sample.'
    },
    '/biblioteca': {
      title: 'Official Library & 4 Pillars — @cotocopositivo',
      description: 'Curated books from IA Explica episodes with 4 practical pillars, book club poll, and community story suggestions.'
    },
    '/biblioteca.html': {
      title: 'Official Library & 4 Pillars — @cotocopositivo',
      description: 'Curated books from IA Explica episodes with 4 practical pillars, book club poll, and community story suggestions.'
    },
    '/jogos': {
      title: 'Positive Tools & Mini-Games — @cotocopositivo',
      description: 'Interactive tools and positive mini-games from the @cotocopositivo ecosystem.'
    },
    '/jogos.html': {
      title: 'Positive Tools & Mini-Games — @cotocopositivo',
      description: 'Interactive tools and positive mini-games from the @cotocopositivo ecosystem.'
    },
    '/comunidade': {
      title: 'Community & Gratitude Wall — @cotocopositivo',
      description: 'Community, official channels, and gratitude wall of the @cotocopositivo ecosystem.'
    },
    '/comunidade.html': {
      title: 'Community & Gratitude Wall — @cotocopositivo',
      description: 'Community, official channels, and gratitude wall of the @cotocopositivo ecosystem.'
    },
    '/sobre-midia-kit': {
      title: 'About & Media Kit — @cotocopositivo',
      description: 'Meet the creator of CotocoPositivo, portal metrics, and download official Media Kit assets.'
    },
    '/sobre-midia-kit.html': {
      title: 'About & Media Kit — @cotocopositivo',
      description: 'Meet the creator of CotocoPositivo, portal metrics, and download official Media Kit assets.'
    },
    '/sobre': {
      title: 'About & Live Media Kit — @cotocopositivo',
      description: 'Live Media Kit and institutional purpose of @cotocopositivo: real-time metrics and partnership contact.'
    },
    '/sobre.html': {
      title: 'About & Live Media Kit — @cotocopositivo',
      description: 'Live Media Kit and institutional purpose of @cotocopositivo: real-time metrics and partnership contact.'
    },
    '/contato': {
      title: 'Contact & Support — @cotocopositivo',
      description: 'Official support channel, Hotmart access questions, and lightweight progress backup.'
    },
    '/contato.html': {
      title: 'Contact & Support — @cotocopositivo',
      description: 'Official support channel, Hotmart access questions, and lightweight progress backup.'
    },
    '/privacidade': {
      title: 'Privacy Policy — @cotocopositivo',
      description: 'Privacy policy, cookies, and local storage usage on @cotocopositivo.'
    },
    '/privacidade.html': {
      title: 'Privacy Policy — @cotocopositivo',
      description: 'Privacy policy, cookies, and local storage usage on @cotocopositivo.'
    },
    '/termos': {
      title: 'Terms of Use — @cotocopositivo',
      description: 'Terms of Use for the @cotocopositivo portal, free tools, and digital protocols.'
    },
    '/termos.html': {
      title: 'Terms of Use — @cotocopositivo',
      description: 'Terms of Use for the @cotocopositivo portal, free tools, and digital protocols.'
    },
    '/ebook': {
      title: 'Guides & Products — @cotocopositivo',
      description: 'Simple Well-Being Techniques in 3 Steps, Desafio 30 Dias, and curated books.'
    },
    '/ebook.html': {
      title: 'Guides & Products — @cotocopositivo',
      description: 'Simple Well-Being Techniques in 3 Steps, Desafio 30 Dias, and curated books.'
    }
  };

  var EN_DICT = {
    // Nav & Shared
    'nav.home': 'Home',
    'nav.ia': 'IA Explica',
    'nav.library': 'Library',
    'nav.challenge': '30-Day Challenge',
    'nav.games': 'Tools & Games',
    'nav.about': 'About & Media Kit',
    'nav.community': 'Community',
    'nav.diag': '60s Thermometer',
    'nav.day1': 'Free Day 01',
    'nav.offers': 'Offers',
    'nav.guides': 'Guides & Products',
    'nav.contact': 'Contact',
    'nav.privacy': 'Privacy',
    'nav.terms': 'Terms',
    'nav.portal': 'Portal',
    'nav.back_portal': 'Back to Portal',
    'nav.back_showcase': '← Back to Showcase',
    'nav.habit_gen': '🗓️ Habit Generator',
    'nav.certificate': 'Master Positive Certificate',
    'nav.cert_short': 'Certificate',
    'nav.questions': 'Questions',

    // Index — Conversion Ladder
    'idx.ladder_badge': '🧭 GUIDED MENTAL CLARITY PATH',
    'idx.ladder_title': 'Start Here in 3 Simple Steps',
    'idx.ladder_sub': 'A direct path to step out of mental overload today, with zero distractions.',
    'idx.step1_badge': 'Step 1 • Free (60s)',
    'idx.step1_title': 'Free Diagnosis (60s)',
    'idx.step1_desc': 'Discover your mental overload level right now.',
    'idx.step1_cta': '🧭 Take Diagnosis',
    'idx.step2_badge': 'Step 2 • Free',
    'idx.step2_title': 'Try Today (Free)',
    'idx.step2_desc': 'Test Day 01 of the method directly in your browser.',
    'idx.step2_cta': '⚡ Try Day 01 Free',
    'idx.step3_badge': 'Step 3 • R$ 19,90 (BRL)',
    'idx.step3_title': 'Full Protocol (R$ 19,90 BRL)',
    'idx.step3_desc': '30-Day Mental Clarity Challenge (PDF + 7 Audios • Content in Portuguese).',
    'idx.step3_cta': '✨ Explore 30-Day Challenge',

    // Index — Hero & Status
    'idx.hero_badge': '🤖 NEURO-ALGORITHMIC ECOSYSTEM • @COTOCOPOSITIVO',
    'idx.hero_title': 'Refuge of Positivity, Neuroscience & AI',
    'idx.hero_desc_html': 'Cultivate healthy habits, mental clarity, and daily lightness with the <strong>@cotocopositivo</strong> ecosystem: <em>IA Explica</em> episodes, interactive tools, and 3-step practical guides.',
    'idx.btn_daily_dose': '✨ Generate Daily Dose of Positivity',
    'idx.btn_watch_ia': '▶ Watch IA Explica',
    'idx.btn_random_game': '🎲 Random Challenge',
    'idx.btn_tools': '🧩 Tools & Games',
    'idx.status_label': 'YOUR CURRENT POSITIVE STATE',
    'idx.status_aria': 'Current Positive State',
    'idx.guarantee_badge': '🛡️ 7-day unconditional guarantee',
    'idx.curation_note': 'A curated selection of 8 episodes from the channel — the full archive of 408 videos is on YouTube (ref. 2026-12-10).',
    'idx.quem_badge': '👤 WHO IS COTOCO POSITIVO',
    'idx.quem_title': 'Vinicius Wagner Nunes',
    // TODO-REVIEW: Aprovar tradução da bio com o Shev
    'idx.quem_bio': 'Vinicius Wagner Nunes is the creator of CotocoPositivo, a portal for practical neuroscience, mental clarity, focus, and well-being. On YouTube, he turns books and science into short episodes and free tools to train your mind every day. The robotic prosthesis on his left arm carries the essence of creativity, where his biggest trademark is resilience: clarity, focus, and positivity, one day at a time, every day =).',
    'idx.quem_cta': 'Story & Media Kit →',
    'idx.refl_badge': '🎧 AUDIO SERIES • SPOTIFY',
    'idx.refl_title': 'Reflexões',
    'idx.refl_cover_tag': '@COTOCOPOSITIVO • AUDIO',
    'idx.refl_cover_sub': 'FOR LISTENING IN THE DARK',
    'idx.refl_cover_pillars': 'MINDSET • RESILIENCE • POSITIVITY',
    'idx.refl_desc': 'Short audio episodes to slow down the mind, organize your thoughts, and end the day with clarity and positivity.',
    'idx.refl_cta': '🎧 Listen to Reflexões on Spotify ↗',
    'idx.mantras_badge': '🌙 SERIES • MANTRAS',
    'idx.mantras_title': 'Mantras',
    'idx.mantras_desc': 'Short vertical practices to start or end your day with presence, serenity, and mental direction.',
    'idx.mantras_yt_cta': '▶ Watch Shorts on YouTube ↗',
    'idx.mantras_playlist_cta': 'View playlist',
    'idx.mantras_ig_cta': '📸 View on Instagram ↗',
    'mk.hero_badge': 'OFFICIAL IDENTITY • PORTAL & MEDIA KIT',
    'mk.hero_sub': 'Practical neuroscience, mental clarity, focus, and free tools to train your mind one day at a time.',
    'mk.bio_badge': '👤 WHO IS COTOCO POSITIVO',
    'mk.bio_title': 'Vinicius Wagner Nunes',
    'mk.portal_badge': '🧭 THE PORTAL',
    'mk.portal_title': 'CotocoPositivo Ecosystem',
    'mk.portal_desc': 'CotocoPositivo brings together practical neuroscience, the IA Explica series, Reflexões episodes, and the Library with the 4 Pillars (Attention, Habit, Breathing, Pause) in a free, accessible daily portal.',
    'mk.kpi_ep_label': 'PORTAL EPISODES',
    'mk.kpi_ep_desc': 'IA Explica series on the portal',
    'mk.kpi_tools_label': 'FREE TOOLS',
    'mk.kpi_tools_desc': 'Daily browser-based practices',
    'mk.kpi_games_label': 'POSITIVE GAMES',
    'mk.kpi_games_desc': 'Focus & clarity mini-games',
    'mk.kit_badge': '📦 OFFICIAL MEDIA KIT',
    'mk.kit_title': 'Downloads, Palette & Official Channels',
    'mk.dl_avatar': 'Official Avatar (1080×1080)',
    'mk.dl_banner': 'Official Banner (2560×1440)',
    'mk.dl_vertical': 'Vertical Photo (1080×1920)',
    'mk.dl_btn': '⬇ Download Avatar',
    'mk.dl_btn_banner': '⬇ Download Banner',
    'mk.dl_btn_vertical': '⬇ Download Vertical',
    'mk.palette_title': 'Official Brand Palette',
    'mk.socials_title': '7 Official Social Networks',
    'mk.yt_title': 'YouTube Channel Numbers',
    'mk.yt_note': 'Source: YouTube • Reference: 2026-12-10.',
    'mk.yt_subs': 'SUBSCRIBERS',
    'mk.yt_videos': 'VIDEOS',
    'mk.yt_views': 'VIEWS',
    'mk.contact_badge': '🤝 CONTACT & PARTNERSHIPS',
    'mk.contact_title': 'Contact CotocoPositivo',
    'mk.contact_desc': 'For partnerships, talks, protocol questions, or press, use the portal’s official contact page.',
    'mk.contact_cta': '📩 Open Contact Page',
    'idx.status_desc': 'Every completed tool earns +20 Positive Coins in your browser.',
    'idx.streak_html': '⚡ <span id="streak-counter-display">1</span> Days of Light',
    'idx.coins_html': '🪙 <span id="user-coins-display">100</span> Positive Coins',

    // Index — IA Explica & Deck
    'idx.ia_badge': '🎙️ SHOWCASE • IA EXPLICA SERIES',
    'idx.ia_title': 'IA Explica | Recent Episodes',
    'idx.ia_sub': 'Neuroscience, AI, and productivity translated into 3 practical depth levels.',
    'idx.btn_teleprompter': '📝 Open Teleprompter',
    'idx.tab_episodes': '📺 Episodes & Summaries',
    'idx.tab_deck_html': '🃏 My Deck (<span id="deck-count-badge">0/0</span>)',
    'idx.search_placeholder': '🔍 Search episodes, topics, or books (e.g., dopamine, water, habits)...',
    'idx.search_aria': 'Search episodes and books',
    'idx.featured_badge': 'FEATURED • IA EXPLICA #059',
    'idx.featured_tag': 'Energy',
    'idx.featured_title': 'Energy & Radio Made from Scrap',
    'idx.featured_sub': 'Kelvin Doe (2012) • Recommended book: O Poder do Hábito',
    'idx.footer_counter_aria': 'Ecosystem archive',
    'idx.deck_desc_html': 'Finish reading an episode or ace the Lightning Quiz to unlock collectible Super Trunfo cards from the <strong>@cotocopositivo</strong> ecosystem.',

    // Index — Oracle
    'idx.oracle_badge': '🔮 INSTANT CONSULTATION',
    'idx.oracle_title': "Cotoco Positivo's AI Oracle",
    'idx.oracle_sub_html': 'How are you feeling right now? Type a word (e.g., <em>anxious</em>, <em>tired</em>, <em>unfocused</em>):',
    'idx.oracle_placeholder': 'E.g.: My mind feels cluttered and unfocused...',
    'idx.oracle_btn': '⚡ Consult Algorithm',
    'idx.oracle_result_label': 'DIAGNOSIS & RECOMMENDED MICRO-ACTION:',

    // Index — Ecosystem Cards
    'idx.card1_badge': '🎧 AUDIO & NEWSLETTER',
    'idx.card1_title': 'Spotify & Substack',
    'idx.card1_desc_html': 'Listen to the <em>IA Explica</em> and <em>Reflexões</em> podcasts on Spotify and read in-depth articles on Substack.',
    'idx.card2_badge': '📚 PRACTICAL GUIDES & BOOKS',
    'idx.card2_title': 'Hotmart & Amazon',
    'idx.card2_desc_html': 'Explore <em>Simple Well-Being Techniques in 3 Steps</em>, <em>30-Day Challenge</em>, and our official book curation (Content in Portuguese).',
    'idx.card2_guide_btn': 'Well-Being Guide ↗',
    'idx.card2_all_btn': 'View All',
    'idx.card3_badge': '🤝 INDEPENDENT COMMUNITY',
    'idx.card3_title': 'Gratitude Wall & Support',
    'idx.card3_desc': 'Leave a positive thought on the collective wall or support the ad-free ecosystem.',
    'idx.card3_btn': 'Open Community',
    'idx.card3_tools_html': 'View <span data-tools-count>12</span> Tools',

    // Index — Footer
    'idx.footer_tagline_html': '🌿 <strong>@cotocopositivo</strong> • Cultivating habits, neuroplasticity, and digital well-being.',
    'idx.footer_counter_html': '📚 <span id="ecosystem-episodes-count">8</span> episodes on the portal • 🧩 <span data-tools-count>12</span> free tools',

    // Diagnostico Mental
    'diag.pill': '60s Thermometer',
    'diag.eyebrow': 'Quick Diagnosis • 5 Questions',
    'diag.h1': '60-Second Mental Clarity Thermometer',
    'diag.lead': 'Answer honestly about focus, notifications, sleep, procrastination, and priorities. Get your instant diagnosis and download a clean card to track your progress.',
    'diag.progress_title': 'Diagnosis progress',
    'diag.submit_btn': '🧭 See My Diagnosis Now',
    'diag.alt_btn': '⚡ Or try Day 01 Free',
    'diag.result_badge': 'RESULT',
    'diag.result_title_default': 'Your Diagnosis',
    'diag.cta_title': 'Your personalized next step',
    'diag.cta_desc': 'Based on your score, we prepared the ideal protocol to practice in 5 minutes a day (Content in Portuguese).',
    'diag.cta_btn': 'Start Desafio 30 Dias Now (R$ 19,90 BRL)',
    'diag.download_btn': '📥 Download My Diagnosis Card',
    'diag.reset_btn': 'Retake test',
    'diag.footer_brand': '@cotocopositivo • Mental Clarity Thermometer',

    // Dia 1 Gratis
    'day1.pill': 'Live Sample • Day 01',
    'day1.eyebrow': 'Interactive Free Sample • Open Protocol',
    'day1.h1': 'Day 01 — Noise Cleanup & Single Priority',
    'day1.lead': 'Run the complete first day right here in your browser. Your checkmarks and notes are saved automatically on your device, no sign-up required.',
    'day1.save_badge': 'Auto-saved in this browser',
    'day1.block1_tag': 'Block 1 • Morning (5 min)',
    'day1.block1_title': 'Hydration & Single Inevitable Task',
    'day1.block1_c1': 'Drink 1 large glass of water before opening social media or messages.',
    'day1.block1_c2': 'Define the Single Inevitable Task that will make today worthwhile.',
    'day1.block1_label': 'My Single Inevitable Task Today:',
    'day1.block1_ph': 'E.g.: Finish client proposal before 11 AM',
    'day1.block2_tag': 'Block 2 • Afternoon (2 min)',
    'day1.block2_title': 'Cut 3 Noise Sources',
    'day1.block2_c1': 'Mute 3 distraction sources right now (chat groups, email notifications, or non-urgent app alerts).',
    'day1.block3_tag': 'Block 3 • Night (3 min)',
    'day1.block3_title': 'Concrete Win & Screen Disconnect',
    'day1.block3_c1': 'Record 1 concrete win from today (even a small one) to close your mind with a sense of progress.',
    'day1.block3_label': 'My Concrete Win Today:',
    'day1.block3_ph': 'E.g.: Finished my single task without checking my phone',
    'day1.block3_c2': 'Leave your phone charging out of reach from bed 30 minutes before sleep.',
    'day1.reset_btn': '↺ Clear Day 01 checkmarks',
    'day1.trail_title': 'Complete 30-Day Trail',
    'day1.trail_sub': 'Day 01 is already unlocked above. See the full 4-week structure included in the official protocol:',
    'day1.unlock_title': 'Ready to continue from Day 02 to Day 30?',
    'day1.unlock_desc': 'Get the printable 30-Day PDF Planner + mobile version + 7 guided 5-minute morning audios with lifetime access. Content in Portuguese (Brazil).',
    'day1.unlock_cta': '🔓 Unlock Full 30 Days + 7 Guided Audios (R$ 19,90 BRL)',
    'day1.unlock_meta': 'One-time payment • Instant email delivery • 7-day guarantee • Content in Portuguese (Brazil)',
    'day1.footer_brand': '@cotocopositivo • Live Sample Day 01',

    // Desafio 30 Dias
    'd30.pill': 'Desafio 30 Dias',
    'd30.eyebrow': 'Practical 5-Minute Morning Protocol',
    'd30.h1': 'Desafio 30 Dias de Clareza Mental: Printable Planner + Morning Audios',
    'd30.lead_html': 'Turn daily <strong>@cotocopositivo</strong> reflections into a measurable habit. No complex apps, no distractions — just you, paper, and clear direction.',
    'd30.feat1_title': 'Printable 30-Day PDF Planner',
    'd30.feat1_desc': 'Formatted in A4 for home printing plus a mobile-friendly version for quick reading.',
    'd30.feat2_title': '7 Guided 5-Min Audios',
    'd30.feat2_desc': 'Direct audio sessions to listen over coffee or on a morning walk, activating focus and calm.',
    'd30.feat3_title': 'Instant Lifetime Access',
    'd30.feat3_desc': 'Pay once and download the complete kit as many times as you want, at your own pace.',
    'd30.kit_eyebrow': 'Ready-to-Use Digital Material',
    'd30.kit_title': 'What you receive immediately after payment',
    'd30.kit_sub': 'Everything organized to download and start right away, without extra apps. Content in Portuguese (Brazil).',
    'd30.doc_top_l': '📄 A4 Document • 7 Pages',
    'd30.doc_top_r': 'Days 01–30',
    'd30.player_top_l': '🎧 Player • 7 Guided Audios',
    'd30.player_title': 'Audio 01 — Unlock the Morning',
    'd30.kit_li1_html': '<strong>📄 Practical PDF Guide (7 A4 Pages):</strong> Structured daily schedule for Days 01–30 ready for mobile or printing (in Portuguese).',
    'd30.kit_li2_html': '<strong>🎧 7 Guided Direction Audios:</strong> Short sessions to unlock your morning, cut mental noise, and stay consistent (in Portuguese).',
    'd30.kit_li3_html': '<strong>⚡ Instant Email Delivery + 7-Day Hotmart Guarantee:</strong> Access unlocked automatically seconds after payment confirmation.',
    'd30.offer_badge': 'Welcome Special Offer',
    'd30.price_anchor_html': 'From <s>R$ 47,00</s> for just',
    'd30.price_note': 'One-time payment in BRL • Instant delivery • Content in Portuguese (Brazil)',
    'd30.offer_cta': '⚡ Get My Kit for R$ 19,90 (BRL)',
    'd30.gift_cta': '🎁 Buy as a Gift for a Friend',
    'd30.disclosure_html': '<strong>ℹ️ Summary before checkout:</strong> Product <em>Desafio 30 Dias de Clareza Mental</em> • Price: <strong>R$ 19,90 (BRL)</strong> • Delivery: instant email access via Hotmart • <strong>Content in Portuguese (Brazil)</strong> • 7-day unconditional guarantee.',
    'd30.try_before_html': 'Want to try first? <a href="/diagnostico-mental" style="color: var(--accent); font-weight: 700;">Take 60s Thermometer</a> · <a href="/dia-1-gratis" style="color: var(--accent); font-weight: 700;">Try Day 01 Free</a>',
    'd30.guarantee_line': '🔒 Secure checkout • 7-day unconditional guarantee • Automatic email delivery',
    'd30.hotmart_note_html': 'Checkout is processed by Hotmart in BRL. Content delivered (PDF + audios) is in <strong>Portuguese (Brazil)</strong>.',
    'd30.trail_title': '🔥 Interactive 30-Day Trail (Daily Check-in)',
    'd30.trail_sub': 'Check off each completed day to track your streak directly on the site (auto-saved in your browser):',
    'd30.delivery_title': 'How delivery, access, and guarantee work',
    'd30.delivery_p1_html': '<strong>Instant delivery:</strong> after payment confirmation on Hotmart, you automatically receive the download link for the PDF Planner (printable A4 + mobile) and the 7 guided morning audios (in Portuguese).',
    'd30.delivery_p2_html': '<strong>Access &amp; guarantee:</strong> lifetime access to the digital kit, with a <strong>7-day unconditional guarantee</strong> via Hotmart.',
    'd30.faq_title': 'Frequently Asked Questions',
    'd30.faq1_q': 'How do I receive the kit after paying?',
    'd30.faq1_a': 'Automatic email delivery in under 1 minute after payment confirmation, with direct links to download the PDF Planner and listen to the 7 audios (Content in Portuguese).',
    'd30.faq2_q': 'Do I need to print it or can I use it on my phone?',
    'd30.faq2_a': 'It works both ways: you receive the A4 print-ready PDF plus a mobile-friendly version to read or fill out on your phone.',
    'd30.faq3_q': 'What if I do not like it?',
    'd30.faq3_a': 'You have a 7-day unconditional guarantee. If you feel it did not help your routine, request a full refund with one click.',
    'd30.faq4_q': 'How is it different from @cotocopositivo free videos?',
    'd30.faq4_a': 'Videos give the daily spark; the Kit gives you a sequential 30-day structure + 7 ad-free morning audios to turn inspiration into consistency.',
    'd30.footer_brand': '@cotocopositivo • Mental Clarity & Practical Habits',

    // Ofertas
    'ofr.tag': 'OFFERS',
    'ofr.badge': '💎 OFFICIAL CATALOG • FULL TRANSPARENCY',
    'ofr.h1': 'Choose the Ideal Protocol for Your Moment',
    'ofr.sub_html': 'All prices below are shown in <strong>Brazilian Real (BRL)</strong>, with a <strong>7-day unconditional guarantee</strong> and instant digital delivery via Hotmart. <strong>Content in Portuguese (Brazil).</strong>',
    'ofr.notice_title': 'ℹ️ Before heading to checkout:',
    'ofr.notice_desc_html': 'Checkout is securely processed by Hotmart. Delivered PDFs, audios, and materials are in <strong>Portuguese (Brazil)</strong>.',
    'ofr.c1_badge': '🧭 STEP 1 • FREE',
    'ofr.c1_title': 'Clarity Thermometer (60s)',
    'ofr.c1_desc': 'Map your mental overload level in 1 minute and get an immediate micro-action.',
    'ofr.c1_price_html': 'Free <span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">no sign-up</span>',
    'ofr.c1_cta': '🧭 Take Diagnosis (60s)',
    'ofr.c2_badge': '⭐ OFFICIAL PRODUCT • 30 DAYS',
    'ofr.c2_title': '30-Day Mental Clarity Challenge',
    'ofr.c2_desc': 'Complete 30-day sequential structure with printable PDF Planner (7 A4 pages) + 7 Guided Morning Audios (Content in Portuguese).',
    'ofr.c2_price_html': 'R$ 19,90 (BRL) <span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">one-time</span>',
    'ofr.c2_li1': 'Print-ready A4 PDF Planner (PT-BR)',
    'ofr.c2_li2': 'Full 4-week schedule (Days 01–30)',
    'ofr.c2_li3': 'Instant email delivery + 7-day guarantee',
    'ofr.c2_cta1': '✨ View Details & 30D Trail',
    'ofr.c2_cta2': 'Go to Checkout (BRL) ↗',
    'ofr.c2_cta3': '🎁 Buy as a Gift for a Friend',
    'ofr.c3_badge': '⚡ STEP 2 • FREE',
    'ofr.c3_title': 'Try Day 01 Free',
    'ofr.c3_desc': 'Practice the first protocol mission (Morning, Afternoon, and Night) right in your browser before deciding.',
    'ofr.c3_price_html': 'Free <span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">right in your browser</span>',
    'ofr.c3_cta': '⚡ Try Day 01 Free',
    'ofr.c4_badge': '✨ NEW • 26 DAYS (2 MIN/DAY)',
    'ofr.c4_title': 'O Alfabeto da Gratidão (A–Z)',
    'ofr.c4_desc': '26 practical mental clarity exercises without hype (PT | EN) + clean A4 PDF workbook. Try A, B, and C free.',
    'ofr.c4_price_html': 'R$ 14,90 (BRL) <span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">single</span>',
    'ofr.c4_cta1': '✨ Try A–C Free & Explore',
    'ofr.c4_cta2': 'Buy Now (BRL) ↗',
    'ofr.kits_badge': '📦 DIGITAL KITS • INSTANT DELIVERY',
    'ofr.kits_title': 'PDF Planners, Journals & Protocols',
    'ofr.kits_sub': 'Practical A4 PDF materials to print or use on mobile/tablet, with automatic Hotmart delivery and a 7-day guarantee (Content in Portuguese).',
    'ofr.k_price47_html': 'R$ 47,00 (BRL) <span style="font-size:0.78rem;font-weight:600;color:var(--text-muted);">one-time payment</span>',
    'ofr.k_price67_html': 'R$ 67,00 (BRL) <span style="font-size:0.78rem;font-weight:600;color:var(--text-muted);">one-time payment</span>',
    'ofr.k_cta': 'Get Kit (BRL) ↗',
    'ofr.k1_badge': '📘 E-BOOK + PLANNER',
    'ofr.k1_title': 'Kit E-book + Planner Express',
    'ofr.k1_desc': 'Practical PDF guide paired with a daily application planner to put the method into practice.',
    'ofr.k1_for_html': '<strong>Who it is for:</strong> anyone overwhelmed by endless to-do lists who wants to prioritize real deliverables.',
    'ofr.k1_inc_html': '<strong>What it includes:</strong> 4-chapter E-book (Weekly Audit, 1-3-5 Rule, Time Blocking &amp; Weekly Review) + Printable A4 Weekly &amp; Monthly Planner (3 pages, PT-BR).',
    'ofr.k2_badge': '🗓️ PRINTABLE A4 PDF',
    'ofr.k2_title': 'Planner Digital Imprimível Express',
    'ofr.k2_desc': 'Clean A4 PDF weekly, monthly, and daily planner ready to print or use on a tablet.',
    'ofr.k2_for_html': '<strong>Who it is for:</strong> anyone wanting to organize month, week, and day on paper (A4) or tablet with a single focus.',
    'ofr.k2_inc_html': '<strong>What it includes:</strong> A4 sheets with Monthly View, Weekly View (Top 3 priorities), Daily View (07h–21h blocks &amp; hydration), and Weekly Habit Tracker (3 pages, PT-BR).',
    'ofr.k3_badge': '🔥 CONSISTENCY',
    'ofr.k3_title': 'Desafio de Hábitos 21/30 Dias Express',
    'ofr.k3_desc': 'Structured 21- and 30-day roadmap with simple daily goals to build consistency without overload.',
    'ofr.k3_for_html': '<strong>Who it is for:</strong> anyone wanting to build consistency in one anchor habit without relying on motivation.',
    'ofr.k3_inc_html': '<strong>What it includes:</strong> 30-day daily trail (21-day milestone + consolidation to Day 30) with the 2-Minute Golden Rule, daily check-in, and weekly reviews (3 pages, PT-BR).',
    'ofr.k4_badge': '📊 WELL-BEING',
    'ofr.k4_title': 'Tracker de Hábitos e Humor Express',
    'ofr.k4_desc': 'Track energy, mood, sleep, and daily habits on a simple monthly A4 PDF visual map.',
    'ofr.k4_for_html': '<strong>Who it is for:</strong> anyone wanting to spot mood, energy, and consistency patterns on a single monthly sheet.',
    'ofr.k4_inc_html': '<strong>What it includes:</strong> Printable A4 sheet with a Monthly Grid for up to 10 habits (Days 1–31), Daily Mood &amp; Energy Scale (5 levels), and Monthly Synthesis (1 page, PT-BR).',
    'ofr.k5_badge': '🌙 SLEEP & CALM',
    'ofr.k5_title': 'Diário de Sono e Ansiedade Express',
    'ofr.k5_desc': 'Log sleep schedules, daily triggers, and evening wind-down techniques in a guided PDF journal.',
    'ofr.k5_for_html': '<strong>Who it is for:</strong> anyone with a racing mind at night looking to improve sleep hygiene and reduce agitation.',
    'ofr.k5_inc_html': '<strong>What it includes:</strong> Sleep Hygiene Checklist, 4 practical techniques (4-7-8 Breathing, Box Breathing, 5-4-3-2-1 Grounding &amp; Brain Dump) + weekly sleep &amp; trigger log (2 pages, PT-BR).',
    'ofr.k6_badge': '🧘 PDF ONLY',
    'ofr.k6_title': 'Pack de Meditações Guiadas Express',
    'ofr.k6_desc': '7 guided PDF scripts for focus, breathing, and relaxation (reading/PDF format, no audio).',
    'ofr.k6_for_html': '<strong>Who it is for:</strong> anyone looking for short 5-minute scripts for morning focus, work breaks, and bedtime wind-down.',
    'ofr.k6_inc_html': '<strong>What it includes:</strong> 7 complete timed PDF scripts (Morning Focus, Midday Anti-Anxiety Pause, 4-7-8 Breathing, 5-4-3-2-1 Grounding, Body Scan, Worry Release &amp; Deep Sleep Relaxation — PDF reading only, 3 pages, PT-BR).',
    'ofr.gar_badge': '💬 DELIVERY & GUARANTEE',
    'ofr.gar_title': 'How You Receive It & Your Guarantee',
    'ofr.gar1_t': '1. Instant Access',
    'ofr.gar1_d': 'As soon as payment is approved, Hotmart sends the access and download link directly to your email.',
    'ofr.gar2_t': '2. 7-Day Guarantee',
    'ofr.gar2_d': 'Try the entire kit for 7 days. If it does not fit your routine, request a full refund directly on Hotmart.',
    'ofr.gar3_t': '3. Not sure which to pick?',
    'ofr.gar3_d_html': 'Take the <a href="/diagnostico-mental" style="color:var(--cyan);text-decoration:underline;">free 60s Thermometer</a> and get the exact recommendation for your moment.',
    'ofr.footer_html': '🌿 <strong>@cotocopositivo</strong> • Mental Clarity, Neuroscience &amp; Practical Habits',

    // Biblioteca
    'bib.tag': 'LIBRARY',
    'bib.nl_badge': '🎁 EXCLUSIVE GIFT • BOOK CLUB',
    'bib.nl_title': 'Pack: Top 10 Lessons from Positive Masters',
    'bib.nl_desc_html': 'Get our weekly <em>IA Explica</em> curation and unlock instant download of the special PDF with 10 essential principles (in Portuguese).',
    'bib.nl_ph': 'Enter your best email...',
    'bib.nl_aria': 'Your best email',
    'bib.nl_btn': '⬇️ Unlock PDF Pack Now',
    'bib.poll_badge': '🗳️ LIVE POLL • 1 CLICK',
    'bib.poll_title': 'Next IA Explica Book',
    'bib.poll_sub': 'Choose which book you want broken down into 3 Levels and 4 Pillars in the next episode:',
    'bib.poll_total_0': '0 votes',
    'bib.shelf_badge': '📚 AUTO SHELF • IA EXPLICA',
    'bib.shelf_title': 'Official Library & The 4 Pillars of Each Book',
    'bib.shelf_sub_html': 'Every book recommended in <em>IA Explica</em> episodes is gathered here with its 4 practical pillars and direct links.',
    'bib.search_ph': '🔍 Search book, author, or topic...',
    'bib.search_aria': 'Search the library',
    'bib.shelf_loading': 'Interactive shelf with curated books from IA Explica episodes.',
    'bib.story_badge': '💡 COMMUNITY COLLABORATION',
    'bib.story_title': 'Suggest a Real Positive Story',
    'bib.story_sub_html': 'Know an inventor, scientist, book, or overcoming story that deserves an <em>IA Explica</em> episode? Send your suggestion to our editorial queue.',
    'bib.story_cat_aria': 'Story category',
    'bib.cat_innovation': 'Innovation',
    'bib.cat_mindset': 'Mindset',
    'bib.cat_habits': 'Habits',
    'bib.cat_biographies': 'Biographies',
    'bib.story_title_ph': 'Story title or topic (e.g., How Ada Lovelace imagined programming)...',
    'bib.story_ref_ph': 'Inventor, person, or reference book...',
    'bib.story_author_ph': 'Your name or @ (optional)',
    'bib.story_reason_ph': 'Why can this positive story brighten someone’s day?',
    'bib.story_btn': '🚀 Submit Suggestion for Curation (+15 pts)',
    'bib.guides_badge': '⚡ OFFICIAL DIGITAL GUIDES • @COTOCOPOSITIVO',
    'bib.guides_title': 'Exclusive Ecosystem Protocols',
    'bib.guides_sub': 'Practical materials designed to accelerate your mental clarity, routine, and productivity (Content in Portuguese).',
    'bib.g1_badge': '🌟 MAIN GUIDE • HOTMART',
    'bib.g1_title': 'The Practical Guide to Changing Your Life',
    'bib.g1_desc': 'Complete 3-step method (Morning, Day, and Night) to reprogram your routine with neuroplasticity, clean focus, and sustainable well-being (PT-BR).',
    'bib.g1_li1': '1. Screen-free morning activation and clean dopamine',
    'bib.g1_li2': '2. Resilience blocks and deep focus during the day',
    'bib.g1_li3': '3. Neural wind-down and restorative sleep',
    'bib.g1_li4': '4. Practical checklists for immediate use',
    'bib.g1_cta1': 'Get Guide on Hotmart ↗',
    'bib.g1_cta2': 'View Details',
    'bib.g2_badge': '⚡ PLANNER & AUDIOS • HOTMART',
    'bib.g2_title': '30-Day Mental Clarity Challenge',
    'bib.g2_desc': '5 minutes a day to silence noise, organize priorities, and act consistently through daily missions and 7 guided audios (PT-BR).',
    'bib.g2_li1': '1. Printable A4 PDF Planner + mobile version',
    'bib.g2_li2': '2. 30 practical missions across 4 weeks',
    'bib.g2_li3': '3. 30-day visual tracker + daily template sheet',
    'bib.g2_li4': '4. 7 guided 5-minute morning audios',
    'bib.g2_cta1': 'Get for R$ 19,90 (BRL) ↗',
    'bib.g2_cta2': 'View Details',
    'bib.footer_html': '🌿 <strong>@cotocopositivo</strong> • Auto Shelf & Official Guides',

    // Jogos
    'jog.tag': 'TOOLS',
    'jog.badge': '🧩 COGNITIVE TRAINING & POSITIVITY',
    'jog.h1': 'Tools & Mini-Games Gallery',
    'jog.sub': 'Pick a quick activity to recharge your energy, exercise your mind, and collect Positive Coins.',
    'jog.search_ph': 'Search tool (e.g., hangman, memory, quiz, word)...',
    'jog.play': 'Play Now',
    'jog.practice': 'Practice Now',
    'jog.start': 'Start',
    'jog.open_cookie': 'Open Cookie',
    'jog.spin': 'Spin Now',
    'jog.g1_t': 'Positivity Stop',
    'jog.g1_d': 'Answer positive categories before time runs out.',
    'jog.g2_t': 'Positivity Hangman',
    'jog.g2_d': 'Swap negative thoughts for lighter alternatives.',
    'jog.g3_t': 'Memory of Affection',
    'jog.g3_d': 'Match pairs of warm emotions and attitudes.',
    'jog.g4_t': 'Positivity Quiz',
    'jog.g4_d': 'Test how to respond with resilience to daily challenges.',
    'jog.g5_t': 'Positive Mini-Game',
    'jog.g5_d': 'Collect good energy and dodge daily stress.',
    'jog.g6_t': 'Magic Moment',
    'jog.g6_d': 'Guided breathing and affirmation practice for the present.',
    'jog.g7_t': 'Positive Simulation',
    'jog.g7_d': 'Cultivate your inner garden by tending to your choices.',
    'jog.g8_t': 'Word Search',
    'jog.g8_d': 'Find words that bring calm and strength.',
    'jog.g9_t': 'Fortune Cookie',
    'jog.g9_d': 'Crack the cookie and receive an inspiring message.',
    'jog.g10_t': 'Positive Wordle',
    'jog.g10_d': 'Guess the positive word of the day in a few tries.',
    'jog.g11_t': 'Good Energy Catcher',
    'jog.g11_d': "Catch healthy habits with Cotoco Positivo's basket.",
    'jog.g12_t': 'Wheel of Transformation',
    'jog.g12_d': 'Spin the wheel and discover a micro-action for your day.',
    'jog.footer_counter_html': '✨ <span id="visitor-counter-value">66</span> positive visits',
    'jog.xp_badge': '⚡ PORTAL RANKS & POINTS',
    'jog.xp_title': 'How Points & Ranks Work',
    'jog.xp_desc': 'Your progress is saved automatically in your browser as you explore IA Explica and the Library:',
    'jog.xp_li1_html': '<strong>+15 pts</strong> when reading an IA Explica episode',
    'jog.xp_li2_html': '<strong>+25 pts</strong> when completing an episode Lightning Quiz',
    'jog.xp_li3_html': '<strong>+10 pts</strong> when downloading a Pocket Summary (1080×1920)',
    'jog.xp_li4_html': '<strong>+15 pts</strong> when submitting a story suggestion in the Library',
    'jog.xp_ranks_html': '<strong>Ranks:</strong> 🌱 Visitor (0–29 pts) → ⚡ Beginner (30–79 pts) → 🦉 Sage (80–149 pts, intermediate milestone) → 👑 Positive Master (150+ pts, unlocks the <a href="/certificado.html" style="color:var(--gold);text-decoration:underline;">Positive Master Certificate</a>).',
    'jog.cta_badge': '✨ FULL PROTOCOL • 30 DAYS',
    'jog.cta_title': 'Want the complete protocol? Explore the 30-Day Challenge',
    'jog.cta_desc': 'Turn your daily practice into a 30-day structured trail with printable A4 PDF Planner + 7 guided morning audios and a 7-day unconditional guarantee.',
    'jog.cta_btn1': '💎 View Official Offers',
    'jog.cta_btn2': '✨ Explore 30-Day Challenge',

    // Comunidade
    'com.tag': 'COMMUNITY',
    'com.badge': '🤝 COMMUNITY & PURPOSE',
    'com.h1': '@cotocopositivo Community',
    'com.sub': 'Building an independent ecosystem to transform daily routines through lightness, neuroplasticity, and everyday self-care.',
    'com.mission_t': 'Our Core Mission',
    'com.mission_d_html': '<strong>CotocoPositivo</strong> was born with the genuine goal of bringing positivity, mental clarity, and accessible tools to as many people as possible — without intrusive ads.',
    'com.wall_t': '💛 Community Gratitude Wall',
    'com.wall_sub': 'Share in one sentence something good you are grateful for today:',
    'com.wall_ph': 'E.g.: Grateful for waking up healthy and energized...',
    'com.wall_btn': 'Post to Wall',
    'com.wall_p1': '✨ "Grateful for every conscious breath in the middle of a busy day."',
    'com.wall_p2': '🌱 "Grateful for the chance to restart my habits with more kindness."',
    'com.wall_p3': '☕ "Grateful for the quiet morning and my warm coffee."',
    'com.sup_badge': '💎 SUPPORT THE ECOSYSTEM',
    'com.sup_t': 'Support the Ecosystem',
    'com.sup_d_html': 'Every contribution helps keep free projects running, create new <em>IA Explica</em> episodes, and build new tools.',
    'com.sup_q': 'Want to support the project or explore official protocols?',
    'com.sup_cta1': '✨ View Official Protocols',
    'com.sup_cta2': '📩 Contact & Support',

    // Sobre / Media Kit
    'sob.tag': 'MEDIA KIT',
    'sob.badge': '🤖 LIVE MEDIA KIT • PURPOSE & IMPACT',
    'sob.h1': '@cotocopositivo Ecosystem',
    'sob.sub': 'We combine applied neuroscience, ethical AI, and practical digital well-being tools to turn complex knowledge into daily micro-actions accessible to anyone.',
    'sob.kpi1_l': 'PORTAL EPISODES',
    'sob.kpi1_d': 'IA Explica Series (#053–#059 • 3 Levels + Quiz)',
    'sob.kpi2_l': 'CURATED BOOKS',
    'sob.kpi2_d': 'With 4 Pillars & Official Links',
    'sob.kpi3_l': 'TOOLS & GAMES',
    'sob.kpi3_d_html': '<span data-tools-count>12</span> Free Interactive Tools',
    'sob.kpi4_l': 'MULTI-PLATFORM REACH',
    'sob.kpi4_d': 'YouTube, Spotify, Substack, IG, TikTok, FB, PWA Portal',
    'sob.form_badge': '🤝 PARTNERSHIPS, SPONSORSHIPS & TALKS',
    'sob.form_t': 'Direct Contact for Brands & Events',
    'sob.form_sub_html': 'Want to bring the <strong>@cotocopositivo</strong> ecosystem to your company, tech/well-being event, or educational campaign? Fill out below to prepare your proposal:',
    'sob.name_ph': 'Your name / company...',
    'sob.email_ph': 'Corporate or personal email...',
    'sob.msg_ph': 'Tell us briefly about your idea, timeline, or event...',
    'sob.submit': '📩 Prepare Partnership Proposal',
    'sob.footer_html': '🌿 <strong>@cotocopositivo</strong> • Live Media Kit & Partnerships',

    // Contato
    'cnt.tag': 'CONTACT',
    'cnt.badge': '📩 SUPPORT & SERVICE',
    'cnt.h1': 'Contact & Student Support',
    'cnt.sub': 'Questions about Hotmart PDF/audio access, refunds, partnerships, or suggestions? Send a message below or reach out via official channels.',
    'cnt.name_ph': 'Your name...',
    'cnt.email_ph': 'Your reply email...',
    'cnt.msg_ph': 'Describe your question or request...',
    'cnt.submit': '📩 Submit Request',
    'cnt.acc_badge': '☁️ LIGHTWEIGHT EMAIL ACCOUNT',
    'cnt.acc_t': 'Save or Restore Progress in Another Browser',
    'cnt.acc_sub': 'Link your email to generate a portable code with your points, quizzes, certificate, and 30-day trail — so you never lose progress when switching devices.',
    'cnt.acc_ph': 'Your email (e.g., you@email.com)',
    'cnt.acc_export': '💾 Generate Backup Code',
    'cnt.acc_box_ph': 'Paste your backup code here to restore in another browser...',
    'cnt.acc_import': '📥 Restore Progress from Code',
    'cnt.footer_html': '🌿 <strong>@cotocopositivo</strong> • Contact &amp; Support',

    // Privacidade
    'prv.tag': 'PRIVACY',
    'prv.badge': '🔒 LGPD & TRANSPARENCY',
    'prv.h1': 'Privacy Policy',
    'prv.updated': 'Last updated: 2026',
    'prv.s1_t': '1. Browser-Stored Data',
    'prv.s1_d_html': 'The <strong>@cotocopositivo</strong> portal uses <code>localStorage</code> to save your quiz progress, positive coins, daily streak, and Desafio 30 Dias checklist directly on your device. You can clear or export this data at any time.',
    'prv.s2_t': '2. Cookies & Analytics',
    'prv.s2_d': 'We use aggregated analytics tools (Google Analytics 4 and Microsoft Clarity) to understand which tools and content are most helpful, without selling or sharing personal data with third parties.',
    'prv.s3_t': '3. Payments & Digital Products',
    'prv.s3_d_html': 'Purchases of digital protocols are securely processed by <strong>Hotmart</strong>, which maintains its own privacy policy and payment data handling.',
    'prv.s4_t': '4. Your Rights',
    'prv.s4_d_html': 'To request clarification, data removal, or support, visit our <a href="/contato" style="color:var(--cyan);text-decoration:underline;">Contact &amp; Support</a> page.',
    'prv.footer_html': '🌿 <strong>@cotocopositivo</strong> • Privacy &amp; Transparency',

    // Termos
    'trm.tag': 'TERMS',
    'trm.badge': '📜 TERMS OF USE',
    'trm.h1': 'Terms & Conditions of Use',
    'trm.updated': 'Last updated: 2026',
    'trm.s1_t': '1. Educational Purpose',
    'trm.s1_d_html': 'All <strong>@cotocopositivo</strong> content (IA Explica episodes, interactive tools, diagnoses, and practical guides) is for educational and personal organization purposes. It does not replace professional medical, psychological, or psychiatric care.',
    'trm.s2_t': '2. Digital Products & Guarantee',
    'trm.s2_d': 'Paid protocols are delivered digitally via Hotmart with a 7-day unconditional guarantee after purchase.',
    'trm.s3_t': '3. Intellectual Property',
    'trm.s3_d': 'Materials, scripts, audios, and PDFs are licensed exclusively for personal use by the buyer; commercial redistribution without authorization is prohibited.',
    'trm.footer_html': '🌿 <strong>@cotocopositivo</strong> • Terms of Use',

    // Ebook
    'ebk.tag': 'PRODUCTS',
    'ebk.badge': 'COMPLETE PRACTICAL METHOD',
    'ebk.h1': 'Simple Well-Being Techniques in 3 Steps',
    'ebk.sub': 'Transforming your routine into 3 simple, actionable steps to regain energy, clarity, and peace of mind. Content in Portuguese (Brazil).',
    'ebk.s1_t': '☀️ 1. Morning: Activation & Focus',
    'ebk.s1_d': 'Conscious hydration, natural sunlight exposure, and a screen-free routine to prime your brain with clean dopamine.',
    'ebk.s2_t': '⚡ 2. Day: Resilience & Agility',
    'ebk.s2_d': 'Productive focus blocks, active breaks, and cognitive reframing to neutralize mental overload.',
    'ebk.s3_t': '🌙 3. Night: Deep Sleep',
    'ebk.s3_d': 'Nervous system wind-down, consistent sleep hygiene, and closing the day with positive reflection.',
    'ebk.banner_sub': 'OFFICIAL HOTMART PLATFORM • CONTENT IN PORTUGUESE (BRAZIL)',
    'ebk.banner_t': 'Access the full course / e-book now',
    'ebk.banner_cta': 'Get Access on Hotmart ↗',
    'ebk.c1_badge': '⚡ DESAFIO 30 DIAS • HOTMART',
    'ebk.c1_t': 'Desafio 30 Dias de Clareza Mental',
    'ebk.c1_d': 'Printable A4 Planner + 30 practical missions + 7 guided morning audios (R$ 19,90 BRL • Content in Portuguese).',
    'ebk.c1_cta': 'Explore Challenge ↗',
    'ebk.c2_badge': '📚 AMAZON BOOKS',
    'ebk.c2_t': 'Official IA Explica Curation',
    'ebk.c2_d_html': 'Books featured in <em>IA Explica</em> episodes: Atomic Habits, Thinking Fast and Slow, The One Thing, and Dopamine Nation.',
    'ebk.c2_cta': 'View Books on Amazon ↗',
    'ebk.c3_badge': '🎙️ IA EXPLICA',
    'ebk.c3_t': 'Episodes & Summaries',
    'ebk.c3_d': 'Every IA Explica episode includes the recommended book and 3 learning levels right on the portal.',
    'ebk.c3_cta': 'Explore Episodes'
  };

  function getInitialLang() {
    try {
      var params = new URLSearchParams(root.location.search || '');
      var q = (params.get('lang') || '').toLowerCase();
      if (q === 'en' || q === 'pt') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') return saved;
    } catch (_e) {}
    return 'pt';
  }

  function t(key, ptFallback) {
    var lang = getCurrentLang();
    if (lang === 'en' && EN_DICT[key]) return EN_DICT[key];
    return ptFallback !== undefined ? ptFallback : key;
  }

  var currentLang = getInitialLang();

  function getCurrentLang() {
    return currentLang;
  }

  function applyPageMeta(lang) {
    var path = (root.location && root.location.pathname) || '/';
    var meta = PAGE_META[path];
    if (!meta) return;

    if (!root.__cotocoPtTitle) {
      root.__cotocoPtTitle = document.title;
    }
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl && !root.__cotocoPtDesc) {
      root.__cotocoPtDesc = descEl.getAttribute('content') || '';
    }

    if (lang === 'en') {
      document.title = meta.title;
      if (descEl && meta.description) descEl.setAttribute('content', meta.description);
    } else {
      document.title = root.__cotocoPtTitle;
      if (descEl && root.__cotocoPtDesc !== undefined) descEl.setAttribute('content', root.__cotocoPtDesc);
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i += 1) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      if (!el.hasAttribute('data-i18n-pt')) {
        el.setAttribute('data-i18n-pt', el.textContent);
      }
      if (currentLang === 'en' && EN_DICT[key]) {
        el.textContent = EN_DICT[key];
      } else {
        el.textContent = el.getAttribute('data-i18n-pt');
      }
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var h = 0; h < htmlNodes.length; h += 1) {
      var hel = htmlNodes[h];
      var hkey = hel.getAttribute('data-i18n-html');
      if (!hel.hasAttribute('data-i18n-html-pt')) {
        hel.setAttribute('data-i18n-html-pt', hel.innerHTML);
      }
      if (currentLang === 'en' && EN_DICT[hkey]) {
        hel.innerHTML = EN_DICT[hkey];
      } else {
        hel.innerHTML = hel.getAttribute('data-i18n-html-pt');
      }
    }

    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < phNodes.length; p += 1) {
      var pel = phNodes[p];
      var pkey = pel.getAttribute('data-i18n-placeholder');
      if (!pel.hasAttribute('data-i18n-ph-pt')) {
        pel.setAttribute('data-i18n-ph-pt', pel.getAttribute('placeholder') || '');
      }
      if (currentLang === 'en' && EN_DICT[pkey]) {
        pel.setAttribute('placeholder', EN_DICT[pkey]);
      } else {
        pel.setAttribute('placeholder', pel.getAttribute('data-i18n-ph-pt'));
      }
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria-label]');
    for (var a = 0; a < ariaNodes.length; a += 1) {
      var ael = ariaNodes[a];
      var akey = ael.getAttribute('data-i18n-aria-label');
      if (!ael.hasAttribute('data-i18n-aria-pt')) {
        ael.setAttribute('data-i18n-aria-pt', ael.getAttribute('aria-label') || '');
      }
      if (currentLang === 'en' && EN_DICT[akey]) {
        ael.setAttribute('aria-label', EN_DICT[akey]);
      } else {
        ael.setAttribute('aria-label', ael.getAttribute('data-i18n-aria-pt'));
      }
    }

    document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';
    applyPageMeta(currentLang);

    var btns = document.querySelectorAll('.cotoco-lang-btn');
    for (var j = 0; j < btns.length; j += 1) {
      var btnLang = btns[j].getAttribute('data-lang');
      var active = btnLang === currentLang;
      btns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
      btns[j].style.opacity = active ? '1' : '0.58';
      btns[j].style.fontWeight = active ? '800' : '600';
      btns[j].style.textDecoration = active ? 'underline' : 'none';
    }

    for (var k = 0; k < listeners.length; k += 1) {
      try { listeners[k](currentLang); } catch (_e) {}
    }
  }

  function injectStyles() {
    if (document.getElementById('cotoco-i18n-styles')) return;
    var style = document.createElement('style');
    style.id = 'cotoco-i18n-styles';
    style.textContent = [
      '.cotoco-lang-switch{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:rgba(15,23,42,0.06);font-size:0.78rem;line-height:1;margin-left:6px;flex-shrink:0;}',
      '.cotoco-lang-btn{background:none;border:none;color:inherit;cursor:pointer;padding:2px 3px;font:inherit;letter-spacing:0.04em;}',
      '.cotoco-lang-sep{opacity:0.4;user-select:none;}'
    ].join('');
    document.head.appendChild(style);
  }

  function mountSwitcher() {
    injectStyles();
    if (document.querySelector('.cotoco-lang-switch')) return;

    var container =
      document.querySelector('.nav-links') ||
      document.querySelector('.topbar-inner') ||
      document.querySelector('.nav-bar') ||
      document.querySelector('header') ||
      document.body;
    if (!container) return;

    var wrap = document.createElement('div');
    wrap.className = 'cotoco-lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language selector PT / EN');
    wrap.innerHTML =
      '<button type="button" class="cotoco-lang-btn" data-lang="pt" aria-pressed="true">PT</button>' +
      '<span class="cotoco-lang-sep">|</span>' +
      '<button type="button" class="cotoco-lang-btn" data-lang="en" aria-pressed="false">EN</button>';

    container.appendChild(wrap);

    var buttons = wrap.querySelectorAll('.cotoco-lang-btn');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function () {
        var next = this.getAttribute('data-lang') || 'pt';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_e) {}
        applyLanguage(next);
      });
    }
  }

  function onLanguageChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function trackCtaClick(destination, label) {
    if (typeof root.gtag !== 'function') return;
    root.gtag('event', 'cta_click', {
      site: 'cotocopositivo',
      page: (root.location && root.location.pathname) || '/',
      destination: String(destination || label || 'cta').slice(0, 200)
    });
  }

  function initCtaTracking() {
    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest
        ? ev.target.closest('a, button')
        : null;
      if (!target) return;
      var href = target.getAttribute('href') || '';
      var isCheckoutOrCta =
        href.indexOf('pay.hotmart.com') !== -1 ||
        href.indexOf('go.hotmart.com') !== -1 ||
        href.indexOf('/desafio-30-dias') === 0 ||
        href.indexOf('/dia-1-gratis') === 0 ||
        href.indexOf('/diagnostico-mental') === 0 ||
        href.indexOf('/ofertas') === 0 ||
        href.indexOf('/alfabeto-da-gratidao') === 0 ||
        target.hasAttribute('data-checkout-desafio') ||
        target.hasAttribute('data-checkout-alfabeto') ||
        target.hasAttribute('data-cta') ||
        target.classList.contains('btn-gold') ||
        target.classList.contains('btn-emerald');
      if (!isCheckoutOrCta) return;
      var dest = href || target.id || (target.textContent || '').trim().slice(0, 80);
      trackCtaClick(dest, target.id);
    }, { capture: true, passive: true });
  }

  function initI18n() {
    mountSwitcher();
    applyLanguage(getInitialLang());
    initCtaTracking();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
  } else {
    initI18n();
  }

  root.CotocoI18n = {
    applyLanguage: applyLanguage,
    getLanguage: getCurrentLang,
    getInitialLang: getInitialLang,
    t: t,
    onLanguageChange: onLanguageChange,
    EN_DICT: EN_DICT
  };
})(typeof window !== 'undefined' ? window : globalThis);
