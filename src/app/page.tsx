import Image from "next/image";
import Hero from "./components/Hero";
import About from "./components/About";
import Header from "./components/Header";
import Projects from "./components/Project";
import TechStack from "./components/tech-stack";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
    <Header />
    <Hero />
    <About />
    <Projects />
    <TechStack />
    <Footer />
    </>
  );
}
