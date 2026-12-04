const copy = {
  en: {
    ready: "READY WHEN YOU ARE", eyebrow: "YOUR PERSONAL DECISION SHORTCUT", headline: `Too lazy to decide?<br><span>We've got you.</span>`,
    description: "From what to wear to what to eat. Less thinking, more living.", sticker: "YOU<br>DO YOU", stepOne: "FIRST THINGS FIRST", choosePrompt: "What's on your mind?", stepTwo: "MAKE IT YOURS", close: "Close",
    wear: "What to wear", wearSub: "Get dressed, stress less", eat: "What to eat", eatSub: "The eternal question", do: "What to do", doSub: "Make today count", watch: "What to watch", watchSub: "Find your next favorite", buy: "What to buy", buySub: "A little treat, perhaps?", anything: "Decide for me", anythingSub: "Anything. Literally.",
    optional: "A FEW CLUES (TOTALLY OPTIONAL)", inputLabel: "Add a little context", inputPlaceholder: "Add a little context (optional)", decide: "Make the call", privacy: "No sign-up. Your choices stay on this device.",
    thinking: "Thinking this through...", theCall: "THE CALL IS IN", yourMove: "YOUR MOVE", makeItHappen: "MAKE IT HAPPEN", loveIt: "I'm into it", again: "Try another",
    share: "Share result", saveImage: "Save image", copyLink: "Copy link", wildcard: "THE WILDCARD", wildcardTitle: "Got a very specific dilemma?", wildcardDescription: "Tell us what's going on. We'll figure out the rest.", askAnything: "Ask anything",
    dailyPick: "A LITTLE NUDGE FOR TODAY", dailyTitle: "Today's pick", recently: "YOUR RECENT CALLS", historyTitle: "The shortlist", clear: "Clear", footerLine: "Good decisions. Zero overthinking.",
    preferences: { comfy: "Comfy", dressed: "Dressed up", casual: "Casual", korean: "Korean", western: "Western", japanese: "Japanese", chinese: "Chinese", indoor: "Indoors", outdoor: "Outdoors", solo: "Solo", friends: "With friends", film: "A film", series: "A series", useful: "Useful", fun: "Just for fun", budget: "Under budget", relax: "Relax", productive: "Productive", adventure: "Adventure", social: "Social" },
    prompts: { wear: "How are we dressing today?", eat: "What sounds good right now?", do: "Set the scene for your day.", watch: "Pick your next screen-time mood.", buy: "A little guidance for your next purchase.", anything: "What's the decision you're avoiding?" },
    daily: ["Take the scenic route today.", "Try something you haven't ordered before.", "Put on the outfit that makes you stand taller.", "Text someone you haven't seen in a while.", "Make a small plan, then go do it."],
    copied: "Link copied — send it to your indecisive friends.", saved: "Your share card is ready to save.", shared: "Ready to share.", imageError: "Couldn't create the image on this device.", linkCopied: "Link copied to clipboard.", copyError: "Couldn't copy automatically — you can copy the address bar link.", loved: "Excellent call. It's officially happening.", emptyPrompt: "Type your dilemma or pick a category first.", historyClear: "Recent calls cleared.", meta: "Less deciding, more living. Get a thoughtful, fun recommendation for what to wear, eat, watch, do, or anything else."
  },
  ko: {
    ready: "언제든 준비 완료", eyebrow: "고민을 덜어주는 나만의 선택 도우미", headline: `귀찮아? 우리가<br><span>정해줄게.</span>`,
    description: "오늘 입을 옷부터 먹을 음식까지, 이제 고민하지 마세요.", sticker: "오늘은<br>너답게", stepOne: "먼저, 고민을 골라봐요", choosePrompt: "뭐가 고민이에요?", stepTwo: "취향을 조금 알려줘요", close: "닫기",
    wear: "옷 골라줘", wearSub: "오늘 뭐 입지?", eat: "밥 골라줘", eatSub: "매일 하는 고민", do: "놀거리 골라줘", doSub: "오늘을 알차게", watch: "볼거리 골라줘", watchSub: "다음 정주행 찾기", buy: "살 것 골라줘", buySub: "작은 선물 하나?", anything: "뭐든 대신 결정", anythingSub: "무엇이든 맡겨줘요",
    optional: "몇 가지 힌트 (선택사항)", inputLabel: "상황을 조금 더 알려주세요", inputPlaceholder: "상황을 조금 더 알려주세요 (선택)", decide: "정해줘", privacy: "가입 없이 바로 사용. 기록은 이 기기에만 저장돼요.",
    thinking: "잘 생각해볼게요...", theCall: "오늘의 결정", yourMove: "오늘의 선택", makeItHappen: "바로 해보기", loveIt: "마음에 들어!", again: "다시 골라줘",
    share: "결과 공유", saveImage: "이미지 저장", copyLink: "링크 복사", wildcard: "무엇이든 물어봐요", wildcardTitle: "조금 특별한 고민이 있나요?", wildcardDescription: "상황을 말해주면 나머지는 우리가 정할게요.", askAnything: "아무거나 물어보기",
    dailyPick: "오늘의 작은 추천", dailyTitle: "오늘의 추천", recently: "최근 결정", historyTitle: "지난 선택들", clear: "기록 삭제", footerLine: "좋은 선택, 고민은 제로.",
    preferences: { comfy: "편한 옷", dressed: "꾸민 옷", casual: "캐주얼", korean: "한식", western: "양식", japanese: "일식", chinese: "중식", indoor: "실내", outdoor: "실외", solo: "혼자", friends: "친구와 함께", film: "영화", series: "시리즈", useful: "실용적인 것", fun: "재미있는 것", budget: "가성비", relax: "휴식", productive: "생산적인 일", adventure: "모험", social: "사람들과" },
    prompts: { wear: "오늘 어떤 분위기로 입을까요?", eat: "지금 뭐가 당기세요?", do: "오늘의 상황을 알려주세요.", watch: "어떤 콘텐츠가 보고 싶나요?", buy: "다음 구매를 위한 작은 힌트.", anything: "미루고 있는 고민을 알려주세요." },
    daily: ["오늘은 조금 돌아가도 괜찮아요.", "아직 안 먹어본 메뉴에 도전해봐요.", "입으면 자신감이 생기는 옷을 입어요.", "오랜만에 보고 싶은 사람에게 연락해요.", "작은 계획을 세우고 바로 시작해봐요."],
    copied: "링크를 복사했어요. 고민 많은 친구에게 보내주세요.", saved: "공유 이미지를 저장할 수 있어요.", shared: "공유할 준비가 됐어요.", imageError: "이 기기에서 이미지를 만들 수 없어요.", linkCopied: "링크를 복사했어요.", copyError: "자동 복사에 실패했어요. 주소창 링크를 복사해 주세요.", loved: "탁월한 선택이에요. 바로 실행해봐요!", emptyPrompt: "고민을 입력하거나 카테고리를 골라주세요.", historyClear: "최근 기록을 삭제했어요.", meta: "귀찮은 선택은 이제 그만. 옷, 음식, 놀거리, 볼거리까지 오늘의 선택을 도와드려요."
  }
};

const catalog = {
  wear: {
    emoji: "👕", prefs: ["comfy", "dressed", "casual"], items: [
      ["Soft tee + your comfiest jeans", "편한 티셔츠에 가장 편한 청바지", "👖", "Easy, comfortable, and no second-guessing required.", "편안하고 자연스러워서 더 고민할 필요가 없어요.", "Grab your favorite pair and head out.", "좋아하는 청바지를 꺼내 바로 입어봐요.", ["comfy", "casual"]],
      ["The outfit you always feel good in", "입으면 기분 좋아지는 그 옷", "✨", "When in doubt, trust the outfit that never lets you down.", "고민될 땐 한 번도 실망시킨 적 없는 옷을 믿어봐요.", "Put it on before you change your mind.", "마음이 바뀌기 전에 얼른 입어봐요.", ["comfy", "dressed"]],
      ["A crisp shirt, sleeves rolled", "소매를 걷어 올린 깔끔한 셔츠", "👔", "A tiny bit of polish makes an ordinary day feel intentional.", "조금만 신경 써도 평범한 하루가 특별해져요.", "Roll the sleeves and call it a look.", "소매를 걷고 오늘의 스타일을 완성해요.", ["dressed", "casual"]],
      ["Comfy layers and your favorite sneakers", "편한 겹쳐 입기와 좋아하는 운동화", "👟", "Ready for whatever the day decides to throw at you.", "오늘 무슨 일이 생겨도 편하게 움직일 수 있어요.", "Start with the sneakers you reach for most.", "가장 손이 자주 가는 운동화부터 신어봐요.", ["comfy", "casual"]],
      ["A pop of color you don't usually wear", "평소 잘 안 입던 포인트 컬러", "🌈", "A little color is a low-effort way to shift your mood.", "작은 색 하나로도 기분을 바꿀 수 있어요.", "Pick one colorful piece and build around it.", "컬러 아이템 하나를 골라 코디해봐요.", ["dressed", "casual"]]
    ]
  },
  eat: {
    emoji: "🍜", prefs: ["korean", "western", "japanese", "chinese"], items: [
      ["A warm bowl of kimchi stew", "따끈한 김치찌개", "🍲", "Comfort food with just enough kick to wake up your day.", "든든하고 얼큰해서 오늘 하루를 기분 좋게 깨워줘요.", "Find a cozy spot and order it with rice.", "따뜻한 밥과 함께 한 그릇 먹어봐요.", ["korean"]],
      ["Crispy fried chicken", "바삭한 치킨", "🍗", "A crowd-pleaser, even if the crowd is just you.", "혼자 먹어도 언제나 반가운 메뉴예요.", "Pick your favorite flavor and make it a meal.", "가장 좋아하는 맛으로 한 끼 즐겨봐요.", ["korean", "western"]],
      ["A comforting bowl of ramen", "든든한 라멘 한 그릇", "🍜", "Savory, satisfying, and exactly the right kind of slurp.", "진하고 든든해서 오늘의 허기를 달래줘요.", "Add an egg and take your time with it.", "달걀 하나를 추가해 여유롭게 먹어봐요.", ["japanese"]],
      ["Fresh sushi and a little miso soup", "신선한 초밥과 미소국", "🍣", "A fresh, balanced choice that still feels like a treat.", "산뜻하고 든든하면서도 작은 보상 같은 메뉴예요.", "Choose a mixed set and let the chef decide.", "모둠 메뉴로 골고루 즐겨봐요.", ["japanese"]],
      ["A generous plate of dumplings", "푸짐한 만두 한 접시", "🥟", "A little crispy, a little cozy, and made for sharing (or not).", "바삭하고 든든해서 나눠 먹어도 혼자 먹어도 좋아요.", "Get them steamed or pan-fried, your call.", "찐만두와 군만두 중 끌리는 걸 골라봐요.", ["chinese"]],
      ["A saucy plate of noodles", "소스 듬뿍 볶음면", "🍝", "Big flavor, zero fuss. That's dinner sorted.", "맛은 풍성하고 고민은 없어요. 저녁 해결!", "Add whatever veggies are waiting in your fridge.", "냉장고 속 채소도 함께 넣어보세요.", ["chinese", "western"]],
      ["A proper cheeseburger", "제대로 된 치즈버거", "🍔", "Sometimes the classic answer is the right answer.", "가끔은 클래식한 메뉴가 정답이에요.", "Get the fries too. We won't tell.", "감자튀김도 같이 주문해요. 비밀로 할게요.", ["western"]],
      ["A big, colorful salad bowl", "알록달록 푸짐한 샐러드볼", "🥗", "Something fresh that still leaves you feeling satisfied.", "산뜻하면서도 든든하게 먹을 수 있어요.", "Pick a dressing you love and make it generous.", "좋아하는 드레싱을 넉넉히 뿌려 먹어요.", ["western"]]
    ]
  },
  do: {
    emoji: "🎮", prefs: ["indoor", "outdoor", "solo", "friends"], items: [
      ["Take a no-rush neighborhood walk", "동네를 천천히 산책하기", "🚶", "A change of scenery is sometimes all the reset you need.", "풍경을 바꾸는 것만으로도 기분이 환기돼요.", "Leave your headphones at home and take the long way.", "이어폰은 두고 평소보다 조금 돌아가봐요.", ["outdoor", "solo"]],
      ["Pick a café and bring a book", "카페에 가서 책 읽기", "☕", "A little solo date, with excellent snacks nearby.", "맛있는 간식과 함께하는 나만의 데이트예요.", "Choose a café you've never tried and stay a while.", "아직 안 가본 카페에 가서 여유를 즐겨요.", ["indoor", "solo"]],
      ["Challenge a friend to a game night", "친구와 게임 한 판 하기", "🎲", "Low planning, high chance of a good story afterward.", "준비는 간단하고 나중에 할 이야기는 많아져요.", "Send the invite now and let them pick the game.", "지금 친구에게 연락하고 게임은 같이 골라요.", ["indoor", "friends"]],
      ["Find a new trail or park nearby", "근처의 새로운 산책길이나 공원 찾기", "🌳", "A little fresh air can do more than another scroll.", "신선한 공기가 화면을 보는 것보다 큰 도움이 돼요.", "Search for a nearby green spot and go explore.", "가까운 공원을 찾아 가볍게 둘러봐요.", ["outdoor", "friends"]],
      ["Make something with your hands", "손으로 무언가 만들어보기", "🎨", "A fun way to get out of your head and into the moment.", "생각에서 벗어나 지금 이 순간에 집중할 수 있어요.", "Try a recipe, doodle, or tiny DIY project.", "요리, 낙서, 작은 만들기 중 하나를 해봐요.", ["indoor", "solo"]],
      ["Call someone who makes you laugh", "나를 웃게 하는 사람에게 전화하기", "📞", "A good conversation is a surprisingly good plan.", "좋은 대화는 생각보다 훌륭한 계획이에요.", "Pick up your phone and make the call.", "휴대폰을 들고 바로 전화해봐요.", ["solo", "friends"]]
    ]
  },
  watch: {
    emoji: "🎬", prefs: ["film", "series"], items: [
      ["A feel-good comedy", "기분 좋아지는 코미디", "😄", "Your brain deserves a little time off from serious plots.", "진지한 이야기에서 잠시 벗어나도 괜찮아요.", "Pick a comedy, get comfy, and press play.", "코미디 한 편을 골라 편하게 재생해봐요.", ["film"]],
      ["A beautifully made nature documentary", "영상미 좋은 자연 다큐멘터리", "🌿", "A mini escape somewhere spectacular, from your sofa.", "소파에 앉아 근사한 곳으로 잠깐 떠나봐요.", "Choose a place you've never been and explore.", "가본 적 없는 곳을 골라 구경해봐요.", ["film"]],
      ["One episode of a new mystery series", "새 미스터리 시리즈 한 편", "🔍", "Just enough suspense to make tonight feel like an event.", "오늘 저녁을 조금 특별하게 만들어줄 긴장감이에요.", "Try the pilot and see if it hooks you.", "첫 화만 보고 계속 볼지 정해봐요.", ["series"]],
      ["A short video that teaches you a tiny new skill", "작은 기술 하나를 알려주는 짧은 영상", "💡", "Entertaining and you get to learn something along the way.", "재미도 있고 새로운 것도 하나 배울 수 있어요.", "Search one thing you've always wanted to learn.", "늘 궁금했던 것 하나를 검색해봐요.", ["series"]],
      ["A nostalgic favorite you already love", "이미 좋아하는 추억의 작품", "📼", "Familiar stories are sometimes exactly the comfort you need.", "익숙한 이야기가 오늘 필요한 위로일 수 있어요.", "Revisit a favorite and skip the browsing.", "고민하지 말고 좋아하는 작품을 다시 틀어요.", ["film", "series"]]
    ]
  },
  buy: {
    emoji: "🛍️", prefs: ["useful", "fun", "budget"], items: [
      ["A book that's been on your list", "계속 눈여겨봤던 책 한 권", "📚", "A little inspiration that doesn't need charging.", "충전할 필요 없이 영감을 주는 작은 선물이에요.", "Find it at your local shop or library sale.", "동네 서점이나 도서관 행사에서 찾아봐요.", ["useful", "fun"]],
      ["A genuinely great reusable water bottle", "정말 마음에 드는 텀블러", "🥤", "Something useful you'll reach for every single day.", "매일 손이 가는 실용적인 아이템이에요.", "Pick a size and color you'll actually carry.", "실제로 들고 다닐 크기와 색을 골라봐요.", ["useful"]],
      ["A snack you've never tried", "아직 먹어보지 않은 간식", "🍪", "A tiny, low-stakes adventure for your taste buds.", "부담 없이 즐기는 작은 미식 모험이에요.", "Choose the most intriguing thing on the shelf.", "진열대에서 가장 궁금한 간식을 골라봐요.", ["fun", "budget"]],
      ["A small upgrade for your everyday routine", "매일 쓰는 물건의 작은 업그레이드", "✨", "The best treat is one that makes tomorrow a bit better.", "내일을 조금 더 편하게 해주는 선물이 최고예요.", "Spot one daily annoyance and solve just that.", "매일 불편한 점 하나를 찾아 해결해봐요.", ["useful"]],
      ["Nothing today. Save it for something you really love.", "오늘은 패스. 정말 마음에 드는 걸 위해 아껴두기", "💚", "Keeping your money is a very respectable decision.", "돈을 아끼는 것도 아주 훌륭한 선택이에요.", "Close the tab and add your wish to a list instead.", "장바구니 대신 위시리스트에 담아둬요.", ["budget"]]
    ]
  },
  anything: {
    emoji: "✳️", prefs: ["relax", "productive", "adventure", "social"], items: [
      ["Take a proper break, without your phone", "휴대폰 없이 제대로 쉬기", "🌱", "You don't need to earn your rest. It's part of the plan.", "휴식은 보상이 아니라 계획의 일부예요.", "Set a ten-minute timer and step away from your screen.", "10분 타이머를 맞추고 화면에서 잠시 멀어져요.", ["relax"]],
      ["Finish one tiny task you've been putting off", "미뤄둔 작은 일 하나 끝내기", "✅", "A small win has a way of making the whole day feel lighter.", "작은 성취 하나가 하루를 한결 가볍게 해줘요.", "Pick the easiest task and give it five minutes.", "가장 쉬운 일 하나를 골라 5분만 해봐요.", ["productive"]],
      ["Go somewhere you've never been nearby", "근처의 처음 가보는 곳에 가기", "🧭", "A small adventure is closer than you think.", "작은 모험은 생각보다 가까이에 있어요.", "Choose a direction and explore for half an hour.", "한 방향을 정해 30분만 둘러봐요.", ["adventure"]],
      ["Make plans with someone you miss", "보고 싶었던 사람과 약속 잡기", "💌", "The best plans are often just showing up for each other.", "좋은 계획은 서로의 곁에 있어주는 것일 때가 많아요.", "Send a simple 'free this week?' text.", "'이번 주 시간 돼?'라고 가볍게 연락해봐요.", ["social"]],
      ["Do the thing you've been overthinking", "계속 고민만 하던 그 일 해보기", "⚡", "You've already thought about it enough. This is your nudge.", "이미 충분히 고민했어요. 이제 시작할 차례예요.", "Take the smallest first step right now.", "지금 당장 가장 작은 첫걸음을 떼어봐요.", ["productive", "adventure"]]
    ]
  }
};

const t = (key) => copy[state.language][key] ?? copy.en[key] ?? key;
const state = {
  language: localStorage.getItem("no-think-language") || (navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en"),
  category: null,
  freeform: false,
  preferences: [],
  lastItem: null,
  currentResult: null,
  history: readHistory()
};

function readHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem("no-think-history") || "[]");
    return Array.isArray(saved) ? saved.slice(0, 6) : [];
  } catch {
    return [];
  }
}

const els = {
  panel: document.querySelector("#decisionPanel"), setup: document.querySelector("#setupView"), loading: document.querySelector("#loadingView"),
  result: document.querySelector("#resultView"), panelTitle: document.querySelector("#panelTitle"), panelDescription: document.querySelector("#panelDescription"),
  preferencesWrap: document.querySelector("#preferencesWrap"), preferenceList: document.querySelector("#preferenceList"), form: document.querySelector("#decisionForm"),
  prompt: document.querySelector("#customPrompt"), title: document.querySelector("#resultTitle"), emoji: document.querySelector("#resultEmoji"),
  reason: document.querySelector("#resultReason"), action: document.querySelector("#resultAction"), shareStatus: document.querySelector("#shareStatus")
};

function setLanguage(language) {
  state.language = language;
  localStorage.setItem("no-think-language", language);
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelector("#languageSwitch").textContent = language === "en" ? "한국어" : "English";
  document.querySelector("#languageSwitch").setAttribute("aria-label", language === "en" ? "한국어로 변경" : "Switch to English");
  updateMetadata();
  renderDaily();
  renderHistory();
  if (state.category) renderPanel();
  else if (state.freeform) {
    els.panelTitle.textContent = t("anything");
    els.panelDescription.textContent = t("prompts").anything;
  }
  if (state.currentResult) showResult(state.currentResult);
}

function updateMetadata() {
  const category = state.category && catalog[state.category];
  const title = category
    ? (state.language === "en" ? `${t(state.category)}? Let NO THINK decide.` : `${t(state.category)}? NO THINK가 정해드려요.`)
    : (state.language === "en" ? "NO THINK — Less deciding, more living" : "NO THINK — 고민은 우리가 할게요");
  const description = category
    ? (state.language === "en" ? `Need help choosing ${t(state.category).toLowerCase()}? Get a thoughtful, fun recommendation in seconds.` : `${t(state.category)} 고민을 몇 초 만에 해결해 보세요. 취향에 맞는 재미있는 추천을 드려요.`)
    : t("meta");
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = title;
  document.querySelector('meta[property="og:description"]').content = description;
}

function renderPanel() {
  const category = catalog[state.category];
  if (!category) return;
  els.panelTitle.textContent = t(state.category);
  els.panelDescription.textContent = t("prompts")[state.category];
  els.preferencesWrap.hidden = !category.prefs.length;
  els.preferenceList.replaceChildren();
  category.prefs.forEach((key) => {
    const button = document.createElement("button");
    button.className = "preference-chip";
    button.type = "button";
    button.textContent = t("preferences")[key];
    button.setAttribute("aria-pressed", String(state.preferences.includes(key)));
    button.addEventListener("click", () => {
      state.preferences = state.preferences.includes(key) ? state.preferences.filter((item) => item !== key) : [...state.preferences, key];
      renderPanel();
    });
    els.preferenceList.append(button);
  });
}

function openCategory(category) {
  if (!catalog[category]) return;
  state.category = category;
  state.freeform = false;
  state.preferences = [];
  state.lastItem = null;
  state.currentResult = null;
  updateMetadata();
  els.prompt.value = "";
  els.setup.hidden = false;
  els.result.hidden = true;
  els.loading.hidden = true;
  els.panel.hidden = false;
  renderPanel();
  const url = new URL(location.href);
  url.searchParams.set("category", category);
  history.replaceState({}, "", url);
  els.panel.scrollIntoView({ behavior: "smooth", block: "center" });
}

function inferCategory(prompt) {
  const text = prompt.toLowerCase();
  const matches = [
    ["eat", /eat|food|lunch|dinner|breakfast|meal|hungry|restaurant|먹|밥|음식|점심|저녁|아침|식사|배고프|메뉴/],
    ["wear", /wear|outfit|clothes|dress|fashion|옷|입을|코디|패션/],
    ["watch", /watch|film|movie|show|series|video|넷플릭스|볼|영화|드라마|유튜브|영상/],
    ["buy", /buy|shop|purchase|gift|shopping|살까|사고|구매|쇼핑|선물/],
    ["do", /do|activity|play|weekend|오늘 뭐|놀|데이트|친구랑|주말/]
  ];
  return matches.find(([, pattern]) => pattern.test(text))?.[0] || "anything";
}

function getCandidates(category, prompt) {
  const data = catalog[category];
  let candidates = data.items;
  if (state.preferences.length) {
    const filtered = candidates.filter((item) => state.preferences.some((preference) => item[7].includes(preference)));
    if (filtered.length) candidates = filtered;
  }
  const normalizedPrompt = prompt.toLowerCase();
  if (/quick|fast|quickly|easy|간단|빨리|빠른/.test(normalizedPrompt)) {
    const easy = candidates.filter((item) => /easy|simple|quick|tiny|간단|작은|편하/.test(item[state.language === "ko" ? 3 : 3].toLowerCase()));
    if (easy.length) candidates = easy;
  }
  return candidates;
}

function chooseItem(category, prompt) {
  const candidates = getCandidates(category, prompt);
  const options = candidates.length > 1 ? candidates.filter((item) => item !== state.lastItem) : candidates;
  const picked = options[Math.floor(Math.random() * options.length)] || candidates[0];
  state.lastItem = picked;
  return { category, title: picked[state.language === "ko" ? 1 : 0], emoji: picked[2], reason: picked[state.language === "ko" ? 4 : 3], action: picked[state.language === "ko" ? 6 : 5], item: picked };
}

async function decide(isRetry = false) {
  const prompt = els.prompt.value.trim();
  if (!state.category && !prompt) {
    els.prompt.focus();
    return;
  }
  if (!state.category) {
    state.category = inferCategory(prompt);
    state.freeform = false;
    updateMetadata();
  }
  if (!state.currentResult || !isRetry) state.lastItem = null;
  const category = state.category;
  els.setup.hidden = true;
  els.result.hidden = true;
  els.loading.hidden = false;
  await new Promise((resolve) => setTimeout(resolve, 520));
  const apiUrl = window.DECIDER_API_URL;
  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, prompt, preferences: state.preferences, language: state.language, previousResult: isRetry ? state.currentResult?.title : null })
      });
      if (!response.ok) throw new Error(`Recommendation API returned ${response.status}`);
      const result = await response.json();
      state.currentResult = { ...result, category };
    } catch (error) {
      els.loading.hidden = true;
      els.setup.hidden = false;
      showError(error instanceof Error ? error.message : "The recommendation service is unavailable.");
      return;
    }
  } else {
    state.currentResult = chooseItem(category, prompt);
  }
  els.loading.hidden = true;
  showResult(state.currentResult);
  saveHistory(state.currentResult);
  updateShareUrl(state.currentResult);
}

function showError(message) {
  let error = document.querySelector("#apiError");
  if (!error) {
    error = document.createElement("p");
    error.id = "apiError";
    error.setAttribute("role", "alert");
    error.style.cssText = "margin:10px 0 0;color:#a33;font-size:12px";
    els.form.after(error);
  }
  error.textContent = message;
}

function showResult(result) {
  state.currentResult = result;
  els.title.textContent = result.title;
  els.emoji.textContent = result.emoji || "✨";
  els.reason.textContent = result.reason || "";
  els.action.textContent = result.action || "";
  els.setup.hidden = true;
  els.loading.hidden = true;
  els.result.hidden = false;
  els.shareStatus.textContent = "";
}

function saveHistory(result) {
  state.history = [{ title: result.title, emoji: result.emoji, category: result.category, timestamp: Date.now() }, ...state.history].slice(0, 6);
  localStorage.setItem("no-think-history", JSON.stringify(state.history));
  renderHistory();
}

function renderHistory() {
  const section = document.querySelector("#historySection");
  const list = document.querySelector("#historyList");
  section.hidden = state.history.length === 0;
  list.replaceChildren();
  state.history.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "history-item";
    const emoji = document.createElement("span");
    emoji.textContent = entry.emoji || "✨";
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = entry.title;
    const category = document.createElement("small");
    category.textContent = t(entry.category);
    details.append(title, category);
    card.append(emoji, details);
    list.append(card);
  });
}

function renderDaily() {
  const day = new Date();
  const seed = day.getFullYear() * 372 + day.getMonth() * 31 + day.getDate();
  document.querySelector("#dailySuggestion").textContent = t("daily")[seed % t("daily").length];
}

function updateShareUrl(result) {
  const url = new URL(location.href);
  url.searchParams.set("category", result.category);
  const shared = { title: result.title, emoji: result.emoji, reason: result.reason, action: result.action, category: result.category, language: state.language };
  url.hash = `result=${encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(shared)))))}`;
  history.replaceState({}, "", url);
}

function readSharedResult() {
  const match = location.hash.match(/(?:^#|&)result=([^&]+)/);
  if (!match) return false;
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(match[1])))));
    if (typeof data.title !== "string" || typeof data.category !== "string") return false;
    state.category = catalog[data.category] ? data.category : "anything";
    state.currentResult = data;
    if (data.language === "ko" || data.language === "en") state.language = data.language;
    els.panel.hidden = false;
    setLanguage(state.language);
    return true;
  } catch {
    return false;
  }
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const input = document.createElement("textarea");
  input.value = text;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.append(input);
  input.select();
  const copied = document.execCommand("copy");
  input.remove();
  if (!copied) throw new Error("Clipboard access denied");
}

function createShareImage(result) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 630;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable");
  context.fillStyle = "#f8f8f5";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#c9f277";
  context.beginPath();
  context.roundRect(72, 70, 76, 76, 22);
  context.fill();
  context.fillStyle = "#20231d";
  context.font = "800 49px sans-serif";
  context.fillText("n.", 91, 126);
  context.font = "800 22px sans-serif";
  context.fillText("NO THINK", 169, 119);
  context.fillStyle = "#7a7d74";
  context.font = "700 20px sans-serif";
  context.fillText(state.language === "ko" ? "오늘의 선택" : "THE CALL IS IN", 77, 247);
  context.font = "100px sans-serif";
  context.fillText(result.emoji || "✨", 73, 376);
  context.fillStyle = "#20231d";
  context.font = "700 58px sans-serif";
  const title = result.title.length > 24 ? `${result.title.slice(0, 22)}…` : result.title;
  context.fillText(title, 205, 337);
  context.fillStyle = "#66695f";
  context.font = "400 26px sans-serif";
  const reason = result.reason || "";
  context.fillText(reason.length > 70 ? `${reason.slice(0, 67)}…` : reason, 207, 393);
  context.fillStyle = "#7d816f";
  context.font = "600 21px sans-serif";
  context.fillText(state.language === "ko" ? "고민은 그만, 이제 실행!" : "Less deciding, more living.", 78, 550);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Image export failed")), "image/png"));
}

document.querySelector("#languageSwitch").addEventListener("click", () => setLanguage(state.language === "en" ? "ko" : "en"));
document.querySelectorAll(".category-card").forEach((card) => card.addEventListener("click", (event) => {
  event.preventDefault();
  openCategory(card.dataset.category);
}));
document.querySelector("#closePanel").addEventListener("click", () => {
  els.panel.hidden = true;
  state.category = null;
  state.freeform = false;
  state.currentResult = null;
  updateMetadata();
  const url = new URL(location.href);
  url.searchParams.delete("category");
  url.hash = "";
  history.replaceState({}, "", url);
});
els.form.addEventListener("submit", (event) => { event.preventDefault(); decide(); });
document.querySelector("#againButton").addEventListener("click", () => decide(true));
document.querySelector("#loveButton").addEventListener("click", () => { els.shareStatus.textContent = t("loved"); });
document.querySelector("#freeformButton").addEventListener("click", () => {
  state.category = null;
  state.freeform = true;
  state.preferences = [];
  state.currentResult = null;
  updateMetadata();
  els.setup.hidden = false;
  els.result.hidden = true;
  els.loading.hidden = true;
  els.panel.hidden = false;
  els.panelTitle.textContent = t("anything");
  els.panelDescription.textContent = t("prompts").anything;
  els.preferencesWrap.hidden = true;
  els.prompt.value = "";
  els.prompt.placeholder = t("inputPlaceholder");
  const url = new URL(location.href);
  url.searchParams.delete("category");
  url.hash = "";
  history.replaceState({}, "", url);
  els.panel.scrollIntoView({ behavior: "smooth", block: "center" });
  els.prompt.focus({ preventScroll: true });
});
document.querySelector("#dailyButton").addEventListener("click", () => openCategory("anything"));
document.querySelector("#clearHistory").addEventListener("click", () => {
  state.history = [];
  localStorage.removeItem("no-think-history");
  renderHistory();
});
document.querySelector("#copyButton").addEventListener("click", async () => {
  try {
    await copyText(location.href);
    els.shareStatus.textContent = t("linkCopied");
  } catch {
    els.shareStatus.textContent = t("copyError");
  }
});
document.querySelector("#shareButton").addEventListener("click", async () => {
  const result = state.currentResult;
  const shareData = { title: `NO THINK: ${result.title}`, text: `${result.emoji} ${result.title}\n${result.reason}\n\n${state.language === "ko" ? "고민은 그만, 이제 실행!" : "Less deciding, more living."}`, url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else {
      await copyText(`${shareData.text}\n${shareData.url}`);
      els.shareStatus.textContent = t("copied");
    }
  } catch (error) {
    if (error instanceof Error && error.name !== "AbortError") els.shareStatus.textContent = t("copyError");
  }
});
document.querySelector("#imageButton").addEventListener("click", async () => {
  try {
    const blob = await createShareImage(state.currentResult);
    const file = new File([blob], "no-think-result.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] }) && navigator.share) {
      await navigator.share({ files: [file], title: `NO THINK: ${state.currentResult.title}` });
    } else {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "no-think-result.png";
      link.click();
      URL.revokeObjectURL(link.href);
      els.shareStatus.textContent = t("saved");
    }
  } catch (error) {
    if (error instanceof Error && error.name !== "AbortError") els.shareStatus.textContent = t("imageError");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
setLanguage(state.language);
renderHistory();
if (!readSharedResult()) {
  const requestedCategory = new URLSearchParams(location.search).get("category");
  if (catalog[requestedCategory]) openCategory(requestedCategory);
}
