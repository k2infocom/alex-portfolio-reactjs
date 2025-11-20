import './App.css'
import Blog from './Components/Blogs/Blogs'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import Nav from './Components/Nav/Nav'
import Service from './Components/Service/Service'
import Skils from './Components/Skils/Skils'
import Testimonials from './Components/Testimonials/Testimonials'
import Work from './Components/Work/Work'

function App() {

  return (
    <>
        <Nav/>
        <Header/>
        <Service/>
        <Work/>
        <Skils/>
        <Testimonials/>
        <Blog/>
        <Contact/>
        <Footer/>
    </>
  )
}

export default App
