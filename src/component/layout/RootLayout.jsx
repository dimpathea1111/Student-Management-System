// // import React from "react";
// import { Outlet } from "react-router-dom";
// import Navbar from "./Navbar";
// import Footer from "./Footer";


// function RootLayout() {
//   return (<>
// <div>
//      <Navbar/>
//       <main>
//       <Outlet/>
//       </main>
//       <Footer/>
// </div>
     
      
//     </>
 
//   );
// }


// export default  RootLayout;


import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function RootLayout() {
  return (
    <div style={layoutContainer}>
      <Navbar />

      <main style={mainContent}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

// Optional inline styles for layout
const layoutContainer = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
};

const mainContent = {
  flex: 1, // Makes main expand to fill available vertical space
  padding: "20px 30px", // page padding for content
  backgroundColor: "#f5f5f5", // subtle background
};

export default RootLayout;

