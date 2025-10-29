import Contact from "./components/ContactMe/Contact"
import About from "./components/About/About";
import Navbar from "./components/Navbar/Navbar";
import PortFolio from "./components/Portfolio/Portfolio";
import Footer from "./components/Footer/Footer";


function App(){
  
  return <div>
    <Navbar/>
    <PortFolio/>
    <About/>
    <Contact/>
    <Footer/>
    
  </div>
}


export default App;
