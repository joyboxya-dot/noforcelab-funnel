/* NoForceLab — 60-second pattern read
   Questions and scoring mirror the original coaching-estimate sheet:
   15 pattern items + 15 tendency items, with the same scoreOn rules,
   week thresholds, and safety flags. */
(function () {
  'use strict';

  var PATTERN_QUESTIONS = [
    { id: 'f2',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'When I want something, I swap it for a “safer” food that won’t make me gain weight.' },
    { id: 'f3',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'I sometimes eat food I didn’t even want, and then regret it.' },
    { id: 'f4',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'I’m good at holding back from the foods I actually want.' },
    { id: 'f5',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'When I want something, I try to eat only a little of it.' },
    { id: 'f6',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'I believe I have to limit my eating window to lose weight.' },
    { id: 'f7',  axis: 'pattern', scoreOn: 'yes', safetyFlag: 'purge_urge',
      prompt: 'After eating too much, I sometimes feel like throwing it up.' },
    { id: 'f8',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'I’ve tried low-carb or carnivore, and it didn’t last.' },
    { id: 'f9',  axis: 'pattern', scoreOn: 'yes',
      prompt: 'I’ve tried intermittent fasting, and it didn’t last.' },
    { id: 'f10', axis: 'pattern', scoreOn: 'yes', safetyFlag: 'chew_spit',
      prompt: 'When I really want to eat but fear the weight, I chew food and spit it out.' },
    { id: 'f11', axis: 'pattern', scoreOn: 'yes',
      prompt: 'I know a lot about different diets.' },
    { id: 'f12', axis: 'pattern', scoreOn: 'yes',
      prompt: 'My sleep isn’t good, and my bedtime is irregular.' },
    { id: 'f13', axis: 'pattern', scoreOn: 'yes',
      prompt: 'I often snack on impulse, then feel low afterwards.' },
    { id: 'f14', axis: 'pattern', scoreOn: 'yes',
      prompt: 'I’ve had an eating disorder in the past — bingeing and purging, or chewing and spitting.' },
    { id: 'f15', axis: 'pattern', scoreOn: 'yes',
      prompt: 'I often avoid food because I’m afraid of it.' },
    { id: 'f16', axis: 'pattern', scoreOn: 'yes',
      prompt: 'Food is on my mind for most of the day.' }
  ];

  var TENDENCY_QUESTIONS = [
    { id: 'f17', axis: 'tendency', scoreOn: 'no',
      prompt: 'I look for efficiency in the way I work.' },
    { id: 'f18', axis: 'tendency', scoreOn: 'no',
      prompt: 'I usually find it easy to read what people really mean.' },
    { id: 'f19', axis: 'tendency', scoreOn: 'yes',
      prompt: 'When there’s something I have to do, it’s hard to focus on what I’m doing now.' },
    { id: 'f20', axis: 'tendency', scoreOn: 'no',
      prompt: 'I often enjoy picking up the hidden meaning in what I read.' },
    { id: 'f21', axis: 'tendency', scoreOn: 'no',
      prompt: 'I enjoy reading books.' },
    { id: 'f22', axis: 'tendency', scoreOn: 'no',
      prompt: 'I don’t much care what other people do or think.' },
    { id: 'f23', axis: 'tendency', scoreOn: 'no',
      prompt: 'My health and happiness come before everything else.' },
    { id: 'f24', axis: 'tendency', scoreOn: 'no',
      prompt: 'I don’t keep browsing new sale items; I buy what I need without delay.' },
    { id: 'f25', axis: 'tendency', scoreOn: 'yes', safetyFlag: 'self_harm',
      prompt: 'I’ve felt so low that I’ve thought about wanting to die.' },
    { id: 'f26', axis: 'tendency', scoreOn: 'no',
      prompt: 'I don’t pick at things that aren’t the point — spelling, tone, or how someone looks.' },
    { id: 'f27', axis: 'tendency', scoreOn: 'no',
      prompt: 'I’m laid-back, and no one has ever called me rushed.' },
    { id: 'f28', axis: 'tendency', scoreOn: 'no',
      prompt: 'I’ve rarely found it hard to chat with people.' },
    { id: 'f29', axis: 'tendency', scoreOn: 'no',
      prompt: 'I often enjoy quiet reflection.' },
    { id: 'f30', axis: 'tendency', scoreOn: 'no',
      prompt: 'I like my life.' },
    { id: 'f31', axis: 'tendency', scoreOn: 'yes',
      prompt: 'I enjoy copying what other people do.' }
  ];

  var QUESTIONS = PATTERN_QUESTIONS.concat(TENDENCY_QUESTIONS);
  var TOTAL = QUESTIONS.length;
  var GUMROAD_URL = 'https://noforcelab.gumroad.com/l/effortless-diet';
  var GUMROAD_FREE_URL = 'https://noforcelab.gumroad.com/l/free-starter';

  /* ---- analytics (GA4) ----
     Paste the funnel's GA4 web-stream measurement ID below (the G-... value).
     While it still holds the placeholder, no script is loaded and no hit is sent. */
  var GA_ID = 'G-FV0WCYQ48Y';

  var TYPES = {
    restrict_rebound: {
      name: 'The Restrict-and-Rebound Pattern',
      lead: 'You know how to hold back — that isn’t the problem. The tighter the rule, the stronger the rebound.',
      detail: 'Your answers cluster around swapping, shrinking, and postponing what you actually want to eat. That works for a while, and then the body answers back with cravings. The cycle restarts because the rule, not the signal, was doing the work.'
    },
    stress_eat: {
      name: 'The Mood-First Pattern',
      lead: 'Your eating follows your mood more closely than your hunger.',
      detail: 'Comfort eating after a hard day isn’t a character flaw. It’s a signal that something upstream — stress, sleep, inflammation — is asking for attention before any menu can help.'
    },
    irregular: {
      name: 'The Out-of-Sync Pattern',
      lead: 'Your body gets its signals at unpredictable hours.',
      detail: 'Irregular sleep and a food-filled mind keep hunger and fullness from arriving on time. Restoring the rhythm usually matters more than changing what’s on the plate.'
    },
    night_reward: {
      name: 'The Late-Reward Pattern',
      lead: 'The pressure of the day tends to land on the evening.',
      detail: 'When the day is spent holding things together, food becomes the reward at the end of it. The fix is less about the fridge and more about what the day is missing.'
    },
    clear: {
      name: 'The Clear-Signal Pattern',
      lead: 'Your answers show few of the restriction-and-rebound signals — and that is worth protecting.',
      detail: 'The diet cycle has not taken hold the way it has for most readers. The 4-stage order is still the map, but your work is maintenance: keep the signals clear, and know what to do if a rule creeps back in.'
    },
    high_load: {
      name: 'The High-Load Pattern',
      lead: 'Your answers point less to food rules than to a full, fast-moving day.',
      detail: 'Restriction is not the pattern here. The load sits on the tendency side — urgency, comparison, and decisions piling up. When the day runs at that speed, eating happens on autopilot. That is the place to start, not the fridge.'
    }
  };

  var state = { index: 0, answers: {}, busy: false };

  /* ---- scoring (identical to coachingEstimate.ts) ---- */

  function weeksFromPattern(n) { return n >= 11 ? 6 : n >= 6 ? 2 : 0; }
  function weeksFromTendency(n) { return n >= 11 ? 16 : n >= 6 ? 8 : 0; }

  function scorePattern(answers) {
    var n = 0;
    for (var i = 0; i < PATTERN_QUESTIONS.length; i++) {
      var q = PATTERN_QUESTIONS[i];
      if (q.scoreOn === 'yes' && answers[q.id] === 'yes') n += 1;
    }
    return n;
  }

  function scoreTendency(answers) {
    var n = 0;
    for (var i = 0; i < TENDENCY_QUESTIONS.length; i++) {
      var q = TENDENCY_QUESTIONS[i];
      if (q.scoreOn === 'yes' && answers[q.id] === 'yes') n += 1;
      if (q.scoreOn === 'no' && answers[q.id] === 'no') n += 1;
    }
    return n;
  }

  function collectSafetyFlags(answers) {
    var flags = [];
    for (var i = 0; i < QUESTIONS.length; i++) {
      var q = QUESTIONS[i];
      if (q.safetyFlag && answers[q.id] === 'yes') flags.push(q.safetyFlag);
    }
    return flags;
  }

  function deriveTypeId(answers) {
    function yes(id) { return answers[id] === 'yes' ? 1 : 0; }
    var restrict = yes('f2') + yes('f4') + yes('f5') + yes('f6') + yes('f8') + yes('f9');
    var stress = yes('f13') + yes('f3');
    var irregular = yes('f12') + yes('f16');
    var night = yes('f12') + yes('f13');
    var ranked = [
      { id: 'restrict_rebound', n: restrict },
      { id: 'stress_eat', n: stress },
      { id: 'irregular', n: irregular },
      { id: 'night_reward', n: night }
    ].sort(function (a, b) { return b.n - a.n; });
    return ranked[0].id;
  }

  function buildEstimate(answers) {
    var ps = scorePattern(answers);
    var ts = scoreTendency(answers);
    var pw = weeksFromPattern(ps);
    var tw = weeksFromTendency(ts);
    return {
      patternScore: ps,
      tendencyScore: ts,
      patternWeeks: pw,
      tendencyWeeks: tw,
      focusWeeks: 1 + pw + tw,
      safetyFlags: collectSafetyFlags(answers)
    };
  }

  /* ---- elements ---- */

  function $(id) { return document.getElementById(id); }

  var screens = {
    intro: $('screen-intro'),
    quiz: $('screen-quiz'),
    result: $('screen-result')
  };

  var els = {
    start: $('start-btn'),
    back: $('back-btn'),
    counter: $('counter'),
    part: $('part-label'),
    progress: $('progress'),
    progressFill: $('progress-fill'),
    qBody: $('q-body'),
    qEyebrow: $('q-eyebrow'),
    qText: $('q-text'),
    answers: $('answers'),
    resultTitle: $('result-title'),
    resultLead: $('result-lead'),
    resultDetail: $('result-detail'),
    safety: $('safety'),
    safetyCopy: $('safety-copy'),
    patternScore: $('pattern-score'),
    tendencyScore: $('tendency-score'),
    patternBand: $('pattern-band'),
    tendencyBand: $('tendency-band'),
    patternBar: $('pattern-bar'),
    tendencyBar: $('tendency-bar'),
    patternWeeks: $('pattern-weeks'),
    tendencyWeeks: $('tendency-weeks'),
    focusWeeks: $('focus-weeks'),
    focusUnit: $('focus-unit'),
    chipPattern: $('chip-pattern'),
    chipTendency: $('chip-tendency'),
    retake: $('retake-btn'),
    cta: $('cta-link'),
    freeCta: $('free-cta-link'),
    ctaCard: document.querySelector('.cta'),
    bar: $('buybar'),
    barLink: $('buybar-link')
  };

  /* ---- sticky buy bar (result screen only) ----
     Shown on the result screen, not on the safety result (the element is kept
     hidden there), and hidden again while the in-page CTA card is on screen so
     the same button never appears twice. */

  var barOn = false;

  function placeBar() {
    if (!els.bar) return;
    var on = !!screens.result && screens.result.classList.contains('is-active') && els.safety.hidden;
    barOn = on;
    els.bar.hidden = !on;
    document.body.classList.toggle('buybar-open', on);
    if (on) {
      window.requestAnimationFrame(function () { els.bar.classList.add('is-shown'); });
    } else {
      els.bar.classList.remove('is-shown');
    }
  }

  function watchCtaCard() {
    if (!els.bar || !els.ctaCard || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!barOn) return;
        if (entry.isIntersecting) els.bar.classList.remove('is-shown');
        else els.bar.classList.add('is-shown');
      });
    }, { threshold: 0.35 });
    io.observe(els.ctaCard);
  }

  function show(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle('is-active', key === name);
    });
    window.scrollTo(0, 0);
    placeBar();
  }

  /* ---- quiz ---- */

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function renderQuestion() {
    var q = QUESTIONS[state.index];
    var isPattern = state.index < PATTERN_QUESTIONS.length;

    els.part.textContent = isPattern ? 'Part 1 · Eating pattern' : 'Part 2 · Decision style';
    els.qEyebrow.textContent = isPattern ? 'How you eat' : 'How you decide';
    els.counter.textContent = pad(state.index + 1) + ' / ' + TOTAL;
    els.qText.textContent = q.prompt;

    var pct = ((state.index + 1) / TOTAL) * 100;
    els.progressFill.style.width = pct + '%';
    els.progress.setAttribute('aria-valuenow', String(state.index + 1));

    els.qBody.classList.remove('q-anim');
    // restart the entrance animation without forcing a layout read
    void els.qBody.offsetWidth;
    els.qBody.classList.add('q-anim');

    var buttons = els.answers.querySelectorAll('[data-answer]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('is-picked', state.answers[q.id] === buttons[i].getAttribute('data-answer'));
      buttons[i].disabled = false;
    }

    els.back.setAttribute('aria-label', state.index === 0 ? 'Back to start' : 'Previous question');
  }

  function startQuiz() {
    state.index = 0;
    state.answers = {};
    state.busy = false;
    show('quiz');
    renderQuestion();
  }

  function pick(value) {
    if (state.busy) return;
    var q = QUESTIONS[state.index];
    state.answers[q.id] = value;

    var buttons = els.answers.querySelectorAll('[data-answer]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('is-picked', buttons[i].getAttribute('data-answer') === value);
      buttons[i].disabled = true;
    }

    state.busy = true;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(function () {
      state.busy = false;
      if (state.index >= TOTAL - 1) {
        finish();
      } else {
        state.index += 1;
        renderQuestion();
      }
    }, reduce ? 0 : 190);
  }

  function goBack() {
    if (state.busy) return;
    if (state.index > 0) {
      state.index -= 1;
      renderQuestion();
    } else {
      show('intro');
    }
  }

  /* ---- result ---- */

  function band(score, axis) {
    if (score >= 11) return 'Strong ' + axis + ' signals';
    if (score >= 6) return 'Mixed ' + axis + ' signals';
    return 'Few ' + axis + ' signals';
  }

  function weeksText(n) {
    if (n === 0) return 'No added focus weeks';
    return '≈ ' + n + ' focus ' + (n === 1 ? 'week' : 'weeks');
  }

  function addSafetyParagraph(text) {
    var p = document.createElement('p');
    p.textContent = text;
    els.safetyCopy.appendChild(p);
  }

  function renderSafety(flags) {
    els.safetyCopy.textContent = '';
    if (!flags.length) {
      els.safety.hidden = true;
      return;
    }
    if (flags.indexOf('self_harm') !== -1) {
      addSafetyParagraph('One of your answers mentioned thoughts of not wanting to be alive. That matters more than any eating plan, and it deserves real support — today, not after a diet.');
    }
    if (flags.indexOf('purge_urge') !== -1 || flags.indexOf('chew_spit') !== -1) {
      addSafetyParagraph('Your answers mentioned wanting to get rid of food after eating, or chewing and spitting it out. Those are signs of disordered eating — not a willpower problem, and not something a diet should try to fix.');
    }
    els.safety.hidden = false;
  }

  function finish() {
    var est = buildEstimate(state.answers);
    var typeId;
    if (est.patternScore >= 6) typeId = deriveTypeId(state.answers);
    else typeId = est.tendencyScore >= 8 ? 'high_load' : 'clear';
    var type = TYPES[typeId];

    els.resultTitle.textContent = type.name;
    els.resultLead.textContent = type.lead;
    els.resultDetail.textContent = type.detail;

    els.patternScore.textContent = String(est.patternScore);
    els.tendencyScore.textContent = String(est.tendencyScore);
    els.patternBand.textContent = band(est.patternScore, 'pattern');
    els.tendencyBand.textContent = band(est.tendencyScore, 'tendency');

    els.patternBar.style.width = (est.patternScore / 15) * 100 + '%';
    els.tendencyBar.style.width = (est.tendencyScore / 15) * 100 + '%';

    els.patternWeeks.textContent = weeksText(est.patternWeeks);
    els.tendencyWeeks.textContent = weeksText(est.tendencyWeeks);

    els.focusWeeks.textContent = String(est.focusWeeks);
    els.focusUnit.textContent = est.focusWeeks === 1 ? 'week' : 'weeks';
    els.chipPattern.textContent = 'Pattern · +' + est.patternWeeks;
    els.chipTendency.textContent = 'Tendency · +' + est.tendencyWeeks;

    renderSafety(est.safetyFlags);
    els.cta.setAttribute('href', GUMROAD_URL);
    if (els.freeCta) els.freeCta.setAttribute('href', GUMROAD_FREE_URL);
    if (els.barLink) els.barLink.setAttribute('href', GUMROAD_URL);

    show('result');

    gaEvent('quiz_complete', {
      pattern_score: est.patternScore,
      tendency_score: est.tendencyScore,
      result_type: typeId,
      focus_weeks: est.focusWeeks
    });
  }

  /* ---- analytics ---- */

  // Where this visit came from: UTM tags on the link, else the referring site.
  var traffic = (function () {
    var params = new URLSearchParams(window.location.search);
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var found = {};
    keys.forEach(function (key) {
      var value = params.get(key);
      if (value) found[key] = value;
    });
    if (!found.utm_source) {
      var ref = document.referrer || '';
      if (ref) {
        try {
          var host = new URL(ref).hostname.replace(/^www\./, '');
          if (host && host !== window.location.hostname) found.referrer = host;
        } catch (err) { /* not a URL — ignore */ }
      }
    }
    try {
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
    if (!/^G-[A-Z0-9]{6,}$/.test(GA_ID)) return;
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
    var payload = {};
    Object.keys(traffic).forEach(function (key) { payload['source_' + key] = traffic[key]; });
    if (params) {
      Object.keys(params).forEach(function (key) { payload[key] = params[key]; });
    }
    window.gtag('event', name, payload);
  }

  initAnalytics();

  /* ---- events ---- */

  els.start.addEventListener('click', function () {
    gaEvent('quiz_start', { entry: 'intro' });
    startQuiz();
  });
  els.retake.addEventListener('click', function () {
    gaEvent('quiz_start', { entry: 'retake' });
    startQuiz();
  });
  els.back.addEventListener('click', goBack);

  els.answers.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-answer]');
    if (!btn || !els.answers.contains(btn)) return;
    pick(btn.getAttribute('data-answer'));
  });

  els.cta.addEventListener('click', function () {
    gaEvent('gumroad_click', { product: 'effortless_diet', price_usd: 29, cta_position: 'inline' });
  });
  if (els.freeCta) {
    els.freeCta.addEventListener('click', function () {
      gaEvent('gumroad_click', { product: 'free_starter', price_usd: 0, cta_position: 'inline' });
    });
  }
  if (els.barLink) {
    els.barLink.addEventListener('click', function () {
      gaEvent('gumroad_click', { product: 'effortless_diet', price_usd: 29, cta_position: 'sticky' });
    });
  }

  watchCtaCard();

  document.addEventListener('keydown', function (event) {
    if (!screens.quiz.classList.contains('is-active')) return;
    var key = event.key.toLowerCase();
    if (key === '1' || key === 'y') { event.preventDefault(); pick('yes'); }
    else if (key === '2' || key === 'n') { event.preventDefault(); pick('no'); }
    else if (key === '3' || key === 'u') { event.preventDefault(); pick('unknown'); }
    else if (event.key === 'Backspace' || event.key === 'ArrowLeft') { event.preventDefault(); goBack(); }
  });
})();
