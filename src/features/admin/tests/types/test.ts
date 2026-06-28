export type TestSkill = "reading" | "listening" | "writing" | "speaking" | "fullmock";
export type TestStatus = "draft" | "published" | "archived";

export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string;
}

export interface AdminTest {
  id: string;
  title: string;
  skill: TestSkill;
  level: string;
  durationMinutes: number;
  status: TestStatus;
  questions: TestQuestion[];
}
