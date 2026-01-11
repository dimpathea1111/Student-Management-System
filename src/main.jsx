

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import CrudStudent from "./component/Crud/CrudStudent";
import Login from "./component/auth/Login";
import Footer from "./component/layout/Footer";
import About from "./component/layout/About";
import Register from "./component/register/Regester";
import Home from "./component/pages/Home";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App/>} />
      <Route path="/home" element={<Home/>} />
      <Route path="/about" element={<About/>} />      
      <Route path="/crudstudent" element={<CrudStudent/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
    <Route path="/footer" element={<Footer/>} />
    </Routes>
  </BrowserRouter>,
);

