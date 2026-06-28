import Navbar from './components/layout/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import TechStack from './components/TechStack/TechStack';
import Timeline from './components/Timeline/Timeline';
import Services from './components/Services/Services';
import Contact from './components/Contact/Contact';
import Footer from './components/layout/Footer';
import Chatbot from './components/Chatbot/Chatbot';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Services />
        <Timeline />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}

export default App;
