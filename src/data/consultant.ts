// ─── 访谈问题清单 ───────────────────────────────────────────────
export interface InterviewQuestion {
  id: string
  question: string
  why: string   // 为什么要问这个
}

export interface InterviewGroup {
  role: string
  icon: string
  color: string
  bg: string
  desc: string
  questions: InterviewQuestion[]
}

export const interviewGroups: InterviewGroup[] = [
  {
    role: '老板 / 决策层',
    icon: '👔',
    color: '#7C3AED',
    bg: '#EDE9FE',
    desc: '判断战略意图、预算空间与真实决策链路',
    questions: [
      { id: 'b1', question: '您公司目前最大的经营压力是什么？交期？成本？质量？客户流失？', why: '摸清老板的首要痛点，让方案切中要害而不是泛泛而谈' },
      { id: 'b2', question: '如果有一个业务流程可以显著改善，您最希望改哪一个？', why: '让老板亲口说出优先级，避免顾问自我判断偏差' },
      { id: 'b3', question: '过去一年因为人工操作错误或效率低，造成过哪些损失？能量化吗？', why: '建立 ROI 基线，后续方案的收益可以对照这个数字' },
      { id: 'b4', question: '您的竞争对手在数字化上做了什么让您感到压力？', why: '了解行业参照系，可以用对标案例降低老板的决策风险感' },
      { id: 'b5', question: '公司对 IT/自动化的预算态度如何？有没有已立项的项目？', why: '判断是否有预算窗口，避免在没有资金的客户身上浪费时间' },
      { id: 'b6', question: '您最关心的 ROI 指标是什么？省钱、提速、减错，还是增加收入？', why: '对齐汇报语言，方案价值需要用老板的语言来描述' },
      { id: 'b7', question: '这个项目的最终决策人是谁？签字流程是怎样的？', why: '确认决策链路，避免推进过程中找错人、走弯路' },
      { id: 'b8', question: '如果方案 3 个月内能看到效果，您能接受的投入规模大概是多少？', why: '直接探测预算区间，方便快速判断匹配度' },
    ],
  },
  {
    role: 'CIO / IT 负责人',
    icon: '💻',
    color: '#2563EB',
    bg: '#DBEAFE',
    desc: '摸清技术现状、集成难度与内部推进阻力',
    questions: [
      { id: 'i1', question: '公司目前的核心系统有哪些？ERP、MES、CRM、WMS 的品牌和版本号？', why: '决定技术方案的接入方式，不同系统集成难度差异极大' },
      { id: 'i2', question: '各系统之间是否已集成？哪些是数据孤岛，靠人工传递数据？', why: '数据孤岛是 RPA/集成项目的主要切入点' },
      { id: 'i3', question: 'IT 团队规模多大？有没有内部开发能力，还是完全依赖外包？', why: '判断项目交付模式：是否需要赋能/培训，维护能力如何' },
      { id: 'i4', question: '历史上推进过哪些数字化项目？成功和失败的原因分别是什么？', why: '了解踩坑记录，避免重蹈覆辙，也能发现真正的落地阻力' },
      { id: 'i5', question: '现有系统中哪里的数据质量最差？哪些流程没被系统覆盖，还靠 Excel？', why: 'Excel 是自动化最大的金矿，数据质量差意味着需要先治理' },
      { id: 'i6', question: '对引入新工具的态度：SaaS 优先，还是私有化部署？有数据出境限制吗？', why: '直接决定产品选型方向' },
      { id: 'i7', question: '数据安全和合规有哪些要求？有没有核心数据不能上云？', why: '尤其对大型或国企客户，合规是项目死亡的首要原因' },
      { id: 'i8', question: '这个项目甲方的对接人是谁？能给多少配合资源和时间？', why: '没有充分配合资源的项目，交付质量和周期都会有大问题' },
    ],
  },
  {
    role: '业务部门负责人',
    icon: '📋',
    color: '#059669',
    bg: '#D1FAE5',
    desc: '发现具体痛点、量化工作量与潜在阻力',
    questions: [
      { id: 'm1', question: '您的团队每天最花时间的重复性工作是什么？', why: '最直接的自动化机会挖掘，让业务主管自己说出来最有效' },
      { id: 'm2', question: '哪些流程需要在多个系统之间切换操作？', why: '跨系统操作是 RPA 的最佳场景' },
      { id: 'm3', question: '哪些数据需要人工汇总？汇总一次要花多长时间？', why: '数据汇总是自动化收益最容易量化的场景' },
      { id: 'm4', question: '您的团队最常犯的操作错误是什么？带来过哪些具体后果？', why: '错误成本是方案价值计算的核心依据' },
      { id: 'm5', question: '目前最大的效率瓶颈是什么？是人手不足还是流程本身的问题？', why: '区分是「人」的问题还是「流程」的问题，决定方案方向' },
      { id: 'm6', question: '如果自动化这个流程，您最担心的风险是什么？', why: '提前了解业务方的顾虑，在方案中针对性消除' },
      { id: 'm7', question: '这个流程每月处理量大概是多少？旺季和淡季差异有多大？', why: '评估自动化的经济价值，也影响技术方案的弹性要求' },
      { id: 'm8', question: '决策推进需要哪些部门配合？您这边能拍板，还是需要层层审批？', why: '判断推进难度和周期，设定合理预期' },
    ],
  },
  {
    role: '一线业务岗位',
    icon: '🔧',
    color: '#D97706',
    bg: '#FEF3C7',
    desc: '获取真实操作细节、发现流程盲点',
    questions: [
      { id: 'f1', question: '您每天最花时间的工作是什么？大概要花几个小时？', why: '获取第一手工时数据，远比从管理层获取的更准确' },
      { id: 'f2', question: '这项工作中，哪些步骤是完全重复的、按固定规则执行的？', why: '识别最适合自动化的子任务，而不是整个流程' },
      { id: 'f3', question: '有没有经常需要人工判断的例外情况？大概占多少比例？', why: '评估自动化覆盖率，高例外比例会降低方案价值' },
      { id: 'f4', question: '您用哪些系统和工具？这些系统有什么让您觉得很麻烦的地方？', why: '发现界面交互痛点，可能是比流程自动化更简单的切入点' },
      { id: 'f5', question: '这项工作中，出错概率最高的步骤是哪里？出错了会怎么处理？', why: '误差率和处理成本是ROI计算的关键变量' },
      { id: 'f6', question: '现在是怎么做交接和培训的？新同事上手需要多久？', why: '培训成本也是自动化收益的一部分，且容易被忽视' },
      { id: 'f7', question: '如果有机器人帮您做这部分工作，您最担心的是什么？', why: '提前了解员工顾虑，变革管理是项目成败的关键' },
      { id: 'f8', question: '您觉得哪部分工作是机器不太可能替代、必须靠人来判断的？', why: '让员工自己划出边界，有助于方案设计和获得员工支持' },
    ],
  },
]

// ─── 需求调研模板 ─────────────────────────────────────────────
export interface ResearchField {
  id: string
  label: string
  placeholder: string
  example: string
  tip: string
  icon: string
}

export const researchFields: ResearchField[] = [
  {
    id: 'process',
    label: '当前流程是什么',
    placeholder: '描述端到端的操作步骤…',
    example: '销售支持收到客户邮件 → 手动提取订单信息 → 登录ERP录入 → 截图发微信确认',
    tip: '尽量走查操作截图或录屏，文字描述往往遗漏关键细节',
    icon: '🔄',
  },
  {
    id: 'who',
    label: '谁在做',
    placeholder: '岗位名称、人数…',
    example: '销售支持专员，共 3 人，2 人专职做订单录入',
    tip: '记录人数和专职比例，用于计算人力成本',
    icon: '👤',
  },
  {
    id: 'systems',
    label: '用什么系统 / 工具',
    placeholder: '系统名称、版本、数据接口情况…',
    example: '用友 U8 ERP（2020版）、企业微信、Excel 2019',
    tip: '务必记录版本号，RPA 对界面版本非常敏感',
    icon: '💻',
  },
  {
    id: 'volume',
    label: '每天处理多少单',
    placeholder: '日均量、峰值量、月度总量…',
    example: '日均 80-120 单，月末峰值可达 300+ 单',
    tip: '旺季峰值决定了方案的容量设计，不能只看平均值',
    icon: '📊',
  },
  {
    id: 'duration',
    label: '人工处理耗时多久',
    placeholder: '单次处理时间、总计工时…',
    example: '单笔订单 8-15 分钟，3 人每天合计约 12 小时',
    tip: '区分「单次时间」和「等待时间」，等待是隐性损耗',
    icon: '⏱',
  },
  {
    id: 'errorRate',
    label: '错误率是多少',
    placeholder: '错误类型、发生频率、返工成本…',
    example: '每月平均 15-20 笔录入错误，其中 3-5 笔会导致发错货',
    tip: '错误率往往被低估，需要追问「发现错误的时候通常在什么阶段」',
    icon: '⚠️',
  },
  {
    id: 'exceptions',
    label: '异常情况如何处理',
    placeholder: '异常类型、处理规则、升级机制…',
    example: '遇到缺货、价格异常或特殊条款时，打电话确认，处理时间 30-60 分钟',
    tip: '异常处理是自动化覆盖率的最大变量，需详细了解',
    icon: '🔀',
  },
  {
    id: 'painPoint',
    label: '目前最大痛点是什么',
    placeholder: '用一句话描述最核心的痛…',
    example: '月末订单量激增，加班到凌晨，但第二天早上还是有漏录或者录错',
    tip: '用对方的原话记录，这句话就是方案 PPT 的「痛点开篇」',
    icon: '🎯',
  },
  {
    id: 'expectedGain',
    label: '如果自动化，期望收益是什么',
    placeholder: '具体期望：节省时间？降低错误？减少人力？…',
    example: '希望月末不用加班，减少 1 个专职录单人员，错误率降到接近零',
    tip: '期望收益是后续方案验收的标准，越具体越好',
    icon: '💡',
  },
]

// ─── 机会点判断框架 ────────────────────────────────────────────
export interface OpportunityCriteria {
  id: string
  label: string
  desc: string
  highScore: string   // 什么情况打高分
  lowScore: string    // 什么情况打低分
  icon: string
  color: string
  bg: string
}

export const opportunityCriteria: OpportunityCriteria[] = [
  {
    id: 'frequency',
    label: '操作频率高',
    desc: '自动化的规模收益来自重复执行次数，频率越高，ROI 越显著',
    highScore: '每天 > 50 次，或每月 > 1000 次',
    lowScore: '每月不足 10 次，属于低频场景',
    icon: '🔁',
    color: '#2563EB',
    bg: '#DBEAFE',
  },
  {
    id: 'repetitive',
    label: '重复性强',
    desc: '人工每次操作步骤高度一致，无需临场判断',
    highScore: '步骤固定，90% 以上按同一路径执行',
    lowScore: '每次都有大量自由裁量和主观判断',
    icon: '♻️',
    color: '#059669',
    bg: '#D1FAE5',
  },
  {
    id: 'rulesBased',
    label: '规则明确',
    desc: '操作逻辑可以写成清晰的 IF-THEN 规则，而非依赖经验直觉',
    highScore: '有文档化的操作规范，或规则可以穷举',
    lowScore: '大量依赖「老员工经验」，很难文档化',
    icon: '📐',
    color: '#7C3AED',
    bg: '#EDE9FE',
  },
  {
    id: 'structured',
    label: '数据结构化',
    desc: '输入数据有明确格式，无需大量非结构化信息处理',
    highScore: '数据来自系统表单、标准 Excel 模板或 API',
    lowScore: '大量来自自由文本、手写单据或图片',
    icon: '🗄',
    color: '#0284C7',
    bg: '#E0F2FE',
  },
  {
    id: 'crossSystem',
    label: '跨系统操作',
    desc: '涉及从一个系统取数，手工填入另一个系统，是 RPA 的经典场景',
    highScore: '需要在 2+ 个系统间手工复制粘贴数据',
    lowScore: '单系统内操作，或已有系统集成',
    icon: '🔗',
    color: '#D97706',
    bg: '#FEF3C7',
  },
  {
    id: 'timeConsuming',
    label: '人工耗时长',
    desc: '单次耗时或累计工时大，自动化节省的时间价值明显',
    highScore: '单次 > 10 分钟，或每月合计 > 40 人时',
    lowScore: '每次只需 1-2 分钟，总量也不大',
    icon: '⏰',
    color: '#DC2626',
    bg: '#FFE4E6',
  },
  {
    id: 'highError',
    label: '错误率或影响大',
    desc: '人工操作的错误会带来显著的业务损失，自动化可消除',
    highScore: '错误会导致客诉/发错货/财务损失/合规风险',
    lowScore: '偶发小错误，影响可忽略',
    icon: '🛡',
    color: '#0891B2',
    bg: '#CFFAFE',
  },
  {
    id: 'businessImpact',
    label: '业务影响显著',
    desc: '自动化后对收入、成本或客户体验有可量化的价值',
    highScore: '可以用数字说明：节省 X 万/年，提升 X% 响应速度',
    lowScore: '价值模糊，难以量化或说服决策层',
    icon: '📈',
    color: '#16A34A',
    bg: '#DCFCE7',
  },
]

// ─── 场景评估卡 ───────────────────────────────────────────────
export type Difficulty = 'low' | 'medium' | 'high'
export type Priority = 'P0' | 'P1' | 'P2'

export interface ScenarioCard {
  id: string
  name: string
  icon: string
  color: string
  stage: string      // 对应哪个业务节点
  roles: string[]
  currentFlow: string
  painPoint: string
  rpaApproach: string
  aiApproach: string
  expectedGain: string
  difficulty: Difficulty
  priority: Priority
  aiScore: number    // 0-10 AI适合度
  rpaScore: number   // 0-10 RPA适合度
}

export const scenarioCards: ScenarioCard[] = [
  {
    id: 'order-entry',
    name: '订单录入自动化',
    icon: '📝',
    color: '#3B82F6',
    stage: '合同订单',
    roles: ['销售支持', '客服专员'],
    currentFlow: '手工从邮件/微信/传真读取客户订单信息，逐字段录入 ERP，截图发微信确认收单',
    painPoint: '月末订单激增时需加班到深夜，人工录入错误率约 3-5%，每笔错误平均处理成本 800-2000 元',
    rpaApproach: 'RPA 机器人自动读取标准化邮件订单，提取关键字段（品名/数量/交期/地址），自动登录 ERP 录入，异常单触发人工复核',
    aiApproach: 'OCR + NLP 识别非结构化订单（PDF/图片/自由格式邮件），智能字段映射，置信度低时自动标记人工确认',
    expectedGain: '节省 70-80% 录单工时，错误率降低至 0.5% 以下，月末无需加班，专职录单人员可减少 1-2 人',
    difficulty: 'medium',
    priority: 'P0',
    rpaScore: 9,
    aiScore: 7,
  },
  {
    id: 'quotation',
    name: '智能报价辅助',
    icon: '💰',
    color: '#8B5CF6',
    stage: '商务报价',
    roles: ['报价工程师', '销售工程师'],
    currentFlow: '手工拆解客户需求 → 查 BOM 物料清单 → 询问采购当期价格 → 填写 Excel 报价单 → 层层审批 → 邮件发送',
    painPoint: '报价周期 2-5 天，错失商机；价格核算依赖个人经验，不同工程师报价差异大；历史报价数据分散难以复用',
    rpaApproach: '自动从 ERP 拉取 BOM 和当期采购价，套用标准报价模板自动生成草稿，减少 80% 手工填写工作',
    aiApproach: '基于历史成交记录的智能报价建议，相似产品自动匹配历史报价，AI 辅助撰写技术方案文字，客户问答机器人',
    expectedGain: '报价周期从 3 天缩短至 4 小时，报价一致性提升，历史成功案例自动推荐，预计提升赢单率 10-15%',
    difficulty: 'medium',
    priority: 'P0',
    rpaScore: 7,
    aiScore: 9,
  },
  {
    id: 'material-shortage',
    name: '缺料预警自动化',
    icon: '⚠️',
    color: '#F97316',
    stage: '采购备料',
    roles: ['物料员', 'PMC计划员', '采购员'],
    currentFlow: '计划员定期手工核对在产订单 BOM 与仓库库存，发现缺口时电话/微信通知采购，采购再手工发比价询价',
    painPoint: '预警滞后，往往临近生产才发现缺料，紧急采购溢价 20-40%；多个计划员各自查，信息不同步',
    rpaApproach: '每日定时从 ERP 拉取库存 + 在产订单 BOM，自动计算物料缺口，按交期紧急程度排序推送预警，自动触发采购申请',
    aiApproach: '基于历史消耗预测动态安全库存，提前 7-14 天预警，自动生成含历史比价的采购建议，多供应商智能询价',
    expectedGain: '紧急采购比例降低 60%，采购溢价成本节约 15-20 万/年，生产计划停线风险显著降低',
    difficulty: 'low',
    priority: 'P0',
    rpaScore: 8,
    aiScore: 8,
  },
  {
    id: 'production-report',
    name: '生产日报自动生成',
    icon: '📊',
    color: '#10B981',
    stage: '生产制造',
    roles: ['车间统计员', '生产主管', 'PMC计划员'],
    currentFlow: '统计员每天下班前 1-2 小时，手工从各班组纸质记录收集数据，汇总填入 Excel，发邮件给生产总监和 PMC',
    painPoint: '数据滞后 4-8 小时，准确性依赖统计员仔细程度，节假日接班时数据容易丢失，管理层无法实时看到生产状态',
    rpaApproach: '自动从 MES/ERP 定时拉取产量、良率、在制品数据，按标准模板生成日报，自动发送并归档',
    aiApproach: '自动对比计划 vs 实际，识别异常指标，用自然语言生成管理层摘要，异常时自动触发预警和根因分析提示',
    expectedGain: '日报生成时间从 1-2 小时降至 5 分钟，实现实时/准实时生产看板，统计员从数据汇总中解放，专注异常处理',
    difficulty: 'low',
    priority: 'P1',
    rpaScore: 9,
    aiScore: 7,
  },
  {
    id: 'quality-inspection',
    name: '质检异常智能处置',
    icon: '🔍',
    color: '#EC4899',
    stage: '品质检验',
    roles: ['质检员', '品质工程师', '生产主管'],
    currentFlow: '质检员发现异常 → 手工填写不良品单 → 微信/电话通知 → 品质工程师分析原因 → 召开质量会议 → 出 8D 报告',
    painPoint: '响应链路长，从发现到处理平均 4-8 小时；根因分析依赖个人经验，同类问题重复出现；8D 报告手工撰写耗时',
    rpaApproach: '异常数据自动上报并通知相关人员，按异常等级触发标准处理流程，自动拉取历史相似案例供参考',
    aiApproach: '机器视觉自动检测表面缺陷，AI 基于历史数据推断根因，自动生成 8D 报告草稿，相似问题智能关联',
    expectedGain: '检测覆盖率提升至 100%，漏检率降低 80%，异常响应时间缩短至 30 分钟内，8D 报告撰写时间减少 60%',
    difficulty: 'high',
    priority: 'P1',
    rpaScore: 6,
    aiScore: 9,
  },
  {
    id: 'inventory-alert',
    name: '库存预警与补货',
    icon: '🏭',
    color: '#06B6D4',
    stage: '仓储入库',
    roles: ['仓库管理员', '采购员', '销售助理'],
    currentFlow: '仓管员定期盘点（周/月），发现库存低于最低量时手工填写补货申请，上报给采购，采购再发起询价',
    painPoint: '补货滞后导致缺货，缺货率约 5-8%；同时呆滞库存积压严重，占用资金；补货量凭经验，时常断货或积压',
    rpaApproach: '实时监控 ERP 库存水位，低于安全库存自动预警，自动生成标准补货申请并推送给采购审批',
    aiApproach: '基于销售历史、季节性和在手订单预测需求，动态调整安全库存阈值，智能推荐补货时机和补货量',
    expectedGain: '缺货率降低至 2% 以下，呆滞库存减少 30%，库存周转率提升，压缩库存资金占用 15-20%',
    difficulty: 'low',
    priority: 'P1',
    rpaScore: 8,
    aiScore: 8,
  },
  {
    id: 'reconciliation',
    name: '财务对账自动化',
    icon: '🧾',
    color: '#16A34A',
    stage: '财务结算',
    roles: ['财务专员', '应付应收会计'],
    currentFlow: '月末从银行网银下载流水 → 人工逐笔对照系统应收/应付记录 → 匹配发票 → 记录差异 → 追收/追付尾款',
    painPoint: '月末对账需 2-3 天，财务人员加班严重；手工匹配错漏率约 2-3%，差错追查耗时极长；汇率波动处理复杂',
    rpaApproach: 'RPA 自动登录网银下载流水，自动与 ERP 应收/应付记录匹配，差异自动标红并生成差异清单，推送给财务确认',
    aiApproach: 'OCR 识别各类票据（发票/收据/对账单），智能模糊匹配（含汇率换算），异常分类打标，自动生成差异分析报告',
    expectedGain: '对账时间从 3 天缩短至 4 小时，差错率降至 0.3% 以下，月末加班时间减少 80%，财务人员可专注高价值分析工作',
    difficulty: 'medium',
    priority: 'P0',
    rpaScore: 9,
    aiScore: 8,
  },
  {
    id: 'afterservice-kb',
    name: '售后知识库与智能客服',
    icon: '🎧',
    color: '#7C3AED',
    stage: '售后服务',
    roles: ['售后工程师', '客服专员', '现场服务人员'],
    currentFlow: '客户报修 → 客服接单 → 判断紧急程度 → 分配工程师 → 工程师电话沟通 → 现场处理 → 手工填工单',
    painPoint: '新工程师上手需 3-6 个月，常见问题重复解答；无结构化历史维修记录，经验无法沉淀；客户响应时效差',
    rpaApproach: '工单自动分类路由，派单通知，常见问题自动触发标准回复，维修记录自动归档',
    aiApproach: '基于产品手册+历史工单的 RAG 知识库，客户自助问答，工程师现场辅助查询，自动生成维修报告草稿',
    expectedGain: '一线问题自解决率提升 40%，新员工上手周期缩短至 1 个月，人工工单处理量减少 50%，客户满意度 NPS 提升',
    difficulty: 'medium',
    priority: 'P1',
    rpaScore: 6,
    aiScore: 9,
  },
]
