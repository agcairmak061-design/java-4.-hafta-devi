function StudentList({ students, deleteStudent }) {

  return (
    <div>

      <h2>Öğrenci Listesi</h2>

      <table border="1">

        <thead>
          <tr>
            <th>İsim</th>
            <th>Bölüm</th>
            <th>Sil</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>
                <button onClick={() => deleteStudent(student.id)}>
                  Sil
                </button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentList;