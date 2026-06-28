"use client";

import { useMemo, useState } from "react";
import type { AdminTest, TestQuestion } from "@/features/admin/tests/types/test";
import { uid, validateTest } from "@/features/admin/tests/utils/validators";

const initialTest: AdminTest = {
  id: uid("test"),
  title: "",
  skill: "reading",
  level: "B2",
  durationMinutes: 60,
  status: "draft",
  questions: []
};

export function useTestBuilder() {
  const [test, setTest] = useState<AdminTest>(initialTest);
  const validation = useMemo(() => validateTest(test), [test]);

  function update<K extends keyof AdminTest>(key: K, value: AdminTest[K]) {
    setTest((current) => ({ ...current, [key]: value }));
  }

  function addQuestion() {
    const question: TestQuestion = { id: uid("q"), question: "", options: ["", "", "", ""], answer: "" };
    setTest((current) => ({ ...current, questions: [...current.questions, question] }));
  }

  function updateQuestion(id: string, patch: Partial<TestQuestion>) {
    setTest((current) => ({
      ...current,
      questions: current.questions.map((q) => q.id === id ? { ...q, ...patch } : q)
    }));
  }

  function removeQuestion(id: string) {
    setTest((current) => ({ ...current, questions: current.questions.filter((q) => q.id !== id) }));
  }

  return { test, update, addQuestion, updateQuestion, removeQuestion, validation };
}
