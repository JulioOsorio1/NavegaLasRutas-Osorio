import React from "react";
import "./App.css";

import NavBar from "./components/NavBar.jsx";
import Home from "./components/Home.jsx";
import Nosotros from "./components/Nosotros.jsx";
import Contacto from "./components/Contacto.jsx";
import Footer from "./components/Footer.jsx";

import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Animales from "./components/Animales.jsx";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/home" element={<Home />} />

        <Route path="/animales" element={<Animales />} />
        <Route path="/animales/detalle/:id" element={<ItemDetailContainer />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
