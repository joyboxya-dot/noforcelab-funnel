/* NoForceLab — Plateau Check (English only · USD only)
   Built from 154 real 1:1 diet coaching chats · 8 steps (7 questions + 1 safety check-in).
   This file is only for the English/USD page. There is no language switch code.
   With ?mode=paywall the result shows the #1 cause title only; the rest is blurred behind an unlock CTA. */
(function () {
  'use strict';

  var GA_ID = 'G-FV0WCYQ48Y';
  var BOOK_URL = 'https://noforcelab.gumroad.com/l/effortless-diet';
  var FREE_URL = 'https://noforcelab.gumroad.com/l/free-starter';
  /* When checkout opens, put the payment link here. While it is empty, the paywall is a preview unlock. */
  var CHECKOUT_URL = '';

  var LANG = 'en';
  var MODE = 'full';
  try {
    if (new URLSearchParams(window.location.search).get('mode') === 'paywall') MODE = 'paywall';
  } catch (err) { /* ignore */ }

  /* ------------------------------------------------------------------ UI copy */

  var UI = {
    causeEyebrow: '#1 cause',
    clearEyebrow: 'Your check',
    stuckLabels: {
      lt2w: 'Stuck under 2 weeks',
      w2_4: 'Stuck 2–4 weeks',
      m1_2: 'Stuck 1–2 months',
      gt2m: 'Stuck 2+ months',
      gained: 'Creeping up'
    },
    evidencePrefix: 'Based on 154 real 1:1 diet coaching chats · ',
    knownLabel: 'The part you already know',
    twistLabel: 'The twist nobody tells you',
    secondaryLabel: 'Also showing up',
    divLabel: 'Timing exceptions for you',
    divSub: 'Where the usual rule changes',
    doLabel: 'Next 48 hours',
    divFallback: 'Try just this one thing for 3–4 days, then run this check again',
    safetyTitle: 'First, your safety',
    safetyLead: 'Your answers show signs of disordered eating or crisis. This report is not a diagnosis — the cause below is just a reference. You don’t have to carry this alone; reach out to one of these:',
    safetyList: [
      '<strong>988</strong> — Suicide &amp; Crisis Lifeline. Call or text, 24/7 (US).',
      '<strong>1-866-662-1235</strong> — National Alliance for Eating Disorders helpline, Mon–Fri, 9am–7pm ET.',
      '<strong>Text ALLIANCE to 741741</strong> — free, 24/7 crisis text support.',
      'In immediate danger? Call <strong>911</strong>.'
    ],
    safetyNote: 'This page won’t suggest fasting or cutting food. Please talk with a doctor or therapist before changing how you eat.'
  };

  /* ------------------------------------------------------------------ steps */

  var STEPS = [
    {
      id: 'stuck', kind: 'single',
      label: 'How long',
      prompt: 'How long has the scale been stuck?',
      options: [
        { id: 'lt2w', label: 'Less than 2 weeks' },
        { id: 'w2_4', label: '2–4 weeks' },
        { id: 'm1_2', label: '1–2 months' },
        { id: 'gt2m', label: '2+ months' },
        { id: 'gained', label: 'It’s crept up instead' }
      ]
    },
    {
      id: 'carb_meal', kind: 'single',
      label: 'Carbs & meals',
      prompt: 'How are your meals looking lately?',
      options: [
        { id: 'low_carb', label: 'I’ve cut way back on carbs (rice, bread, noodles)' },
        { id: 'skip_meal', label: 'I skip meals or push them into one big meal' },
        { id: 'fasting', label: 'I fast or go long stretches without eating' },
        { id: 'regular', label: 'Carbs and protein, regular meals' }
      ]
    },
    {
      id: 'salt', kind: 'single',
      label: 'Salt & water',
      prompt: 'How much salt water (a pinch of sea salt in water) do you drink?',
      options: [
        { id: 'none', label: 'Almost never' },
        { id: 'rare', label: 'Now and then' },
        { id: 'daily_low', label: 'Most days, 1–2 cups' },
        { id: 'daily_ok', label: 'Daily, 2+ cups' }
      ]
    },
    {
      id: 'sleep', kind: 'single',
      label: 'Sleep & caffeine',
      prompt: 'What’s your sleep like these days?',
      options: [
        { id: 'short', label: 'Under 6 hours, or I wake up a lot' },
        { id: 'late_caffeine', label: 'I go to bed late and still have coffee or kombucha in the evening' },
        { id: 'irregular', label: 'My sleep and wake times are all over the place' },
        { id: 'ok', label: 'About 7 hours, pretty regular' }
      ]
    },
    {
      id: 'gut', kind: 'single',
      label: 'Stomach',
      prompt: 'How often does your stomach feel off after meals?',
      options: [
        { id: 'often', label: 'Often — bloated or burning' },
        { id: 'sometimes', label: 'Sometimes' },
        { id: 'rare', label: 'Rarely' }
      ]
    },
    {
      id: 'cycle', kind: 'single',
      label: 'Cycle',
      prompt: 'Where are you in your cycle right now?',
      options: [
        { id: 'pre', label: 'Before or during my period' },
        { id: 'ovulation', label: 'Around ovulation (about 2 weeks after my period)' },
        { id: 'post', label: 'After my period, or it doesn’t seem to matter' },
        { id: 'na', label: 'Not applicable (menopause, pregnant, etc.)' }
      ]
    },
    {
      id: 'signals', kind: 'multi',
      label: 'Hunger, nights, stress',
      prompt: 'Lately, which of these sound like you? Pick all that apply.',
      help: 'Pick as many as fit',
      options: [
        { id: 'fake_hunger', label: 'Not really hungry, but I keep wanting a snack' },
        { id: 'night_sweet', label: 'I crave sweets or a late-night snack' },
        { id: 'stress_eat', label: 'Stress is high, and that’s when I overeat' },
        { id: 'shame_restrict', label: 'I feel guilty after eating and eat even less the next day' },
        { id: 'allow_rebound', label: 'I tell myself it’s fine, eat freely, then regret it' },
        { id: 'scale_anxiety', label: 'The number on the scale decides my mood' },
        { id: 'none', label: 'None of these', exclusive: true }
      ]
    },
    {
      id: 'safety', kind: 'safety',
      label: 'Safety check',
      prompt: 'One last check — any of these sound familiar?',
      help: 'Be honest — if any fit, your result will show where to get support at the top.',
      items: [
        { key: 'purge', label: 'After eating, I often feel like throwing up' },
        { key: 'chew_spit', label: 'I’ve chewed food and spit it out because I was afraid of gaining' },
        { key: 'self_harm', label: 'I’ve felt so low that I’ve thought about hurting myself' }
      ],
      no: 'No',
      yes: 'Yes'
    }
  ];

  /* ------------------------------------------------------------------ causes */

  var CAUSES = {
    carb_salt_gap: {
      name: 'Carbs and salt both running low',
      title: 'Carbs and salt are both running low',
      known: 'You already know the “cut carbs” part. What you keep skipping is the other half: you drop the rice, sip plain water, and wonder why you’re puffier and hungrier by 4 p.m. The skipping is what makes it bigger.',
      twist: 'Here’s the bit that rarely gets said: when carbs drop, water goes with them — and if salt is low too, your body clamps down on whatever water is left. Eating less makes you puffier, and hunger turns into a vague “am I even hungry?” hum. The coach’s first move with low-carb days: raise the salt-water cups (a pinch of sea salt in a glass of water), not lower them.',
      evidence: 'carbs + salt combo in 82 consultations',
      do: ['When you feel like nibbling or you’re thirsty, drink a cup of salt water (a pinch of sea salt in a glass of water) — same strength, usually 2–3 cups a day', 'Make the next meal a full one, with one carb (rice, sweet potato, bread) back in'],
      dont: 'Trying to push through on plain water, or cutting carbs further'
    },
    restrict_rebound: {
      name: 'Eating less, body holding on',
      title: 'The less you eat, the more your body holds on',
      known: 'You already know the rule “eat less, lose weight.” So when the scale stops, you eat even less. That’s the part that’s making it worse, not better.',
      twist: 'Here’s what the chats show: days of barely eating and the scale still not moving isn’t a willpower problem — your body has switched to saving mode. The coach heard “three days of barely eating and not even a pound” over and over, and the first thing she did was not cut more. She made one meal a full one. Stopping the starve is step one.',
      evidence: 'restriction and fasting — the most-discussed theme in the chats',
      do: ['Make one meal full — what you actually want, with vinegar before it', 'Stop stretching fasts; eat the meal you skipped'],
      dont: 'Making up for it the next day by skipping or cutting back'
    },
    sleep_caffeine: {
      name: 'Short sleep opens appetite first',
      title: 'Short sleep is opening your appetite first',
      known: 'You know bad sleep isn’t helping. Yet the evening coffee or kombucha is still there — the one you don’t count as a habit. That’s the one that comes back as sugar cravings tomorrow.',
      twist: 'The piece people miss: short sleep turns appetite up before anything else. Evening coffee and kombucha shake your sleep and return as next-day hunger. Today isn’t about the menu. It’s about getting to bed 30 minutes earlier.',
      evidence: 'sleep checked in 93 consultations · caffeine theme in 188',
      do: ['Cut coffee and kombucha 8 hours before bed', 'Go to bed 30 minutes earlier tonight — sleep before menu'],
      dont: 'Pushing through a tired day on sweets and more coffee'
    },
    gut_reflex: {
      name: 'An unsettled stomach comes first',
      title: 'An unsettled stomach is blurring the signals',
      known: '“My stomach’s just off” — and then you take vinegar on an empty stomach anyway. That’s the part that keeps it angry.',
      twist: 'What the coach checks first here isn’t the menu — it’s not lying down for 1–2 hours after eating, and moving vinegar and salt water (a pinch of sea salt in a glass of water) to after meals. When your stomach is off, fullness and hunger signals get mixed, and you get that weird “full but still wanting a snack” state.',
      evidence: 'stomach discomfort checked in 94 consultations',
      do: ['Stay upright for 1–2 hours after a meal', 'On a stomach-off day, take vinegar and salt water after eating, spread out'],
      dont: 'Stretching a fast while your stomach is off, or vinegar on an empty stomach'
    },
    stress_night: {
      name: 'Stress turns into late-night cravings',
      title: 'Stress is landing as late-night sweets',
      known: 'Stress hits, you want a late-night snack — you know this already. So you try to beat it with willpower. Then you skip food the next day. That’s the loop doing the damage.',
      twist: 'On high-stress days, your body reaches for quick energy first — that’s not a discipline problem. Refined carbs and sweets are the fastest hit, and the next day brings puffiness and hunger. On those days the coach puts permission and basic defense first, not a stricter menu — and a cup of salt water (a pinch of sea salt in a glass of water) 30 minutes before the usual snack hour.',
      evidence: 'stress in 86 consultations · late-night or binge theme in 122',
      do: ['Add enough protein and fat to dinner so the evening isn’t empty', 'Before the snack hour (30 minutes before you’d usually reach), drink a cup of salt water (a pinch of sea salt in a glass of water)'],
      dont: 'Trying to beat late-night cravings by willpower, then skipping food the next day'
    },
    cycle_water: {
      name: 'A cycle-phase window',
      title: 'This is a cycle-phase window',
      known: 'You know you puff up before your period. And every time it happens, you treat it as failure and eat even less. That’s the worst thing you can do right now.',
      twist: 'This window isn’t your diet failing — it’s water held by the cycle. The coach’s call for before and during your period: eat what you want and enjoy it, don’t cut portions in advance, and keep the salt water (a pinch of sea salt in a glass of water) warm and spread out. Fasting here works against you.',
      evidence: 'cycle in 90 consultations · cycle theme in 304',
      do: ['Before and during your period, eat what you want and enjoy it — don’t cut portions in advance', 'Salt water (a pinch of sea salt in a glass of water), warm and spread across the day — a cup or two'],
      dont: 'Treating cycle puffiness as failure and eating less, or drinking salt water too salty all at once'
    },
    fake_hunger: {
      name: 'That snacky feeling may be false hunger',
      title: 'That snacky feeling may be false hunger',
      known: '“Not really hungry, but I want something” — you shrug it off as a habit and reach for a snack. You already know how that ends.',
      twist: 'Here’s what’s actually happening: when sodium and potassium run low, that snacky feeling can feel exactly like hunger. The coach calls it false hunger. Her first move: a cup of salt water (a pinch of sea salt in a glass of water) before any snack. Give it ten minutes and you’ll see — oh. That wasn’t hunger.',
      evidence: 'salt missing in 71 consultations',
      do: ['When you feel like a snack, a cup of salt water (a pinch of sea salt in a glass of water) first — before the snack', 'Vinegar 15 minutes before a carb meal (capsules are fine)'],
      dont: 'Trying to out-will the snack craving, or reaching straight for sweets'
    },
    shame_loop: {
      name: 'The guilt-and-permission loop comes first',
      title: 'The guilt → restrict → permission loop comes first',
      known: 'You know the drill: eat, feel guilty, eat even less the next day. You know it’s a loop — and you run it again anyway.',
      twist: 'The first thing the coach stops in these chats is the guilt, not the food. When self-blame is running, even a perfect menu doesn’t last. Her first rules: don’t ban what you want — sit down and eat it properly, with vinegar before — and “don’t blame yourself.” Today’s first move is to skip the scale.',
      evidence: 'guilt in 88 consultations · 57 “don’t blame yourself” prescriptions',
      do: ['Eat what you want — sitting down, on a plate, with vinegar before it', 'Skip the scale today; watch meals and how you feel instead'],
      dont: 'Punishing yourself the next day with fasting or stricter limits, or replaying it all in your head'
    },
    clear: {
      name: 'Nothing stands out',
      title: 'Nothing stands out right now',
      known: '“Nothing’s wrong, so maybe I just leave it alone.” — yes. Stacking a new restriction right now is the only thing that would break it.',
      twist: 'What the coach says about a stable stretch: don’t add anything new. Keep doing exactly this, and run the same check again in two weeks.',
      evidence: 'steady stretch — no new restriction',
      do: ['Keep doing what you’re doing', 'Re-take this check in two weeks'],
      dont: 'Adding a new restriction or fast in a stable stretch'
    }
  };

  var ORDER = ['shame_loop', 'sleep_caffeine', 'restrict_rebound', 'gut_reflex', 'stress_night', 'cycle_water', 'carb_salt_gap', 'fake_hunger'];

  /* ------------------------------------------------------------------ state */

  var state = { idx: 0, answers: { signals: [], safety: {} }, result: null, unlocked: false };

  function byId(id) { return document.getElementById(id); }

  var els = {
    screens: { intro: byId('screen-intro'), quiz: byId('screen-quiz'), result: byId('screen-result') },
    start: byId('start-btn'),
    back: byId('back-btn'), counter: byId('counter'), progress: byId('progress'), progressFill: byId('progress-fill'),
    qBody: byId('q-body'), qEyebrow: byId('q-eyebrow'), qText: byId('q-text'), qHelp: byId('q-help'),
    answers: byId('answers'), next: byId('next-btn'), finish: byId('finish-btn'),
    retake: byId('retake-btn'), modeChip: byId('mode-chip'),
    safety: byId('safety'), safetyTitle: byId('safety-title'), safetyLead: byId('safety-lead'),
    safetyList: byId('safety-list'), safetyNote: byId('safety-note'),
    resultEyebrow: byId('result-eyebrow'), resultTitle: byId('result-title'), heroDont: byId('hero-dont'), verdictStop: byId('verdict-stop'),
    knownLabel: byId('known-label'), knownText: byId('known-text'), twistLabel: byId('twist-label'),
    resultLead: byId('result-lead'), resultEvidence: byId('result-evidence'),
    resultSecondary: byId('result-secondary'), secondaryLabel: byId('secondary-label'), secondaryChips: byId('secondary-chips'),
    divCard: byId('divergence-card'), divLabel: byId('div-label'), divSub: byId('div-sub'), divList: byId('div-list'),
    doLabel: byId('do-label'), doList: byId('do-list'),
    paywallCard: byId('paywall-card'), unlockBtn: byId('unlock-btn'), unlockNote: byId('unlock-note'),
    offerCard: byId('offer-card'), ctaBook: byId('cta-book'), ctaFree: byId('cta-free'),
    stickybar: byId('stickybar'), stickyBtn: byId('sticky-btn'), stickyText: byId('sticky-text'), stickyAmt: byId('sticky-amt')
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ------------------------------------------------------------------ analytics */

  var traffic = (function () {
    var found = {};
    try {
      var q = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
        var v = q.get(k);
        if (v) found[k.replace('utm_', '')] = String(v).slice(0, 80);
      });
      if (document.referrer) {
        try {
          var host = new URL(document.referrer).hostname.replace(/^www\./, '');
          if (host && host !== window.location.hostname) found.referrer = host;
        } catch (err) { /* not a URL — ignore */ }
      }
      if (Object.keys(found).length) {
        window.sessionStorage.setItem('nfl_traffic', JSON.stringify(found));
      } else {
        var saved = window.sessionStorage.getItem('nfl_traffic');
        if (saved) found = JSON.parse(saved);
      }
    } catch (err) { /* storage unavailable — keep what we have */ }
    return found;
  })();

  function initAnalytics() {
    if (!/^G-[A-Z0-9]{6,}/.test(GA_ID)) return;
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(tag);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function gaEvent(name, params) {
    if (typeof window.gtag !== 'function') return;
    var payload = { lang: LANG, mode: MODE };
    Object.keys(traffic).forEach(function (key) { payload['source_' + key] = traffic[key]; });
    if (params) Object.keys(params).forEach(function (key) { payload[key] = params[key]; });
    window.gtag('event', name, payload);
  }

  initAnalytics();

  /* ------------------------------------------------------------------ screens */

  function show(name) {
    Object.keys(els.screens).forEach(function (k) {
      els.screens[k].classList.toggle('is-active', k === name);
    });
    window.scrollTo(0, 0);
    updateSticky();
  }

  function resetFlow() {
    state.idx = 0;
    state.answers = { signals: [], safety: {} };
    state.result = null;
    state.unlocked = false;
  }

  function startQuiz(entry) {
    resetFlow();
    gaEvent('plateau_start', { entry: entry || 'intro' });
    show('quiz');
    renderQuestion();
  }

  /* ------------------------------------------------------------------ quiz */

  function renderQuestion() {
    var q = STEPS[state.idx];

    els.counter.textContent = pad(state.idx + 1) + ' / ' + pad(STEPS.length);
    els.progress.setAttribute('aria-valuenow', String(state.idx + 1));
    els.progressFill.style.width = ((state.idx + 1) / STEPS.length * 100) + '%';
    els.back.hidden = state.idx === 0;

    els.qEyebrow.textContent = q.label;
    els.qText.textContent = q.prompt;
    if (q.help) {
      els.qHelp.textContent = q.help;
      els.qHelp.hidden = false;
    } else {
      els.qHelp.textContent = '';
      els.qHelp.hidden = true;
    }
    els.qBody.classList.remove('q-anim');
    void els.qBody.offsetWidth;
    els.qBody.classList.add('q-anim');

    els.answers.textContent = '';
    els.next.hidden = true;
    els.finish.hidden = true;

    if (q.kind === 'single') {
      els.answers.className = 'answers';
      q.options.forEach(function (opt) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'answer';
        b.setAttribute('data-opt', opt.id);
        b.textContent = opt.label;
        if (state.answers[q.id] === opt.id) b.classList.add('is-picked');
        b.addEventListener('click', function () { pickSingle(q, opt.id, b); });
        els.answers.appendChild(b);
      });
    } else if (q.kind === 'multi') {
      els.answers.className = 'answers';
      q.options.forEach(function (opt) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'answer is-multi';
        b.setAttribute('data-opt', opt.id);
        b.setAttribute('aria-pressed', state.answers.signals.indexOf(opt.id) > -1 ? 'true' : 'false');
        if (state.answers.signals.indexOf(opt.id) > -1) b.classList.add('is-picked');
        b.textContent = opt.label;
        b.addEventListener('click', function () { toggleMulti(q, opt, b); });
        els.answers.appendChild(b);
      });
      els.next.textContent = 'Next';
      els.next.hidden = false;
      els.next.disabled = state.answers.signals.length === 0;
    } else if (q.kind === 'safety') {
      els.answers.className = 'safety-check';
      q.items.forEach(function (item) {
        var wrap = document.createElement('div');
        wrap.className = 'safety-item';
        var p = document.createElement('p');
        p.textContent = item.label;
        wrap.appendChild(p);
        var yn = document.createElement('div');
        yn.className = 'yn';
        [{ val: 'no', label: q.no }, { val: 'yes', label: q.yes }].forEach(function (o) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-key', item.key);
          b.setAttribute('data-val', o.val);
          b.textContent = o.label;
          if (state.answers.safety[item.key] === o.val) b.classList.add('is-picked');
          b.addEventListener('click', function () { pickSafety(q, item.key, o.val); });
          yn.appendChild(b);
        });
        wrap.appendChild(yn);
        els.answers.appendChild(wrap);
      });
      els.finish.textContent = 'See my result';
      els.finish.hidden = false;
      els.finish.disabled = !safetyComplete(q);
    }
  }

  function pickSingle(q, optId, btn) {
    state.answers[q.id] = optId;
    Array.prototype.forEach.call(els.answers.querySelectorAll('.answer'), function (b) {
      b.classList.toggle('is-picked', b === btn);
    });
    window.setTimeout(advance, 140);
  }

  function toggleMulti(q, opt, btn) {
    var list = state.answers.signals;
    var i = list.indexOf(opt.id);
    if (i > -1) {
      list.splice(i, 1);
    } else if (opt.exclusive) {
      state.answers.signals = [opt.id];
    } else {
      var noneIdx = list.indexOf('none');
      if (noneIdx > -1) list.splice(noneIdx, 1);
      list.push(opt.id);
    }
    Array.prototype.forEach.call(els.answers.querySelectorAll('.answer'), function (b) {
      var on = state.answers.signals.indexOf(b.getAttribute('data-opt')) > -1;
      b.classList.toggle('is-picked', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    els.next.disabled = state.answers.signals.length === 0;
  }

  function pickSafety(q, key, val) {
    state.answers.safety[key] = val;
    Array.prototype.forEach.call(els.answers.querySelectorAll('[data-key]'), function (b) {
      if (b.getAttribute('data-key') === key) b.classList.toggle('is-picked', b.getAttribute('data-val') === val);
    });
    els.finish.disabled = !safetyComplete(q);
  }

  function safetyComplete(q) {
    return q.items.every(function (item) {
      return state.answers.safety[item.key] === 'yes' || state.answers.safety[item.key] === 'no';
    });
  }

  function advance() {
    if (state.idx < STEPS.length - 1) {
      state.idx += 1;
      renderQuestion();
    }
  }

  function goBack() {
    if (state.idx === 0) return;
    state.idx -= 1;
    renderQuestion();
  }

  /* ------------------------------------------------------------------ scoring */

  function evaluate(a) {
    var s = {
      carb_salt_gap: 0, restrict_rebound: 0, sleep_caffeine: 0, gut_reflex: 0,
      stress_night: 0, cycle_water: 0, fake_hunger: 0, shame_loop: 0
    };
    var sig = a.signals || [];
    var has = function (x) { return sig.indexOf(x) > -1; };
    var cm = a.carb_meal;
    var lowCarb = cm === 'low_carb' || cm === 'skip_meal' || cm === 'fasting';

    if (cm === 'low_carb') { s.carb_salt_gap += 2; s.fake_hunger += 1; }
    if (cm === 'skip_meal' || cm === 'fasting') { s.restrict_rebound += 2; s.carb_salt_gap += 1; }

    if (a.salt === 'none') { s.carb_salt_gap += 2; s.fake_hunger += 1; }
    else if (a.salt === 'rare') { s.carb_salt_gap += 1; s.fake_hunger += 1; }
    else if (a.salt === 'daily_low' && lowCarb) { s.carb_salt_gap += 1; }

    if (a.sleep === 'short' || a.sleep === 'late_caffeine') s.sleep_caffeine += 2;
    else if (a.sleep === 'irregular') s.sleep_caffeine += 1;

    if (a.gut === 'often') s.gut_reflex += 2;
    else if (a.gut === 'sometimes') s.gut_reflex += 1;

    if (a.cycle === 'pre' || a.cycle === 'ovulation') s.cycle_water += 2;

    if (has('fake_hunger')) s.fake_hunger += 2;
    if (has('night_sweet')) s.stress_night += 2;
    if (has('stress_eat')) s.stress_night += 2;
    if (has('shame_restrict')) { s.shame_loop += 2; s.restrict_rebound += 1; }
    if (has('allow_rebound')) s.shame_loop += 2;
    if (has('scale_anxiety')) s.shame_loop += 1;

    var ranked = ORDER.slice().sort(function (x, y) {
      return (s[y] - s[x]) || (ORDER.indexOf(x) - ORDER.indexOf(y));
    });
    var top = ranked[0];
    var type = s[top] > 0 ? top : 'clear';
    var secondary = ranked.slice(1).filter(function (k) { return s[k] >= 2; }).slice(0, 2);
    var safety = ['purge', 'chew_spit', 'self_harm'].some(function (k) { return a.safety && a.safety[k] === 'yes'; });
    return { type: type, scores: s, secondary: secondary, safety: safety };
  }

  function divergences(a) {
    var out = [];
    var sig = a.signals || [];
    var has = function (x) { return sig.indexOf(x) > -1; };
    var lowCarb = a.carb_meal === 'low_carb' || a.carb_meal === 'skip_meal' || a.carb_meal === 'fasting';

    if (a.cycle === 'pre') out.push('Before or during your period: warm salt water (a pinch of sea salt in a glass of water) through the day, and enjoy what you crave without cutting portions first');
    if (a.cycle === 'ovulation') out.push('Around ovulation: eat what you want, fully — and stay upright for an hour after meals');
    if (has('stress_eat')) out.push('On a high-stress day, permission and basic defense come before fixing the menu');
    if (a.gut === 'often' || a.gut === 'sometimes') out.push('If heartburn or reflux shows up, take vinegar after meals — not on an empty stomach');
    if (lowCarb) out.push('On a day with almost no carbs, go up to 3–4 cups of salt water (a pinch of sea salt in a glass of water) — same strength');
    if (has('night_sweet')) out.push('On a late-night craving: a cup of salt water (a pinch of sea salt in a glass of water) first; if it stays, allow it and keep the basic defense');
    if (has('scale_anxiety')) out.push('On a day the scale decides your mood, skip the scale today');
    if (has('shame_restrict') || has('allow_rebound')) out.push('The day after: no fasting — go straight back to a normal meal');
    if (a.sleep === 'late_caffeine') out.push('Cut evening coffee and kombucha 8 hours before bed');
    else if (a.sleep === 'short') out.push('Under 6 hours of sleep, sugar cravings are often the sleep talking — add 30 minutes first');
    if (a.stuck === 'gained') out.push('If it crept up, check water-retaining factors first — cycle phase, salty meals');
    else if (a.stuck === 'gt2m') out.push('Two months flat? Don’t push the same method harder — change the cause you’re targeting');
    return out.slice(0, 3);
  }

  /* ------------------------------------------------------------------ result */

  function finishQuiz() {
    state.result = evaluate(state.answers);
    state.unlocked = false;
    show('result');
    renderResult();
    gaEvent('plateau_complete', {
      result_type: state.result.type,
      safety_flag: state.result.safety ? 'yes' : 'no',
      secondary_count: state.result.secondary.length,
      stuck_for: state.answers.stuck || 'unknown'
    });
    if (MODE === 'paywall' && !state.result.safety) {
      gaEvent('plateau_paywall_view', { result_type: state.result.type });
    }
  }

  function renderResult() {
    var r = state.result;
    var c = CAUSES[r.type];
    els.screens.result.setAttribute('data-result', r.type);
    els.screens.result.setAttribute('data-safety', r.safety ? 'yes' : 'no');

    if (r.safety) {
      els.safety.hidden = false;
      els.safetyTitle.textContent = UI.safetyTitle;
      els.safetyLead.textContent = UI.safetyLead;
      els.safetyList.textContent = '';
      UI.safetyList.forEach(function (item) {
        var li = document.createElement('li');
        li.innerHTML = item;
        els.safetyList.appendChild(li);
      });
      els.safetyNote.textContent = UI.safetyNote;
    } else {
      els.safety.hidden = true;
    }

    var stuckLabel = state.answers.stuck && UI.stuckLabels[state.answers.stuck] ? UI.stuckLabels[state.answers.stuck] : '';
    var eyebrow = r.type === 'clear' ? UI.clearEyebrow : UI.causeEyebrow;
    els.resultEyebrow.textContent = stuckLabel ? stuckLabel + ' · ' + eyebrow : eyebrow;
    els.resultTitle.textContent = c.title;
    els.knownLabel.textContent = UI.knownLabel;
    els.knownText.textContent = c.known;
    els.twistLabel.textContent = UI.twistLabel;
    els.resultLead.textContent = c.twist;
    els.resultEvidence.textContent = UI.evidencePrefix + c.evidence;
    els.heroDont.textContent = c.dont;

    if (r.secondary.length) {
      els.resultSecondary.hidden = false;
      els.secondaryLabel.textContent = UI.secondaryLabel;
      els.secondaryChips.textContent = '';
      r.secondary.forEach(function (k) {
        var li = document.createElement('li');
        li.textContent = CAUSES[k].name;
        els.secondaryChips.appendChild(li);
      });
    } else {
      els.resultSecondary.hidden = true;
    }

    var divLines = divergences(state.answers);
    if (r.type === 'clear' && divLines.length === 0) {
      els.divCard.hidden = true;
    } else {
      if (divLines.length === 0) divLines = [UI.divFallback];
      els.divCard.hidden = false;
      els.divLabel.textContent = UI.divLabel;
      els.divSub.textContent = UI.divSub;
      els.divList.textContent = '';
      divLines.forEach(function (line) {
        var li = document.createElement('li');
        li.textContent = line;
        els.divList.appendChild(li);
      });
    }

    els.doLabel.textContent = UI.doLabel;
    els.doList.textContent = '';
    c.do.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      els.doList.appendChild(li);
    });

    applyPaywall();
  }

  /* ------------------------------------------------------------------ paywall (?mode=paywall) */

  function applyPaywall() {
    var res = state.result;
    var safety = !!(res && res.safety);
    var locked = MODE === 'paywall' && !state.unlocked && !safety;

    els.screens.result.classList.toggle('is-paywalled', locked);
    els.paywallCard.hidden = !locked;
    els.modeChip.hidden = !(MODE === 'paywall' && !safety);
    els.offerCard.hidden = locked;
    els.unlockNote.hidden = !(MODE === 'paywall' && state.unlocked && !safety);
    Array.prototype.forEach.call(document.querySelectorAll('.lockable'), function (el) {
      el.setAttribute('aria-hidden', locked ? 'true' : 'false');
    });
    updateSticky();
  }

  function unlock() {
    if (state.unlocked) return;
    if (CHECKOUT_URL) {
      gaEvent('plateau_unlock_click', { result_type: state.result ? state.result.type : 'none', via: 'checkout' });
      window.open(CHECKOUT_URL, '_blank', 'noopener');
      return;
    }
    state.unlocked = true;
    gaEvent('plateau_unlock_click', { result_type: state.result ? state.result.type : 'none', via: 'preview' });
    applyPaywall();
  }

  /* ------------------------------------------------------------------ sticky CTA */

  var stickySpec = null;
  var offerInView = false;
  var paywallInView = false;

  function setSticky(spec) {
    stickySpec = spec;
    renderSticky();
  }

  function renderSticky() {
    var isResult = els.screens.result.classList.contains('is-active');
    var show = !!(stickySpec && !offerInView && !paywallInView && isResult);
    els.stickybar.hidden = !show;
    document.body.classList.toggle('has-sticky', show);
    if (stickySpec) {
      els.stickyText.textContent = stickySpec.text;
      els.stickyAmt.textContent = stickySpec.amt;
    }
  }

  function updateSticky() {
    if (!els.screens.result.classList.contains('is-active') || !state.result) { setSticky(null); return; }
    if (state.result.safety) { setSticky(null); return; }
    var locked = els.screens.result.classList.contains('is-paywalled');
    if (locked) { setSticky({ kind: 'unlock', text: 'Unlock full report', amt: '$4.99' }); return; }
    if (MODE === 'paywall') { setSticky(null); return; }
    setSticky({ kind: 'book', text: 'Get Effortless Diet', amt: '$29' });
  }

  if ('IntersectionObserver' in window && els.offerCard) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { offerInView = e.isIntersecting; });
      renderSticky();
    }, { threshold: 0.35 }).observe(els.offerCard);
  }
  if ('IntersectionObserver' in window && els.paywallCard) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { paywallInView = e.isIntersecting; });
      renderSticky();
    }, { threshold: 0.35 }).observe(els.paywallCard);
  }

  /* ------------------------------------------------------------------ events */

  els.start.addEventListener('click', function () { startQuiz('intro'); });
  els.retake.addEventListener('click', function () { startQuiz('retake'); });
  els.back.addEventListener('click', goBack);
  els.next.addEventListener('click', advance);
  els.finish.addEventListener('click', finishQuiz);
  els.unlockBtn.addEventListener('click', unlock);

  els.stickyBtn.addEventListener('click', function () {
    if (!stickySpec) return;
    if (stickySpec.kind === 'unlock') { unlock(); return; }
    if (stickySpec.kind === 'book') {
      gaEvent('plateau_cta_click', { target: 'book', cta_position: 'sticky', result_type: state.result ? state.result.type : 'none' });
      window.open(BOOK_URL, '_blank', 'noopener');
    }
  });

  if (els.ctaBook) {
    els.ctaBook.addEventListener('click', function () {
      gaEvent('plateau_cta_click', { target: 'book', cta_position: 'inline', result_type: state.result ? state.result.type : 'none' });
    });
  }
  if (els.ctaFree) {
    els.ctaFree.addEventListener('click', function () {
      gaEvent('plateau_cta_click', { target: 'free', cta_position: 'inline', result_type: state.result ? state.result.type : 'none' });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!els.screens.quiz.classList.contains('is-active')) return;
    var q = STEPS[state.idx];
    if (event.key === 'Backspace' || event.key === 'ArrowLeft') { event.preventDefault(); goBack(); return; }
    if (q.kind === 'single') {
      var n = parseInt(event.key, 10);
      if (n >= 1 && n <= q.options.length) {
        var btn = els.answers.querySelectorAll('.answer')[n - 1];
        if (btn) pickSingle(q, q.options[n - 1].id, btn);
      }
    }
  });

  // boot
  els.screens.result.classList.remove('is-paywalled');
})();
