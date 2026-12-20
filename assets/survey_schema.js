/**
 * Canonical 18-item Survey Schema for:
 * 《AI赋能新闻内容生产的机遇与挑战研究——以澎湃新闻为例》
 * Playful, authentic DeepSeek 小鲸鱼 / 大肥鱼 netizen tone in live UI;
 * exact 1:1 semantic & code mapping to formal academic appendix (Q1–Q18).
 */
window.SURVEY_SCHEMA = {
  surveyId: 'pengpai_ai_news_survey_v1',
  title: 'AI新闻鉴别小测',
  subtitle: '澎湃新闻等主流媒体AI内容受众态度调查',
  pokeLines: [
    { pose: 'react', speech: '？才不是大肥鱼，是小鲸鱼！再乱叫记仇了。' },
    { pose: 'point', speech: '别戳了，再戳 V 我 50 解锁下一句。' },
    { pose: 'react', speech: '我没有偷吃 token，那是系统自动加载的。' },
    { pose: 'idle', speech: '事已至此，先填完这题再说。我饿了。' }
  ],
  sections: [
    { id: 'S1', name: '先认个脸熟', academic: '一、受访者基本画像与日常媒介习惯' },
    { id: 'S2', name: '刷新闻现场', academic: '二、对主流媒体与澎湃新闻AI内容的接触认知' },
    { id: 'S3', name: '三道场景实测', academic: '三、典型新闻场景下的接受度与信任反差测试' },
    { id: 'S4', name: '算笔明白账', academic: '四、机遇认可、风险关切与题材边界判断' },
    { id: 'S5', name: '最后拍一板', academic: '五、差异化改进期待与真实体验补充' }
  ],
  questions: [
    {
      id: 'Q1',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '先对个暗号，你大概在哪个年龄段？',
      academicStem: '您的年龄段是？',
      feiyuPose: 'idle',
      think: '先分个年龄档，后面算不同代际的看法差异才不抓瞎。',
      speech: '随便点个区间就行，不查户口。',
      options: [
        { code: '1', label: '18岁以下' },
        { code: '2', label: '18至25岁' },
        { code: '3', label: '26至35岁' },
        { code: '4', label: '36至50岁' },
        { code: '5', label: '50岁以上' }
      ]
    },
    {
      id: 'Q2',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '现在平时主要在忙哪一摊？',
      academicStem: '您目前的主要职业或身份属于？',
      feiyuPose: 'idle',
      think: '上课摸鱼刷新闻和上班摸鱼刷新闻，心态差得可远了。',
      speech: '挑个最接近你日常状态的点。',
      options: [
        { code: '1', label: '高校在读学生' },
        { code: '2', label: '企事业单位或职场上班族' },
        { code: '3', label: '自由职业、个体经营或创作者' },
        { code: '4', label: '退休或其他' }
      ]
    },
    {
      id: 'Q3',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '平时看时政或社会新闻勤快吗？',
      academicStem: '您平时浏览时政与社会新闻的频率大约是？',
      feiyuPose: 'point',
      think: '天天蹲新闻的人和偶尔路过热搜的人，对AI写稿的耐受度肯定不一样。',
      speech: '天天刷或者吃瓜路过才看都行，按实话点。',
      options: [
        { code: '1', label: '几乎每天都会刷' },
        { code: '2', label: '每周看三四次' },
        { code: '3', label: '偶尔刷到热搜才点开' },
        { code: '4', label: '平时基本不主动看新闻' }
      ]
    },
    {
      id: 'Q4',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '你自己平时用大模型或 AI 工具多吗？',
      academicStem: '您日常使用大语言模型或人工智能工具的频率是？',
      feiyuPose: 'react',
      think: '要是选了几乎每天都在用，四舍五入也在给我喂白米饭了。',
      speech: '聊天、查资料、画图、赶作业全算，别只算我一个。',
      options: [
        { code: '1', label: '几乎每天都在用' },
        { code: '2', label: '每周会用几次' },
        { code: '3', label: '偶尔尝鲜试过几次' },
        { code: '4', label: '基本没用过' }
      ]
    },
    {
      id: 'Q5',
      section: 'S2',
      type: 'multi',
      maxSelect: 5,
      required: true,
      stem: '平时一般在哪儿刷到澎湃新闻这类主流媒体的报道？',
      academicStem: '您平时主要通过哪些渠道接触澎湃新闻等主流媒体报道？（可多选）',
      hint: '可多选',
      feiyuPose: 'point',
      think: '好多人压根没装客户端，全是在B站切片和公众号转发里刷到的。',
      speech: '在B站、微博或群转发里刷到的也算，常用的都勾上。',
      options: [
        { code: '1', label: '澎湃新闻等主流媒体官方客户端或网站' },
        { code: '2', label: '微信公众号、微博或小红书转发' },
        { code: '3', label: 'B站、抖音、视频号等视频平台' },
        { code: '4', label: '手机自带浏览器、头条或热搜信息流' },
        { code: '5', label: '平时很少刷到主流媒体报道', exclusive: true }
      ]
    },
    {
      id: 'Q6',
      section: 'S2',
      type: 'multi',
      maxSelect: 5,
      required: true,
      stem: '刷新闻的时候，撞见过下面哪几种 AI 参与做的活儿？',
      academicStem: '您在浏览新闻时，接触过以下哪些由AI参与制作的内容形态？（可多选）',
      hint: '可多选',
      feiyuPose: 'idle',
      think: '早晚报、长图海报、数字人主播，看看大家平时撞见过几样。',
      speech: '印象里见过就勾，分不清就直接点最后一项。',
      options: [
        { code: '1', label: 'AI语音念的早晚报（比如澎湃「早餐湃」「晚安湃」）' },
        { code: '2', label: 'AI画的配图、封面或科普长图海报' },
        { code: '3', label: '虚拟数字人主播口播的新闻短视频' },
        { code: '4', label: 'AI自动汇总的热点快讯或要点摘要' },
        { code: '5', label: '没注意过，或者根本分不清是不是AI做的', exclusive: true }
      ]
    },
    {
      id: 'Q7',
      section: 'S2',
      type: 'single',
      required: true,
      stem: '新闻页面标着「本文由AI辅助生成」那种提示，你平时能注意到吗？',
      academicStem: '当新闻页面出现AI辅助生成标识时，您的日常察觉情况是？',
      feiyuPose: 'point',
      think: '？有些页面把提示缩成蚂蚁字塞到折叠栏里，换我我也懒得翻。',
      speech: '藏在角落看不见太正常了，按真实直觉点。',
      options: [
        { code: '1', label: '经常第一眼就能看见' },
        { code: '2', label: '偶尔滑到文末或图注才瞄到' },
        { code: '3', label: '几乎没留意，除非标得特别大' },
        { code: '4', label: '印象里压根没注意过' }
      ]
    },
    {
      id: 'Q8',
      section: 'S3',
      type: 'likert',
      required: true,
      stem: '大清早推一条30秒AI语音早报，标题底下明明白白写着「AI辅助播报 · 人工审核」，你能接受吗？',
      academicStem: '【场景一】主流新闻客户端清晨推送30秒AI语音早报（如澎湃「早餐湃」），并在标题下方醒目标明「AI辅助播报 · 人工审核」。您对这类早报的接受程度是？',
      sceneTag: '场景实测 1 / 3 · 明牌提速',
      sceneCard: {
        source: '澎湃早报示意 · 清晨 07:30',
        badge: 'AI辅助播报 · 人工审核',
        badgeStyle: 'visible',
        headline: '30秒听完今日晨间六条民生与财经要点'
      },
      feiyuPose: 'idle',
      think: '先测明牌打法：早上赶课或端饭盆时，清清楚楚亮底牌的早报大家买不买账？',
      speech: '1分最排斥，5分最接受，按第一反应直接点。',
      scaleLeft: '非常排斥',
      scaleRight: '非常接受',
      options: [
        { code: '1', label: '1 非常排斥' },
        { code: '2', label: '2 比较排斥' },
        { code: '3', label: '3 一般中立' },
        { code: '4', label: '4 比较接受' },
        { code: '5', label: '5 非常接受' }
      ]
    },
    {
      id: 'Q9',
      section: 'S3',
      type: 'single',
      required: true,
      stem: '如果一条热点报道其实用了AI配图或改写，但把「AI生成」小字藏在正文最底端，你看完才发现——心态咋样？',
      academicStem: '【场景二】若某社会热点报道实际使用AI配图或AI改写，却仅将提示小字藏于文末不起眼处，您事后得知时对该报道的信任感会如何变化？',
      sceneTag: '场景实测 2 / 3 · 藏字反差',
      sceneCard: {
        source: '社会热点图文示意',
        badge: '正文末折叠小字：部分素材由AI辅助生成',
        badgeStyle: 'hidden',
        headline: '标题与首图都没提示，读完才在角落瞄见一行小字'
      },
      feiyuPose: 'react',
      think: '卧槽，用户彻底怒了。前面明牌后面藏字，这题落差肯定有乐子。',
      speech: '刚认真看完转给群友，回头在角落看见小字，第一反应是？',
      options: [
        { code: '1', label: '信任直接掉底，有种被隐瞒糊弄的感觉' },
        { code: '2', label: '信任降了一截，觉得标注太不规范' },
        { code: '3', label: '基本没差，核心事实没错就行' },
        { code: '4', label: '完全无所谓，现在满大街都这样' }
      ]
    },
    {
      id: 'Q10',
      section: 'S3',
      type: 'single',
      required: true,
      stem: '突发灾害或者深度调查这类严肃新闻，让口型表情有点僵的虚拟主播来念，你怎么看？',
      academicStem: '【场景三】面对主流媒体使用虚拟数字人主播播报突发灾害或深度调查类严肃新闻，且口型或神态略有生硬时，您的第一反应最接近？',
      sceneTag: '场景实测 3 / 3 · 严肃播报',
      sceneCard: {
        source: '视频播报示意 · 严肃题材',
        badge: '数字人虚拟主播播报中',
        badgeStyle: 'neutral',
        headline: '严肃调查报道画面中，虚拟主播口型与神态略有僵硬'
      },
      feiyuPose: 'react',
      think: '早晚报上虚拟人还行，严肃报道口型对不上确实难绷。',
      speech: '有话直说，不用替虚拟同行留面子。',
      options: [
        { code: '1', label: '当场出戏，严肃题材根本不该上虚拟主播' },
        { code: '2', label: '有点违和，还是更想听真人记者出镜或配音' },
        { code: '3', label: '只要信息讲明白，谁念都无所谓' },
        { code: '4', label: '还挺有科技感，愿意多看两眼' }
      ]
    },
    {
      id: 'Q11',
      section: 'S4',
      type: 'likert',
      required: true,
      stem: '你认不认可：AI 进编辑部之后，突发快讯和早晚报更新确实快了不少？',
      academicStem: '我认为AI介入新闻内容生产，在提升突发快讯与早晚报更新效率方面作用明显。',
      feiyuPose: 'point',
      think: '接下来四题是打分题，很快点完，忍一下。',
      speech: '1到5分，同意程度随手点。',
      scaleLeft: '非常不同意',
      scaleRight: '非常同意',
      options: [
        { code: '1', label: '1 非常不同意' },
        { code: '2', label: '2 比较不同意' },
        { code: '3', label: '3 一般' },
        { code: '4', label: '4 比较同意' },
        { code: '5', label: '5 非常同意' }
      ]
    },
    {
      id: 'Q12',
      section: 'S4',
      type: 'likert',
      required: true,
      stem: '你觉得 AI 辅助做的配图、数据长图或要点摘要，能不能帮你更快读懂复杂新闻？',
      academicStem: '我认为AI辅助生成的配图、数据长图或信息摘要，有助于降低复杂新闻的阅读门槛。',
      feiyuPose: 'idle',
      think: '一万字公告压成三张重点图，说实话摸鱼看挺爽的。',
      speech: 'This is 很合理，省时间还是觉得多余，直接打分。',
      scaleLeft: '非常不同意',
      scaleRight: '非常同意',
      options: [
        { code: '1', label: '1 非常不同意' },
        { code: '2', label: '2 比较不同意' },
        { code: '3', label: '3 一般' },
        { code: '4', label: '4 比较同意' },
        { code: '5', label: '5 非常同意' }
      ]
    },
    {
      id: 'Q13',
      section: 'S4',
      type: 'likert',
      required: true,
      stem: '只要主流媒体把 AI 参与环节标得明明白白，而且有真人编辑把关核实，你愿意信任这类报道吗？',
      academicStem: '只要主流媒体清晰标明AI参与环节并落实真人编辑核实把关，我愿意信任这类AI辅助新闻。',
      feiyuPose: 'point',
      think: '最核心的一题：大家到底烦 AI 本身，还是烦不透明加没人审核？',
      speech: '前提是「标得清 + 真人审」，给你的信任度打个分。',
      scaleLeft: '非常不同意',
      scaleRight: '非常同意',
      options: [
        { code: '1', label: '1 非常不同意' },
        { code: '2', label: '2 比较不同意' },
        { code: '3', label: '3 一般' },
        { code: '4', label: '4 比较同意' },
        { code: '5', label: '5 非常同意' }
      ]
    },
    {
      id: 'Q14',
      section: 'S4',
      type: 'likert',
      isAttentionCheck: true,
      expectedCode: '4',
      required: true,
      stem: '防脚本抽查：确认没闭眼狂点，这一题请直接选择「4 比较同意」。',
      academicStem: '【质量检验题】为确认问卷显示正常且认真作答，本题请直接选择「4 比较同意」。',
      feiyuPose: 'react',
      think: '塞道防瞎点抽查题，闭眼连点的直接刷掉，不然数据烂了白忙活。',
      speech: '别划太快，这题老实点 4，点错了白填。',
      scaleLeft: '非常不同意',
      scaleRight: '非常同意',
      options: [
        { code: '1', label: '1 非常不同意' },
        { code: '2', label: '2 比较不同意' },
        { code: '3', label: '3 一般' },
        { code: '4', label: '4 比较同意' },
        { code: '5', label: '5 非常同意' }
      ]
    },
    {
      id: 'Q15',
      section: 'S4',
      type: 'multi',
      maxSelect: 3,
      required: true,
      stem: 'AI 参与写新闻做配图，最让你膈应或担心的三件事是？',
      academicStem: '在AI参与新闻内容生产的过程中，您最担忧的问题是？（最多选3项）',
      hint: '最多选 3 项',
      feiyuPose: 'react',
      think: '别全勾，最多挑三个最戳雷点的，这样排序才看得清轻重。',
      speech: '最多勾 3 个你最烦的毛病，选完点下一题。',
      options: [
        { code: '1', label: '事实核查不严，瞎编细节或者跟着传假消息' },
        { code: '2', label: '页面不标AI来源，读者分不清是人写还是AI写' },
        { code: '3', label: '满篇套话、同质化严重，没了记者现场温度' },
        { code: '4', label: '虚拟主播僵硬或者AI配图失真，看着别扭误导人' },
        { code: '5', label: '算法净迎合情绪，加剧标题党和信息茧房' },
        { code: '6', label: '版权归属一笔糊涂账，白嫖原作者调查和图源' }
      ]
    },
    {
      id: 'Q16',
      section: 'S4',
      type: 'multi',
      maxSelect: 5,
      required: true,
      stem: '下面哪些新闻题材，你觉得最该留给真人记者写、别让 AI 直接糊弄？',
      academicStem: '您认为以下哪些新闻题材最应当坚持真人采编主导、谨慎限制AI直接生成？（可多选）',
      hint: '可多选',
      feiyuPose: 'point',
      think: '把题材边界划清，总比泛泛喊口号有用多了。',
      speech: '哪些题材你最不放心交给 AI 直写？全勾出来。',
      options: [
        { code: '1', label: '突发灾害与重大公共事件调查报道' },
        { code: '2', label: '深度人物特写与社会民生实地追踪' },
        { code: '3', label: '时政要闻与权威公共政策解读' },
        { code: '4', label: '娱乐资讯、榜单汇总与生活消费快讯' },
        { code: '5', label: '体育比分、天气预警与早晚报摘要' }
      ]
    },
    {
      id: 'Q17',
      section: 'S5',
      type: 'multi',
      maxSelect: 2,
      required: true,
      stem: '想让你更放心看主流媒体的 AI 辅助新闻，最该先改哪两件事？',
      academicStem: '若要提升您对主流媒体AI辅助新闻的信任度，您认为最迫切需要落实的改进措施是？（最多选2项）',
      hint: '最多选 2 项',
      feiyuPose: 'point',
      think: '倒数第二题，这两票直接决定哪两条改法排第一。',
      speech: '把最值钱的两票投给真能管用的改法。',
      options: [
        { code: '1', label: '在标题和首图显眼处固定标清AI参与情况' },
        { code: '2', label: '写清楚「AI干了哪步」和「哪个真人编辑审过」' },
        { code: '3', label: '划死题材红线：AI只做快讯早报，严肃调查真人写' },
        { code: '4', label: '页面放一键纠错入口，并且公开核查更正记录' },
        { code: '5', label: '少上生硬虚拟主播，改用清晰字幕或自然人声' }
      ]
    },
    {
      id: 'Q18',
      section: 'S5',
      type: 'text',
      required: false,
      maxLength: 200,
      stem: '最后一题选填：刷到AI新闻时，有没有哪次让你觉得「真省事」或者「当场下头」？',
      academicStem: '（选填）关于主流媒体或平台的AI新闻报道，您是否有印象深刻的正面或负面体验？欢迎简述。',
      placeholder: '想吐槽或夸一句都行，懒得打字直接点提交领段位签',
      feiyuPose: 'idle',
      think: '终于最后一题，收完这波两盆大白米饭彻底稳了。',
      speech: '不想打字直接交，领你的段位签。我去吃饭了，测完叫我就行。'
    }
  ],
  archetypes: {
    hawk: {
      id: 'hawk',
      stamp: 'NO.01 · 严审级',
      name: '冷面核查官',
      tagline: '藏在角落的AI小字都逃不过你的眼睛',
      accent: '#C93B2B',
      think: '行，这眼神我认。以后写稿可不敢偷懒漏标来源，用户真不好糊弄。',
      comment: '你对新闻真实性与透明标注非常敏锐，能一眼识破藏字敷衍和严肃题材里的违和感。媒体想赢得你的信任，必须明牌标注加真人把关。'
    },
    pragmatist: {
      id: 'pragmatist',
      stamp: 'NO.02 · 平衡级',
      name: '理性实用派',
      tagline: '效率照单全收，底线绝不含糊',
      accent: '#1E56A0',
      think: 'This is 很合理。早报提速欢迎，严肃新闻照样得真人扛旗，讲道理的读者。',
      comment: '你并不盲目排斥新技术，认可AI在早晚报与摘要上的提效价值，同时心里画着清楚的红线——标明来源、核实事实，才能放心看。'
    },
    pioneer: {
      id: 'pioneer',
      stamp: 'NO.03 · 先锋级',
      name: '像素尝鲜家',
      tagline: '对AI新闻新形态敞开怀抱，看重信息直达',
      accent: '#0E7C7B',
      think: '居然对我同行这么宽容。行吧，不过该核对的事实还是不能省。',
      comment: '你对AI语音早报、信息长图和虚拟主播都有较高的接受度，更看重信息获取效率和新鲜体验，是智媒创新最先拥抱的一批读者。'
    },
    surfer: {
      id: 'surfer',
      stamp: 'NO.04 · 随性级',
      name: '随缘冲浪鱼',
      tagline: '日常刷屏图个轻快，真遇大事还信真人',
      accent: '#5B4BC4',
      think: '跟你一样平时随缘冲浪，不过真出大事还得看靠谱记者实地跑。',
      comment: '平时刷信息流不会逐字盯AI标签，更在意内容好不好懂、有没有意思；不过一旦涉及重大公共事件，你本能上还是更信任扎实的真人采访。'
    }
  },
  computeArchetype(answers) {
    const q7 = Number(answers.Q7 || 3);
    const q8 = Number(answers.Q8 || 3);
    const q9 = Number(answers.Q9 || 3);
    const q10 = Number(answers.Q10 || 3);
    const q13 = Number(answers.Q13 || 3);

    const strictScore = (q9 === 1 ? 3 : q9 === 2 ? 1.5 : 0) + (q10 === 1 ? 2.5 : q10 === 2 ? 1 : 0) + (q7 === 1 ? 1.5 : 0);
    const openScore = (q8 >= 4 ? 2.5 : 0) + (q10 >= 3 ? 2.5 : 0) + (q13 >= 4 ? 1.5 : 0) + (q9 >= 3 ? 1.5 : 0);

    if (strictScore >= 5 && q8 <= 3) return this.archetypes.hawk;
    if (openScore >= 5.5 && q9 >= 3) return this.archetypes.pioneer;
    if (q7 >= 3 && q9 >= 2 && q8 <= 3) return this.archetypes.surfer;
    return this.archetypes.pragmatist;
  }
};
