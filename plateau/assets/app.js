/* NoForceLab — Plateau Check
   An 8-step plateau self-check built from 154 real 1:1 diet coaching chats
   (habito-handover/data/consulting/cleaned, anonymized).
   Logic doc: athq/pickle/plateau-logic-2026-12-21.md
   KO / EN, no frameworks, no cookies. Results are shown with no payment gate. */
(function () {
  'use strict';

  var GA_ID = 'G-FV0WCYQ48Y';
  var BOOK_URL = 'https://noforcelab.gumroad.com/l/effortless-diet';
  var FREE_URL = 'https://noforcelab.gumroad.com/l/free-starter';
  var LANG_KEY = 'nfl_plateau_lang';

  /* ------------------------------------------------------------------ UI copy */

  var UI = {
    ko: {
      docTitle: '정체기 원인 진단 — Plateau Check · NoForceLab',
      docDesc: '실제 1:1 다이어트 상담 154건에서 뽑은 8문항 정체기 원인 점검. 약 50초면 지금 1순위 원인과 오늘~48시간 바꿀 행동 하나가 나와요.',
      introEyebrow: 'Plateau Check · 정체기 원인 진단',
      introTitle: '지금 안 빠지는 건, 왜일까요?',
      introLead: '실제 1:1 다이어트 상담 154건에서 코치가 먼저 확인하던 것들을 8문항으로 정리했어요. 약 50초면 지금 1순위 원인과 오늘 바꿀 행동 하나가 나와요.',
      introPoints: [
        '1순위 원인 — 지금 막히는 이유 한 가지',
        '시기별 예외 — 생리·배란기·스트레스 날엔 다르게',
        '오늘~48시간 행동 하나 + 하지 말 것'
      ],
      start: '진단 시작하기',
      micro: '8문항 · 약 50초 · 가입 없이 · 무료 미리보기',
      microSoft: '습관·패턴 점검이며 의료·진단이 아니에요.',
      next: '다음',
      finish: '결과 보기',
      retake: '다시 하기',
      causeEyebrow: '1순위 원인',
      clearEyebrow: '점검 결과',
      stuckLabels: {
        lt2w: '2주 미만 정체',
        w2_4: '2~4주 정체',
        m1_2: '1~2달 정체',
        gt2m: '2달 이상 정체',
        gained: '체중이 오른 구간'
      },
      evidencePrefix: '실제 1:1 상담 154건 기준 · ',
      secondaryLabel: '함께 겹친 요인',
      divLabel: '시기별 예외 체크',
      divSub: '평소 규칙보다 이런 상황에선 이렇게 해요',
      doLabel: '오늘~48시간 바꿀 행동',
      dontLabel: '하지 말 것',
      priceEyebrow: '출시 예정',
      priceTitle: '정식 버전 가격',
      price1Name: '1회 진단 — 1순위 원인 리포트',
      price1Amt: '$3.99–$4.99 · ₩3,900–₩5,900',
      price2Name: '5회권 — 정체기·회식·생리주기 때마다 다시',
      price2Amt: '$14.99 · ₩14,900',
      priceNote: '지금은 미리보기예요. 결제는 아직 열리지 않았어요.',
      ctaEyebrow: '노포스랩 전자책',
      ctaSub: 'Learn to Be Naturally Thin · 193쪽',
      ctaBody: '원인 다음의 전체 순서(마음 → 영양 → 장 → 호르몬)를 담은 전체 가이드예요. 지금은 영어판만 판매 중이에요.',
      ctaBtn: '전자책 보기 — $29',
      ctaNote: 'One-time purchase · 즉시 PDF 다운로드',
      ctaOr: '아직 고민된다면',
      ctaFree: '무료 10쪽 스타터 먼저 보기 ($0)',
      safetyTitle: '먼저 안전이에요',
      safetyLead: '답변에 식이장애나 위기 신호가 보였어요. 이 리포트는 진단이 아니고, 아래 원인은 참고용이에요. 혼자 버티지 말고 아래 곳에 연락해 주세요.',
      safetyList: [
        '<strong>109</strong> — 자살예방상담전화 · 24시간',
        '<strong>1577-0199</strong> — 정신건강위기상담 · 24시간',
        '<strong>119</strong> — 지금 위험하다면'
      ],
      safetyNote: '이 페이지는 단식이나 식사 줄이기를 권하지 않아요. 식습관을 바꾸기 전에 의사·상담 선생님과 이야기해 주세요.',
      legal: 'NoForceLab은 교육·습관 정보이며 의료 상담·진단·치료가 아니에요. 특정 감량 수치를 보장하지 않아요. 임신·수유 중이거나 지병이 있거나 약을 복용 중이라면 식습관을 바꾸기 전에 의사와 상의하세요. 개인차가 있어요.'
    },
    en: {
      docTitle: 'Plateau Check — Why has the scale stopped moving? · NoForceLab',
      docDesc: 'An 8-question plateau check built from 154 real one-on-one diet coaching chats. About 50 seconds to see your #1 cause and one thing to try in the next 48 hours.',
      introEyebrow: 'Plateau Check · 1-minute self-check',
      introTitle: 'Why has the scale stopped moving?',
      introLead: 'Built from what a coach actually asks first across 154 real one-on-one diet chats. Eight quick questions, about 50 seconds — you’ll see your #1 cause right now and one thing to try today.',
      introPoints: [
        'Your #1 cause — the one thing blocking you now',
        'Timing exceptions — cycle, ovulation, high-stress days change the order',
        'One action for the next 48 hours + one thing to skip'
      ],
      start: 'Start the check',
      micro: '8 questions · about 50 seconds · no sign-up · free preview',
      microSoft: 'A habit-pattern check, not a medical diagnosis.',
      next: 'Next',
      finish: 'See my result',
      retake: 'Retake',
      causeEyebrow: '#1 cause',
      clearEyebrow: 'Your check',
      stuckLabels: {
        lt2w: 'Stuck under 2 weeks',
        w2_4: 'Stuck 2–4 weeks',
        m1_2: 'Stuck 1–2 months',
        gt2m: 'Stuck 2+ months',
        gained: 'Creeping up'
      },
      evidencePrefix: 'From 154 real 1:1 coaching chats · ',
      secondaryLabel: 'Also showing up',
      divLabel: 'Timing exceptions for you',
      divSub: 'Where the usual rule changes',
      doLabel: 'Next 48 hours',
      dontLabel: 'Skip this',
      priceEyebrow: 'Launching soon',
      priceTitle: 'Planned pricing',
      price1Name: 'Single check — your #1 cause report',
      price1Amt: '$3.99–$4.99 · ₩3,900–₩5,900',
      price2Name: '5-check pack — re-check at a plateau, a night out, or a cycle shift',
      price2Amt: '$14.99 · ₩14,900',
      priceNote: 'This page is a preview. Payments aren’t open yet.',
      ctaEyebrow: 'The complete guide',
      ctaSub: 'Learn to Be Naturally Thin · 193 pages',
      ctaBody: 'The full order after the cause — mind, nutrient debt, gut, hormones. Includes the 14-day tracker and templates.',
      ctaBtn: 'Get the guide — $29',
      ctaNote: 'One-time purchase · instant PDF',
      ctaOr: 'Not ready for the full book?',
      ctaFree: 'Start with the free 10-page starter ($0)',
      safetyTitle: 'First, your safety',
      safetyLead: 'Your answers show signs of disordered eating or crisis. This report is not a diagnosis — the cause below is just a reference. You don’t have to carry this alone; reach out to one of these:',
      safetyList: [
        '<strong>988</strong> — Suicide &amp; Crisis Lifeline. Call or text, 24/7 (US).',
        '<strong>1-866-662-1235</strong> — National Alliance for Eating Disorders helpline, Mon–Fri, 9am–7pm ET.',
        '<strong>Text ALLIANCE to 741741</strong> — free, 24/7 crisis text support.',
        'In immediate danger? Call <strong>911</strong>.'
      ],
      safetyNote: 'This page won’t suggest fasting or cutting food. Please talk with a doctor or therapist before changing how you eat.',
      legal: 'NoForceLab is educational and is not medical advice, diagnosis, or treatment. No amount of weight loss is promised. If you are pregnant or nursing, under 18, living with a medical condition, or taking medication, talk with your doctor before changing how you eat. Individual results vary.'
    }
  };

  /* ------------------------------------------------------------------ steps */

  var STEPS = [
    {
      id: 'stuck', kind: 'single',
      label: { ko: '정체 기간', en: 'How long' },
      prompt: { ko: '체중계가 멈춘 지 얼마나 됐나요?', en: 'How long has the scale been stuck?' },
      options: [
        { id: 'lt2w', label: { ko: '2주 미만', en: 'Less than 2 weeks' } },
        { id: 'w2_4', label: { ko: '2~4주', en: '2–4 weeks' } },
        { id: 'm1_2', label: { ko: '1~2달', en: '1–2 months' } },
        { id: 'gt2m', label: { ko: '2달 이상', en: '2+ months' } },
        { id: 'gained', label: { ko: '오히려 늘었어요', en: 'It’s crept up instead' } }
      ]
    },
    {
      id: 'carb_meal', kind: 'single',
      label: { ko: '탄수·끼니', en: 'Carbs & meals' },
      prompt: { ko: '요즘 한 끼는 어떻게 먹고 있나요?', en: 'How are your meals looking lately?' },
      options: [
        { id: 'low_carb', label: { ko: '탄수(밥·빵·면)를 많이 줄였어요', en: 'I’ve cut way back on carbs (rice, bread, noodles)' } },
        { id: 'skip_meal', label: { ko: '끼니를 자주 거르거나 한 끼로 몰아 먹어요', en: 'I skip meals or push them into one big meal' } },
        { id: 'fasting', label: { ko: '간헐적 단식·긴 공복을 자주 해요', en: 'I fast or go long stretches without eating' } },
        { id: 'regular', label: { ko: '탄수도 단백질도 규칙적으로 챙겨요', en: 'Carbs and protein, regular meals' } }
      ]
    },
    {
      id: 'salt', kind: 'single',
      label: { ko: '천일염·수분', en: 'Salt & water' },
      prompt: { ko: '천일염물(소금 녹인 물)은 얼마나 마시나요?', en: 'How much salt water (a pinch of sea salt in water) do you drink?' },
      options: [
        { id: 'none', label: { ko: '거의 안 마셔요', en: 'Almost never' } },
        { id: 'rare', label: { ko: '가끔 마셔요', en: 'Now and then' } },
        { id: 'daily_low', label: { ko: '거의 매일 1~2컵', en: 'Most days, 1–2 cups' } },
        { id: 'daily_ok', label: { ko: '매일 2컵 이상', en: 'Daily, 2+ cups' } }
      ]
    },
    {
      id: 'sleep', kind: 'single',
      label: { ko: '수면·카페인', en: 'Sleep & caffeine' },
      prompt: { ko: '요즘 잠은 어떤가요?', en: 'What’s your sleep like these days?' },
      options: [
        { id: 'short', label: { ko: '6시간 미만이거나 자주 깨요', en: 'Under 6 hours, or I wake up a lot' } },
        { id: 'late_caffeine', label: { ko: '늦게 자고, 저녁에도 커피·콤부차를 마셔요', en: 'I go to bed late and still have coffee or kombucha in the evening' } },
        { id: 'irregular', label: { ko: '자고 깨는 시간이 불규칙해요', en: 'My sleep and wake times are all over the place' } },
        { id: 'ok', label: { ko: '7시간 전후로 규칙적으로 자요', en: 'About 7 hours, pretty regular' } }
      ]
    },
    {
      id: 'gut', kind: 'single',
      label: { ko: '속 불편', en: 'Stomach' },
      prompt: { ko: '식사 뒤 속이 어떤 날이 많나요?', en: 'How often does your stomach feel off after meals?' },
      options: [
        { id: 'often', label: { ko: '자주 더부룩하거나 속이 쓰려요', en: 'Often — bloated or burning' } },
        { id: 'sometimes', label: { ko: '가끔 그럴 때가 있어요', en: 'Sometimes' } },
        { id: 'rare', label: { ko: '거의 없어요', en: 'Rarely' } }
      ]
    },
    {
      id: 'cycle', kind: 'single',
      label: { ko: '생리 주기', en: 'Cycle' },
      prompt: { ko: '지금 생리 주기 어디쯤인가요?', en: 'Where are you in your cycle right now?' },
      options: [
        { id: 'pre', label: { ko: '생리 전이거나 생리 중이에요', en: 'Before or during my period' } },
        { id: 'ovulation', label: { ko: '배란기 무렵(생리 2주 전후)이에요', en: 'Around ovulation (about 2 weeks after my period)' } },
        { id: 'post', label: { ko: '생리 후이거나 주기와 상관없어요', en: 'After my period, or it doesn’t seem to matter' } },
        { id: 'na', label: { ko: '해당 없어요 (폐경·임신 등)', en: 'Not applicable (menopause, pregnant, etc.)' } }
      ]
    },
    {
      id: 'signals', kind: 'multi',
      label: { ko: '허기·야식·스트레스·자책', en: 'Hunger, nights, stress' },
      prompt: { ko: '요즘 이런 적, 해당되는 것 모두 골라 주세요', en: 'Lately, which of these sound like you? Pick all that apply.' },
      help: { ko: '여러 개 골라도 돼요', en: 'Pick as many as fit' },
      options: [
        { id: 'fake_hunger', label: { ko: '배는 안 고픈데 자꾸 출출해요', en: 'Not really hungry, but constantly peckish' } },
        { id: 'night_sweet', label: { ko: '밤에 단것·야식이 당겨요', en: 'I crave sweets or a late-night snack' } },
        { id: 'stress_eat', label: { ko: '스트레스가 높고, 그럴 때 과식해요', en: 'Stress is high, and that’s when I overeat' } },
        { id: 'shame_restrict', label: { ko: '먹고 나면 자책하고, 다음 날 더 굶거나 제한해요', en: 'I feel guilty after eating and eat even less the next day' } },
        { id: 'allow_rebound', label: { ko: '괜찮다며 마음껏 먹고 나중에 후회해요', en: 'I tell myself it’s fine, eat freely, then regret it' } },
        { id: 'scale_anxiety', label: { ko: '체중계 숫자에 기분이 좌우돼요', en: 'The number on the scale decides my mood' } },
        { id: 'none', label: { ko: '별로 없어요', en: 'None of these' }, exclusive: true }
      ]
    },
    {
      id: 'safety', kind: 'safety',
      label: { ko: '안전 체크', en: 'Safety check' },
      prompt: { ko: '혹시, 이런 때가 있나요?', en: 'One last check — any of these sound familiar?' },
      help: { ko: '솔직하게 골라 주세요. 해당되면 결과 맨 위에 도움받을 곳을 안내해 드려요.', en: 'Be honest — if any fit, your result will show where to get support at the top.' },
      items: [
        { key: 'purge', label: { ko: '먹고 나서 토하고 싶은 생각이 자주 든다', en: 'After eating, I often feel like throwing up' } },
        { key: 'chew_spit', label: { ko: '살 찔까 봐 씹었다가 뱉은 적이 있다', en: 'I’ve chewed food and spit it out because I was afraid of gaining' } },
        { key: 'self_harm', label: { ko: '너무 우울해서 나를 해치고 싶다는 생각이 든 적이 있다', en: 'I’ve felt so low that I’ve thought about hurting myself' } }
      ],
      no: { ko: '아니요', en: 'No' },
      yes: { ko: '예', en: 'Yes' }
    }
  ];

  /* ------------------------------------------------------------------ causes */

  var CAUSES = {
    carb_salt_gap: {
      name: { ko: '탄수·천일염이 같이 비어요', en: 'Carbs and salt both running low' },
      title: { ko: '탄수와 천일염이 같이 비어 있어요', en: 'Carbs and salt are both running low' },
      lead: {
        ko: '탄수를 줄이면 몸의 수분이 같이 빠져요. 여기에 천일염(나트륨·칼륨)까지 비면 몸이 물을 붙들고, 붓고, 허기가 애매해져요. 코치는 탄수를 줄일수록 천일염물 컵 수를 먼저 맞추라고 했어요.',
        en: 'When you cut carbs, your body lets go of water with them. If salt (sodium and potassium) runs low too, your body holds onto water, feels puffy, and hunger turns vague. The coach’s first move when carbs drop: raise the salt-water cups before anything else.'
      },
      evidence: { ko: '탄수·천일염 조합 82개 상담 · C033·C068·C047·C148', en: 'carbs + salt combo in 82 consultations · C033·C068·C047' },
      do: {
        ko: ['출출하거나 목이 마를 때 천일염물 한 컵 (농도는 지금 그대로, 평소엔 하루 2~3컵)', '다음 한 끼는 탄수(밥·고구마·빵 등)를 한 가지 넣어 충분히'],
        en: ['When you’re peckish or thirsty, drink a cup of salt water — same strength, usually 2–3 cups a day', 'Make the next meal a full one, with one carb (rice, sweet potato, bread, etc.) back in']
      },
      dont: { ko: '물만 마시며 버티기 · 탄수를 더 줄이기', en: 'Trying to push through on plain water, or cutting carbs further' }
    },
    restrict_rebound: {
      name: { ko: '덜 먹을수록 몸이 아껴요', en: 'Eating less, body holding on' },
      title: { ko: '덜 먹을수록 몸이 아끼고 있어요', en: 'The less you eat, the more your body holds on' },
      lead: {
        ko: '끼니를 거르거나 한 끼로 몰아 먹으면 몸이 에너지를 아끼는 모드로 들어가요. “3일 안 먹어도 안 빠진다”, “적게 먹어도 안 빠진다”는 호소가 이 패턴이에요. 코치는 의지로 굶는 것부터 멈추고 한 끼는 충분히 먹으라고 했어요.',
        en: 'Skipping meals or pushing them into one sitting tells your body to slow down and hold on. “Three days of barely eating and the scale didn’t move” is this pattern. The coach’s first move: stop starving through willpower and eat one full meal.'
      },
      evidence: { ko: '제한 태그 278건(최다) · C045·C112·C024·C072', en: 'the “restriction” tag appears 278 times, the most of any theme · C045·C112·C024·C072' },
      do: {
        ko: ['한 끼는 “먹고 싶은 것 + 식전 애사비”로 충분히', '단식 연장은 멈추고, 굶었던 다음 끼니 챙기기'],
        en: ['Make one meal full — what you actually want, with vinegar before it', 'Stop stretching fasts; eat the meal you skipped']
      },
      dont: { ko: '다음 날 굶기·보상 절식으로 만회하기', en: 'Making up for it the next day by skipping or cutting back' }
    },
    sleep_caffeine: {
      name: { ko: '잠이 부족해 식욕이 먼저 열려요', en: 'Short sleep opens appetite first' },
      title: { ko: '잠이 부족해 식욕이 먼저 열려요', en: 'Short sleep is opening your appetite first' },
      lead: {
        ko: '잠이 모자라면 식욕과 단맛 당김이 같이 올라와요. 특히 저녁의 커피·콤부차는 잠을 흔들어 다음 날 허기로 돌아와요. 오늘은 메뉴보다 잠을 먼저 맞춰 볼 때예요.',
        en: 'Short sleep turns up appetite and sugar cravings first. Coffee or kombucha in the evening shakes your sleep and comes back as hunger the next day. Today, sleep comes before the menu.'
      },
      evidence: { ko: '수면 93개 상담 · 카페인 태그 188건 · C100·C004·C001', en: 'sleep in 93 consultations, caffeine tag 188 times · C100·C004·C001' },
      do: {
        ko: ['잠들기 8시간 전부터는 커피·콤부차 끊기', '오늘 잠은 30분 먼저 눕기, 메뉴보다 잠 먼저'],
        en: ['Cut coffee and kombucha 8 hours before bed', 'Go to bed 30 minutes earlier tonight — sleep before menu']
      },
      dont: { ko: '잠 못 잔 날 의지로 단것·커피로 버티기', en: 'Pushing through a tired day on sweets and more coffee' }
    },
    gut_reflex: {
      name: { ko: '속이 먼저 불편해요', en: 'An unsettled stomach comes first' },
      title: { ko: '속이 먼저 불편해서 신호가 섞여요', en: 'An unsettled stomach is blurring the signals' },
      lead: {
        ko: '속이 더부룩하거나 쓰리면 포만·허기 신호가 섞이고 영양 흡수도 흔들려요. 코치는 이때 메뉴를 바꾸기 전에 “식후 1~2시간 눕지 않기”와 속을 편하게 하는 타이밍부터 봤어요.',
        en: 'When your stomach is bloated or burning, fullness and hunger signals get mixed up and absorption gets wobbly. The coach looks at not lying down for 1–2 hours after eating — and at timing that’s kinder to the stomach — before changing the menu.'
      },
      evidence: { ko: '속불편 94개 상담 · C036·C004·C041', en: 'stomach discomfort in 94 consultations · C036·C004·C041' },
      do: {
        ko: ['식후 1~2시간은 눕지 않기', '속이 불편한 날은 애사비·천일염물을 식후로 나눠서'],
        en: ['Stay upright for 1–2 hours after a meal', 'On a stomach-off day, take vinegar and salt water after eating, spread out']
      },
      dont: { ko: '속이 불편한 채로 단식 연장하기 · 빈속에 애사비 밀어 넣기', en: 'Stretching a fast while your stomach is off, or vinegar on an empty stomach' }
    },
    stress_night: {
      name: { ko: '스트레스·밤 보상이 당겨요', en: 'Stress turns into late-night cravings' },
      title: { ko: '스트레스가 밤의 단것과 야식으로 나와요', en: 'Stress is landing as late-night sweets' },
      lead: {
        ko: '스트레스가 높으면 몸이 정제 탄수·단것·야식으로 에너지를 빨리 찾아요. 그러면 다음 날 붓고 허기가 돌아와요. 스트레스가 높은 날일수록 참기보다 허용과 기본 방어가 먼저예요.',
        en: 'Under stress, your body reaches for quick energy — refined carbs, sweets, late-night snacks. Then the next day brings puffiness and hunger back. On high-stress days, permission and basic defense come before restriction.'
      },
      evidence: { ko: '스트레스 86개 상담 · 야식·폭식 태그 122건 · C102·C016·C041', en: 'stress in 86 consultations · night/binge tags 122 · C102·C016·C041' },
      do: {
        ko: ['저녁에 단백질·지방을 충분히 넣어 밤 공복 줄이기', '야식이 당기기 전(예전에 먹던 시각 30분 전) 천일염물 한 컵'],
        en: ['Add enough protein and fat to dinner so the evening isn’t empty', 'Before the snack hour (30 minutes before you’d usually reach), drink a cup of salt water']
      },
      dont: { ko: '야식을 의지 대결로 참기 · 야식 먹고 자책하며 다음 날 굶기', en: 'Trying to beat late-night cravings by willpower, then skipping food the next day' }
    },
    cycle_water: {
      name: { ko: '주기(생리 전·배란기) 구간이에요', en: 'A cycle-phase window' },
      title: { ko: '주기(생리 전·배란기) 물·식욕 구간이에요', en: 'This is a cycle-phase window' },
      lead: {
        ko: '생리 전이나 배란기에는 부종과 식욕이 함께 올라와요. 이 구간엔 천일염물로 식욕이 잘 안 잡히고, 단식도 맞지 않아요. 지금 안 빠지는 건 실패가 아니라 주기 구간이라서일 수 있어요.',
        en: 'Before your period or around ovulation, puffiness and appetite rise together. Salt water doesn’t curb appetite the same way then, and fasting doesn’t suit this window. The scale not moving here may be the phase, not failure.'
      },
      evidence: { ko: '생리·주기 90개 상담 · 주기 태그 304건 · C004·C020·C038·C045', en: 'cycle in 90 consultations, cycle tag 304 times · C004·C020·C038·C045' },
      do: {
        ko: ['생리 전·중엔 먹고 싶은 것을 맛있게. 양은 미리 줄이지 않기', '천일염물은 따뜻하게 나눠서 한두 컵'],
        en: ['Before and during your period, eat what you want and enjoy it — don’t cut portions in advance', 'Salt water, warm and spread across the day — a cup or two']
      },
      dont: { ko: '주기 부종을 실패로 단정하고 더 굶기 · 천일염물을 짜게 한꺼번에 마시기', en: 'Treating cycle puffiness as failure and eating less, or drinking salt water too salty all at once' }
    },
    fake_hunger: {
      name: { ko: '애매한 출출, 가짜 허기예요', en: 'That peckish feeling may be false hunger' },
      title: { ko: '애매한 출출, 가짜 허기 신호예요', en: 'That peckish feeling may be false hunger' },
      lead: {
        ko: '배는 안 고픈데 자꾸 출출한 건 “가짜 허기”일 수 있어요. 나트륨·칼륨이 모자라면 식욕이 올라와서, 코치는 출출할 때 간식보다 먼저 천일염물 한 컵을 챙기게 했어요.',
        en: 'Not really hungry, but constantly peckish — that can be false hunger. Low sodium and potassium turn appetite up, so the coach reaches for a cup of salt water before a snack.'
      },
      evidence: { ko: '천일염 누락 아톰 71개 · C008·C093·C108·C036', en: '71 “salt missing” signals · C008·C093·C108·C036' },
      do: {
        ko: ['출출할 때 간식보다 먼저 천일염물 한 컵', '탄수 먹기 15분 전 애사비 (캡슐도 괜찮아요)'],
        en: ['When peckish, a cup of salt water first — before a snack', 'Vinegar 15 minutes before a carb meal (capsules are fine)']
      },
      dont: { ko: '출출함을 의지로 참기 · 바로 단것·간식으로 달래기', en: 'Trying to out-will the peckishness, or reaching straight for sweets' }
    },
    shame_loop: {
      name: { ko: '자책·허용 루프가 먼저예요', en: 'The guilt-and-permission loop comes first' },
      title: { ko: '자책 → 제한 → 허용 루프가 먼저예요', en: 'The guilt → restrict → permission loop comes first' },
      lead: {
        ko: '먹고 나면 자책하고 다음 날 더 굶거나, 괜찮다며 마음껏 먹고 후회하는 루프. 이때는 메뉴 교정보다 마음이 먼저예요. 코치는 먹고 싶은 걸 금지하지 말고 방어와 함께 허용하고, 자책하지 말라고 했어요.',
        en: 'Guilt after eating, then eating even less the next day — or telling yourself it’s fine, eating freely, and regretting it. When this loop is running, the mind comes before the menu. The coach says: don’t ban what you want — allow it with a little defense, and drop the self-blame.'
      },
      evidence: { ko: '자책 88개 상담 · 자책 금지 처방 57건 · C017·C072·C142·C150', en: 'guilt in 88 consultations · 57 “no self-blame” prescriptions · C017·C072·C142·C150' },
      do: {
        ko: ['먹고 싶은 음식은 금지하지 말고, 식전 애사비와 함께 앉아서 제대로', '오늘 하루는 체중계를 건너뛰고 끼니·컨디션만 보기'],
        en: ['Eat what you want — sitting down, on a plate, with vinegar before it', 'Skip the scale today; watch meals and how you feel instead']
      },
      dont: { ko: '먹은 다음 날 굶기·더 제한하기 · 먹은 뒤 이유 분석·자책 루프', en: 'Punishing yourself the next day with fasting or stricter limits, or replaying it all in your head' }
    },
    clear: {
      name: { ko: '뚜렷한 원인이 없어요', en: 'Nothing stands out' },
      title: { ko: '지금은 뚜렷한 원인이 보이지 않아요', en: 'Nothing stands out right now' },
      lead: {
        ko: '규칙적으로 먹고 있고, 천일염·수면·주기·속도 무리 없어요. 코치는 안정된 구간에 새 제한을 더 얹지 말라고 했어요. 지금은 바꿀 것보다 지키는 게 먼저예요.',
        en: 'You’re eating regularly, and salt, sleep, cycle and stomach aren’t off. The coach says: don’t stack a new restriction on a stable stretch. Keeping things as they are comes first.'
      },
      evidence: { ko: '안정 구간 유지 · C020·C004', en: 'maintenance mode · C020·C004' },
      do: {
        ko: ['지금 방식을 그대로 유지하기', '2주 뒤 같은 체크로 다시 점검하기'],
        en: ['Keep doing what you’re doing', 'Re-take this check in two weeks']
      },
      dont: { ko: '안정기에 새 제한·단식 추가하기', en: 'Adding a new restriction or fast in a stable stretch' }
    }
  };

  var ORDER = ['shame_loop', 'sleep_caffeine', 'restrict_rebound', 'gut_reflex', 'stress_night', 'cycle_water', 'carb_salt_gap', 'fake_hunger'];

  /* ------------------------------------------------------------------ state */

  var state = { lang: 'ko', idx: 0, answers: { signals: [], safety: {} }, result: null };

  var $ = function (id) { return document.getElementById(id); };
  var els = {
    screens: { intro: $('screen-intro'), quiz: $('screen-quiz'), result: $('screen-result') },
    introEyebrow: $('intro-eyebrow'), introTitle: $('intro-title'), introLead: $('intro-lead'),
    introPoints: $('intro-points'), start: $('start-btn'), startLabel: $('start-label'),
    introMicro: $('intro-micro'), introMicroSoft: $('intro-micro-soft'),
    back: $('back-btn'), counter: $('counter'), progress: $('progress'), progressFill: $('progress-fill'),
    qBody: $('q-body'), qEyebrow: $('q-eyebrow'), qText: $('q-text'), qHelp: $('q-help'),
    answers: $('answers'), next: $('next-btn'), finish: $('finish-btn'),
    retake: $('retake-btn'), safety: $('safety'), safetyTitle: $('safety-title'), safetyLead: $('safety-lead'),
    safetyList: $('safety-list'), safetyNote: $('safety-note'),
    resultEyebrow: $('result-eyebrow'), resultTitle: $('result-title'), resultLead: $('result-lead'),
    resultEvidence: $('result-evidence'), resultSecondary: $('result-secondary'),
    secondaryLabel: $('secondary-label'), secondaryChips: $('secondary-chips'),
    divCard: $('divergence-card'), divLabel: $('div-label'), divSub: $('div-sub'), divList: $('div-list'),
    doLabel: $('do-label'), doList: $('do-list'), dontLabel: $('dont-label'), dontText: $('dont-text'),
    priceEyebrow: $('price-eyebrow'), priceTitle: $('price-title'), price1Name: $('price1-name'),
    price1Amt: $('price1-amt'), price2Name: $('price2-name'), price2Amt: $('price2-amt'), priceNote: $('price-note'),
    ctaEyebrow: $('cta-eyebrow'), ctaSub: $('cta-sub'), ctaBody: $('cta-body'), ctaBook: $('cta-book'),
    ctaNote: $('cta-note'), ctaOr: $('cta-or'), ctaFree: $('cta-free'), legal: $('legal')
  };

  function tr() { return UI[state.lang]; }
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
    if (params) Object.keys(params).forEach(function (key) { payload[key] = params[key]; });
    window.gtag('event', name, payload);
  }

  initAnalytics();

  /* ------------------------------------------------------------------ language */

  function detectLang() {
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'ko' || saved === 'en') return saved;
    } catch (err) { /* ignore */ }
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'ko' || q === 'en') return q;
    } catch (err) { /* ignore */ }
    var nav = (navigator.language || 'ko').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function setLang(lang, opts) {
    state.lang = lang;
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (err) { /* ignore */ }
    document.documentElement.lang = lang;
    document.body.setAttribute('data-lang', lang);
    document.title = UI[lang].docTitle;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', UI[lang].docDesc);
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    renderIntro();
    if (els.screens.quiz.classList.contains('is-active')) renderQuestion();
    if (els.screens.result.classList.contains('is-active') && state.result) renderResult();
    if (opts && opts.track) gaEvent('plateau_lang', { lang: lang });
  }

  /* ------------------------------------------------------------------ screens */

  function show(name) {
    Object.keys(els.screens).forEach(function (k) {
      els.screens[k].classList.toggle('is-active', k === name);
    });
    window.scrollTo(0, 0);
  }

  function renderIntro() {
    var t = tr();
    els.introEyebrow.textContent = t.introEyebrow;
    els.introTitle.textContent = t.introTitle;
    els.introLead.textContent = t.introLead;
    els.startLabel.textContent = t.start;
    els.introMicro.textContent = t.micro;
    els.introMicroSoft.textContent = t.microSoft;
    els.introPoints.textContent = '';
    t.introPoints.forEach(function (p) {
      var li = document.createElement('li');
      li.textContent = p;
      els.introPoints.appendChild(li);
    });
  }

  function resetFlow() {
    state.idx = 0;
    state.answers = { signals: [], safety: {} };
    state.result = null;
  }

  function startQuiz(entry) {
    resetFlow();
    gaEvent('plateau_start', { entry: entry || 'intro', lang: state.lang });
    show('quiz');
    renderQuestion();
  }

  /* ------------------------------------------------------------------ quiz */

  function renderQuestion() {
    var q = STEPS[state.idx];
    var t = tr();
    var lang = state.lang;

    els.counter.textContent = pad(state.idx + 1) + ' / ' + pad(STEPS.length);
    els.progress.setAttribute('aria-valuenow', String(state.idx + 1));
    els.progressFill.style.width = ((state.idx + 1) / STEPS.length * 100) + '%';
    els.back.hidden = state.idx === 0;

    els.qEyebrow.textContent = q.label[lang];
    els.qText.textContent = q.prompt[lang];
    if (q.help) {
      els.qHelp.textContent = q.help[lang];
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
        b.textContent = opt.label[lang];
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
        b.textContent = opt.label[lang];
        b.addEventListener('click', function () { toggleMulti(q, opt, b); });
        els.answers.appendChild(b);
      });
      els.next.textContent = t.next;
      els.next.hidden = false;
      els.next.disabled = state.answers.signals.length === 0;
    } else if (q.kind === 'safety') {
      els.answers.className = 'safety-check';
      q.items.forEach(function (item) {
        var wrap = document.createElement('div');
        wrap.className = 'safety-item';
        var p = document.createElement('p');
        p.textContent = item.label[lang];
        wrap.appendChild(p);
        var yn = document.createElement('div');
        yn.className = 'yn';
        [{ val: 'no', label: q.no[lang] }, { val: 'yes', label: q.yes[lang] }].forEach(function (o) {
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
      els.finish.textContent = t.finish;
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

    // Q2 carbs & meals
    if (cm === 'low_carb') { s.carb_salt_gap += 2; s.fake_hunger += 1; }
    if (cm === 'skip_meal' || cm === 'fasting') { s.restrict_rebound += 2; s.carb_salt_gap += 1; }

    // Q3 salt water
    if (a.salt === 'none') { s.carb_salt_gap += 2; s.fake_hunger += 1; }
    else if (a.salt === 'rare') { s.carb_salt_gap += 1; s.fake_hunger += 1; }
    else if (a.salt === 'daily_low' && lowCarb) { s.carb_salt_gap += 1; }

    // Q4 sleep & caffeine
    if (a.sleep === 'short' || a.sleep === 'late_caffeine') s.sleep_caffeine += 2;
    else if (a.sleep === 'irregular') s.sleep_caffeine += 1;

    // Q5 stomach
    if (a.gut === 'often') s.gut_reflex += 2;
    else if (a.gut === 'sometimes') s.gut_reflex += 1;

    // Q6 cycle
    if (a.cycle === 'pre' || a.cycle === 'ovulation') s.cycle_water += 2;

    // Q7 hunger / night / stress / guilt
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

  function divergences(a, lang) {
    var out = [];
    var ko = lang === 'ko';
    var push = function (k, e) { out.push(ko ? k : e); };
    var sig = a.signals || [];
    var has = function (x) { return sig.indexOf(x) > -1; };
    var lowCarb = a.carb_meal === 'low_carb' || a.carb_meal === 'skip_meal' || a.carb_meal === 'fasting';

    if (a.cycle === 'pre') push('생리 전·중이면 천일염물을 따뜻하게 나눠 마시고, 먹고 싶은 것은 맛있게. 양은 미리 줄이지 않기', 'Before or during your period: warm salt water through the day, and enjoy what you crave without cutting portions first');
    if (a.cycle === 'ovulation') push('배란기엔 원하는 음식을 충분히, 식후 1시간은 눕지 않기', 'Around ovulation: eat what you want, fully — and stay upright for an hour after meals');
    if (has('stress_eat')) push('스트레스가 높은 날은 메뉴 교정보다 허용과 기본 방어가 먼저예요', 'On a high-stress day, permission and basic defense come before fixing the menu');
    if (a.gut === 'often' || a.gut === 'sometimes') push('속쓰림·역류가 있으면 애사비는 식후에. 빈속에 마시지 않기', 'If heartburn or reflux shows up, take vinegar after meals — not on an empty stomach');
    if (lowCarb) push('탄수를 거의 안 먹은 날은 천일염물 3~4컵까지, 농도는 그대로', 'On a day with almost no carbs, go up to 3–4 cups of salt water — same strength');
    if (has('night_sweet')) push('야식이 당기는 밤엔 참기 전에 천일염물 한 컵. 그래도 당기면 허용하고 방어만 챙기기', 'On a late-night craving: a cup of salt water first; if it stays, allow it and keep the basic defense');
    if (has('scale_anxiety')) push('저울 숫자에 기분이 흔들리는 날은 오늘 하루 저울 건너뛰기', 'On a day the scale decides your mood, skip the scale today');
    if (has('shame_restrict') || has('allow_rebound')) push('먹은 다음 날엔 굶지 말고 평소 한 끼로 바로 돌아오기', 'The day after: no fasting — go straight back to a normal meal');
    if (a.sleep === 'late_caffeine') push('저녁 커피·콤부차는 잠들기 8시간 전부터 끊기', 'Cut evening coffee and kombucha 8 hours before bed');
    else if (a.sleep === 'short') push('6시간 미만 잔 날의 단것 당김은 수면 탓일 수 있어요. 잠 30분 먼저', 'Under 6 hours of sleep, sugar cravings are often the sleep talking — add 30 minutes first');
    if (a.stuck === 'gained') push('체중이 오른 구간이면 생리 전·짠 음식처럼 물이 붙는 요인부터 확인', 'If it crept up, check water-retaining factors first — cycle phase, salty meals');
    else if (a.stuck === 'gt2m') push('2달 이상 제자리라면 같은 방법을 더 세게 말고 원인을 바꿔 보기', 'Two months flat? Don’t push the same method harder — change the cause you’re targeting');
    return out.slice(0, 3);
  }

  /* ------------------------------------------------------------------ result */

  function finishQuiz() {
    state.result = evaluate(state.answers);
    show('result');
    renderResult();
    gaEvent('plateau_complete', {
      result_type: state.result.type,
      safety_flag: state.result.safety ? 'yes' : 'no',
      secondary_count: state.result.secondary.length,
      lang: state.lang,
      stuck_for: state.answers.stuck || 'unknown'
    });
  }

  function renderResult() {
    var r = state.result;
    var t = tr();
    var lang = state.lang;
    var c = CAUSES[r.type];
    els.screens.result.setAttribute('data-result', r.type);
    els.screens.result.setAttribute('data-safety', r.safety ? 'yes' : 'no');

    // safety panel
    if (r.safety) {
      els.safety.hidden = false;
      els.safetyTitle.textContent = t.safetyTitle;
      els.safetyLead.textContent = t.safetyLead;
      els.safetyList.textContent = '';
      t.safetyList.forEach(function (item) {
        var li = document.createElement('li');
        li.innerHTML = item;
        els.safetyList.appendChild(li);
      });
      els.safetyNote.textContent = t.safetyNote;
    } else {
      els.safety.hidden = true;
    }

    var stuckLabel = state.answers.stuck && t.stuckLabels[state.answers.stuck] ? t.stuckLabels[state.answers.stuck] : '';
    var eyebrow = r.type === 'clear' ? t.clearEyebrow : t.causeEyebrow;
    els.resultEyebrow.textContent = stuckLabel ? stuckLabel + ' · ' + eyebrow : eyebrow;
    els.resultTitle.textContent = c.title[lang];
    els.resultLead.textContent = c.lead[lang];
    els.resultEvidence.textContent = t.evidencePrefix + c.evidence[lang];

    // secondary causes
    if (r.secondary.length) {
      els.resultSecondary.hidden = false;
      els.secondaryLabel.textContent = t.secondaryLabel;
      els.secondaryChips.textContent = '';
      r.secondary.forEach(function (k) {
        var li = document.createElement('li');
        li.textContent = CAUSES[k].name[lang];
        els.secondaryChips.appendChild(li);
      });
    } else {
      els.resultSecondary.hidden = true;
    }

    // timing exceptions (divergence)
    var divLines = divergences(state.answers, lang);
    if (r.type === 'clear' && divLines.length === 0) {
      els.divCard.hidden = true;
    } else {
      if (divLines.length === 0) {
        divLines = lang === 'ko'
          ? ['오늘은 이 원인 한 가지만 3~4일 지켜 보고, 같은 체크로 다시 확인해 보세요']
          : ['Try just this one thing for 3–4 days, then run this check again'];
      }
      els.divCard.hidden = false;
      els.divLabel.textContent = t.divLabel;
      els.divSub.textContent = t.divSub;
      els.divList.textContent = '';
      divLines.forEach(function (line) {
        var li = document.createElement('li');
        li.textContent = line;
        els.divList.appendChild(li);
      });
    }

    // do / dont
    els.doLabel.textContent = t.doLabel;
    els.doList.textContent = '';
    c.do[lang].forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      els.doList.appendChild(li);
    });
    els.dontLabel.textContent = t.dontLabel;
    els.dontText.textContent = c.dont[lang];

    // planned pricing
    els.priceEyebrow.textContent = t.priceEyebrow;
    els.priceTitle.textContent = t.priceTitle;
    els.price1Name.textContent = t.price1Name;
    els.price1Amt.textContent = t.price1Amt;
    els.price2Name.textContent = t.price2Name;
    els.price2Amt.textContent = t.price2Amt;
    els.priceNote.textContent = t.priceNote;

    // ebook upsell
    els.ctaEyebrow.textContent = t.ctaEyebrow;
    els.ctaSub.textContent = t.ctaSub;
    els.ctaBody.textContent = t.ctaBody;
    els.ctaBook.textContent = t.ctaBtn;
    els.ctaNote.textContent = t.ctaNote;
    els.ctaOr.textContent = t.ctaOr;
    els.ctaFree.textContent = t.ctaFree;
    els.legal.textContent = t.legal;
    els.retake.textContent = t.retake;
  }

  /* ------------------------------------------------------------------ events */

  els.start.addEventListener('click', function () { startQuiz('intro'); });
  els.retake.addEventListener('click', function () { startQuiz('retake'); });
  els.back.addEventListener('click', goBack);
  els.next.addEventListener('click', advance);
  els.finish.addEventListener('click', finishQuiz);

  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      if (l !== state.lang) setLang(l, { track: true });
    });
  });

  els.ctaBook.addEventListener('click', function () {
    gaEvent('plateau_cta_click', { target: 'book', lang: state.lang, result_type: state.result ? state.result.type : 'none' });
  });
  els.ctaFree.addEventListener('click', function () {
    gaEvent('plateau_cta_click', { target: 'free', lang: state.lang, result_type: state.result ? state.result.type : 'none' });
  });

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
  setLang(detectLang(), { track: false });
})();
