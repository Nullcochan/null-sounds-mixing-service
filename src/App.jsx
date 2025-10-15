import { useEffect } from 'react';
import Logo from './components/Logo';
import Hero from './components/Hero';
import About from './components/About';
import Differentiators from './components/Differentiators';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import SectionDivider from './components/SectionDivider';
import './App.css';

function App() {
  useEffect(() => {
    // Simple smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <div className="App">
      <Logo />
      <Hero />
      <About />
      <Differentiators />
      <Portfolio />
      <Pricing />
      <Contact />
    </div>
  );
}

export default App;
