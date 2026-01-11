

import React, { useState } from "react";
import Footer from "../layout/Footer";
import Navbar from "../layout/Navbar";

function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    profile: null,
  });

  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profile") {
      const file = files[0];
      setForm({ ...form, profile: file });
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = form;

    if (!firstName || !lastName || !email || !password) {
      setMessage("Please fill in all fields!");
      return;
    }

    console.log("Registered user:", form);
    setMessage(`User ${firstName} ${lastName} registered successfully!`);
    setForm({ firstName: "", lastName: "", email: "", password: "", profile: null });
    setPreview(null);
  };

  return (
   
    <div style={styles.container}>
      <h2>Register</h2>
      <form style={styles.form} onSubmit={handleSubmit}>
        {/* Inputs */}
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={styles.input}
        />

        <div style={{ flex: "1 1 100%", marginBottom: "10px", textAlign: "center" }}>
          <input type="file" name="profile" accept="image/*" onChange={handleChange} />
          {preview && <img src={preview} alt="Profile Preview" style={styles.preview} />}
        </div>

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>

      {message && <p style={styles.message}>{message}</p>}

      {/* Responsive Styles */}
      <style>
        {`
          @media (max-width: 1024px) {
            form {
              gap: 8px;
            }
            input {
              flex: 1 1 48% !important;
            }
          }

          @media (max-width: 768px) {
            form {
              flex-direction: column !important;
              gap: 10px !important;
            }
            input, button {
              flex: 1 1 100% !important;
              margin-bottom: 10px !important;
            }
          }

          @media (max-width: 480px) {
            .container h2 {
              font-size: 1.5rem !important;
            }
            input, button {
              font-size: 1rem !important;
            }
            img {
              width: 200px !important;
              height: 200px !important;
            }
          }
        `}
      </style>
    </div>

  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "20px",
  },
  input: {
    flex: "1 1 45%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "1rem",
  },
  button: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#0d6efd",
    color: "white",
    cursor: "pointer",
    flex: "1 1 100%",
    fontSize: "1rem",
  },
  message: {
    marginTop: "15px",
    color: "green",
    fontWeight: "bold",
    textAlign: "center",
  },
  preview: {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "50%", // Makes it fully round
    border: "2px solid #0d6efd",
    marginTop: "10px",
  },
};

export default Register;
