import './App.css';
import Navbar from './Navbar';
import Hero from './Hero';
import Footer from './Footer';
import Projects from './Projects';
import Contact from './Contact';

function App(){
  return(
    <div>
      <Navbar/>
      <Hero/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App;
