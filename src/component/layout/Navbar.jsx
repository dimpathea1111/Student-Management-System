// import React from 'react';

// function Navbar() {
//   return (
//     <nav
//       style={{
//         backgroundColor: "#0d6efd",
//         padding: "15px 40px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//       }}
//     >
//       <div
//         style={{
//           color: "white",
//           fontSize: "24px",
//           fontWeight: "bold",
//         }}
//       >
//         StudentMS
//       </div>

//       <ul
//         style={{
//           listStyle: "none",
//           display: "flex",
//           gap: "25px",
//           margin: 0,
//           padding: 0,
//         }}
//       >
//         <li>
//           <a href="/dashboard" style={{ color: "white", textDecoration: "none" }}>
//             Dashboard
//           </a>
//         </li>
//         <li>
//           <a href="/student" style={{ color: "white", textDecoration: "none" }}>
//             CrudStudents
//           </a>
//         </li>
      
//         <li>
//           <a href="/about" style={{ color: "white", textDecoration: "none" }}>
//             About
//           </a>
//         </li>


//         <li>
//           <a href="/register" style={{  textDecoration: "none", backgroundColor:'white', color: "black" , width: 300, height:200}}>
//             Register
//           </a>
//         </li>

//         <li>
//           <a href="/login" style={{ color: "white", textDecoration: "none" }}>
//             Login
//           </a>
//         </li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;


// Navbar.jsx
import React, { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      style={{
        backgroundColor: "#0d6efd",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        StudentMS
      </div>

      <div
        style={{
          display: "none",
          cursor: "pointer",
        }}
        onClick={toggleMenu}
        className="hamburger"
      >
        <div style={{ width: "25px", height: "3px", backgroundColor: "white", margin: "5px 0" }}></div>
        <div style={{ width: "25px", height: "3px", backgroundColor: "white", margin: "5px 0" }}></div>
        <div style={{ width: "25px", height: "3px", backgroundColor: "white", margin: "5px 0" }}></div>
      </div>

      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: isOpen ? "column" : "row",
          gap: "20px",
          margin: 0,
          padding: 0,
          width: isOpen ? "100%" : "auto",
          transition: "all 0.3s",
        }}
        className="nav-links"
      >
        <li>
          <a href="/home" style={linkStyle}>
            Home
          </a>
        </li>
        <li>
          <a href="/crudstudent" style={linkStyle}>
            CrudStudents
          </a>
        </li>
        <li>
          <a href="/about" style={linkStyle}>
            About
          </a>
        </li>
        <li>
          <a
            href="/register"
            style={{
              ...linkStyle,
              backgroundColor: "white",
              color: "black",
              padding: "5px 15px",
              borderRadius: "5px",
            }}
          >
            Register
          </a>
        </li>
       

           <li>
          <a
            href="/login"
            style={{
              ...linkStyle,
              backgroundColor: "white",
              color: "black",
              padding: "5px 15px",
              borderRadius: "5px",
            }}
          >
            Login
          </a>
        </li>
      </ul>

      <style>
        {`
          @media (max-width: 768px) {
            .hamburger {
              display: block;
            }
            .nav-links {
              display: ${isOpen ? "flex" : "none"};
            }
          }
        `}
      </style>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
};

export default Navbar;

