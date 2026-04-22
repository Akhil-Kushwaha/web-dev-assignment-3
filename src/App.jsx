import { useState } from "react";
import "./App.css";
import StudentForm from "./Studentform";
import StudentTable from "./Studenttable";
import Summary from "./summary";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Akhil", marks: 89 },
    { id: 2, name: "Parth", marks: 69 },
    { id: 3, name: "Kartavya", marks: 39 },
  ]);

  const updateMarks = (id, newMarks) => {
    const updated = students.map((s) =>
      s.id === id ? { ...s, marks: Number(newMarks) } : s
    );
    setStudents(updated);
  };

  return (
    <div className="container">
      <h1>Student Report Card</h1>

      <StudentForm students={students} setStudents={setStudents} />

      <StudentTable students={students} updateMarks={updateMarks} />

      <Summary students={students} />
    </div>
  );
}

export default App;
