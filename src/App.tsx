import { BrowserRouter, Route, Routes,  } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

function Home(){
  return (
    <>
    <section id="About">
    <About />
    </section>
    
    <section id="Projects">
    <Projects />
    </section>

    <section id="Contact">
    <Contact />
    </section>
    
    
    </>
  )

}

function App() {
  
  return (
    <>
    <Navbar />
    <About />
    <Projects />
    <Contact />
    
    
    </>
  );
}

export default App
