import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Manifesto from "./components/sections/Manifesto";
import Statistics from "./components/sections/Statistics";
import Projects from "./components/sections/Projects";
import News from "./components/sections/News";
import Events from "./components/sections/Events";
import Gallery from "./components/sections/Gallery";
import Volunteer from "./components/sections/Volunteer";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/layout/ScrollProgress";

function App(){

return(

<>

<ScrollProgress/>

<Navbar/>

<Hero/>

<About/>

<Manifesto/>

<Statistics/>

<Projects/>

<News/>

<Events/>

<Gallery/>

<Volunteer/>

<Contact/>

<Footer/>

</>

);

}

export default App;