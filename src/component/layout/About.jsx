import React from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

function About() {
  return (
    <>
    
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "#0d6efd", marginBottom: "20px" }}>About Us</h1>

      <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#333" }}>
        The <strong>Student Management System (SMS)</strong> is a comprehensive,
        web-based platform designed to simplify and streamline educational
        administration. It centralizes student data in one secure system,
        allowing institutions to manage academic and administrative tasks
        efficiently.
      </p>

      <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#333" }}>
        SMS automates essential processes such as student admissions, attendance
        tracking, grading, and performance monitoring. This reduces manual work,
        minimizes errors, and saves valuable time for administrators and
        teachers.
      </p>

      <h3 style={{ marginTop: "30px", color: "#0d6efd" }}>Key Features</h3>
      <ul style={{ fontSize: "17px", lineHeight: "1.8", color: "#333" }}>
        <li>Centralized student information management</li>
        <li>Automated attendance and grading system</li>
        <li>Role-based access for students, teachers, and admins</li>
        <li>Improved communication and transparency</li>
        <li>User-friendly and secure platform</li>
      </ul>
    </div>

    <Footer/>
    </>
  );
}

export default About;
