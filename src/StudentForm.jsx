import { useState } from "react";

function StudentForm({ addStudent }) {

  const [form, setForm] = useState({
    name: "",
    department: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: form.name,
      department: form.department
    };

    addStudent(newStudent);

    setForm({
      name:"",
      department:""
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Öğrenci Ekle</h2>

      <input
        name="name"
        placeholder="İsim"
        value={form.name}
        onChange={handleChange}
      />

      <br/><br/>

      <input
        name="department"
        placeholder="Bölüm"
        value={form.department}
        onChange={handleChange}
      />

      <br/><br/>

      <button type="submit">Ekle</button>

    </form>
  );
}

export default StudentForm;