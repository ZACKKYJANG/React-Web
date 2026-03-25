import {Routes , Route} from "react-router-dom"


//Page
import Home from "./Pages/home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Services from "./Pages/Services"
import Blog from "./Pages/Blog"
import Post from "./Pages/Post"

//Components
import Navbar from "./Component/Navbar"
import Footer from "./Component/Footer"

function App() {
 

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/blog/post/:id" element={<Post/>}/>
      </Routes>

      <Footer />  
    </div>
  )
}

export default App
