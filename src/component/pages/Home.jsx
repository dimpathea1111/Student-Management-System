

import React from "react";
import { RxHeight } from "react-icons/rx";
import { Link } from "react-router-dom";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

function Home() {
  return (
    <><Navbar/>
    <div style={{ ...containerStyle, padding: "0 30px" }}>

      <header style={{
        ...heroStyle,
        backgroundImage: "url('https://images.stockcake.com/public/c/b/7/cb78470a-5c15-4eed-a76f-aaab7a48b515_large/students-studying-together-stockcake.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        borderRadius: "10px",
        minHeight: "500px",
        flexWrap: "wrap",
        padding: "80px 20px"
      }}>
        <div style={{
          ...heroTextStyle,
          backgroundColor: "rgba(0,0,0,0.5)",
          padding: "30px",
          borderRadius: "10px",
          maxWidth: "600px",
          flex: "1 1 300px"
        }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
            Welcome to the new way <span style={{ color: "#ffd700" }}>StudentMS</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.5" }}>
            Efficiently manage all your student data with easy-to-use tools for CRUD, dashboards, reporting, and team collaboration.
          </p>
          <div style={buttonContainer}>
            <Link to="/register" style={buttonPrimary}>Register</Link>
            <Link to="/login" style={buttonSecondary}>Login</Link>
          </div>
        </div>
      </header>

      <section style={aboutSection}>
        <h2 style={sectionTitle}>About Our Project</h2>
        <p style={sectionText}>
          StudentMS is a modern Student Management System designed to streamline the way educational institutions manage their student data. From registration to reporting, our platform provides an intuitive interface for administrators, teachers, and students. With a responsive design and secure login, it ensures easy access anywhere.
        </p>
      
      </section>

      <section style={featuresSection}>
        <h2 style={sectionTitle}>Key Features</h2>
        <div style={featuresContainer}>
          <FeatureCard title="Manage Students" description="Add, edit, delete, and track all students easily." />
          <FeatureCard title="Dashboard Overview" description="Interactive charts and statistics give you a quick overview." />
          <FeatureCard title="Secure Login" description="Multiple user roles with secure authentication." />
          <FeatureCard title="Team Collaboration" description="Teachers and staff can work together on student data." />
          <FeatureCard title="Reporting Tools" description="Generate detailed reports for students and staff." />
          <FeatureCard title="Notifications" description="Receive real-time notifications for updates." />
          <FeatureCard title="Responsive Design" description="Access your data from desktop, tablet, or mobile." />
        </div>
      </section>

 

      <section style={gallerySection}>
        <h2 style={sectionTitle}>Student Team Work</h2>
        <p style={sectionText}>Here are some snapshots of our team working together on StudentMS:</p>
        <div style={galleryContainer}>
          <GalleryCard photo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSquC6os4hUIuqrUFBg0FiIMFJraboO-61c5JhWoFCH2Q&s" />
          <GalleryCard photo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReWan9oEpyKpU-7UHhS_A1k5KYlwtBl-X_7w&s" title="Coding Together" />
          <GalleryCard photo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReWan9oEpyKpU-7UHhS_A1k5KYlwtBl-X_7w&s" title="Testing Module" />
          <GalleryCard photo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQinPa5QTHtQk_muWz6FiSISFE7KaVshB2HU_0WSUw-6g&s" title="Design Brainstorm" />
          <GalleryCard photo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuiRqKuU_X9hdwtFXdaG78vZ3ExHw0D0KlgQ&s" title="Demo Presentation" />
        </div>
      </section>

      <section style={newsSection}>
        <h2 style={sectionTitle}>Latest Updates</h2>
        <div style={newsContainer}>
          <NewsCard title="Open Day 2026" date="January 15, 2026" description="Join us to see how our Student Management System can help your organization." />
          <NewsCard title="New Dashboard Features" date="January 10, 2026" description="Dashboard now includes interactive charts and student analytics." />
          <NewsCard title="Team Wins Hackathon" date="December 20, 2025" description="Our team won the university hackathon with StudentMS project." />
          <NewsCard title="Mobile App Coming" date="January 5, 2026" description="A mobile version of StudentMS is under development for iOS and Android." />
        </div>
      </section>

    
    </div>
    <Footer/>
    </>
  );
}


const FeatureCard = ({ title, description }) => (
  <div style={featureCard}>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const TeamCard = ({ name, role, photo }) => (
  <div style={teamCard}>
    <img src={photo} alt={name} style={{ width: "100%", borderRadius: "50%" }} />
    <h4 style={{ marginTop: "10px" }}>{name}</h4>
    <p style={{ color: "#666" }}>{role}</p>
  </div>
);

const GalleryCard = ({ photo, title }) => (
  <div style={galleryCard}>
    <img src={photo} alt={title} style={{ width: "100%", borderRadius: "10px" }} />
    <h4 style={{ marginTop: "10px", textAlign: "center" }}>{title}</h4>
  </div>
);

const NewsCard = ({ title, date, description }) => (
  <div style={newsCard}>
    <h4>{title}</h4>
    <small style={{ color: "#666" }}>{date}</small>
    <p>{description}</p>
  </div>
);


const containerStyle = { fontFamily: "Arial, sans-serif", color: "#333" };

const heroStyle = { display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "20px", borderRadius: "10px" };

const heroTextStyle = { flex: "1", minWidth: "300px" };

const buttonContainer = { display: "flex", gap: "15px", marginTop: "20px", flexWrap: "wrap" };

const buttonPrimary = { padding: "10px 25px", backgroundColor: "#0d6efd", color: "white", textDecoration: "none", borderRadius: "5px", fontWeight: "bold" };

const buttonSecondary = { padding: "10px 25px", backgroundColor: "transparent", color: "#0d6efd", border: "2px solid #0d6efd", textDecoration: "none", borderRadius: "5px", fontWeight: "bold" };

const aboutSection = { padding: "50px 0" };
const sectionTitle = { textAlign: "center", fontSize: "2rem", marginBottom: "20px" };
const sectionText = { textAlign: "center", fontSize: "1.1rem", maxWidth: "800px", margin: "0 auto 20px auto", lineHeight: "1.6" };

const featuresSection = { padding: "50px 0" };
const featuresContainer = { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" };
const featureCard = { flex: "1 1 250px", padding: "20px", backgroundColor: "white", borderRadius: "8px", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", textAlign: "center", minWidth: "250px" };

const teamCard = { flex: "1 1 200px", textAlign: "center", padding: "20px", backgroundColor: "white", borderRadius: "8px", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", minWidth: "180px" };

const gallerySection = { padding: "50px 0" };
const galleryContainer = { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" };
const galleryCard = { flex: "1 1 250px", padding: "10px", minWidth: "100px" };

const newsSection = { padding: "50px 0" };
const newsContainer = { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" };
const newsCard = { flex: "1 1 250px", padding: "20px", backgroundColor: "white", borderRadius: "8px", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", minWidth: "250px" };


export default Home;
