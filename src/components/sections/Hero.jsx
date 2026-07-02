import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import "./Hero.css";

function Hero() {

    return (

<section
id="home"
className="hero">

<div className="overlay"></div>

<div className="container hero-container">

<motion.div

initial={{opacity:0,x:-50}}

animate={{opacity:1,x:0}}

transition={{duration:1}}

className="hero-left">

<span className="hero-tag">

Campaign 2027

</span>

<h1>

Building a
<br/>

Better
<span> Tebere Ward</span>

</h1>

<p>

Committed to servant leadership,
inclusive development,
empowered youth,
prosperous farmers
and accountable governance.

</p>

<div className="hero-buttons">

<a
href="#manifesto"
className="btn btn-primary">

Read Manifesto

</a>

<a
href="#volunteer"
className="btn btn-outline">

Join Campaign

</a>

</div>

</motion.div>

<motion.div

initial={{opacity:0,x:80}}

animate={{opacity:1,x:0}}

transition={{duration:1.2}}

className="hero-right">

<img
src="/images/candidate.jpg"
alt="Candidate"
/>

<div className="floating-card">

<h2>2500+</h2>

<p>Supporters</p>

</div>

</motion.div>

</div>

<a
href="#about"
className="scroll-down">

<ChevronDown/>

</a>

</section>

    );

}

export default Hero;