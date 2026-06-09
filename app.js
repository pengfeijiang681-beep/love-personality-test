const DIMENSIONS = [
  "SECURITY",
  "DEPENDENCY",
  "CONTROL",
  "EMOTION",
  "COMMUNICATION",
  "INDEPENDENCE",
  "ATTACHMENT_ANXIOUS",
  "ATTACHMENT_AVOIDANT"
];

const UNLOCK_CODES = ["LOVE2026", "MOON1314", "DEEP888", "XHS520"];
const UNLOCK_KEY = "love_personality_unlock";
const LOCKED_PERSONA_KEY = "love_personality_locked_persona";

const PERSONA_PRIORITY = [
  "风筝型人格", "深海型人格", "防御堡垒型", "全情燃烧者", "月亮型人格", "潮汐型人格", "观察者人格", "伴星型人格", "园丁型人格", "灯塔型人格", "理性守护者", "追光型人格", "镜像人格", "鉴赏家人格", "边界主义者", "独行旅人"
];

const PERSONA_VECTORS = [
  { name:"全情燃烧者", subtitle:"热烈投入者", SECURITY:35, DEPENDENCY:90, CONTROL:35, EMOTION:95, COMMUNICATION:75, INDEPENDENCE:20, ATTACHMENT_ANXIOUS:90, ATTACHMENT_AVOIDANT:10, core:["EMOTION","DEPENDENCY","ATTACHMENT_ANXIOUS"] },
  { name:"伴星型人格", subtitle:"长期同行者", SECURITY:75, DEPENDENCY:75, CONTROL:50, EMOTION:60, COMMUNICATION:80, INDEPENDENCE:45, ATTACHMENT_ANXIOUS:35, ATTACHMENT_AVOIDANT:25, core:["DEPENDENCY","COMMUNICATION","SECURITY"] },
  { name:"潮汐型人格", subtitle:"情绪共振者", SECURITY:45, DEPENDENCY:70, CONTROL:35, EMOTION:90, COMMUNICATION:65, INDEPENDENCE:40, ATTACHMENT_ANXIOUS:80, ATTACHMENT_AVOIDANT:30, core:["EMOTION","ATTACHMENT_ANXIOUS","COMMUNICATION"] },
  { name:"追光型人格", subtitle:"理想追寻者", SECURITY:50, DEPENDENCY:55, CONTROL:30, EMOTION:80, COMMUNICATION:55, INDEPENDENCE:75, ATTACHMENT_ANXIOUS:65, ATTACHMENT_AVOIDANT:25, core:["EMOTION","INDEPENDENCE","ATTACHMENT_ANXIOUS"] },
  { name:"理性守护者", subtitle:"现实经营者", SECURITY:85, DEPENDENCY:45, CONTROL:85, EMOTION:35, COMMUNICATION:70, INDEPENDENCE:70, ATTACHMENT_ANXIOUS:20, ATTACHMENT_AVOIDANT:35, core:["CONTROL","SECURITY","COMMUNICATION"] },
  { name:"灯塔型人格", subtitle:"稳定陪伴者", SECURITY:90, DEPENDENCY:65, CONTROL:55, EMOTION:55, COMMUNICATION:85, INDEPENDENCE:55, ATTACHMENT_ANXIOUS:15, ATTACHMENT_AVOIDANT:20, core:["SECURITY","COMMUNICATION","DEPENDENCY"] },
  { name:"园丁型人格", subtitle:"关系培育者", SECURITY:70, DEPENDENCY:80, CONTROL:65, EMOTION:70, COMMUNICATION:90, INDEPENDENCE:40, ATTACHMENT_ANXIOUS:40, ATTACHMENT_AVOIDANT:15, core:["COMMUNICATION","DEPENDENCY","CONTROL"] },
  { name:"月亮型人格", subtitle:"沉默付出者", SECURITY:45, DEPENDENCY:80, CONTROL:30, EMOTION:95, COMMUNICATION:35, INDEPENDENCE:35, ATTACHMENT_ANXIOUS:75, ATTACHMENT_AVOIDANT:20, core:["EMOTION","DEPENDENCY","COMMUNICATION"] },
  { name:"观察者人格", subtitle:"谨慎确认者", SECURITY:70, DEPENDENCY:35, CONTROL:75, EMOTION:35, COMMUNICATION:40, INDEPENDENCE:80, ATTACHMENT_ANXIOUS:30, ATTACHMENT_AVOIDANT:65, core:["SECURITY","ATTACHMENT_AVOIDANT","CONTROL"] },
  { name:"深海型人格", subtitle:"深度投入者", SECURITY:40, DEPENDENCY:70, CONTROL:40, EMOTION:95, COMMUNICATION:20, INDEPENDENCE:75, ATTACHMENT_ANXIOUS:55, ATTACHMENT_AVOIDANT:75, core:["EMOTION","COMMUNICATION","ATTACHMENT_AVOIDANT"] },
  { name:"鉴赏家人格", subtitle:"价值筛选者", SECURITY:75, DEPENDENCY:30, CONTROL:80, EMOTION:45, COMMUNICATION:45, INDEPENDENCE:85, ATTACHMENT_ANXIOUS:20, ATTACHMENT_AVOIDANT:55, core:["CONTROL","INDEPENDENCE","SECURITY"] },
  { name:"镜像人格", subtitle:"回应型靠近者", SECURITY:50, DEPENDENCY:75, CONTROL:35, EMOTION:65, COMMUNICATION:60, INDEPENDENCE:45, ATTACHMENT_ANXIOUS:80, ATTACHMENT_AVOIDANT:25, core:["DEPENDENCY","ATTACHMENT_ANXIOUS","COMMUNICATION"] },
  { name:"边界主义者", subtitle:"自由守护者", SECURITY:80, DEPENDENCY:25, CONTROL:70, EMOTION:45, COMMUNICATION:40, INDEPENDENCE:95, ATTACHMENT_ANXIOUS:15, ATTACHMENT_AVOIDANT:80, core:["INDEPENDENCE","ATTACHMENT_AVOIDANT","CONTROL"] },
  { name:"独行旅人", subtitle:"自我驱动者", SECURITY:85, DEPENDENCY:15, CONTROL:55, EMOTION:40, COMMUNICATION:35, INDEPENDENCE:100, ATTACHMENT_ANXIOUS:10, ATTACHMENT_AVOIDANT:75, core:["INDEPENDENCE","SECURITY","ATTACHMENT_AVOIDANT"] },
  { name:"防御堡垒型", subtitle:"谨慎信任者", SECURITY:55, DEPENDENCY:35, CONTROL:85, EMOTION:55, COMMUNICATION:30, INDEPENDENCE:85, ATTACHMENT_ANXIOUS:35, ATTACHMENT_AVOIDANT:95, core:["ATTACHMENT_AVOIDANT","SECURITY","CONTROL"] },
  { name:"风筝型人格", subtitle:"拉扯型亲密者", SECURITY:35, DEPENDENCY:70, CONTROL:35, EMOTION:75, COMMUNICATION:45, INDEPENDENCE:55, ATTACHMENT_ANXIOUS:95, ATTACHMENT_AVOIDANT:90, core:["ATTACHMENT_ANXIOUS","ATTACHMENT_AVOIDANT","EMOTION"] }
];

const REPORTS = {
  "全情燃烧者": { oneLine:"你最大的优点是认真，最大的弱点也是认真。", profile:"你很少随便开始一段关系，但一旦决定投入，就会毫无保留地向前走。你期待双向奔赴，却也容易因为投入过快而受伤。", misunderstood:"别人以为你恋爱脑，其实你只是太认真。", advantages:["热烈真诚", "表达直接", "愿意付出"], blindSpots:["容易把回应当成安全感", "容易过度投入", "容易被忽冷忽热牵动"], conflictStyle:"着急确认，反复追问，情绪爆发后又后悔。", breakupStyle:"最难放下的不是对方，而是自己曾经那么认真。", growthAdvice:"真心很珍贵，先确认对方有没有接住它的能力。" },
  "伴星型人格": { oneLine:"你最舒服的状态，是有人一起同行。", profile:"你不追求轰轰烈烈，更相信细水长流。你会把重要的人放进未来规划，也愿意一起面对生活。", misunderstood:"别人觉得你平淡，其实你只是把爱放进了日常。", advantages:["稳定陪伴", "重视承诺", "适合长期关系"], blindSpots:["容易迁就", "容易忽略自己", "害怕关系失控"], conflictStyle:"先忍耐，再沟通，最后委屈爆发。", breakupStyle:"最难放下的是一起规划过的未来。", growthAdvice:"陪伴不是把自己的人生并入对方，而是并肩走。" },
  "潮汐型人格": { oneLine:"你不是太敏感，你只是感受力太强。", profile:"你能迅速察觉关系里的细微变化，也很容易被别人情绪影响。你共情很强，但也容易被消耗。", misunderstood:"别人觉得你想太多，其实你只是感受太多。", advantages:["共情力强", "情绪细腻", "能读懂别人"], blindSpots:["容易吸收他人情绪", "容易自责", "需要回应"], conflictStyle:"先照顾对方情绪，再自己消耗，最后情绪失控。", breakupStyle:"会反复回忆细节，很难快速抽离。", growthAdvice:"理解别人之前，也要确认这是不是你的责任。" },
  "追光型人格": { oneLine:"你爱上的，往往不只是一个人。", profile:"你容易被特别的人吸引，也容易被未来感打动。你相信关系可以让彼此变好。", misunderstood:"别人觉得你不切实际，其实你只是愿意相信美好。", advantages:["有想象力", "相信成长", "精神需求高"], blindSpots:["容易理想化", "容易被画饼打动", "忽略现实细节"], conflictStyle:"更在意价值观和未来方向。", breakupStyle:"最难放下的是曾经幻想过的未来。", growthAdvice:"心动可以很快，认定一定要看长期行动。" },
  "理性守护者": { oneLine:"你表达爱的方式不是说出来，而是做好。", profile:"你相信稳定胜过浪漫，行动胜过承诺。你习惯通过责任和行动维系关系。", misunderstood:"别人觉得你不够浪漫。", advantages:["可靠", "负责", "解决问题能力强"], blindSpots:["容易忽略情绪", "表达偏少", "把解决问题当成安慰"], conflictStyle:"优先分析和解决问题。", breakupStyle:"表面理智，内心会慢慢消化。", growthAdvice:"有时候对方要的不是方案，而是你先站在她那边。" },
  "灯塔型人格": { oneLine:"你的喜欢未必热烈，但很持久。", profile:"你给人的感觉很稳定，关系里很少制造戏剧化拉扯。你能让人安心。", misunderstood:"别人以为你什么都能扛。", advantages:["稳定", "温和", "有耐心"], blindSpots:["容易被依赖", "容易疲惫", "新鲜感表达不足"], conflictStyle:"先安抚，再沟通，努力维持稳定。", breakupStyle:"不会很戏剧化，但决定离开通常已经想了很久。", growthAdvice:"稳定不是没有表达，偶尔主动制造偏爱感会更有温度。" },
  "园丁型人格": { oneLine:"你相信好的关系不是遇见的，而是经营出来的。", profile:"你会主动维护关系，也愿意沟通和复盘。你常常是关系里的修复者。", misunderstood:"别人觉得你爱操心。", advantages:["会沟通", "愿意经营", "重视成长"], blindSpots:["容易变成关系负责人", "过度修补", "容易累"], conflictStyle:"发现问题后主动沟通，提出方案。", breakupStyle:"不是突然放弃，而是发现怎么努力都只有自己在做。", growthAdvice:"关系需要经营，但不能只有你一个人修花园。" },
  "月亮型人格": { oneLine:"你做了很多，却很少说出来。", profile:"你习惯把关心藏在细节里，也习惯先考虑别人。你的爱很安静，但很深。", misunderstood:"别人觉得你脾气好。", advantages:["细腻", "耐心", "默默付出"], blindSpots:["不表达需求", "委屈累积", "容易被当成理所当然"], conflictStyle:"默默忍，继续做，期待对方发现，失望后撤退。", breakupStyle:"离开前已经给过很多次机会，只是对方没意识到。", growthAdvice:"真正值得的人，也需要你给说明书。" },
  "观察者人格": { oneLine:"你不是慢热，你是在确认不会选错。", profile:"你很少冲动进入关系，更习惯观察、评估和等待时间验证。", misunderstood:"别人觉得你高冷。", advantages:["谨慎", "识人能力强", "清醒"], blindSpots:["观察太久", "释放信号太少", "容易错过"], conflictStyle:"先退后看，收集细节，再决定。", breakupStyle:"如果确认不合适，会相对清醒地抽离。", growthAdvice:"观察可以保护你，但有些关系也需要你释放信号。" },
  "深海型人格": { oneLine:"你越认真，反而越安静。", profile:"你情绪浓度很高，但表达欲很低。很多感受都藏在心里。真正动心时，你反而更安静。", misunderstood:"别人以为你不在乎。", advantages:["感情深", "洞察力强", "专一"], blindSpots:["想很多说很少", "压抑情绪", "容易误会累积"], conflictStyle:"沉默、观察、失望累积、内心抽离。", breakupStyle:"表面平静断开，内心反复复盘。", growthAdvice:"不要总等对方猜中你的难过，有些需求说出来才有机会被回应。" },
  "鉴赏家人格": { oneLine:"你等的不是完美的人，而是值得的人。", profile:"你有自己的标准，不容易被表面热闹打动。你要的是高质量连接。", misunderstood:"别人觉得你挑剔。", advantages:["判断力强", "宁缺毋滥", "标准清晰"], blindSpots:["标准隐形", "默默扣分", "容易错过真诚的人"], conflictStyle:"先评估，再观察，不轻易指出，默默扣分。", breakupStyle:"一旦认定不值得，回头概率很低。", growthAdvice:"标准可以高，但别让对方永远在没有规则的考试里。" },
  "镜像人格": { oneLine:"你很少主动靠近谁，但别人走近一步，你也愿意走一步。", profile:"你会根据对方态度调整投入程度。你害怕自己主动后没有回应。", misunderstood:"别人觉得你不主动。", advantages:["懂分寸", "不盲目", "重视对等"], blindSpots:["过度等待", "容易互相试探", "错过推进时机"], conflictStyle:"对方冷你也冷，对方近你也近。", breakupStyle:"会反复比较到底是谁先变了。", growthAdvice:"对等不是永远同步，有时候你主动一步，关系才有答案。" },
  "边界主义者": { oneLine:"你拒绝的不是亲密，而是失去自己。", profile:"你需要亲密，也需要自由。你非常重视边界，不喜欢被完全占据。", misunderstood:"别人觉得你有距离感。", advantages:["清醒", "独立", "有底线"], blindSpots:["距离感强", "容易让人不安", "不善于解释边界"], conflictStyle:"解释边界，感到被侵犯后拉开距离。", breakupStyle:"如果关系开始压迫你，你会越来越想逃。", growthAdvice:"边界不是冷漠，提前说清规则比突然后撤更保护关系。" },
  "独行旅人": { oneLine:"你不是不需要爱，你只是不依赖爱。", profile:"你习惯靠自己解决问题，也能把一个人的生活过好。恋爱不会成为你人生的全部。", misunderstood:"别人觉得你不需要任何人。", advantages:["独立", "自洽", "自主"], blindSpots:["参与感不足", "求助困难", "容易让人走不进来"], conflictStyle:"感到麻烦后减少投入，回到自我世界。", breakupStyle:"恢复很快，但不是不在乎，而是习惯向前走。", growthAdvice:"你不需要牺牲自由，但需要让重要的人知道自己被放在哪里。" },
  "防御堡垒型": { oneLine:"你不是不期待靠近，只是更害怕失望。", profile:"你建立信任很慢，防御很高。不是不想被爱，而是太怕重蹈覆辙。", misunderstood:"别人觉得你难接近。", advantages:["自我保护强", "清醒", "不轻信"], blindSpots:["防御过高", "提前关闭", "把靠近的人挡在外面"], conflictStyle:"察觉风险后立刻收回，表面冷淡，内心拉扯。", breakupStyle:"会告诉自己早该这样，但心里并不轻松。", growthAdvice:"不是每一次靠近都会重演过去，给别人机会前，也给自己一点机会。" },
  "风筝型人格": { oneLine:"你最痛苦的地方，是你同时害怕失去和害怕拥有。", profile:"你既渴望亲密，又害怕亲密。靠近会紧张，离开会想念。", misunderstood:"别人觉得你忽冷忽热。", advantages:["有吸引力", "有变化感", "重视自由"], blindSpots:["忽近忽远", "让对方不安", "用后撤证明自由"], conflictStyle:"靠近、压力、后撤、想念、再靠近。", breakupStyle:"离开后容易反复回头，但复合又害怕被困住。", growthAdvice:"你可以需要自由，但不要用消失证明自己还拥有自由。" }
};

let state = {
  screen: "home",
  questions: [],
  index: 0,
  answers: {},
  scores: null,
  result: null,
  unlocked: localStorage.getItem(UNLOCK_KEY) === "true"
};

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startQuiz() {
  const pool = Array.isArray(QUESTIONS) ? QUESTIONS : [];
  if (pool.length === 0) {
    alert("题库为空，请先在 questions.js 里粘贴题库。︿(￣︶￣)︿");
    return;
  }
  state.questions = selectQuestions(pool, Math.min(20, pool.length));
  state.index = 0;
  state.answers = {};
  state.screen = "quiz";
  render();
}

function selectQuestions(pool, count) {
  const bySub = {};
  pool.forEach(q => {
    const key = q.subDimension || q.dimension || "OTHER";
    if (!bySub[key]) bySub[key] = [];
    bySub[key].push(q);
  });
  const selected = Object.values(bySub).map(group => shuffle(group)[0]);
  return shuffle(selected).slice(0, count);
}

function choose(option) {
  const q = state.questions[state.index];
  state.answers[q.id] = option;
  render();
}

function nextQuestion() {
  const q = state.questions[state.index];
  if (!state.answers[q.id]) {
    alert("先选一个更接近你的答案～");
    return;
  }
  if (state.index < state.questions.length - 1) {
    state.index++;
    render();
  } else {
    finishQuiz();
  }
}

function prevQuestion() {
  if (state.index > 0) {
    state.index--;
    render();
  }
}

function finishQuiz() {
  state.scores = calculateScores();
  state.result = matchPersona(state.scores);
  localStorage.setItem(LOCKED_PERSONA_KEY, state.result.main.name);
  state.screen = "result";
  render();
}

function calculateScores() {
  const raw = {};
  const min = {};
  const max = {};
  DIMENSIONS.forEach(d => { raw[d] = 0; min[d] = 0; max[d] = 0; });

  state.questions.forEach(q => {
    const a = q.scoreA || {};
    const b = q.scoreB || {};
    DIMENSIONS.forEach(d => {
      const vals = [a[d] || 0, b[d] || 0];
      min[d] += Math.min(...vals);
      max[d] += Math.max(...vals);
    });
    const answer = state.answers[q.id];
    const score = answer === "A" ? a : b;
    Object.keys(score).forEach(k => {
      if (DIMENSIONS.includes(k)) raw[k] += score[k];
    });
  });

  const normalized = {};
  DIMENSIONS.forEach(d => {
    const range = max[d] - min[d];
    normalized[d] = range === 0 ? 50 : Math.round(((raw[d] - min[d]) / range) * 100);
  });
  return normalized;
}

function weightedDistance(user, persona) {
  let sum = 0;
  DIMENSIONS.forEach(d => {
    const weight = persona.core.includes(d) ? 2 : 1;
    sum += weight * Math.pow((user[d] || 50) - persona[d], 2);
  });
  return Math.sqrt(sum);
}

function matchPersona(scores) {
  const ranked = PERSONA_VECTORS.map(p => ({ ...p, distance: weightedDistance(scores, p) }))
    .sort((a, b) => {
      if (a.distance !== b.distance) return a.distance - b.distance;
      return PERSONA_PRIORITY.indexOf(a.name) - PERSONA_PRIORITY.indexOf(b.name);
    });

  const main = ranked[0];
  const second = ranked[1];
  const sub = second && second.distance - main.distance <= 15 ? second : null;
  const hidden = getHiddenPersona(scores);
  return { main, sub, hidden, ranked };
}

function getHiddenPersona(scores) {
  const indexes = getHiddenIndexes(scores);
  const sorted = Object.entries(indexes).sort((a, b) => b[1] - a[1]);
  const top = sorted[0][0];
  const map = {
    pull: "风筝型人格",
    suppress: "深海型人格",
    overInvest: "全情燃烧者",
    protect: "防御堡垒型"
  };
  return PERSONA_VECTORS.find(p => p.name === map[top]);
}

function getHiddenIndexes(scores) {
  return {
    pull: Math.round((scores.ATTACHMENT_ANXIOUS + scores.ATTACHMENT_AVOIDANT) / 2),
    suppress: Math.round((scores.EMOTION + (100 - scores.COMMUNICATION)) / 2),
    overInvest: Math.round((scores.DEPENDENCY + scores.ATTACHMENT_ANXIOUS) / 2),
    protect: Math.round((scores.ATTACHMENT_AVOIDANT + scores.INDEPENDENCE) / 2)
  };
}

function unlock() {
  const code = document.getElementById("unlock-code").value.trim().toUpperCase();
  if (UNLOCK_CODES.includes(code)) {
    localStorage.setItem(UNLOCK_KEY, "true");
    state.unlocked = true;
    render();
  } else {
    alert("解锁码不对哦，可以回到小红书私信领取。 ");
  }
}

function restart() {
  state.screen = "home";
  state.questions = [];
  state.answers = {};
  state.result = null;
  render();
}

function render() {
  const app = document.getElementById("app");
  if (state.screen === "home") app.innerHTML = homeHTML();
  if (state.screen === "quiz") app.innerHTML = quizHTML();
  if (state.screen === "result") app.innerHTML = resultHTML();
}

function homeHTML() {
  return `
    <section class="page hero">
      <div class="badge">恋爱人格测试 · MVP</div>
      <h1>测测你的恋爱人格</h1>
      <p class="sub">为什么你总会被某种人吸引？为什么同样的问题总在关系里重复出现？</p>
      <button onclick="startQuiz()" class="primary">开始测试</button>
      <p class="hint">无需登录，不收集隐私。答案仅保存在当前浏览器。</p>
    </section>
  `;
}

function quizHTML() {
  const q = state.questions[state.index];
  const selected = state.answers[q.id];
  const progress = Math.round(((state.index + 1) / state.questions.length) * 100);
  return `
    <section class="page quiz">
      <div class="topbar"><span>${state.index + 1}/${state.questions.length}</span><span>${progress}%</span></div>
      <div class="progress"><div style="width:${progress}%"></div></div>
      <div class="card">
        <p class="dim">${q.dimension} · ${q.subDimension}</p>
        <h2>${q.question}</h2>
        <button class="option ${selected === "A" ? "selected" : ""}" onclick="choose('A')">${q.optionA}</button>
        <button class="option ${selected === "B" ? "selected" : ""}" onclick="choose('B')">${q.optionB}</button>
      </div>
      <div class="nav">
        <button onclick="prevQuestion()" ${state.index === 0 ? "disabled" : ""}>上一题</button>
        <button onclick="nextQuestion()" class="primary">${state.index === state.questions.length - 1 ? "看结果" : "下一题"}</button>
      </div>
    </section>
  `;
}

function resultHTML() {
  const main = state.result.main;
  const report = REPORTS[main.name];
  const hiddenIndexes = getHiddenIndexes(state.scores);
  return `
    <section class="page result">
      <div class="result-card share-card">
        <p class="badge">你的恋爱人格是</p>
        <h1>${main.name}</h1>
        <h3>${main.subtitle}</h3>
        <p class="quote">${report.oneLine}</p>
      </div>

      <div class="card">
        <h2>很多人没看懂的你</h2>
        <p>${report.misunderstood}</p>
      </div>

      <div class="card">
        <h2>人格画像</h2>
        <p>${report.profile}</p>
      </div>

      <div class="card">
        <h2>核心优势</h2>
        <ul>${report.advantages.map(x => `<li>${x}</li>`).join("")}</ul>
      </div>

      <div class="card">
        <h2>你的维度雷达</h2>
        ${radarHTML(state.scores)}
      </div>

      ${state.unlocked ? premiumHTML(hiddenIndexes) : lockedHTML()}

      <button onclick="restart()" class="ghost">重新测试</button>
    </section>
  `;
}

function radarHTML(scores) {
  return `<div class="bars">${DIMENSIONS.map(d => `
    <div class="bar-row"><span>${label(d)}</span><div class="bar"><i style="width:${scores[d]}%"></i></div><b>${scores[d]}</b></div>
  `).join("")}</div>`;
}

function premiumHTML(indexes) {
  const main = state.result.main;
  const report = REPORTS[main.name];
  const sub = state.result.sub;
  const hidden = state.result.hidden;
  return `
    <div class="premium">
      <h2>完整报告已解锁</h2>
      ${sub ? `<div class="card"><h3>副人格：${sub.name}</h3><p>你身上还带着一点「${sub.subtitle}」的影子，这会影响你在关系后期的表达方式。</p></div>` : ""}
      <div class="card"><h3>隐藏人格：${hidden.name}</h3><p>这是你在压力、拉扯或关系不稳定时更容易显现出来的一面。</p></div>
      <div class="card"><h3>四个隐藏指数</h3>
        <p>关系拉扯指数：${indexes.pull}%</p>
        <p>情绪压抑指数：${indexes.suppress}%</p>
        <p>过度投入指数：${indexes.overInvest}%</p>
        <p>自我保护指数：${indexes.protect}%</p>
      </div>
      <div class="card"><h3>关系盲区</h3><ul>${report.blindSpots.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="card"><h3>冲突模式</h3><p>${report.conflictStyle}</p></div>
      <div class="card"><h3>分手模式</h3><p>${report.breakupStyle}</p></div>
      <div class="card"><h3>成长建议</h3><p>${report.growthAdvice}</p></div>
    </div>
  `;
}

function lockedHTML() {
  return `
    <div class="locked card">
      <h2>完整报告已锁定</h2>
      <p>解锁后可查看：副人格、隐藏人格、四个隐藏指数、关系盲区、冲突模式、分手模式与成长建议。</p>
      <div class="unlock-box">
        <input id="unlock-code" placeholder="输入解锁码" />
        <button onclick="unlock()" class="primary">解锁完整报告</button>
      </div>
      <p class="hint">没有解锁码？回到小红书私信关键词：人格报告</p>
    </div>
  `;
}

function label(k) {
  const map = {
    SECURITY: "稳定感",
    DEPENDENCY: "投入度",
    CONTROL: "掌控感",
    EMOTION: "情绪浓度",
    COMMUNICATION: "沟通力",
    INDEPENDENCE: "独立性",
    ATTACHMENT_ANXIOUS: "不确定焦虑",
    ATTACHMENT_AVOIDANT: "亲密回避"
  };
  return map[k] || k;
}

render();
