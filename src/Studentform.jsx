import { useState } from "react";

const StudentForm = ({ students, setStudents }) => {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: name,
      marks: Number(marks),
    };

    setStudents([...students, newStudent]);

    setName("");
    setMarks("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="student-input"
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="student-input"
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button className="student-button" type="submit">
        Add Student
      </button>
    </form>
  );
};

export default StudentForm;
