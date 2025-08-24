'use client';
import { useState } from 'react';

export default function MockModal({ role }: { role: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const qs: Record<string, string[]> = {
    'AI PM':['冷启动阶段如何评估推荐效果？','指标短期波动是噪声还是真实变化？','合规与个性化冲突如何权衡？'],
    'AI Engineer':['解释 RAG 与微调的适用边界。','如何在生产中监控并降低幻觉率？','给出一个降低推理延迟的方案。']
  };
  const list = qs[role] || qs['AI PM'];
  return (
    <>
      <button className="btn" onClick={() => { setOpen(true); setIndex(0); setAnswer(''); }}>开始体验</button>
      <div className={`modal ${open ? 'open' : ''}`}>
        <div className="dialog panel">
          <div className="head row"><strong>Mock 面试 · {role}</strong><button className="btn" onClick={() => setOpen(false)}>关闭</button></div>
          <div className="body">
            <div className="muted">逐题作答，提交后生成评分（示意）。</div>
            <div style={{marginTop:10, fontWeight:600}}>{index+1}. {list[index]}</div>
            <textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="在这里作答……" style={{marginTop:8,width:'100%',minHeight:120,borderRadius:12,border:'1px solid rgba(226,232,240,.12)',background:'rgba(255,255,255,.03)',color:'var(--text)',padding:10}} />
            <div className="row" style={{marginTop:10}}>
              <button className="btn" onClick={()=> setIndex(i=> Math.max(0, i-1))}>← 上一题</button>
              <div className="stack">
                <button className="btn" onClick={()=> setIndex(i=> Math.min(list.length-1, i+1))}>下一题 →</button>
                <button className="btn primary" onClick={()=> alert('反馈示意：结构清晰（4/5），覆盖关键点（3.5/5）。')}>提交并评分</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
