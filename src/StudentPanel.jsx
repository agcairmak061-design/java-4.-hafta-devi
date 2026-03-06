import { useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

function StudentPanel() {

  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents(prev => [...prev, student]);
  };

  const deleteStudent = (id) => {
    const filtered = students.filter(s => s.id !== id);
    setStudents(filtered);
  };

  return (
    <div style={{display:"flex", gap:"40px", padding:"30px"}}>

      <StudentForm addStudent={addStudent} />

      <StudentList students={students} deleteStudent={deleteStudent} />

    </div>
  );
}

export default StudentPanel;