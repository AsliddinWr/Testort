"use client";

import { useState } from "react";
import { useTestBuilder } from "@/features/admin/tests/hooks/useTestBuilder";
import { saveTest } from "@/features/admin/tests/services/testService";
import { QuestionEditor } from "@/features/admin/tests/components/QuestionEditor";
import type { TestSkill, TestStatus } from "@/features/admin/tests/types/test";

export function TestForm() {
  const { test, update, addQuestion, updateQuestion, removeQuestion, validation } = useTestBuilder();
  const [message, setMessage] = useState("");

  async function handleSave() {
    if (!validation.valid) {
      setMessage(validation.errors[0]);
      return;
    }
    const result = await saveTest(test);
    setMessage(result.message);
  }

  return (
    <section className="grid" style={{ gap: 18 }}>
      {message ? <div className="notice">{message}</div> : null}
      <div className="card">
        <div className="grid grid-3">
          <div className="field"><label>Title</label><input className="input" value={test.title} onChange={(event) => update("title", event.target.value)} placeholder="IELTS Reading Test 1" /></div>
          <div className="field"><label>Skill</label><select className="select" value={test.skill} onChange={(event) => update("skill", event.target.value as TestSkill)}><option value="reading">Reading</option><option value="listening">Listening</option><option value="writing">Writing</option><option value="speaking">Speaking</option><option value="fullmock">Full Mock</option></select></div>
          <div className="field"><label>Status</label><select className="select" value={test.status} onChange={(event) => update("status", event.target.value as TestStatus)}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></div>
          <div className="field"><label>Level</label><input className="input" value={test.level} onChange={(event) => update("level", event.target.value)} /></div>
          <div className="field"><label>Duration</label><input className="input" type="number" min={1} value={test.durationMinutes} onChange={(event) => update("durationMinutes", Number(event.target.value))} /></div>
        </div>
        <div className="hero-actions"><button className="btn btn-soft" type="button" onClick={addQuestion}>+ Add question</button><button className="btn btn-primary" type="button" onClick={handleSave}>Save test</button></div>
      </div>
      {test.questions.length === 0 ? <div className="notice">Hali savol qo'shilmagan. Add question tugmasini bosing.</div> : null}
      {test.questions.map((question) => <QuestionEditor key={question.id} question={question} onChange={(patch) => updateQuestion(question.id, patch)} onRemove={() => removeQuestion(question.id)} />)}
    </section>
  );
}
