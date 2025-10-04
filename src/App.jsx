import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Projects from "./components/Projects"
import Testimonials from "./components/Testimonials"

function App() {
  
  return (
    <div className="w-full overflow-hidden">
      <section id="header"><Header/></section>
      <section id="about"><About/></section>
      <section id="projects"><Projects/></section>
      <section id="testimonials"><Testimonials/></section>
      <section id="contact"><Contact/></section>
      <Footer/>
    </div>
  )
}

export default App
