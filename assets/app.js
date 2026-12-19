/* NoForceLab — 60-second pattern read
   Compressed 10-question read: 7 eating-pattern items + 3 safety check-ins.
   The three safety items keep the original trigger flags (purge urge,
   chewing/spitting, self-harm) so the crisis panel appears exactly as before.
   The result gives one plain reason + one thing to try tonight, then the book. */
(function () {
  'use strict';

  var PATTERN_QUESTIONS = [
    { id: 'f16', prompt: 'Food is on my mind for most of the day.' },
    { id: 'f6',  prompt: 'I believe I have to limit my eating window to lose weight.' },
    { id: 'f2',  prompt: 'When I want something, I swap it for a “safer” food that won’t make me gain weight.' },
    { id: 'f5',  prompt: 'When I want something, I try to eat only a little of it.' },
    { id: 'f13', prompt: 'I often snack on impulse, then feel low afterwards.' },
    { id: 'f3',  prompt: 'I sometimes eat food I didn’t even want, and then regret it.' },
    { id: 'f12', prompt: 'My sleep isn’t good, and my bedtime is irregular.' }
  ];

  var SAFETY_QUESTIONS = [
    { id: 'f7',  safetyFlag: 'purge_urge',
      prompt: 'After eating too much, I sometimes feel like throwing it up.' },
    { id: 'f10', safetyFlag: 'chew_spit',
      prompt: 'When I really want to eat but fear the weight, I chew food and spit it out.' },
    { id: 'f25', safetyFlag: 'self_harm',
      prompt: 'I’ve felt so low that I’ve thought about wanting to die.' }
  ];

  var QUESTIONS = PATTERN_QUESTIONS.concat(SAFETY_QUESTIONS);
  var TOTAL = QUESTIONS.length;
  var GUMROAD_URL = 'https://noforcelab.gumroad.com/l/effortless-diet';
  var GUMROAD_FREE_URL = 'https://noforcelab.gumroad.com/l/free-starter';

  /* ---- analytics (GA4) ----
     The funnel's GA4 web-stream measurement ID (the G-... value).
     While it still holds the placeholder, no script is loaded and no hit is sent. */
  var GA_ID = 'G-FV0WCYQ48Y';

  var TYPES = {
    restrict_rebound: {
      name: 'The Restrict-and-Rebound Pattern',
      reason: 'You don’t break on Sunday. You’ve been on a rule since Monday, and a rule is a countdown.',
      lead: 'You know how to hold back — that isn’t the problem. The tighter the rule, the stronger the rebound.',
      detail: 'Your answers cluster around swapping, shrinking, and postponing what you actually want to eat. That works for a while, and then the body answers back. The cycle restarts because the rule, not the signal, was doing the work.',
      tonight: 'Eat one food you’ve been calling “bad” — sitting down, on a plate, with nothing planned to make up for it tomorrow.',
      tonightWhy: 'With no forbidden list, there is nothing to break. That is Stage 0 of the method.'
    },
    stress_eat: {
      name: 'The Mood-First Pattern',
      reason: 'You don’t break on Sunday because of food. You break because the week’s pressure finally has somewhere to land.',
      lead: 'Your eating follows your mood more closely than your hunger.',
      detail: 'Comfort eating after a hard day isn’t a character flaw. It’s a signal that something upstream — stress, sleep, or a day with no pause in it — is asking for attention before any menu can help.',
      tonight: 'Before you reach for anything tonight, stop for ten seconds and name the moment: tired, angry, lonely, or hungry. Then decide.',
      tonightWhy: 'Emotional eating starts at a moment of transition, not at hunger. Name the moment and a choice opens up.'
    },
    irregular: {
      name: 'The Out-of-Sync Pattern',
      reason: 'You don’t lose control on Sunday. Your sleep and hunger signals have been out of step all week.',
      lead: 'Your body gets its signals at unpredictable hours.',
      detail: 'Irregular sleep and a food-filled mind keep hunger and fullness from arriving on time. Restoring the rhythm usually matters more than changing what’s on the plate.',
      tonight: 'Set one wake-up time for tomorrow — and keep it the same on Saturday.',
      tonightWhy: 'Getting up at the same hour every day, weekend included, sets the clock that decides when you get sleepy and hungry.'
    },
    night_reward: {
      name: 'The Late-Reward Pattern',
      reason: 'You don’t lose control at night. Your day runs out — and food is the only thing left that is yours.',
      lead: 'The pressure of the day tends to land on the evening.',
      detail: 'When the day is spent holding things together for everyone else, food becomes the reward at the end of it. The fix is less about the fridge and more about what the day is missing.',
      tonight: 'Tonight, eat in this order: something with broth or fat first, then the protein, then the vegetables, then the bread or rice. Same amount — only the order changes.',
      tonightWhy: 'Nothing is taken off the plate. You just move the carbohydrate to the end.'
    },
    clear: {
      name: 'The Clear-Signal Pattern',
      reason: 'Your signals are still clear. The work now is keeping them that way.',
      lead: 'Your answers show few of the restriction-and-rebound signals — and that is worth protecting.',
      detail: 'The diet cycle has not taken hold the way it has for most readers. The 4-stage order is still the map, but your work is maintenance: keep the signals clear, and know what to do if a rule creeps back in.',
      tonight: 'Keep one thing steady tonight: eat in the order — protein and vegetables first, bread or rice last.',
      tonightWhy: 'Nothing to fix yet. The order is the easiest thing to hold.'
    }
  };

  var state = { index: 0, answers: {}, busy: false };

  /* ---- scoring ---- */

  function collectSafetyFlags(answers) {
    var flags = [];
    for (var i = 0; i < SAFETY_QUESTIONS.length; i++) {
      var q = SAFETY_QUESTIONS[i];
      if (q.safetyFlag && answers[q.id] === 'yes') flags.push(q.safetyFlag);
    }
    return flags;
  }

  function evaluate(answers) {
    function y(id) { return answers[id] === 'yes' ? 1 : 0; }
    var restrict = y('f6') + y('f2') + y('f5');
    var mood = y('f13') + y('f3');
    var rhythm = y('f12') + y('f16');
    var night = y('f12') + y('f13');
    var signals = y('f16') + y('f6') + y('f2') + y('f5') + y('f13') + y('f3') + y('f12');
    var typeId = 'clear';
    if (signals > 0) {
      var ranked = [
        { id: 'restrict_rebound', n: restrict },
        { id: 'stress_eat', n: mood },
        { id: 'irregular', n: rhythm },
        { id: 'night_reward', n: night }
      ].sort(function (a, b) { return b.n - a.n; });
      typeId = ranked[0].id;
    }
    return { typeId: typeId, signals: signals, safetyFlags: collectSafetyFlags(answers) };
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
    resultPattern: $('result-pattern'),
    resultLead: $('result-lead'),
    resultDetail: $('result-detail'),
    safety: $('safety'),
    safetyCopy: $('safety-copy'),
    tonight: $('tonight'),
    tonightAction: $('tonight-action'),
    tonightWhy: $('tonight-why'),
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

    els.part.textContent = isPattern ? 'Part 1 · How you eat' : 'Part 2 · A quick check-in';
    els.qEyebrow.textContent = isPattern ? 'How you eat' : 'A quick check-in';
    els.counter.textContent = pad(state.index + 1) + ' / ' + TOTAL;
    els.qText.textContent = q.prompt;

    var pct = ((state.index + 1) / TOTAL) * 100;
    els.progressFill.style.width = pct + '%';
    els.progress.setAttribute('aria-valuenow', String(state.index + 1));
    els.progress.setAttribute('aria-valuemax', String(TOTAL));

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
    }, reduce ? 0 : 140);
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
    var res = evaluate(state.answers);
    var type = TYPES[res.typeId];

    els.resultTitle.textContent = type.reason;
    els.resultPattern.textContent = type.name;
    els.resultLead.textContent = type.lead;
    els.resultDetail.textContent = type.detail;
    els.tonightAction.textContent = type.tonight;
    els.tonightWhy.textContent = type.tonightWhy;

    renderSafety(res.safetyFlags);
    // On the safety result the page stays gentle: no food challenge, no buy bar.
    if (els.tonight) els.tonight.hidden = res.safetyFlags.length > 0;

    els.cta.setAttribute('href', GUMROAD_URL);
    if (els.freeCta) els.freeCta.setAttribute('href', GUMROAD_FREE_URL);
    if (els.barLink) els.barLink.setAttribute('href', GUMROAD_URL);

    show('result');

    gaEvent('quiz_complete', {
      result_type: res.typeId,
      signal_count: res.signals,
      safety_flag: res.safetyFlags.length ? 'yes' : 'no'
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
