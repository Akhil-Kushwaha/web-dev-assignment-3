const StudentTable = ({ students, updateMarks }) => {
  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Marks</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {students.map((s) => {
          const status = s.marks >= 40 ? "Pass" : "Fail";

          return (
            <tr key={s.id}>
              <td>{s.name}</td>

              <td>
                <input
                  className="marks-input"
                  type="number"
                  value={s.marks}
                  onChange={(e) => updateMarks(s.id, e.target.value)}
                />
              </td>

              <td className={s.marks >= 40 ? "status-pass" : "status-fail"}>
                {status}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default StudentTable;
