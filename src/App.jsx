// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import About from "./pages/About.jsx"
import Header from "./components/Header.jsx"
import HeroSection from "./components/HeroSection.jsx"
import LogoTitle from "./components/LogoTitle.jsx"
import Section from "./components/Section.jsx"
import HeroNoImage from "./components/HeroNoImage.jsx"
import Footer from "./components/Footer.jsx"

export default function App(){
  return (
    <BrowserRouter>
      <Header />
      <HeroSection />
      <LogoTitle />
      <Section />
      <HeroNoImage />
      <Footer />
      
    </BrowserRouter>
  )
}
