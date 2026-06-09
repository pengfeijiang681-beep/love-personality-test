// 把你的题库粘贴到这里，必须是数组。
// 示例格式如下。你可以用完整 1-90 题替换掉 QUESTIONS = [...] 里面的内容。
const QUESTIONS = [
{
"id":1,
"dimension":"SECURITY",
"subDimension":"S1",
"question":"最近你发现对方回复消息的习惯和以前不太一样，你更可能：",
"optionA":"开始留意这种变化背后是不是有什么原因",
"optionB":"觉得每个人都会有状态变化，先不急着下结论",
"scoreA":{"SECURITY":-2,"ATTACHMENT_ANXIOUS":1},
"scoreB":{"SECURITY":2}
},
{
"id":2,
"dimension":"SECURITY",
"subDimension":"S1",
"question":"某天对方明显比平时冷淡，你更可能：",
"optionA":"猜测是不是自己哪里做错了",
"optionB":"等有机会再了解情况",
"scoreA":{"SECURITY":-2,"ATTACHMENT_ANXIOUS":2},
"scoreB":{"SECURITY":2}
},
{
"id":3,
"dimension":"SECURITY",
"subDimension":"S2",
"question":"朋友连续两次忘记答应你的事情，你更可能：",
"optionA":"虽然没说，但会降低信任",
"optionB":"先看是不是特殊情况",
"scoreA":{"SECURITY":-1,"CONTROL":1},
"scoreB":{"SECURITY":2}
},
{
"id":4,
"dimension":"SECURITY",
"subDimension":"S2",
"question":"约好的计划被临时取消，你更可能：",
"optionA":"会失落很久",
"optionB":"重新安排自己的时间",
"scoreA":{"SECURITY":-2,"EMOTION":1},
"scoreB":{"SECURITY":2}
},
{
"id":5,
"dimension":"SECURITY",
"subDimension":"S3",
"question":"关系稳定以后，你更倾向于：",
"optionA":"希望讨论未来规划",
"optionB":"顺其自然发展",
"scoreA":{"CONTROL":1,"SECURITY":1},
"scoreB":{"SECURITY":-1}
},
{
"id":6,
"dimension":"SECURITY",
"subDimension":"S3",
"question":"认识一个很喜欢的人时，你更希望：",
"optionA":"早点知道彼此的方向",
"optionB":"先享受当下相处",
"scoreA":{"SECURITY":1,"CONTROL":1},
"scoreB":{"INDEPENDENCE":1}
},
{
"id":7,
"dimension":"DEPENDENCY",
"subDimension":"D1",
"question":"恋爱后你的周末更可能：",
"optionA":"优先围绕两个人安排",
"optionB":"保留原本生活节奏",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":8,
"dimension":"DEPENDENCY",
"subDimension":"D1",
"question":"开始一段关系后，你更可能：",
"optionA":"主动把对方纳入生活",
"optionB":"慢慢融合彼此生活",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"SECURITY":1}
},
{
"id":9,
"dimension":"DEPENDENCY",
"subDimension":"D2",
"question":"做重大决定时，你更倾向于：",
"optionA":"先考虑会不会影响对方",
"optionB":"先考虑自己的选择",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":10,
"dimension":"DEPENDENCY",
"subDimension":"D2",
"question":"换工作时，你更看重：",
"optionA":"是否符合双方未来安排",
"optionB":"是否符合自己的规划",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":11,
"dimension":"DEPENDENCY",
"subDimension":"D3",
"question":"心情低落时，你更希望：",
"optionA":"有人陪着自己",
"optionB":"自己整理情绪",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":12,
"dimension":"DEPENDENCY",
"subDimension":"D4",
"question":"看到有趣的事情时，你通常：",
"optionA":"第一时间分享",
"optionB":"记在心里就好",
"scoreA":{"DEPENDENCY":1,"COMMUNICATION":1},
"scoreB":{"INDEPENDENCE":1}
},
{
"id":13,
"dimension":"DEPENDENCY",
"subDimension":"D5",
"question":"伴侣出差一周，你更可能：",
"optionA":"明显不习惯",
"optionB":"和平时差不多",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":14,
"dimension":"CONTROL",
"subDimension":"C1",
"question":"旅行前你更喜欢：",
"optionA":"提前做好攻略",
"optionB":"到了再决定",
"scoreA":{"CONTROL":2},
"scoreB":{"CONTROL":-1}
},
{
"id":15,
"dimension":"CONTROL",
"subDimension":"C1",
"question":"组织聚会时，你更可能：",
"optionA":"提前安排流程",
"optionB":"边玩边看",
"scoreA":{"CONTROL":2},
"scoreB":{"CONTROL":-1}
},
{
"id":16,
"dimension":"CONTROL",
"subDimension":"C2",
"question":"合作做事时，你更喜欢：",
"optionA":"提前确认细节",
"optionB":"过程中调整",
"scoreA":{"CONTROL":2},
"scoreB":{"CONTROL":-1}
},
{
"id":17,
"dimension":"CONTROL",
"subDimension":"C3",
"question":"暧昧很久没有进展时，你更可能：",
"optionA":"主动推动",
"optionB":"继续观察",
"scoreA":{"CONTROL":2},
"scoreB":{"SECURITY":1}
},
{
"id":18,
"dimension":"CONTROL",
"subDimension":"C4",
"question":"遇到没有答案的问题时，你更可能：",
"optionA":"反复思考",
"optionB":"接受暂时未知",
"scoreA":{"CONTROL":2},
"scoreB":{"SECURITY":1}
},
{
"id":19,
"dimension":"EMOTION",
"subDimension":"E1",
"question":"看完一部感人的电影后，你更可能：",
"optionA":"情绪停留很久",
"optionB":"很快回到日常",
"scoreA":{"EMOTION":2},
"scoreB":{"EMOTION":-1}
},
{
"id":20,
"dimension":"EMOTION",
"subDimension":"E2",
"question":"被感动时，你更倾向于：",
"optionA":"直接表达出来",
"optionB":"放在心里",
"scoreA":{"EMOTION":1,"COMMUNICATION":1},
"scoreB":{"ATTACHMENT_AVOIDANT":1}
},
{
"id":21,
"dimension":"EMOTION",
"subDimension":"E3",
"question":"发生不愉快后，你通常：",
"optionA":"会反复想很多天",
"optionB":"很快翻篇",
"scoreA":{"EMOTION":2},
"scoreB":{"SECURITY":1}
},
{
"id":22,
"dimension":"EMOTION",
"subDimension":"E4",
"question":"最近心情不好时，你更可能：",
"optionA":"影响很多事情",
"optionB":"照常完成安排",
"scoreA":{"EMOTION":2},
"scoreB":{"CONTROL":1}
},
{
"id":23,
"dimension":"COMMUNICATION",
"subDimension":"M1",
"question":"有不满时，你更可能：",
"optionA":"主动说出来",
"optionB":"先观察情况",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"ATTACHMENT_AVOIDANT":1}
},
{
"id":24,
"dimension":"COMMUNICATION",
"subDimension":"M2",
"question":"发生争执后，你更倾向于：",
"optionA":"尽快沟通",
"optionB":"先冷静几天",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"ATTACHMENT_AVOIDANT":1}
},
{
"id":25,
"dimension":"COMMUNICATION",
"subDimension":"M3",
"question":"希望对方多陪自己时，你会：",
"optionA":"直接表达",
"optionB":"希望对方察觉",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"ATTACHMENT_ANXIOUS":1}
},
{
"id":26,
"dimension":"INDEPENDENCE",
"subDimension":"I1",
"question":"一个人去看电影时，你觉得：",
"optionA":"完全没问题",
"optionB":"还是有人一起更好",
"scoreA":{"INDEPENDENCE":2},
"scoreB":{"DEPENDENCY":1}
},
{
"id":27,
"dimension":"INDEPENDENCE",
"subDimension":"I2",
"question":"周末没有约时，你更可能：",
"optionA":"自己安排生活",
"optionB":"想找人一起",
"scoreA":{"INDEPENDENCE":2},
"scoreB":{"DEPENDENCY":1}
},
{
"id":28,
"dimension":"ATTACHMENT_ANXIOUS",
"subDimension":"A1",
"question":"发出重要消息后迟迟没回复，你更可能：",
"optionA":"一直惦记",
"optionB":"先做自己的事",
"scoreA":{"ATTACHMENT_ANXIOUS":2},
"scoreB":{"SECURITY":2}
},
{
"id":29,
"dimension":"ATTACHMENT_ANXIOUS",
"subDimension":"A5",
"question":"对方一句语气不太一样的话，你更可能：",
"optionA":"反复琢磨",
"optionB":"觉得只是随口一说",
"scoreA":{"ATTACHMENT_ANXIOUS":2},
"scoreB":{"SECURITY":1}
},
{
"id":30,
"dimension":"ATTACHMENT_AVOIDANT",
"subDimension":"V1",
"question":"有人突然对你特别热情时，你更可能：",
"optionA":"感到一点压力",
"optionB":"觉得开心",
"scoreA":{"ATTACHMENT_AVOIDANT":2},
"scoreB":{"DEPENDENCY":1}
},
  {
    "id": 31,
    "dimension": "SECURITY",
    "subDimension": "S4",
    "question": "一次不愉快之后，对方说“别想太多，过去就过去了”，你更可能：",
    "optionA": "还是希望把当时的感受和原因说清楚",
    "optionB": "如果对方态度缓和了，就不再追问",
    "scoreA": { "SECURITY": -1, "COMMUNICATION": 2 },
    "scoreB": { "SECURITY": 1 }
  },
  {
    "id": 32,
    "dimension": "SECURITY",
    "subDimension": "S4",
    "question": "对方突然情绪不好，但不愿解释，你更可能：",
    "optionA": "会一直想着到底发生了什么",
    "optionB": "先给对方空间，等他愿意说",
    "scoreA": { "SECURITY": -2, "ATTACHMENT_ANXIOUS": 1 },
    "scoreB": { "SECURITY": 2, "ATTACHMENT_AVOIDANT": 1 }
  },
  {
    "id": 33,
    "dimension": "SECURITY",
    "subDimension": "S5",
    "question": "刚认识一个让你有好感的人，你更可能：",
    "optionA": "需要观察很久才会真正放心",
    "optionB": "相处舒服就愿意先相信",
    "scoreA": { "SECURITY": -1, "ATTACHMENT_AVOIDANT": 1 },
    "scoreB": { "SECURITY": 2 }
  },
  {
    "id": 34,
    "dimension": "SECURITY",
    "subDimension": "S5",
    "question": "有人很快对你表现出真诚和热情，你更可能：",
    "optionA": "先保持一点距离，看看是否稳定",
    "optionB": "愿意自然回应这份靠近",
    "scoreA": { "SECURITY": -1, "ATTACHMENT_AVOIDANT": 1 },
    "scoreB": { "SECURITY": 2, "DEPENDENCY": 1 }
  },
  {
    "id": 35,
    "dimension": "CONTROL",
    "subDimension": "C5",
    "question": "两个人一起花钱买一件大件物品时，你更倾向于：",
    "optionA": "提前确认预算、用途和分摊方式",
    "optionB": "只要双方都愿意，细节可以慢慢来",
    "scoreA": { "CONTROL": 2 },
    "scoreB": { "CONTROL": -1, "SECURITY": 1 }
  },
  {
    "id": 36,
    "dimension": "CONTROL",
    "subDimension": "C5",
    "question": "朋友临时改变你们原本说好的安排，你更可能：",
    "optionA": "希望重新确认后面的时间和计划",
    "optionB": "觉得临时变化也没什么，跟着调整就好",
    "scoreA": { "CONTROL": 2 },
    "scoreB": { "CONTROL": -1 }
  },
  {
    "id": 37,
    "dimension": "EMOTION",
    "subDimension": "E5",
    "question": "遇到一件很失望的事后，你更可能：",
    "optionA": "需要一段时间才能恢复状态",
    "optionB": "会尽快把注意力转到别的事情上",
    "scoreA": { "EMOTION": 2 },
    "scoreB": { "EMOTION": -1, "INDEPENDENCE": 1 }
  },
  {
    "id": 38,
    "dimension": "EMOTION",
    "subDimension": "E5",
    "question": "和重要的人闹得不开心后，第二天你更可能：",
    "optionA": "情绪还会被影响",
    "optionB": "基本能恢复正常生活",
    "scoreA": { "EMOTION": 2, "ATTACHMENT_ANXIOUS": 1 },
    "scoreB": { "SECURITY": 1 }
  },
  {
    "id": 39,
    "dimension": "COMMUNICATION",
    "subDimension": "M4",
    "question": "别人误会了你的意思，你更可能：",
    "optionA": "找机会解释清楚",
    "optionB": "觉得懂的人自然会懂",
    "scoreA": { "COMMUNICATION": 2 },
    "scoreB": { "COMMUNICATION": -1, "ATTACHMENT_AVOIDANT": 1 }
  },
  {
    "id": 40,
    "dimension": "COMMUNICATION",
    "subDimension": "M4",
    "question": "聊天里一句话被对方理解错了，你更可能：",
    "optionA": "马上补充说明，避免误会扩大",
    "optionB": "如果不是大事，就懒得解释",
    "scoreA": { "COMMUNICATION": 2 },
    "scoreB": { "COMMUNICATION": -1, "INDEPENDENCE": 1 }
  },
  {
    "id": 41,
    "dimension": "COMMUNICATION",
    "subDimension": "M5",
    "question": "对方频繁打乱你的个人安排，你更可能：",
    "optionA": "明确告诉对方自己需要提前安排",
    "optionB": "先配合几次，尽量不让气氛尴尬",
    "scoreA": { "COMMUNICATION": 2, "INDEPENDENCE": 1 },
    "scoreB": { "DEPENDENCY": 1, "COMMUNICATION": -1 }
  },
  {
    "id": 42,
    "dimension": "COMMUNICATION",
    "subDimension": "M5",
    "question": "别人问了一个你不太想回答的私人问题，你更可能：",
    "optionA": "温和但直接地说自己不想聊这个",
    "optionB": "含糊带过去，不正面拒绝",
    "scoreA": { "COMMUNICATION": 2, "INDEPENDENCE": 1 },
    "scoreB": { "COMMUNICATION": -1, "ATTACHMENT_ANXIOUS": 1 }
  },
  {
    "id": 43,
    "dimension": "INDEPENDENCE",
    "subDimension": "I3",
    "question": "恋爱后，你原本固定的兴趣爱好更可能：",
    "optionA": "继续保留，不会因为关系完全改变",
    "optionB": "自然变成两个人一起做的事",
    "scoreA": { "INDEPENDENCE": 2 },
    "scoreB": { "DEPENDENCY": 2 }
  },
  {
    "id": 44,
    "dimension": "INDEPENDENCE",
    "subDimension": "I3",
    "question": "周末你想做自己的事，但对方希望见面，你更可能：",
    "optionA": "说明自己已有安排，另约时间",
    "optionB": "调整自己的安排，优先见面",
    "scoreA": { "INDEPENDENCE": 2, "COMMUNICATION": 1 },
    "scoreB": { "DEPENDENCY": 2 }
  },
  {
    "id": 45,
    "dimension": "INDEPENDENCE",
    "subDimension": "I4",
    "question": "面对一个重要选择时，你更习惯：",
    "optionA": "听完建议后自己做决定",
    "optionB": "希望重要的人一起帮你决定",
    "scoreA": { "INDEPENDENCE": 2 },
    "scoreB": { "DEPENDENCY": 1, "ATTACHMENT_ANXIOUS": 1 }
  },
  {
    "id": 46,
    "dimension": "INDEPENDENCE",
    "subDimension": "I4",
    "question": "身边人都不赞同你的选择时，你更可能：",
    "optionA": "如果自己想清楚了，还是会坚持",
    "optionB": "会重新怀疑自己是不是判断错了",
    "scoreA": { "INDEPENDENCE": 2, "CONTROL": 1 },
    "scoreB": { "ATTACHMENT_ANXIOUS": 1, "SECURITY": -1 }
  },
  {
    "id": 47,
    "dimension": "INDEPENDENCE",
    "subDimension": "I5",
    "question": "心里有很重的事时，你更可能：",
    "optionA": "先自己消化，想清楚再说",
    "optionB": "找信任的人聊出来",
    "scoreA": { "INDEPENDENCE": 2, "ATTACHMENT_AVOIDANT": 1 },
    "scoreB": { "COMMUNICATION": 1, "DEPENDENCY": 1 }
  },
  {
    "id": 48,
    "dimension": "INDEPENDENCE",
    "subDimension": "I5",
    "question": "被一件事打击到时，你更习惯：",
    "optionA": "自己慢慢恢复，不想麻烦别人",
    "optionB": "希望有人陪自己撑过去",
    "scoreA": { "INDEPENDENCE": 2, "ATTACHMENT_AVOIDANT": 1 },
    "scoreB": { "DEPENDENCY": 2 }
  },
  {
    "id": 49,
    "dimension": "ATTACHMENT_ANXIOUS",
    "subDimension": "A2",
    "question": "暧昧了一段时间后，对方迟迟不明确关系，你更可能：",
    "optionA": "想找机会问清楚彼此到底算什么",
    "optionB": "继续相处，等关系自然明朗",
    "scoreA": { "ATTACHMENT_ANXIOUS": 2, "CONTROL": 1 },
    "scoreB": { "SECURITY": 1 }
  },
  {
    "id": 50,
    "dimension": "ATTACHMENT_ANXIOUS",
    "subDimension": "A2",
    "question": "对方对你很好，但没有明确表达喜欢，你更可能：",
    "optionA": "会在意这个身份是否确定",
    "optionB": "更看重实际相处的感觉",
    "scoreA": { "ATTACHMENT_ANXIOUS": 2 },
    "scoreB": { "SECURITY": 1 }
  },
  {
    "id": 51,
    "dimension": "ATTACHMENT_ANXIOUS",
    "subDimension": "A3",
    "question": "关系很顺利的时候，你偶尔会：",
    "optionA": "担心这种好会不会突然消失",
    "optionB": "享受当下，不太提前担心",
    "scoreA": { "ATTACHMENT_ANXIOUS": 2, "SECURITY": -1 },
    "scoreB": { "SECURITY": 2 }
  },
  {
    "id": 52,
    "dimension": "ATTACHMENT_ANXIOUS",
    "subDimension": "A3",
    "question": "对方最近对你很好，你更可能：",
    "optionA": "开心之余也会怕以后落差太大",
    "optionB": "安心接受这份好",
    "scoreA": { "ATTACHMENT_ANXIOUS": 2 },
    "scoreB": { "SECURITY": 2 }
  },
  {
    "id": 53,
    "dimension": "ATTACHMENT_ANXIOUS",
    "subDimension": "A4",
    "question": "看到朋友的关系进展很顺利，你更可能：",
    "optionA": "忍不住对比自己的关系",
    "optionB": "觉得每个人节奏不同",
    "scoreA": { "ATTACHMENT_ANXIOUS": 1, "SECURITY": -1 },
    "scoreB": { "SECURITY": 2 }
  },
  {
    "id": 54,
    "dimension": "ATTACHMENT_ANXIOUS",
    "subDimension": "A4",
    "question": "看到别人被坚定公开和偏爱时，你更可能：",
    "optionA": "会想到自己有没有被这样对待",
    "optionB": "替别人开心，但不太联想到自己",
    "scoreA": { "ATTACHMENT_ANXIOUS": 2 },
    "scoreB": { "SECURITY": 1 }
  },
  {
    "id": 55,
    "dimension": "ATTACHMENT_AVOIDANT",
    "subDimension": "V2",
    "question": "发现自己越来越依赖某个人时，你更可能：",
    "optionA": "下意识想把注意力收回一点",
    "optionB": "觉得这是关系变亲近的自然过程",
    "scoreA": { "ATTACHMENT_AVOIDANT": 2, "INDEPENDENCE": 1 },
    "scoreB": { "DEPENDENCY": 1 }
  },
  {
    "id": 56,
    "dimension": "ATTACHMENT_AVOIDANT",
    "subDimension": "V2",
    "question": "当你开始习惯有人陪伴后，你更可能：",
    "optionA": "有点担心自己变得太依赖",
    "optionB": "觉得被陪伴是一件舒服的事",
    "scoreA": { "ATTACHMENT_AVOIDANT": 2 },
    "scoreB": { "DEPENDENCY": 1, "SECURITY": 1 }
  },
  {
    "id": 57,
    "dimension": "ATTACHMENT_AVOIDANT",
    "subDimension": "V3",
    "question": "特别脆弱的时候，你更可能：",
    "optionA": "不想让别人看到自己这一面",
    "optionB": "愿意让信任的人知道",
    "scoreA": { "ATTACHMENT_AVOIDANT": 2, "INDEPENDENCE": 1 },
    "scoreB": { "COMMUNICATION": 1, "SECURITY": 1 }
  },
  {
    "id": 58,
    "dimension": "ATTACHMENT_AVOIDANT",
    "subDimension": "V3",
    "question": "遇到撑不住的时刻，你更习惯：",
    "optionA": "先躲起来恢复",
    "optionB": "让亲近的人陪自己一下",
    "scoreA": { "ATTACHMENT_AVOIDANT": 2 },
    "scoreB": { "DEPENDENCY": 1, "COMMUNICATION": 1 }
  },
  {
    "id": 59,
    "dimension": "ATTACHMENT_AVOIDANT",
    "subDimension": "V4",
    "question": "关系刚开始谈到长期规划时，你更可能：",
    "optionA": "觉得有点压力，想慢一点",
    "optionB": "愿意认真讨论未来",
    "scoreA": { "ATTACHMENT_AVOIDANT": 2 },
    "scoreB": { "SECURITY": 1, "COMMUNICATION": 1 }
  },
  {
    "id": 60,
    "dimension": "ATTACHMENT_AVOIDANT",
    "subDimension": "V5",
    "question": "发生激烈争执后，你更可能：",
    "optionA": "先抽离一段时间，不想继续拉扯",
    "optionB": "想尽快把关系修复回来",
    "scoreA": { "ATTACHMENT_AVOIDANT": 2 },
    "scoreB": { "COMMUNICATION": 2, "DEPENDENCY": 1 }
  },
{
"id":61,
"dimension":"SECURITY",
"subDimension":"S1",
"question":"某天对方突然没有像往常一样分享日常，你更可能：",
"optionA":"会留意这种变化",
"optionB":"觉得每个人都有想安静的时候",
"scoreA":{"SECURITY":-2,"ATTACHMENT_ANXIOUS":1},
"scoreB":{"SECURITY":2}
},
{
"id":62,
"dimension":"SECURITY",
"subDimension":"S2",
"question":"别人连续两次迟到，你更可能：",
"optionA":"开始重新评估对方是否靠谱",
"optionB":"先看是不是特殊情况",
"scoreA":{"SECURITY":-1,"CONTROL":1},
"scoreB":{"SECURITY":2}
},
{
"id":63,
"dimension":"SECURITY",
"subDimension":"S3",
"question":"关系发展不错时，你更希望：",
"optionA":"知道未来大概会走向哪里",
"optionB":"享受过程比规划更重要",
"scoreA":{"SECURITY":1,"CONTROL":1},
"scoreB":{"INDEPENDENCE":1}
},
{
"id":64,
"dimension":"SECURITY",
"subDimension":"S5",
"question":"有人主动向你示好时，你更可能：",
"optionA":"先保持观察",
"optionB":"愿意自然接触看看",
"scoreA":{"ATTACHMENT_AVOIDANT":1},
"scoreB":{"SECURITY":2}
},
{
"id":65,
"dimension":"DEPENDENCY",
"subDimension":"D3",
"question":"开心的时候，你最想做的事情是：",
"optionA":"马上分享给重要的人",
"optionB":"自己享受这种心情",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":1}
},
{
"id":66,
"dimension":"DEPENDENCY",
"subDimension":"D4",
"question":"刷到有趣内容时，你更可能：",
"optionA":"顺手转发给固定的人",
"optionB":"看完就划走",
"scoreA":{"DEPENDENCY":1,"COMMUNICATION":1},
"scoreB":{"INDEPENDENCE":1}
},
{
"id":67,
"dimension":"DEPENDENCY",
"subDimension":"D5",
"question":"重要的人出远门后，你更可能：",
"optionA":"会明显想念",
"optionB":"生活节奏基本不变",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":68,
"dimension":"DEPENDENCY",
"subDimension":"D2",
"question":"考虑搬家时，你更在意：",
"optionA":"是否方便彼此见面",
"optionB":"是否符合自己的生活需求",
"scoreA":{"DEPENDENCY":2},
"scoreB":{"INDEPENDENCE":2}
},
{
"id":69,
"dimension":"CONTROL",
"subDimension":"C1",
"question":"准备一次聚餐时，你更可能：",
"optionA":"提前把时间地点都定好",
"optionB":"到时候再协调",
"scoreA":{"CONTROL":2},
"scoreB":{"CONTROL":-1}
},
{
"id":70,
"dimension":"CONTROL",
"subDimension":"C2",
"question":"面对一个重要安排，你更喜欢：",
"optionA":"提前确认",
"optionB":"临近再说",
"scoreA":{"CONTROL":2},
"scoreB":{"CONTROL":-1}
},
{
"id":71,
"dimension":"CONTROL",
"subDimension":"C4",
"question":"等待一个重要结果时，你更可能：",
"optionA":"不断思考各种可能",
"optionB":"结果出来再说",
"scoreA":{"CONTROL":2},
"scoreB":{"SECURITY":1}
},
{
"id":72,
"dimension":"CONTROL",
"subDimension":"C5",
"question":"共同做决定时，你更倾向于：",
"optionA":"把细节先理顺",
"optionB":"大方向一致就行",
"scoreA":{"CONTROL":2},
"scoreB":{"EMOTION":1}
},
{
"id":73,
"dimension":"EMOTION",
"subDimension":"E1",
"question":"朋友一句无心的话让你不舒服时，你更可能：",
"optionA":"会一直记得",
"optionB":"很快过去",
"scoreA":{"EMOTION":2},
"scoreB":{"SECURITY":1}
},
{
"id":74,
"dimension":"EMOTION",
"subDimension":"E2",
"question":"收到惊喜时，你更可能：",
"optionA":"直接表现出来",
"optionB":"默默开心",
"scoreA":{"EMOTION":1,"COMMUNICATION":1},
"scoreB":{"ATTACHMENT_AVOIDANT":1}
},
{
"id":75,
"dimension":"EMOTION",
"subDimension":"E3",
"question":"被误解以后，你更可能：",
"optionA":"反复回想这件事",
"optionB":"解释完就翻篇",
"scoreA":{"EMOTION":2},
"scoreB":{"SECURITY":1}
},
{
"id":76,
"dimension":"EMOTION",
"subDimension":"E5",
"question":"计划落空时，你更可能：",
"optionA":"需要时间恢复心情",
"optionB":"马上找新的安排",
"scoreA":{"EMOTION":2},
"scoreB":{"CONTROL":1}
},
{
"id":77,
"dimension":"COMMUNICATION",
"subDimension":"M1",
"question":"别人做了让你不舒服的事，你更可能：",
"optionA":"找机会说出来",
"optionB":"自己消化",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"ATTACHMENT_AVOIDANT":1}
},
{
"id":78,
"dimension":"COMMUNICATION",
"subDimension":"M2",
"question":"关系出现问题时，你更倾向于：",
"optionA":"面对问题",
"optionB":"等情绪过去再说",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"ATTACHMENT_AVOIDANT":1}
},
{
"id":79,
"dimension":"COMMUNICATION",
"subDimension":"M4",
"question":"别人对你有误会时，你更可能：",
"optionA":"主动解释",
"optionB":"懒得解释",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"INDEPENDENCE":1}
},
{
"id":80,
"dimension":"COMMUNICATION",
"subDimension":"M5",
"question":"有人越界时，你更可能：",
"optionA":"明确表达不舒服",
"optionB":"先忍一下",
"scoreA":{"COMMUNICATION":2},
"scoreB":{"DEPENDENCY":1}
},
{
"id":81,
"dimension":"INDEPENDENCE",
"subDimension":"I1",
"question":"一个人吃饭时，你觉得：",
"optionA":"很自在",
"optionB":"还是有人一起更好",
"scoreA":{"INDEPENDENCE":2},
"scoreB":{"DEPENDENCY":1}
},
{
"id":82,
"dimension":"INDEPENDENCE",
"subDimension":"I3",
"question":"进入关系后，你更可能：",
"optionA":"继续保持个人爱好",
"optionB":"更多围绕两个人安排",
"scoreA":{"INDEPENDENCE":2},
"scoreB":{"DEPENDENCY":2}
},
{
"id":83,
"dimension":"INDEPENDENCE",
"subDimension":"I4",
"question":"做选择时，你更依赖：",
"optionA":"自己的判断",
"optionB":"重要他人的意见",
"scoreA":{"INDEPENDENCE":2},
"scoreB":{"DEPENDENCY":1}
},
{
"id":84,
"dimension":"INDEPENDENCE",
"subDimension":"I5",
"question":"难过时，你更可能：",
"optionA":"自己整理",
"optionB":"找人倾诉",
"scoreA":{"INDEPENDENCE":2,"ATTACHMENT_AVOIDANT":1},
"scoreB":{"COMMUNICATION":1}
},
{
"id":85,
"dimension":"ATTACHMENT_ANXIOUS",
"subDimension":"A1",
"question":"发出的消息迟迟未读，你更可能：",
"optionA":"忍不住点进去看很多次",
"optionB":"等有空再看",
"scoreA":{"ATTACHMENT_ANXIOUS":2},
"scoreB":{"SECURITY":2}
},
{
"id":86,
"dimension":"ATTACHMENT_ANXIOUS",
"subDimension":"A3",
"question":"关系稳定时，你偶尔会：",
"optionA":"担心未来变化",
"optionB":"专注当下",
"scoreA":{"ATTACHMENT_ANXIOUS":2},
"scoreB":{"SECURITY":2}
},
{
"id":87,
"dimension":"ATTACHMENT_ANXIOUS",
"subDimension":"A4",
"question":"看到别人被偏爱时，你更可能：",
"optionA":"联想到自己",
"optionB":"只是看看",
"scoreA":{"ATTACHMENT_ANXIOUS":2},
"scoreB":{"SECURITY":1}
},
{
"id":88,
"dimension":"ATTACHMENT_AVOIDANT",
"subDimension":"V2",
"question":"越来越习惯一个人后，你更可能：",
"optionA":"觉得这样挺好",
"optionB":"希望有人参与生活",
"scoreA":{"ATTACHMENT_AVOIDANT":2},
"scoreB":{"DEPENDENCY":1}
},
{
"id":89,
"dimension":"ATTACHMENT_AVOIDANT",
"subDimension":"V4",
"question":"刚开始聊到长期未来时，你更可能：",
"optionA":"觉得有压力",
"optionB":"愿意讨论",
"scoreA":{"ATTACHMENT_AVOIDANT":2},
"scoreB":{"SECURITY":1}
},
{
"id":90,
"dimension":"ATTACHMENT_AVOIDANT",
"subDimension":"V5",
"question":"争执升级时，你更可能：",
"optionA":"暂时离开现场",
"optionB":"继续沟通到解决",
"scoreA":{"ATTACHMENT_AVOIDANT":2},
"scoreB":{"COMMUNICATION":2}
}
];
