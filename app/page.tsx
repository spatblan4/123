'use client';
import { useMemo, useState } from 'react';
import '../styles/globals.css';
import AnswerModal from '../components/AnswerModal';
import MockModal from '../components/MockModal';

type Q = { title: string; tags: string[]; preview: string; answer: string };

const DATA: Record<string, Q[]> = {
  'AI PM': [
    { title: '设计一个 A/B 实验，评估新推荐算法是否提升留存', tags:['Experiment','Metrics','Retention'], preview:'请定义成功指标、样本量、冷启动风控。', answer:'• 主要指标：D7/D30 留存、会话时长、次级指标 CTR、负向指标投诉/延迟。\n• 设计：并行 A/B、用户级随机、功效分析求样本量；冷启动对白名单。\n• 防作弊：不可逆指纹、延迟曝光、灰度发布。' },
    { title: '如何定义 AI 产品的北极星指标 (NSM)', tags:['NSM','Strategy'], preview:'给出候选 NSM，并阐述因果链路。', answer:'• 候选：有效会话数(含满意度阈值) / 任务完成率 / 复访率。\n• 因果：NSM ↔ 收入/留存；避免只追求 Tokens/调用量。' },
    { title: '大模型产品中延迟与准确率的取舍', tags:['Latency','Quality'], preview:'P95 延迟翻倍如何向上管理？', answer:'• 用户分层：核心任务优先质量，探索任务优先速度。\n• 工程：Streaming、缓存、批处理；\n• 沟通：用用户损失曲线量化。' },
    { title: '如何设计AI产品的用户反馈机制', tags:['Feedback','UX','Metrics'], preview:'设计一个有效的用户反馈系统。', answer:'• 多维度反馈：满意度评分、点赞/踩、自由文本、使用行为数据。\n• 收集时机：即时反馈（任务完成后）、延迟反馈（使用一段时间后）、主动询问与被动收集结合。\n• 闭环处理：反馈分类、优先级排序、改进行动、向用户通报进展。\n• 指标设计：反馈覆盖率、问题解决率、用户满意度趋势、NPS。' },
    { title: '大模型产品的个性化策略', tags:['Personalization','User Model','Privacy'], preview:'如何基于用户历史行为个性化AI体验？', answer:'• 用户模型：短期兴趣（会话内行为）、长期偏好（历史交互）、环境上下文（时间、设备）。\n• 个性化维度：内容推荐、交互风格、UI/UX适配、功能突出显示。\n• 冷启动策略：显式偏好设置、相似用户群体借鉴、渐进式个性化。\n• 隐私平衡：本地处理敏感数据、透明的数据使用说明、可控的个性化程度。' },
    { title: 'AI产品的用户旅程设计', tags:['User Journey','Onboarding','Retention'], preview:'从首次使用到忠实用户的全流程设计。', answer:'• 发现阶段：价值主张清晰、示例展示、低门槛尝试。\n• 入门阶段：引导式教程、渐进式功能解锁、早期成功体验。\n• 习惯养成：使用场景融入、定期价值展示、社区参与。\n• 深度使用：高级功能探索、个性化体验、创造性使用案例分享。\n• 口碑传播：分享机制、推荐奖励、用户故事展示。' },
    { title: 'AI产品的安全与伦理设计', tags:['Safety','Ethics','Governance'], preview:'如何在产品中实现负责任的AI应用？', answer:'• 安全机制：内容过滤、使用限制、人工审核、异常检测。\n• 伦理框架：公平性评估、透明度原则、用户控制权、影响评估。\n• 治理流程：跨职能伦理委员会、定期审计、外部专家咨询、用户反馈通道。\n• 教育引导：用户适当使用指南、边界明确说明、潜在风险提示。' },
    { title: 'AI功能的A/B测试策略', tags:['A/B Testing','Metrics','Experiment'], preview:'如何科学评估AI功能的效果？', answer:'• 测试设计：假设明确、单一变量、足够样本量、随机分配、适当持续时间。\n• 指标体系：主要成功指标（任务完成率）、次要指标（效率、满意度）、监控指标（系统负载、成本）。\n• 特殊考量：冷启动效应、学习曲线影响、长尾场景覆盖、模型漂移监测。\n• 结果分析：统计显著性、分群分析、定性反馈结合、长期影响评估。' },
    { title: 'AI产品的数据策略', tags:['Data','Quality','Governance'], preview:'如何构建和维护高质量的AI训练数据？', answer:'• 数据获取：多样化来源、合规采集、用户贡献激励、合成数据补充。\n• 质量保障：标注一致性检查、覆盖度评估、偏见识别、定期更新机制。\n• 治理流程：数据生命周期管理、访问控制、合规审计、隐私保护措施。\n• 持续优化：错误案例收集、用户反馈整合、模型表现关联分析、数据增强策略。' },
    { title: 'AI产品的多模态交互设计', tags:['Multimodal','UX','Accessibility'], preview:'如何结合文本、语音、视觉创造流畅体验？', answer:'• 模态选择：场景适配性、无缝切换机制、多模态协同增强、降级方案。\n• 交互原则：一致的心智模型、明确的模态状态指示、适当的反馈机制、容错设计。\n• 无障碍考量：替代模态选项、自定义交互偏好、辅助技术兼容、多元用户测试。\n• 技术挑战：模态同步、延迟管理、设备适配、带宽优化。' }
  ],
  'AI Engineer': [
    { title: '实现一个 RAG Pipeline 的最小化设计', tags:['RAG','Vector DB','Eval'], preview:'描述检索、重排、上下文与评测。', answer:'• 检索：BM25+向量混合；重排：Cross-Encoder；\n• 上下文：分块、去重、引用；\n• 评测：任务完成率、基于 LLM 的对比评测、人工抽检。' },
    { title: '模型推理成本优化', tags:['Tokens','Batching','KV Cache'], preview:'降本 30% 怎么做？', answer:'• 架构：批量/多路复用/持久化 KV；\n• 提示工程：压缩、工具调用限制；\n• 监控：每路由成本看板。' },
    { title: '评估多轮对话代理的正确性', tags:['Agents','Eval','Tool'], preview:'设计自动化评测。', answer:'• 指标：任务完成率、轨迹质量、幻觉率、安全性；\n• 方法：合成任务集、Replay、sand-box 工具。' }
  ]
};

export default function Page() {
  const [role, setRole] = useState<'AI PM'|'AI Engineer'>('AI PM');
  const list = useMemo(()=> DATA[role], [role]);
  return (
    <>
      <header className="nav">
        <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:18}}>
          <div className="brand"><div className="logo">A</div><div>Ace.ai <span className="pill">MVP</span></div></div>
          <nav style={{display:'flex',gap:18,alignItems:'center'}}>
            <a href="#questions">题库</a>
            <a href="#mock">Mock 面试</a>
            <a href="#pricing">定价</a>
          </nav>
          <div style={{display:'flex',gap:10}}>
            <button className="btn ghost">登录</button>
            <button className="btn primary" onClick={()=> document.querySelector('#questions')?.scrollIntoView({behavior:'smooth'})}>免费试用</button>
          </div>
        </div>
      </header>

      <main className="container" style={{paddingTop:28}}>
        <section className="hero">
          <div>
            <h1 className="h1">面试就要 <span style={{color:'#86efac'}}>Ace</span>：<br/>AI 行业题库 × 模拟面试 × 专家解析</h1>
            <p className="sub" style={{marginTop:10}}>从 <b>AI PM</b> 与 <b>AI Engineer</b> 起步。刷题、练答、拿反馈，用更少时间拿到 Offer。</p>
            <div className="stack" style={{marginTop:16}}>
              <button className="btn primary" onClick={()=> document.querySelector('#questions')?.scrollIntoView({behavior:'smooth'})}>开始刷题</button>
              <MockModal role={role} />
            </div>
            <p className="sub" style={{marginTop:8,fontSize:12}}>免费用户可查看部分答案与 1 次 Mock；订阅解锁全部内容。</p>
          </div>
          <div className="panel card">
            <div className="row"><strong>实时练习卡片</strong><span className="muted">示意</span></div>
            <div className="qcard" style={{marginTop:10}}>
              <div className="muted" style={{fontSize:12}}>题目</div>
              <div style={{marginTop:4}}>如何在生成式 AI 产品中定义“有用”的评测指标？</div>
              <div style={{marginTop:10}} className="muted">思路（免费节选）</div>
              <ul style={{marginTop:4, paddingLeft:18}}>
                <li>分层指标：质量 / 安全 / 延迟 / 成本。</li>
                <li>离线评测 + 在线实验：A/B + 人审 + 自动化结合。</li>
              </ul>
              <div className="stack" style={{marginTop:10}}><button className="btn">解锁完整答案 →</button></div>
            </div>
          </div>
        </section>

        <section id="questions" style={{marginTop:34}}>
          <div className="row">
            <h2 style={{fontSize:22, fontWeight:800}}>题库（首发）</h2>
            <div className="tabs">
              {(['AI PM','AI Engineer'] as const).map(r => (
                <button key={r} className={`tab ${role===r?'active':''}`} onClick={()=> setRole(r)}>{r}</button>
              ))}
            </div>
          </div>
          <div className="grid" style={{marginTop:14}}>
            {list.map((q,i)=> (
              <article key={i} className="qcard">
                <div className="muted" style={{fontSize:12}}>{role}</div>
                <h3 style={{margin:'4px 0 6px 0'}}>{q.title}</h3>
                <div className="muted">{q.preview}</div>
                <div className="stack" style={{marginTop:10}}>{q.tags.map(t=> <span key={t} className="tag">#{t}</span>)}</div>
                <div className="row" style={{marginTop:12}}>
                  <AnswerModal answer={q.answer} />
                  <MockModal role={role} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="mock" style={{marginTop:34}}>
          <div className="panel card">
            <div className="row"><h2 style={{fontSize:22,fontWeight:800}}>Mock 面试（示意）</h2><MockModal role={role} /></div>
            <p className="sub">AI 面试官随机追问，提交后给出结构化反馈。</p>
          </div>
        </section>

        <section id="pricing" style={{marginTop:34}}>
          <h2 style={{fontSize:22,fontWeight:800}}>定价（MVP）</h2>
          <div className="pricing" style={{marginTop:14}}>
            {[
              {name:'免费', price:'¥0', btn:'免费开始', highlight:false, features:['部分题目答案','1 次 Mock 体验']},
              {name:'月度', price:'¥39', btn:'立即订阅', highlight:true, features:['全部题库答案','无限次 Mock','结构化反馈报告']},
              {name:'年度', price:'¥399', btn:'年付更划算', highlight:false, features:['省 20%','送 1 次专家点评','优先新题库']}
            ].map(p => (
              <div key={p.name} className={`price ${p.highlight?'highlight':''}`}>
                <div className="muted">{p.name}</div>
                <div style={{fontSize:28, fontWeight:800}}>{p.price}</div>
                <div className="divider"></div>
                {p.features.map(f => <div key={f}><span className="check">✔</span>{f}</div>)}
                <div className="divider"></div>
                <button className={`btn ${p.highlight?'primary':''}`} style={{width:'100%'}}>{p.btn}</button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Ace.ai • MVP 预览</footer>
    </>
  );
}
