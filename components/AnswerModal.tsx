'use client';
import { useState } from 'react';

export default function AnswerModal({ answer }: { answer: string }) {
  const [open, setOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  return (
    <>
      <button className="btn" onClick={() => setOpen(true)}>查看答案（部分免费）</button>
      <div className={`modal ${open ? 'open' : ''}`}>
        <div className="dialog panel">
          <div className="head row"><strong>答案</strong><button className="btn" onClick={() => setOpen(false)}>关闭</button></div>
          <div className="body">
            {!unlocked ? (
              <>
                <div className="muted">答案已锁 🔒</div>
                <div style={{margin:'6px 0 10px 0'}}>升级解锁完整答案与专家解析。</div>
                <div className="row">
                  <button className="btn" onClick={() => setOpen(false)}>稍后</button>
                  <button className="btn primary" onClick={() => setUnlocked(true)}>升级并解锁</button>
                </div>
              </>
            ) : (<pre style={{whiteSpace:'pre-wrap'}}>{answer}</pre>)}
          </div>
        </div>
      </div>
    </>
  );
}
