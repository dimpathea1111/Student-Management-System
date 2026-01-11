import React from 'react';

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0d6efd",
        color: "white",
        padding: "20px 40px",
        textAlign: "center",
        marginTop: "auto",
      }}
    >
      <p>© 2026 StudentMS. All Rights Reserved.</p>
      <div style={{ marginTop: "10px" }}>
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Home</a> |
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Students</a> |
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Add Student</a> |
        <a href="#" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>About</a>
      </div>
    </footer>
  );
}

export default Footer;
