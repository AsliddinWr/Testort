"use client";

import type { TestQuestion } from "@/features/admin/tests/types/test";

export function QuestionEditor({ question, onChange, onRemove }: { question: TestQuestion; onChange: (patch: Partial<TestQuestion>) => void; onRemove: () => void }) {
  return (
    <div className="card">
      <div className="field">
        <label>Question</label>
        <textarea className="textarea" value={question.question} onChange={(event) => onChange({ question: event.target.value })} placeholder="Savol matnini yozing" />
      </div>
      <div className="grid grid-4" style={{ marginTop: 12 }}>
        {question.options.map((option, index) => (
          <div className="field" key={index}>
            <label>{String.fromCharCode(65 + index)}</label>
            <input className="input" value={option} onChange={(event) => {
              const next = [...question.options];
              next[index] = event.target.value;
              onChange({ options: next });
            }} />
          </div>
        ))}
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label>Correct answer</label>
        <input className="input" value={question.answer} onChange={(event) => onChange({ answer: event.target.value })} placeholder="A / B / C / D yoki text answer" />
      </div>
      <button className="btn btn-soft" type="button" onClick={onRemove} style={{ marginTop: 12 }}>Remove question</button>
    </div>
  );
}
