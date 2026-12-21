/* NoForceLab — blindspot micro-quiz engine
   One data file (quizzes.json) holds every quiz: intro copy, questions,
   options (each option points at an archetype), tie-break order, and the
   shared result archetypes + CTA links.

   URL:   /blindspot/                  → default quiz (data.defaultQuiz)
          /blindspot/?q=muscle-drain   → the quiz with that slug
          unknown or missing ?q         → falls back to the default quiz

   Two result modes, per quiz:
     default (no resultMode)  options[].type → archetype tally, result = archetypes[type]
     resultMode: "score"      options[].correct → count right answers, result = quiz.results[score]
                              (quiz-level labels whyLabel / tomorrowLabel / ctaTitle / ctaBody / ctaBridge override ui)

   GA4 events (measurement ID below):
     blindspot_start     { quiz, entry }
     blindspot_complete  { quiz, result_type, answers }
     blindspot_cta_click { quiz, result_type, cta_target }
   UTM tags / referrer ride along as source_* on every event. */
(function () {
  'use strict';

  var GA_ID = 'G-FV0WCYQ48Y';
  var TRAFFIC_KEY = 'nfl_blindspot_traffic';

  var state = {
    data: null,
    quiz: null,
    slug: '',
    index: 0,
    answers: [],
    busy: false,
    resultType: ''
  };

  function $(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---- analytics ---- */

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
        window.sessionStorage.setItem(TRAFFIC_KEY, JSON.stringify(found));
      } else {
        var saved = window.sessionStorage.getItem(TRAFFIC_KEY);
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

  /* ---- screens ---- */

  var screens = {
    loading: $('screen-loading'),
    error: $('screen-error'),
    intro: $('screen-intro'),
    quiz: $('screen-quiz'),
    result: $('screen-result')
  };

  function show(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle('is-active', key === name);
    });
    window.scrollTo(0, 0);
  }

  /* ---- data ---- */

  function setMeta(selector, attr, value) {
    var el = document.head.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function applyMeta(quiz) {
    var base = window.location.origin + window.location.pathname;
    var url = base + (state.slug === state.data.defaultQuiz ? '' : '?q=' + encodeURIComponent(state.slug));
    document.title = quiz.title;
    setMeta('meta[name="description"]', 'content', quiz.description);
    setMeta('meta[property="og:title"]', 'content', quiz.title);
    setMeta('meta[property="og:description"]', 'content', quiz.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', quiz.title);
    setMeta('meta[name="twitter:description"]', 'content', quiz.description);
  }

  function validate(data) {
    if (!data || typeof data !== 'object') throw new Error('bad data');
    if (!data.archetypes || typeof data.archetypes !== 'object') throw new Error('no archetypes');
    if (!data.quizzes || typeof data.quizzes !== 'object') throw new Error('no quizzes');
    if (!data.quizzes[data.defaultQuiz]) throw new Error('no default quiz');
    Object.keys(data.quizzes).forEach(function (slug) {
      var quiz = data.quizzes[slug];
      if (!quiz.title || !quiz.headline || !Array.isArray(quiz.questions) || !quiz.questions.length) {
        throw new Error('incomplete quiz: ' + slug);
      }
      var isScore = quiz.resultMode === 'score';
      if (isScore && (!quiz.results || typeof quiz.results !== 'object')) throw new Error('no results: ' + slug);
      quiz.questions.forEach(function (q) {
        if (!q.prompt || !Array.isArray(q.options) || !q.options.length) throw new Error('bad question in ' + slug);
        q.options.forEach(function (o) {
          if (!o.label) throw new Error('bad option in ' + slug);
          if (isScore) {
            if (typeof o.correct !== 'boolean') throw new Error('bad option correct in ' + slug);
          } else if (!data.archetypes[o.type]) {
            throw new Error('bad option type in ' + slug);
          }
        });
      });
      if (isScore) return;
      var tb = Array.isArray(quiz.tieBreak) ? quiz.tieBreak : [];
      Object.keys(data.archetypes).forEach(function (type) {
        if (tb.indexOf(type) === -1) tb.push(type);
      });
      quiz.tieBreak = tb;
    });
    return data;
  }

  function resolveSlug(data) {
    var wanted = '';
    try {
      wanted = (new URLSearchParams(window.location.search).get('q') || '').trim().toLowerCase();
    } catch (err) { wanted = ''; }
    if (wanted && data.quizzes[wanted]) return wanted;
    return data.defaultQuiz;
  }

  /* ---- elements ---- */

  var els = {
    loadingText: $('loading-text'),
    errorTitle: $('error-title'),
    errorBody: $('error-body'),
    retry: $('retry-btn'),
    introEdition: $('intro-edition'),
    introEyebrow: $('intro-eyebrow'),
    introTitle: $('intro-title'),
    introLead: $('intro-lead'),
    introPeek: $('intro-peek'),
    introPeekHead: $('intro-peek-head'),
    introPeekTag: $('intro-peek-tag'),
    introPeekList: $('intro-peek-list'),
    introMicro: $('intro-micro'),
    startLabel: $('start-label'),
    start: $('start-btn'),
    back: $('back-btn'),
    counter: $('counter'),
    quizLabel: $('quiz-label'),
    progress: $('progress'),
    progressFill: $('progress-fill'),
    qBody: $('q-body'),
    qEyebrow: $('q-eyebrow'),
    qText: $('q-text'),
    answers: $('answers'),
    retake: $('retake-btn'),
    resultEyebrow: $('result-eyebrow'),
    resultPattern: $('result-pattern'),
    resultTitle: $('result-title'),
    whyLabel: $('why-label'),
    resultWhy: $('result-why'),
    tomorrowLabel: $('tomorrow-label'),
    tomorrowAction: $('tomorrow-action'),
    tomorrowWhy: $('tomorrow-why'),
    bridge: $('result-bridge'),
    ctaEyebrow: $('cta-eyebrow'),
    ctaTitle: $('cta-title'),
    ctaBody: $('cta-body'),
    ctaPrecision: $('cta-precision'),
    ctaNote: $('cta-note'),
    ctaFree: $('cta-free'),
    ctaBook: $('cta-book'),
    legal: $('legal'),
    safety: $('safety'),
    footerNote: $('footer-note'),
    footerEmail: $('footer-email')
  };

  function setText(el, value) {
    if (el && value != null) el.textContent = value;
  }

  /* ---- intro ---- */

  /* What you walk away with: optional quiz.peek = [{ b: title, i: line }] or strings.
     Quiz-level peekHead / peekTag override the shared ui defaults. */
  function renderPeek(quiz, ui) {
    if (!els.introPeek || !els.introPeekList) return;
    var items = Array.isArray(quiz.peek) ? quiz.peek : [];
    els.introPeekList.textContent = '';
    if (!items.length) { els.introPeek.hidden = true; return; }
    setText(els.introPeekHead, quiz.peekHead || ui.peekHead || 'What you walk away with');
    setText(els.introPeekTag, quiz.peekTag || ui.peekTag || (items.length + ' things'));
    items.forEach(function (item, i) {
      var li = document.createElement('li');
      var n = document.createElement('span');
      n.className = 'peek-n';
      n.setAttribute('aria-hidden', 'true');
      n.textContent = pad(i + 1);
      var body = document.createElement('div');
      if (typeof item === 'string') {
        var b = document.createElement('b');
        b.textContent = item;
        body.appendChild(b);
      } else {
        var bt = document.createElement('b');
        bt.textContent = item.b || '';
        body.appendChild(bt);
        if (item.i) {
          var it = document.createElement('i');
          it.textContent = item.i;
          body.appendChild(it);
        }
      }
      li.appendChild(n);
      li.appendChild(body);
      els.introPeekList.appendChild(li);
    });
    els.introPeek.hidden = false;
  }

  function renderIntro() {
    var quiz = state.quiz;
    var ui = state.data.ui || {};
    setText(els.introEdition, quiz.edition || 'Self-check');
    setText(els.introEyebrow, quiz.eyebrow || '');
    setText(els.introTitle, quiz.headline);
    setText(els.introLead, quiz.lead || '');
    renderPeek(quiz, ui);
    setText(els.introMicro, quiz.micro || '');
    setText(els.startLabel, quiz.startLabel || 'Start the check');
  }

  /* ---- quiz ---- */

  function renderQuestion() {
    var quiz = state.quiz;
    var ui = state.data.ui || {};
    var total = quiz.questions.length;
    var q = quiz.questions[state.index];
    var selected = state.answers[state.index];

    els.counter.textContent = pad(state.index + 1) + ' / ' + pad(total);
    setText(els.quizLabel, quiz.eyebrow || '');
    setText(els.qEyebrow, quiz.eyebrow || '');
    els.qText.textContent = q.prompt;

    var pct = ((state.index + 1) / total) * 100;
    els.progressFill.style.width = pct + '%';
    els.progress.setAttribute('aria-valuenow', String(state.index + 1));
    els.progress.setAttribute('aria-valuemax', String(total));

    els.qBody.classList.remove('q-anim');
    void els.qBody.offsetWidth;
    els.qBody.classList.add('q-anim');

    els.answers.textContent = '';
    q.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'answer';
      b.setAttribute('data-opt', String(i));
      if (selected === i) b.classList.add('is-picked');
      var n = document.createElement('span');
      n.className = 'num';
      n.setAttribute('aria-hidden', 'true');
      n.textContent = String(i + 1);
      var label = document.createElement('span');
      label.className = 'label';
      label.textContent = opt.label;
      b.appendChild(n);
      b.appendChild(label);
      els.answers.appendChild(b);
    });

    els.back.setAttribute('aria-label', state.index === 0 ? (ui.backToStartLabel || 'Back to start') : (ui.backLabel || 'Previous question'));
  }

  function startQuiz(entry) {
    state.index = 0;
    state.answers = [];
    state.busy = false;
    show('quiz');
    renderQuestion();
    gaEvent('blindspot_start', { quiz: state.slug, entry: entry || 'intro' });
  }

  function pick(optIndex) {
    if (state.busy) return;
    var quiz = state.quiz;
    var q = quiz.questions[state.index];
    if (!q.options[optIndex]) return;

    state.answers[state.index] = optIndex;

    var buttons = els.answers.querySelectorAll('[data-opt]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('is-picked', i === optIndex);
      buttons[i].disabled = true;
    }

    state.busy = true;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(function () {
      state.busy = false;
      if (state.index >= quiz.questions.length - 1) {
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

  /* ---- scoring ---- */

  function tally() {
    var quiz = state.quiz;
    var scores = {};
    Object.keys(state.data.archetypes).forEach(function (key) { scores[key] = 0; });
    quiz.questions.forEach(function (q, i) {
      var opt = q.options[state.answers[i]];
      if (!opt) return;
      var weight = (q.weight || 1) * (opt.weight || 1);
      scores[opt.type] = (scores[opt.type] || 0) + weight;
    });
    return scores;
  }

  function pickType(scores) {
    var order = state.quiz.tieBreak;
    var best = order[0];
    var bestScore = -1;
    order.forEach(function (type) {
      var n = scores[type] || 0;
      if (n > bestScore) { best = type; bestScore = n; }
    });
    return best;
  }

  /* ---- result ---- */

  function setCtaLink(el, config, fallbackLabel) {
    if (!el) return;
    if (config && config.url) el.setAttribute('href', config.url);
    if (config && config.label) el.textContent = config.label;
    else if (fallbackLabel) el.textContent = fallbackLabel;
  }

  function finish() {
    var data = state.data;
    var ui = data.ui || {};
    var cta = data.cta || {};
    var typeId;
    var type;
    if (state.quiz.resultMode === 'score') {
      var correct = 0;
      state.quiz.questions.forEach(function (q, i) {
        var opt = q.options[state.answers[i]];
        if (opt && opt.correct) correct += 1;
      });
      typeId = 'score_' + correct;
      type = state.quiz.results[String(correct)] || state.quiz.results[String(0)];
    } else {
      var scores = tally();
      typeId = pickType(scores);
      type = data.archetypes[typeId];
    }

    state.resultType = typeId;

    setText(els.resultEyebrow, state.quiz.resultEyebrow || ui.resultEyebrow || 'Your blind spot');
    els.resultPattern.textContent = type.name;
    els.resultTitle.textContent = type.reason;
    setText(els.whyLabel, state.quiz.whyLabel || ui.whyLabel || 'What’s actually happening');
    els.resultWhy.textContent = '';
    (type.why || []).forEach(function (text) {
      var p = document.createElement('p');
      p.className = 'why-para';
      p.textContent = text;
      els.resultWhy.appendChild(p);
    });

    setText(els.tomorrowLabel, state.quiz.tomorrowLabel || ui.tomorrowLabel || 'Tomorrow · try this once');
    els.tomorrowAction.textContent = type.tomorrow;
    els.tomorrowWhy.textContent = type.tomorrowWhy;
    setText(els.bridge, state.quiz.ctaBridge || ui.ctaBridge || '');

    setText(els.ctaEyebrow, state.quiz.ctaEyebrow || ui.ctaEyebrow || 'Next step');
    setText(els.ctaTitle, state.quiz.ctaTitle || ui.ctaTitle || 'Want the full map?');
    setText(els.ctaBody, state.quiz.ctaBody || ui.ctaBody || '');
    setText(els.ctaNote, ui.precisionNote || '');

    setCtaLink(els.ctaPrecision, cta.precision, 'Take the 10-question precision read →');
    setCtaLink(els.ctaFree, cta.free, 'Get the Free 10-Page Starter Guide ($0)');
    setCtaLink(els.ctaBook, cta.book, 'Or go straight to the full guide');

    setText(els.legal, ui.legal || '');
    setText(els.safety, ui.safety || '');
    setText(els.footerNote, ui.footerNote || '© 2026 NoForceLab');
    setText(els.footerEmail, ui.footerEmail || 'noforcelab@gmail.com');

    show('result');

    gaEvent('blindspot_complete', {
      quiz: state.slug,
      result_type: typeId,
      answers: state.answers.length
    });
  }

  /* ---- events ---- */

  els.start.addEventListener('click', function () { startQuiz('intro'); });
  els.retake.addEventListener('click', function () { startQuiz('retake'); });
  els.back.addEventListener('click', goBack);
  els.retry.addEventListener('click', function () { window.location.reload(); });

  els.answers.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-opt]');
    if (!btn || !els.answers.contains(btn)) return;
    pick(parseInt(btn.getAttribute('data-opt'), 10));
  });

  screens.result.addEventListener('click', function (event) {
    var link = event.target.closest('[data-cta]');
    if (!link || !screens.result.contains(link)) return;
    gaEvent('blindspot_cta_click', {
      quiz: state.slug,
      result_type: state.resultType,
      cta_target: link.getAttribute('data-cta')
    });
  });

  document.addEventListener('keydown', function (event) {
    if (!screens.quiz.classList.contains('is-active')) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    var key = event.key.toLowerCase();
    if (key === '1' || key === '2' || key === '3' || key === '4') {
      event.preventDefault();
      pick(parseInt(key, 10) - 1);
    } else if (event.key === 'Backspace' || event.key === 'ArrowLeft') {
      event.preventDefault();
      goBack();
    }
  });

  /* ---- boot ---- */

  function showError(message) {
    if (message) setText(els.errorBody, message);
    show('error');
  }

  fetch('quizzes.json', { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (raw) {
      var data = validate(raw);
      state.data = data;
      state.slug = resolveSlug(data);
      state.quiz = data.quizzes[state.slug];
      applyMeta(state.quiz);
      renderIntro();
      show('intro');
    })
    .catch(function (err) {
      showError();
      if (window.console && console.warn) console.warn('[blindspot] load failed:', err);
    });
})();
