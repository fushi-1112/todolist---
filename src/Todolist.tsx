import { useState } from "react";

// ตาราง mapping grade → คะแนน
const gradePoints: Record<string, number | null> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
  W: null, // ไม่คิดเกรด
};

type Subject = {
  id: number;
  subject: string;
  grade: string;
  credit: number;
};

function GPAApp() {
  const [subject, setSubject] = useState<string>("");
  const [grade, setGrade] = useState<string>("A");
  const [credit, setCredit] = useState<number>(3);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  // เพิ่มรายวิชา
  const addSubject = () => {
    if (subject.trim() === "" || credit <= 0) return;
    setSubjects([
      ...subjects,
      { id: Date.now(), subject: subject.trim(), grade, credit },
    ]);
    setSubject("");
    setGrade("A");
    setCredit(3);
  };

  // ลบรายวิชา
  const deleteSubject = (id: number) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  // คำนวณ GPA
  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    subjects.forEach((s) => {
      const gp = gradePoints[s.grade];
      if (gp !== null) {
        totalPoints += gp * s.credit;
        totalCredits += s.credit;
      }
    });

    setGpa(totalCredits > 0 ? totalPoints / totalCredits : 0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>My To-do List</h1>

      <input
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="ชื่อวิชา..."
        style={{ marginRight: "10px" }}
      />

      <select
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        style={{ marginRight: "10px" }}
      >
        {Object.keys(gradePoints).map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <input
        type="number"
        value={credit}
        onChange={(e) => setCredit(Number(e.target.value))}
        min={1}
        placeholder="หน่วยกิต"
        style={{ width: "70px", marginRight: "10px" }}
      />

      <button onClick={addSubject}>เพิ่มรายวิชา</button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {subjects.map((s) => (
          <li key={s.id} style={{ margin: "8px 0" }}>
            <span
              style={{
                color: s.grade === "F" ? "red" : "black",
                fontWeight: "bold",
              }}
            >
              {s.subject} ({s.grade}) [{s.credit} หน่วยกิต]
            </span>
            <button
              onClick={() => deleteSubject(s.id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA} style={{ marginTop: "15px" }}>
        คำนวณ GPA
      </button>

      {gpa !== null && (
        <h2 style={{ marginTop: "15px" }}>
          GPA = {gpa.toFixed(2)}
        </h2>
      )}
    </div>
  );
}

export default GPAApp;
// export default Todolist; --- IGNORE ---