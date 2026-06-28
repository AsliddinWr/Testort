import type { AdminTest } from "@/features/admin/tests/types/test";

export function validateTest(test: AdminTest) {
  const errors: string[] = [];
  if (!test.title.trim()) errors.push("Test title majburiy.");
  if (test.durationMinutes < 1) errors.push("Duration 1 daqiqadan kam bo'lmasin.");
  if (!test.level.trim()) errors.push("Level majburiy.");
  test.questions.forEach((q, index) => {
    if (!q.question.trim()) errors.push(`Question ${index + 1} matni bo'sh.`);
    if (!q.answer.trim()) errors.push(`Question ${index + 1} javobi bo'sh.`);
  });
  return { valid: errors.length === 0, errors };
}

export function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}
