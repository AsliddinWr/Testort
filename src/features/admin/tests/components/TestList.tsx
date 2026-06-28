"use client";

import { useEffect, useState } from "react";
import { listTests } from "@/features/admin/tests/services/testService";
import type { AdminTest } from "@/features/admin/tests/types/test";

export function TestList() {
  const [tests, setTests] = useState<AdminTest[]>([]);

  useEffect(() => { listTests().then(setTests); }, []);

  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Title</th><th>Skill</th><th>Level</th><th>Duration</th><th>Status</th></tr></thead>
        <tbody>
          {tests.map((test) => (
            <tr key={test.id}>
              <td>{test.title}</td>
              <td>{test.skill}</td>
              <td>{test.level}</td>
              <td>{test.durationMinutes} min</td>
              <td><span className={`badge ${test.status === "published" ? "green" : test.status === "draft" ? "orange" : "red"}`}>{test.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
