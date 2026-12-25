/**
 * Canonical 28-item V2 Quota & Reliability/Validity Survey Schema for:
 * 《AI赋能新闻内容生产的机遇与挑战研究——以澎湃新闻为例》
 * Playful Xiaojingyu (小鲸鱼) interactive tone in live UI;
 * exact 1:1 semantic & variable mapping to formal academic appendix (Q1–Q28).
 */
window.SURVEY_SCHEMA = {
  surveyId: 'pengpai_ai_news_survey_v2',
  title: 'AI新闻鉴别小测 V2',
  subtitle: '澎湃新闻等主流媒体AI内容受众态度调查（分层配额版）',
  pokeLines: [
    { pose: 'react', speech: '？才不是大肥鱼，是小鲸鱼！再乱叫记仇了。' },
    { pose: 'point', speech: '别戳了，再戳 V 我 50 解锁下一句。' },
    { pose: 'react', speech: '我没有偷吃 token，那是系统自动加载的。' },
    { pose: 'idle', speech: '事已至此，先填完这题再说。我饿了。' }
  ],
  sections: [
    { id: 'S1', name: '先认个脸熟', academic: '一、受访者前置甄别与基本画像' },
    { id: 'S2', name: '澎湃与刷屏现场', academic: '二、对澎湃新闻及主流媒体AI内容的接触认知' },
    { id: 'S3', name: '三道场景实测', academic: '三、典型新闻场景下的接受度与信任反差测试' },
    { id: 'S4', name: '三轮快速打分', academic: '四、机遇感知、把关信任与风险警惕量表' },
    { id: 'S5', name: '划红线拍一板', academic: '五、核心担忧、题材底线与改进期待' }
  ],
  questions: [
    {
      id: 'Q1',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '先对个暗号：最近三个月，你平时看时政、社会或财经新闻勤快吗？',
      academicStem: '近三个月，您平时是否浏览时政、社会或财经类新闻（含新闻客户端、官方公众号、官媒短视频或早晚报）？',
      feiyuPose: 'point',
      think: '先甄别一下是不是平时真看新闻的读者，完全不看的直接领路过签，这样数据才扎实。',
      speech: '客户端、公众号、官媒短视频或早晚报全算，按实话点。',
      options: [
        { code: '1', label: '几乎每天都会浏览' },
        { code: '2', label: '每周浏览三四次' },
        { code: '3', label: '偶尔刷到热点会点开看' },
        { code: '4', label: '几乎完全不看这类新闻', screenOut: 'no_news' }
      ]
    },
    {
      id: 'Q2',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '下一个基本暗号：你大概在哪个年龄段？',
      academicStem: '您的年龄段是？',
      feiyuPose: 'idle',
      think: '要看不同年龄层对AI新闻态度差多少，青年、职场主力和长辈各收一档配额才公平。',
      speech: '随便点个区间就行，不查户口，仅用于分年龄层统计。',
      options: [
        { code: '1', label: '18岁以下', screenOut: 'under_18' },
        { code: '2', label: '18至25岁' },
        { code: '3', label: '26至35岁' },
        { code: '4', label: '36至45岁' },
        { code: '5', label: '46至55岁' },
        { code: '6', label: '56岁及以上' }
      ]
    },
    {
      id: 'Q3',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '现在平时主要在忙哪一摊？',
      academicStem: '您目前的身份或职业属于？',
      feiyuPose: 'idle',
      think: '上课摸鱼刷新闻和上班摸鱼刷新闻，心态差得可远了。',
      speech: '挑个最接近你日常状态的点。',
      options: [
        { code: '1', label: '高校在读学生（含本专科及研究生）' },
        { code: '2', label: '企事业单位或机关职员' },
        { code: '3', label: '自由职业、个体经营或内容创作者' },
        { code: '4', label: '退休人员或其他' }
      ]
    },
    {
      id: 'Q4',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '顺手确认一下你的最高学历（在读也算）？',
      academicStem: '您的最高学历（含在读）是？',
      feiyuPose: 'idle',
      think: '补上学历这一栏，后面做受众画像和分层对比才完整。',
      speech: '一秒点完，在读按当前就读学历选。',
      options: [
        { code: '1', label: '高中、中专及以下' },
        { code: '2', label: '大专' },
        { code: '3', label: '本科' },
        { code: '4', label: '硕士及以上' }
      ]
    },
    {
      id: 'Q5',
      section: 'S1',
      type: 'single',
      required: true,
      stem: '你自己平时用大模型或 AI 工具多吗？',
      academicStem: '您平时使用大语言模型或AI工具（如豆包、DeepSeek、文心一言、Kimi等）的频率是？',
      feiyuPose: 'react',
      think: '要是选了几乎每天都在用，四舍五入也在给我喂白米饭了。',
      speech: '豆包、DeepSeek、文心一言、Kimi 聊天查资料全算，按实际点。',
      options: [
        { code: '1', label: '几乎每天都在用' },
        { code: '2', label: '每周使用几次' },
        { code: '3', label: '偶尔试过几次' },
        { code: '4', label: '基本没用过' }
      ]
    },
    {
      id: 'Q6',
      section: 'S2',
      type: 'single',
      required: true,
      stem: '平时刷新闻时，常不常撞见「澎湃新闻」的报道或栏目？',
      academicStem: '您平时是否接触过“澎湃新闻”的报道或栏目（含客户端、官网、公众号、微博、B站、抖音官方号或“早餐湃”“晚安湃”等）？',
      feiyuPose: 'point',
      think: '这篇调研专门以澎湃新闻为例，分清常看澎湃的读者和其他主流媒体读者很关键。',
      speech: '客户端、公众号、微博、B站抖音官号或「早餐湃」全算。',
      options: [
        { code: '1', label: '经常看澎湃新闻的报道或栏目' },
        { code: '2', label: '偶尔在热搜、微信或视频平台刷到过' },
        { code: '3', label: '听说过澎湃新闻，但很少点开看' },
        { code: '4', label: '之前没怎么接触过，平时主要看其他主流媒体' }
      ]
    },
    {
      id: 'Q7',
      section: 'S2',
      type: 'multi',
      maxSelect: 5,
      required: true,
      stem: '刷澎湃等主流媒体时，撞见过下面哪几种 AI 参与做的活儿？',
      academicStem: '您在浏览澎湃新闻等主流媒体内容时，接触过以下哪些由AI参与制作的形式？（可多选）',
      hint: '可多选（最后一项与前四项互斥）',
      feiyuPose: 'idle',
      think: '早晚报、长图海报、数字人主播、要点摘要，看看大家平时撞见过几样。',
      speech: '印象里见过就全勾上，实在分不清就点最后一项。',
      options: [
        { code: '1', label: 'AI语音播报的早晚报（如澎湃「早餐湃」「晚安湃」）' },
        { code: '2', label: 'AI辅助生成的配图、封面海报或科普长图' },
        { code: '3', label: '虚拟数字人主播口播的新闻短视频' },
        { code: '4', label: 'AI自动汇总整理的热点快讯或长文摘要' },
        { code: '5', label: '没太注意过，或分不清哪些环节用了AI', exclusive: true }
      ]
    },
    {
      id: 'Q8',
      section: 'S2',
      type: 'single',
      required: true,
      stem: '新闻页面标着「本文由AI辅助生成」「AI制图」这类提示，你平时能注意到吗？',
      academicStem: '当新闻页面标注“本文由AI辅助生成”“AI制图”等提示时，您平时的察觉情况是？',
      feiyuPose: 'point',
      think: '？有些页面把提示缩成蚂蚁字塞到文末角落，换我我也懒得翻。',
      speech: '看不见太正常了，按真实阅读直觉点就行。',
      options: [
        { code: '1', label: '经常会第一眼注意到' },
        { code: '2', label: '偶尔滑到文末或图注时才看到' },
        { code: '3', label: '几乎没留意过，除非标得特别显眼' },
        { code: '4', label: '印象中从未注意过这类提示' }
      ]
    },
    {
      id: 'Q9',
      section: 'S3',
      type: 'likert',
      required: true,
      stem: '大清早推一条30秒AI语音早报，标题底下明明白白写着「AI辅助播报 · 人工审核」，你能接受吗？',
      academicStem: '清晨新闻客户端推送30秒AI语音早报（如澎湃“早餐湃”），并在标题下方醒目标明“AI辅助播报·人工审核”，您对这类早报的接受程度是？',
      sceneTag: '场景实测 1 / 3 · 明牌提速',
      sceneCard: {
        source: '澎湃早报示意 · 清晨 07:30',
        badge: 'AI辅助播报 · 人工审核',
        badgeStyle: 'visible',
        headline: '30秒听完今日晨间六条民生与财经要点'
      },
      feiyuPose: 'idle',
      think: '先测明牌打法：早上赶课或通勤时，清清楚楚亮底牌的早报大家买不买账？',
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
      id: 'Q10',
      section: 'S3',
      type: 'single',
      required: true,
      stem: '某社会热点报道其实用了AI配图或改写，却把「AI生成」小字藏在文末角落，你看完才发现——心态咋样？',
      academicStem: '某社会热点报道实际使用了AI配图或AI辅助改写，却仅把“AI生成”小字藏在文末或角落，您事后得知时对该报道的信任感会如何变化？',
      sceneTag: '场景实测 2 / 3 · 藏字反差',
      sceneCard: {
        source: '社会热点图文示意',
        badge: '正文末折叠小字：部分素材由AI辅助生成',
        badgeStyle: 'hidden',
        headline: '标题与首图都没提示，读完才在角落瞄见一行小字'
      },
      feiyuPose: 'react',
      think: '前面明牌后面藏字，这题落差最能测出大家对隐藏标注的真实态度。',
      speech: '刚认真看完准备转发，回头在角落看见小字，第一反应是？',
      options: [
        { code: '1', label: '信任明显下降，觉得有被隐瞒的感觉' },
        { code: '2', label: '信任略微下降，觉得标注不够规范' },
        { code: '3', label: '基本没有变化，只要核心事实准确就行' },
        { code: '4', label: '完全无所谓，现在很多内容都这样' }
      ]
    },
    {
      id: 'Q11',
      section: 'S3',
      type: 'single',
      required: true,
      stem: '突发灾害或者深度调查这类严肃新闻，让口型表情略生硬的虚拟主播来播报，你怎么看？',
      academicStem: '面对主流媒体用虚拟数字人播报突发灾害或深度调查类严肃新闻，且口型神态略有生硬时，您的直观感受最接近？',
      sceneTag: '场景实测 3 / 3 · 严肃播报',
      sceneCard: {
        source: '视频播报示意 · 严肃题材',
        badge: '数字人虚拟主播播报中',
        badgeStyle: 'neutral',
        headline: '严肃调查报道画面中，虚拟主播口型与神态略有僵硬'
      },
      feiyuPose: 'react',
      think: '早晚报上虚拟人还行，严肃报道口型对不上确实容易出戏。',
      speech: '有话直说，不用替虚拟同行留面子。',
      options: [
        { code: '1', label: '非常出戏，严肃新闻不适合用虚拟主播' },
        { code: '2', label: '有些违和，更希望由真人记者出镜或配音' },
        { code: '3', label: '只要信息准确清晰，谁来播报都无所谓' },
        { code: '4', label: '觉得挺有科技感，愿意多看几眼' }
      ]
    },
    // ==================== S4: 3-Dimension 12-item Likert Scale + Q20 Attention Check ====================
    {
      id: 'Q12',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D1_benefit',
      required: true,
      stem: 'AI参与新闻生产后，突发快讯和早晚报的更新速度确实明显加快了。',
      academicStem: '我认为AI参与新闻生产明显加快了突发快讯和早晚报的更新速度。',
      hint: '快速打分 · 第一组：效率与体验（1 / 4），点选即自动翻页',
      feiyuPose: 'point',
      think: '接下来是三轮超快的 1-5 打分，每点一下自动跳下一题，半分钟刷完！',
      speech: '先评「有没有帮上忙」：快讯和早晚报提速，你同不同意？',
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
      scaleDim: 'D1_benefit',
      required: true,
      stem: 'AI辅助生成的配图、信息长图或要点摘要，有助于降低复杂报道的阅读门槛。',
      academicStem: '我认为AI辅助生成的配图、信息长图或要点摘要有助于降低复杂报道的阅读门槛。',
      hint: '快速打分 · 第一组：效率与体验（2 / 4）',
      feiyuPose: 'idle',
      think: '一万字政策全文压成三张重点图，说实话赶时间看挺省事的。',
      speech: '长图和要点摘要好不好用，直接按直觉打分。',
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
      scaleDim: 'D1_benefit',
      required: true,
      stem: 'AI汇总整理的每日要闻和早晚报播报，在通勤或碎片时间很省时实用。',
      academicStem: '我认为AI汇总整理的每日要闻和早晚报播报在通勤或碎片时间很省时实用。',
      hint: '快速打分 · 第一组：效率与体验（3 / 4）',
      feiyuPose: 'idle',
      think: '坐地铁或者吃早饭刷两眼听一耳朵，看看碎片场景下实用度高不高。',
      speech: '通勤或摸鱼时刷早晚报摘要，实用不实用？',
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
      type: 'likert',
      scaleDim: 'D1_benefit',
      required: true,
      stem: '合理运用AI视觉和多媒体形式，能够增强新闻报道的直观表现力。',
      academicStem: '我认为合理运用AI视觉和多媒体形式能够增强新闻报道的直观表现力。',
      hint: '快速打分 · 第一组：效率与体验（4 / 4）',
      feiyuPose: 'point',
      think: '第一轮四题收尾！合理用视觉和动画讲复杂事件，看大家买不买账。',
      speech: '合理用 AI 视觉多媒体讲新闻，表现力加分吗？',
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
      id: 'Q16',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D2_trust',
      required: true,
      stem: '只要新闻页面在标题或首图醒目标明AI参与环节，我更愿意信赖该报道。',
      academicStem: '只要新闻页面在标题或首图醒目标明AI参与环节，我更愿意信赖该报道。',
      hint: '快速打分 · 第二组：标注与把关信任（1 / 4）',
      feiyuPose: 'point',
      think: '进入第二轮！测测「把话说在前头」能不能换来读者的信任。',
      speech: '亮明底牌、把 AI 标注放显眼处，会让你更愿意信吗？',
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
      id: 'Q17',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D2_trust',
      required: true,
      stem: '报道同时标明AI辅助环节与真人编辑审核署名，能显著增强我的安心感。',
      academicStem: '报道同时标明AI辅助环节与真人编辑审核署名，能显著增强我的安心感。',
      hint: '快速打分 · 第二组：标注与把关信任（2 / 4）',
      feiyuPose: 'idle',
      think: '出了事知道是哪位真人编辑签发的，比光写个「AI生成」靠谱多了。',
      speech: '写清楚谁审过、谁负责，安心感会不会明显拉高？',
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
      id: 'Q18',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D2_trust',
      required: true,
      stem: '主流媒体公开说明AI使用范围与人工核查流程，有助于建立长期公信力。',
      academicStem: '主流媒体公开说明AI使用范围与人工核查流程，有助于建立长期公信力。',
      hint: '快速打分 · 第二组：标注与把关信任（3 / 4）',
      feiyuPose: 'point',
      think: '把规矩公开摆在台面上，比如哪些能用AI、哪些绝对不用。',
      speech: '公开「AI使用说明书」和核查流程，对公信力管用吗？',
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
      id: 'Q19',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D2_trust',
      required: true,
      stem: '新闻页面提供一键纠错入口并公开核查更正记录，会让我更放心阅读AI辅助新闻。',
      academicStem: '新闻页面提供一键纠错入口并公开核查更正记录，会让我更放心阅读AI辅助新闻。',
      hint: '快速打分 · 第二组：标注与把关信任（4 / 4）',
      feiyuPose: 'idle',
      think: '不怕偶尔出错，怕的是出错不让说还悄悄删稿，公开纠错记录很加分。',
      speech: '放个一键纠错按钮并公示更正记录，会不会放心不少？',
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
      id: 'Q20',
      section: 'S4',
      type: 'likert',
      isAttentionCheck: true,
      expectedCode: '4',
      required: true,
      stem: '小鲸鱼防手滑抽查：确认没闭眼连点，这一题请直接选择「4 比较同意」。',
      academicStem: '为确认问卷显示正常且认真作答，本题请直接选择“4（比较同意）”。',
      hint: '质检抽查题 · 请直接点选数字 4',
      feiyuPose: 'react',
      think: '塞一道防闭眼连点的质检题，瞎点的答卷会自动筛出，这样统计结果才经得起检验。',
      speech: '别划太快！这题老实点「4」，点错了会被当成废卷哦。',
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
      id: 'Q21',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D3_risk',
      required: true,
      stem: '我担心AI参与新闻采写容易编造细节，或出现事实核查疏漏。',
      academicStem: '我担心AI参与新闻采写容易编造细节或出现事实核查疏漏。',
      hint: '快速打分 · 第三组：风险与底线警惕（1 / 4）',
      feiyuPose: 'react',
      think: '最后一轮打分！专门测大家最警惕的四类 AI 新闻风险。',
      speech: '先看头号隐忧：担不担心 AI 产生幻觉瞎编细节？',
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
      id: 'Q22',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D3_risk',
      required: true,
      stem: '我担心隐蔽使用AI会模糊人机边界，让普通读者难以辨别信息来源。',
      academicStem: '我担心隐蔽使用AI会模糊人机边界，让普通读者难以辨别信息来源。',
      hint: '快速打分 · 第三组：风险与底线警惕（2 / 4）',
      feiyuPose: 'react',
      think: '如果不标清楚，读者分不清哪句是现场记者写的、哪段是模型生成的。',
      speech: '隐蔽用 AI 让人分不清真假人写，你有多担心？',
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
      id: 'Q23',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D3_risk',
      required: true,
      stem: '我担心过多依赖AI写作会导致报道套话雷同，缺少记者深入现场的温度。',
      academicStem: '我担心过多依赖AI写作会导致报道套话雷同，缺少记者深入现场的温度。',
      hint: '快速打分 · 第三组：风险与底线警惕（3 / 4）',
      feiyuPose: 'idle',
      think: '满屏「不仅……而且……综上所述」，看得人确实头皮发麻。',
      speech: '担心新闻都变成千篇一律的 AI 套话吗？给个分。',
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
      id: 'Q24',
      section: 'S4',
      type: 'likert',
      scaleDim: 'D3_risk',
      required: true,
      stem: '我认为突发灾害通报与重大深度调查报道必须坚持由真人记者主导采编。',
      academicStem: '我认为突发灾害通报与重大深度调查报道必须坚持由真人记者主导采编。',
      hint: '快速打分 · 第三组：风险与底线警惕（4 / 4）',
      feiyuPose: 'point',
      think: '打分题全刷完了！最后用这道底线题收个尾，马上进终盘四题。',
      speech: '大事和深度调查必须真人记者扛大旗，同意程度多少？',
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
    // ==================== S5: Ranking, Red Lines & Open Voice ====================
    {
      id: 'Q25',
      section: 'S5',
      type: 'multi',
      maxSelect: 3,
      required: true,
      stem: '在AI参与新闻内容生产的过程中，最让你担心的三件事是？',
      academicStem: '在AI参与新闻内容生产的过程中，您最担忧哪些问题？（最多选3项）',
      hint: '最多选 3 项',
      feiyuPose: 'react',
      think: '别全勾，最多挑三个最戳雷点的，这样排序才看得清轻重缓急。',
      speech: '最多勾 3 个你最烦的毛病，选完点下一题。',
      options: [
        { code: '1', label: '事实核查不严，容易编造细节或传播假消息' },
        { code: '2', label: '未在显眼处标明AI来源，读者分不清人机边界' },
        { code: '3', label: '稿件套话雷同，缺少记者现场采访的温度' },
        { code: '4', label: '虚拟主播生硬或AI配图失真，容易误导受众' },
        { code: '5', label: '算法过度迎合情绪，加剧标题党和信息茧房' },
        { code: '6', label: '版权归属模糊，侵占原作者调查成果或图源' }
      ]
    },
    {
      id: 'Q26',
      section: 'S5',
      type: 'multi',
      maxSelect: 5,
      required: true,
      stem: '下面哪些新闻题材，你觉得最该坚持真人记者主导、别让 AI 直接生成？',
      academicStem: '您认为以下哪些新闻题材最应当坚持真人记者采编主导、谨慎限制AI直接生成？（可多选）',
      hint: '可多选',
      feiyuPose: 'point',
      think: '把题材红线划清，总比泛泛喊口号有用多了。',
      speech: '哪些题材最不放心交给 AI 直写？全勾出来。',
      options: [
        { code: '1', label: '突发灾害与重大公共安全事件调查' },
        { code: '2', label: '深度人物特写与社会民生实地追踪' },
        { code: '3', label: '时政要闻与权威公共政策解读' },
        { code: '4', label: '娱乐资讯、榜单汇总与生活消费快讯' },
        { code: '5', label: '体育比分、天气预警与早晚报摘要' }
      ]
    },
    {
      id: 'Q27',
      section: 'S5',
      type: 'multi',
      maxSelect: 2,
      required: true,
      stem: '想让你更放心看澎湃等主流媒体的 AI 辅助报道，最迫切先落实哪两项改进？',
      academicStem: '若要提升您对澎湃新闻等主流媒体AI辅助报道的信任度，您认为最迫切需要落实哪些改进？（最多选2项）',
      hint: '最多选 2 项',
      feiyuPose: 'point',
      think: '倒数第二题，这两票直接决定对策建议里哪两条排头名。',
      speech: '把最值钱的两票投给真能管用的改法。',
      options: [
        { code: '1', label: '在标题与首图固定显眼位置标明AI参与情况' },
        { code: '2', label: '明确写出AI辅助环节与真人审核编辑署名' },
        { code: '3', label: '划清题材红线，AI只做快讯摘要，严肃调查坚持真人采写' },
        { code: '4', label: '页面设置一键纠错入口并公开核查更正记录' },
        { code: '5', label: '减少生硬虚拟主播，改用清晰字幕或自然人声播报' }
      ]
    },
    {
      id: 'Q28',
      section: 'S5',
      type: 'text',
      required: false,
      maxLength: 200,
      stem: '最后一题选填：刷到澎湃或其他主流媒体的AI新闻时，有没有让你觉得「真省事」或「当场下头」的经历？',
      academicStem: '（选填）关于澎湃新闻或其他主流媒体的AI新闻内容，您是否有印象深刻的正面或负面体验？欢迎简述一两句。',
      placeholder: '想夸一句或吐槽一句都行，懒得打字直接点提交领段位签',
      feiyuPose: 'idle',
      think: '终于最后一题，收完这波两盆大白米饭彻底稳了。',
      speech: '不想打字直接交，领你的段位签和专属语音。我去盛饭了！'
    }
  ],
  archetypes: {
    hawk: {
      id: 'hawk',
      stamp: 'NO.01 · 严审级',
      name: '冷面核查官',
      tagline: '藏在角落的AI小字都逃不过你的眼睛',
      accent: '#C93B2B',
      think: '行，这眼神我认。以后写稿可不敢偷懒漏标来源，读者真不好糊弄。',
      comment: '你对新闻真实性与透明标注非常敏锐，能一眼识破藏字敷衍和严肃题材里的违和感。媒体想赢得你的信任，必须明牌标注加真人把关。'
    },
    pragmatist: {
      id: 'pragmatist',
      stamp: 'NO.02 · 平衡级',
      name: '理性实用派',
      tagline: '效率照单全收，底线绝不含糊',
      accent: '#1E56A0',
      think: '非常合理。早报提速欢迎，严肃新闻照样得真人扛旗，讲道理的读者。',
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
    },
    screened: {
      id: 'screened',
      stamp: 'SPECIAL · 路过签',
      name: '佛系路过鱼',
      tagline: '谢谢专程来捧场，已帮你完成样本甄别',
      accent: '#4A5D78',
      think: '虽然不在本次成年新闻读者抽样范围内，但如实作答帮我省了清洗功夫，必须送张纪念卡！',
      comment: '本次学术调查主要聚焦 18 岁及以上、平时浏览时政/社会/财经新闻的受众群体。你的如实选择已作为有效样本甄别记录入库，感谢支持小鲸鱼的调研！'
    }
  },
  computeArchetype(answers) {
    const q8 = Number(answers.Q8 || 3);
    const q9 = Number(answers.Q9 || 3);
    const q10 = Number(answers.Q10 || 3);
    const q11 = Number(answers.Q11 || 3);
    const q16 = Number(answers.Q16 || 3);
    const riskAvg = (
      Number(answers.Q21 || 3) +
      Number(answers.Q22 || 3) +
      Number(answers.Q23 || 3) +
      Number(answers.Q24 || 3)
    ) / 4;

    const strictScore =
      (q10 === 1 ? 3 : q10 === 2 ? 1.5 : 0) +
      (q11 === 1 ? 2.5 : q11 === 2 ? 1 : 0) +
      (q8 === 1 ? 1.2 : 0) +
      (riskAvg >= 4.25 ? 1.3 : 0);

    const openScore =
      (q9 >= 4 ? 2.5 : 0) +
      (q11 >= 3 ? 2.5 : 0) +
      (q16 >= 4 ? 1.5 : 0) +
      (q10 >= 3 ? 1.5 : 0);

    if (strictScore >= 5.2 && q9 <= 3) return this.archetypes.hawk;
    if (openScore >= 5.5 && q10 >= 3) return this.archetypes.pioneer;
    if (q8 >= 3 && q10 >= 2 && q9 <= 3) return this.archetypes.surfer;
    return this.archetypes.pragmatist;
  }
};
