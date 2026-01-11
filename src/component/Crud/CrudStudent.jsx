
import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

function CrudStudent() {
  const [students, setStudents] = useState([
    { id: 1, firstName: "Dhruvi", lastName: "Bhayani", email: "dhruvi@gmail.com" },
    { id: 2, firstName: "Mishva", lastName: "Prajapati", email: "mishva@gmail.com" },
    { id: 3, firstName: "Mansi", lastName: "Isamaliya", email: "mansi@gmail.com" },
    { id: 4, firstName: "Zeel", lastName: "Panchal", email: "zeel@gmail.com" },
  ]);

  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!form.firstName || !form.lastName || !form.email) return;
    const newStudent = { id: Date.now(), ...form };
    setStudents([...students, newStudent]);
    setForm({ firstName: "", lastName: "", email: "" });
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({ firstName: student.firstName, lastName: student.lastName, email: student.email });
  };

  const handleUpdate = () => {
    setStudents(
      students.map((stu) => (stu.id === editingId ? { ...stu, ...form } : stu))
    );
    setEditingId(null);
    setForm({ firstName: "", lastName: "", email: "" });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  const handleView = (student) => {
    alert(`Name: ${student.firstName} ${student.lastName}\nEmail: ${student.email}`);
  };

  return (<>
    <Navbar/>
  
    <div style={{ padding: "20px", maxWidth: "1250px", margin: "auto" }}>
      <h2 style={{ textAlign: "center" }}>Students</h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        marginBottom: "20px",
        justifyContent: "center"
      }}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          style={{ flex: "1 1 150px", padding: "5px" }}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          style={{ flex: "1 1 150px", padding: "5px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ flex: "1 1 200px", padding: "5px" }}
        />
        {editingId ? (
          <button onClick={handleUpdate} style={{ padding: "5px 10px" }}>Update</button>
        ) : (
          <button onClick={handleAdd} style={{ padding: "5px 10px" }}>Add User</button>
        )}
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
          <thead style={{ backgroundColor: "#f5f5f5" }}>
            <tr>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>#</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>First Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Last Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Email</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((stu, index) => (
              <tr key={stu.id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{index + 1}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{stu.firstName}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{stu.lastName}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{stu.email}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px", display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  <button
                    onClick={() => handleView(stu)}
                    style={{ backgroundColor: "#0d6efd", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", flex: "1 1 70px" }}
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleEdit(stu)}
                    style={{ backgroundColor: "#6c757d", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", flex: "1 1 70px" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(stu.id)}
                    style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", flex: "1 1 70px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default CrudStudent;
