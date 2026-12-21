/* NoForceLab — 정체기 원인 진단 (한국어 전용 · 원화 전용)
   154건의 실제 1:1 다이어트 상담 데이터 분석 기반 · 8스텝(7문항 + 안전 체크인).
   이 파일은 한국어/원화 페이지 전용이다. 다국어 전환 코드는 없다.
   ?mode=paywall 이면 결과 상단 1순위 원인 제목만 보이고 상세는 블러 + 잠금 해제 CTA. */
(function () {
  'use strict';

  var GA_ID = 'G-FV0WCYQ48Y';
  var NOTIFY_URL = 'mailto:noforcelab@gmail.com?subject=%5B%EB%85%B8%ED%8F%AC%EC%8A%A4%EB%9E%A9%5D%20%EC%A0%95%EC%B2%B4%EA%B8%B0%20%EB%A6%AC%ED%8F%AC%ED%8A%B8%20%EC%98%A4%ED%94%88%20%EC%95%8C%EB%A6%BC%20%EC%8B%A0%EC%B2%AD';
  /* 결제 연동이 열리면 여기에 결제 링크를 넣는다. 비어 있으면 미리보기 잠금 해제로 동작한다. */
  var CHECKOUT_URL = '';

  var LANG = 'ko';
  var MODE = 'full';
  try {
    if (new URLSearchParams(window.location.search).get('mode') === 'paywall') MODE = 'paywall';
  } catch (err) { /* ignore */ }

  /* ------------------------------------------------------------------ UI 문구 */

  var UI = {
    causeEyebrow: '1순위 원인',
    clearEyebrow: '점검 결과',
    stuckLabels: {
      lt2w: '2주 미만 정체',
      w2_4: '2~4주 정체',
      m1_2: '1~2달 정체',
      gt2m: '2달 이상 정체',
      gained: '체중이 오른 구간'
    },
    evidencePrefix: '154건의 실제 1:1 다이어트 상담 데이터 분석 기반 · ',
    knownLabel: '알고도 안 하고 있는 것',
    twistLabel: '상담에서만 알려주던 진짜 이유',
    secondaryLabel: '함께 겹친 요인',
    divLabel: '시기별 예외 체크',
    divSub: '평소 규칙보다 이런 상황에선 이렇게 해요',
    doLabel: '오늘~48시간 바꿀 행동',
    divFallback: '오늘은 이 원인 한 가지만 3~4일 지켜 보고, 같은 체크로 다시 확인해 보세요',
    safetyTitle: '먼저 안전이에요',
    safetyLead: '답변에 식이장애나 위기 신호가 보였어요. 이 리포트는 진단이 아니고, 아래 원인은 참고용이에요. 혼자 버티지 말고 아래 곳에 연락해 주세요.',
    safetyList: [
      '<strong>109</strong> — 자살예방상담전화 · 24시간',
      '<strong>1577-0199</strong> — 정신건강위기상담 · 24시간',
      '<strong>119</strong> — 지금 위험하다면'
    ],
    safetyNote: '이 페이지는 단식이나 식사 줄이기를 권하지 않아요. 식습관을 바꾸기 전에 의사·상담 선생님과 이야기해 주세요.'
  };

  /* ------------------------------------------------------------------ 문항 */

  var STEPS = [
    {
      id: 'stuck', kind: 'single',
      label: '정체 기간',
      prompt: '체중계가 멈춘 지 얼마나 됐나요?',
      options: [
        { id: 'lt2w', label: '2주 미만' },
        { id: 'w2_4', label: '2~4주' },
        { id: 'm1_2', label: '1~2달' },
        { id: 'gt2m', label: '2달 이상' },
        { id: 'gained', label: '오히려 늘었어요' }
      ]
    },
    {
      id: 'carb_meal', kind: 'single',
      label: '탄수·끼니',
      prompt: '요즘 한 끼는 어떻게 먹고 있나요?',
      options: [
        { id: 'low_carb', label: '탄수(밥·빵·면)를 많이 줄였어요' },
        { id: 'skip_meal', label: '끼니를 자주 거르거나 한 끼로 몰아 먹어요' },
        { id: 'fasting', label: '간헐적 단식·긴 공복을 자주 해요' },
        { id: 'regular', label: '탄수도 단백질도 규칙적으로 챙겨요' }
      ]
    },
    {
      id: 'salt', kind: 'single',
      label: '천일염·수분',
      prompt: '천일염물(소금 녹인 물)은 얼마나 마시나요?',
      options: [
        { id: 'none', label: '거의 안 마셔요' },
        { id: 'rare', label: '가끔 마셔요' },
        { id: 'daily_low', label: '거의 매일 1~2컵' },
        { id: 'daily_ok', label: '매일 2컵 이상' }
      ]
    },
    {
      id: 'sleep', kind: 'single',
      label: '수면·카페인',
      prompt: '요즘 잠은 어떤가요?',
      options: [
        { id: 'short', label: '6시간 미만이거나 자주 깨요' },
        { id: 'late_caffeine', label: '늦게 자고, 저녁에도 커피·콤부차를 마셔요' },
        { id: 'irregular', label: '자고 깨는 시간이 불규칙해요' },
        { id: 'ok', label: '7시간 전후로 규칙적으로 자요' }
      ]
    },
    {
      id: 'gut', kind: 'single',
      label: '속 불편',
      prompt: '식사 뒤 속이 어떤 날이 많나요?',
      options: [
        { id: 'often', label: '자주 더부룩하거나 속이 쓰려요' },
        { id: 'sometimes', label: '가끔 그럴 때가 있어요' },
        { id: 'rare', label: '거의 없어요' }
      ]
    },
    {
      id: 'cycle', kind: 'single',
      label: '생리 주기',
      prompt: '지금 생리 주기 어디쯤인가요?',
      options: [
        { id: 'pre', label: '생리 전이거나 생리 중이에요' },
        { id: 'ovulation', label: '배란기 무렵(생리 2주 전후)이에요' },
        { id: 'post', label: '생리 후이거나 주기와 상관없어요' },
        { id: 'na', label: '해당 없어요 (폐경·임신 등)' }
      ]
    },
    {
      id: 'signals', kind: 'multi',
      label: '허기·야식·스트레스·자책',
      prompt: '요즘 이런 적, 해당되는 것 모두 골라 주세요',
      help: '여러 개 골라도 돼요',
      options: [
        { id: 'fake_hunger', label: '배는 안 고픈데 자꾸 출출해요' },
        { id: 'night_sweet', label: '밤에 단것·야식이 당겨요' },
        { id: 'stress_eat', label: '스트레스가 높고, 그럴 때 과식해요' },
        { id: 'shame_restrict', label: '먹고 나면 자책하고, 다음 날 더 굶거나 제한해요' },
        { id: 'allow_rebound', label: '괜찮다며 마음껏 먹고 나중에 후회해요' },
        { id: 'scale_anxiety', label: '체중계 숫자에 기분이 좌우돼요' },
        { id: 'none', label: '별로 없어요', exclusive: true }
      ]
    },
    {
      id: 'safety', kind: 'safety',
      label: '안전 체크',
      prompt: '혹시, 이런 때가 있나요?',
      help: '솔직하게 골라 주세요. 해당되면 결과 맨 위에 도움받을 곳을 안내해 드려요.',
      items: [
        { key: 'purge', label: '먹고 나서 토하고 싶은 생각이 자주 든다' },
        { key: 'chew_spit', label: '살 찔까 봐 씹었다가 뱉은 적이 있다' },
        { key: 'self_harm', label: '너무 우울해서 나를 해치고 싶다는 생각이 든 적이 있다' }
      ],
      no: '아니요',
      yes: '예'
    }
  ];

  /* ------------------------------------------------------------------ 원인 8종 + 안정 */

  var CAUSES = {
    carb_salt_gap: {
      name: '탄수·천일염이 같이 비어요',
      title: '탄수와 천일염이 같이 비어 있어요',
      known: '“탄수 줄이면 빠진다”는 건 이미 아세요. 문제는 탄수만 줄이고 천일염은 까맣게 잊은 채, 물만 홀짝이며 버틴다는 거죠. 그 버팀이 붓기를 오히려 키웁니다.',
      twist: '여기, 상담에서만 하던 얘기 하나 — 탄수를 줄이면 몸의 수분이 같이 빠져요. 그런데 천일염까지 비면 몸이 남은 물을 꽉 붙들어요. 그래서 적게 먹을수록 더 붓고, 허기는 배고픈 건지 목마른 건지 애매해지죠. 코치들은 탄수를 줄인 사람에게 천일염물을 ‘더’ 늘리라고 했어요. 직관과 정반대죠.',
      evidence: '탄수·천일염 조합이 겹친 상담 82건',
      do: ['출출하거나 목이 마를 때 천일염물 한 컵 (농도는 지금 그대로, 평소엔 하루 2~3컵)', '다음 한 끼는 탄수(밥·고구마·빵 등)를 한 가지 넣어 충분히'],
      dont: '물만 마시며 버티기 · 탄수를 더 줄이기'
    },
    restrict_rebound: {
      name: '덜 먹을수록 몸이 아껴요',
      title: '덜 먹을수록 몸이 아끼고 있어요',
      known: '“굶으면 빠진다”는 거, 다들 아는 얘기죠. 그런데 안 빠질 때마다 더 굶는 걸 반복하니까 — 그 반복이 문제를 키웁니다.',
      twist: '상담에서만 나온 얘기 — 며칠 굶어도 체중계가 안 움직이는 건 의지 부족이 아니에요. 몸이 에너지를 아끼는 모드로 들어간 거죠. 코치는 “3일 안 먹어도 1킬로도 안 빠진다”는 말을 수도 없이 들었고, 제일 먼저 둔 게 “한 끼는 충분히”였어요. 덜 먹는 게 답이 아니라, 굶김을 멈추는 게 첫 단추예요.',
      evidence: '상담에서 가장 많이 다뤄진 원인인 제한·단식 주제',
      do: ['한 끼는 “먹고 싶은 것 + 식전 애사비”로 충분히', '단식 연장은 멈추고, 굶었던 다음 끼니 챙기기'],
      dont: '다음 날 굶기 · 보상 절식으로 만회하기'
    },
    sleep_caffeine: {
      name: '잠이 부족해 식욕이 먼저 열려요',
      title: '잠이 부족해 식욕이 먼저 열려요',
      known: '잠이 부족하면 살이 안 빠지는 거, 머리로는 아시죠. 근데 저녁 커피·콤부차 한 잔은 “그 정도는 괜찮다”며 그냥 넘기고 있잖아요. 그 한 잔이 다음 날 단것을 부릅니다.',
      twist: '놓치기 쉬운 포인트 — 잠이 모자라면 식욕이 메뉴보다 먼저 올라와요. 특히 저녁의 커피·콤부차는 잠을 얕게 흔들어 “다음 날의 허기”로 돌아옵니다. 오늘은 메뉴를 건드리는 날이 아니라, 잠을 30분 앞당기는 날이에요.',
      evidence: '수면을 함께 확인한 상담 93건 · 카페인 주제 188건',
      do: ['잠들기 8시간 전부터는 커피·콤부차 끊기', '오늘 잠은 30분 먼저 눕기, 메뉴보다 잠 먼저'],
      dont: '잠 못 잔 날 의지로 단것·커피로 버티기'
    },
    gut_reflex: {
      name: '속이 먼저 불편해요',
      title: '속이 먼저 불편해서 신호가 섞여요',
      known: '“속이 좀 안 좋네” 하면서 넘기고, 빈속에 애사비를 밀어 넣죠. 배는 괜찮다고 생각하면서요. 그게 속을 더 예민하게 만듭니다.',
      twist: '이때 코치들이 먼저 보는 건 메뉴가 아니에요 — 식후 1~2시간 눕지 않기, 그리고 애사비·천일염물을 식후로 돌리는 타이밍이에요. 속이 더부룩하면 포만·허기 신호가 섞여서 “배가 부른데 자꾸 출출한” 이상한 상태가 되는 거죠.',
      evidence: '속 불편을 함께 확인한 상담 94건',
      do: ['식후 1~2시간은 눕지 않기', '속이 불편한 날은 애사비·천일염물을 식후로 나눠서'],
      dont: '속이 불편한 채로 단식 연장하기 · 빈속에 애사비 밀어 넣기'
    },
    stress_night: {
      name: '스트레스·밤 보상이 당겨요',
      title: '스트레스가 밤의 단것과 야식으로 나와요',
      known: '스트레스 받으면 야식 당기는 거, 이미 아시잖아요. 그런데 그걸 의지로 참으려고 하죠. 그러고는 다음 날 더 굶어요. 그 참기와 굶기가 문제를 키웁니다.',
      twist: '비밀 하나 — 스트레스가 높은 날엔 참는 게 정답이 아니에요. 몸이 빠른 에너지(정제 탄수·단것)를 먼저 찾고, 다음 날 붓기와 허기로 돌아옵니다. 코치는 그런 날 메뉴 교정보다 “허용 + 기본 방어”를 먼저 두고, 야식이 당기기 30분 전에 천일염물 한 컵을 챙기게 했어요.',
      evidence: '스트레스 상담 86건 · 야식·폭식 주제 122건',
      do: ['저녁에 단백질·지방을 충분히 넣어 밤 공복 줄이기', '야식이 당기기 전(예전에 먹던 시각 30분 전) 천일염물 한 컵'],
      dont: '야식을 의지 대결로 참기 · 야식 먹고 자책하며 다음 날 굶기'
    },
    cycle_water: {
      name: '주기(생리 전·배란기) 구간이에요',
      title: '주기(생리 전·배란기) 물·식욕 구간이에요',
      known: '생리 전엔 붓고 식욕 오르는 거, 경험으로 아시죠. 그런데 그때마다 “나 또 실패했나” 하고 더 굶어요. 그 굶는 게 제일 안 좋습니다.',
      twist: '이 구간은 다이어트가 흔들리는 게 아니라, 주기 때문에 물이 붙는 구간이에요. 코치는 생리 전·배란기엔 먹고 싶은 걸 맛있게, 양은 미리 줄이지 말고, 천일염물은 따뜻하게 나눠 마시라고 했어요. 여기서 굶는 게 오히려 독이에요.',
      evidence: '생리·주기 상담 90건 · 주기 주제 304건',
      do: ['생리 전·중엔 먹고 싶은 것을 맛있게. 양은 미리 줄이지 않기', '천일염물은 따뜻하게 나눠서 한두 컵'],
      dont: '주기 부종을 실패로 단정하고 더 굶기 · 천일염물을 짜게 한꺼번에 마시기'
    },
    fake_hunger: {
      name: '애매한 출출, 가짜 허기예요',
      title: '애매한 출출, 가짜 허기 신호예요',
      known: '“배는 안 고픈데 자꾸 뭔가 먹고 싶다” — 그거 그냥 습관 아니냐고 넘기죠. 그리고 간식부터 손이 갑니다. 그 한 번이 또 다음 출출을 만듭니다.',
      twist: '여기 진짜 이유가 있어요. 나트륨·칼륨이 부족하면 몸이 “배고프다” 신호를 잘못 보내요. 이걸 가짜 허기라고 해요. 코치는 이때 간식보다 먼저 천일염물 한 컵을 챙기게 했어요 — 마셔 보면, 아, 이게 배고픈 게 아니었구나 싶어질 거예요.',
      evidence: '천일염이 빠진 상담 71건',
      do: ['출출할 때 간식보다 먼저 천일염물 한 컵', '탄수 먹기 15분 전 애사비 (캡슐도 괜찮아요)'],
      dont: '출출함을 의지로 참기 · 바로 단것·간식으로 달래기'
    },
    shame_loop: {
      name: '자책·허용 루프가 먼저예요',
      title: '자책 → 제한 → 허용 루프가 먼저예요',
      known: '먹고 나서 자책하고, 다음 날 굶는 거 — 패턴인 걸 알면서도 또 반복하죠. 그 반복이 제일 문제예요.',
      twist: '상담에서 코치들이 제일 먼저 멈추는 것도 이거예요. 자책이 앞서면 메뉴 교정은 아무리 잘해도 오래 못 가요. 코치는 “먹고 싶은 건 금지하지 말고, 식전 애사비와 함께 앉아서 제대로”, “자책하지 마세요”를 제일 앞에 뒀어요. 오늘은 체중계를 하루 건너뛰는 것부터요.',
      evidence: '자책·죄책 상담 88건 · “자책하지 마세요” 처방 57건',
      do: ['먹고 싶은 음식은 금지하지 말고, 식전 애사비와 함께 앉아서 제대로', '오늘 하루는 체중계를 건너뛰고 끼니·컨디션만 보기'],
      dont: '먹은 다음 날 굶기·더 제한하기 · 먹은 뒤 이유 분석·자책 루프'
    },
    clear: {
      name: '뚜렷한 원인이 없어요',
      title: '지금은 뚜렷한 원인이 보이지 않아요',
      known: '“잘못한 게 없으니까 가만히 둘까?” — 지금은 그게 맞아요. 조급하게 새 제한을 얹는 게 유일하게 이걸 깰 수 있는 방법입니다.',
      twist: '안정 구간에 새 제한을 더 얹으면 몸이 다시 아끼기 시작해요. 코치는 이때 바꾸는 게 아니라, 지금 방식을 그대로 지키고 2주 뒤 같은 체크로 다시 보라고 했어요.',
      evidence: '안정 구간은 새 제한 없이 유지',
      do: ['지금 방식을 그대로 유지하기', '2주 뒤 같은 체크로 다시 점검하기'],
      dont: '안정기에 새 제한·단식 추가하기'
    }
  };

  var ORDER = ['shame_loop', 'sleep_caffeine', 'restrict_rebound', 'gut_reflex', 'stress_night', 'cycle_water', 'carb_salt_gap', 'fake_hunger'];

  /* ------------------------------------------------------------------ 상태 */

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
    offerCard: byId('offer-card'), ctaNotify: byId('cta-notify'),
    stickybar: byId('stickybar'), stickyBtn: byId('sticky-btn'), stickyText: byId('sticky-text'), stickyAmt: byId('sticky-amt')
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ------------------------------------------------------------------ 분석 */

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

  /* ------------------------------------------------------------------ 화면 */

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

  /* ------------------------------------------------------------------ 문항 */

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
      els.next.textContent = '다음';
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
      els.finish.textContent = '결과 보기';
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

  /* ------------------------------------------------------------------ 채점 */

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

    if (a.cycle === 'pre') out.push('생리 전·중이면 천일염물을 따뜻하게 나눠 마시고, 먹고 싶은 것은 맛있게. 양은 미리 줄이지 않기');
    if (a.cycle === 'ovulation') out.push('배란기엔 원하는 음식을 충분히, 식후 1시간은 눕지 않기');
    if (has('stress_eat')) out.push('스트레스가 높은 날은 메뉴 교정보다 허용과 기본 방어가 먼저예요');
    if (a.gut === 'often' || a.gut === 'sometimes') out.push('속쓰림·역류가 있으면 애사비는 식후에. 빈속에 마시지 않기');
    if (lowCarb) out.push('탄수를 거의 안 먹은 날은 천일염물 3~4컵까지, 농도는 그대로');
    if (has('night_sweet')) out.push('야식이 당기는 밤엔 참기 전에 천일염물 한 컵. 그래도 당기면 허용하고 방어만 챙기기');
    if (has('scale_anxiety')) out.push('저울 숫자에 기분이 흔들리는 날은 오늘 하루 저울 건너뛰기');
    if (has('shame_restrict') || has('allow_rebound')) out.push('먹은 다음 날엔 굶지 말고 평소 한 끼로 바로 돌아오기');
    if (a.sleep === 'late_caffeine') out.push('저녁 커피·콤부차는 잠들기 8시간 전부터 끊기');
    else if (a.sleep === 'short') out.push('6시간 미만 잔 날의 단것 당김은 수면 탓일 수 있어요. 잠 30분 먼저');
    if (a.stuck === 'gained') out.push('체중이 오른 구간이면 생리 전·짠 음식처럼 물이 붙는 요인부터 확인');
    else if (a.stuck === 'gt2m') out.push('2달 이상 제자리라면 같은 방법을 더 세게 말고 원인을 바꿔 보기');
    return out.slice(0, 3);
  }

  /* ------------------------------------------------------------------ 결과 */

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

  /* ------------------------------------------------------------------ 잠금 (?mode=paywall) */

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

  /* ------------------------------------------------------------------ 고정 CTA */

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
    if (locked) { setSticky({ kind: 'unlock', text: '전체 리포트 잠금 해제', amt: '₩4,900' }); return; }
    if (MODE === 'paywall') { setSticky(null); return; }
    setSticky({ kind: 'notify', text: '오픈하면 이메일로 알려주세요', amt: '' });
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

  /* ------------------------------------------------------------------ 이벤트 */

  els.start.addEventListener('click', function () { startQuiz('intro'); });
  els.retake.addEventListener('click', function () { startQuiz('retake'); });
  els.back.addEventListener('click', goBack);
  els.next.addEventListener('click', advance);
  els.finish.addEventListener('click', finishQuiz);
  els.unlockBtn.addEventListener('click', unlock);

  els.stickyBtn.addEventListener('click', function () {
    if (!stickySpec) return;
    if (stickySpec.kind === 'unlock') { unlock(); return; }
    if (stickySpec.kind === 'notify') {
      gaEvent('plateau_cta_click', { target: 'notify', cta_position: 'sticky', result_type: state.result ? state.result.type : 'none' });
      window.location.href = NOTIFY_URL;
    }
  });

  if (els.ctaNotify) {
    els.ctaNotify.addEventListener('click', function () {
      gaEvent('plateau_cta_click', { target: 'notify', cta_position: 'inline', result_type: state.result ? state.result.type : 'none' });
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

  // 시작
  els.screens.result.classList.remove('is-paywalled');
})();
