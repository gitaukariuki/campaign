import { motion } from "framer-motion";
import {
    Landmark,
    HeartHandshake,
    Sprout,
    Users
} from "lucide-react";

import "./About.css";

const values = [
    {
        icon: <Landmark size={34}/>,
        title: "Integrity",
        text: "Transparent, accountable and honest leadership for every resident."
    },
    {
        icon: <Users size={34}/>,
        title: "Unity",
        text: "Working together across every village and every generation."
    },
    {
        icon: <Sprout size={34}/>,
        title: "Development",
        text: "Practical solutions that improve livelihoods and create opportunities."
    },
    {
        icon: <HeartHandshake size={34}/>,
        title: "Service",
        text: "Leadership that listens, serves and delivers measurable results."
    }
];

function About(){

return(

<section
id="about"
className="about">

<div className="container">

<div className="about-grid">

<motion.div

initial={{opacity:0,x:-60}}
whileInView={{opacity:1,x:0}}
viewport={{once:true}}

className="about-image">

<img
src="/images/candidate.png"
alt="Candidate"
/>

</motion.div>

<motion.div

initial={{opacity:0,x:60}}
whileInView={{opacity:1,x:0}}
viewport={{once:true}}

>

<span className="section-tag">
About the Candidate
</span>

<h2>

Leadership Rooted In
Community

</h2>

<p>

This campaign is built on one simple belief:
real leadership listens first, works together,
and delivers practical development for every
family in Tebere Ward.

</p>

<p>

Our focus is improving agriculture,
creating opportunities for young people,
supporting women,
strengthening education,
improving healthcare,
and ensuring every public resource benefits the people.

</p>

<div className="vision-box">

<h3>Vision</h3>

<p>

A prosperous,
united and empowered Tebere Ward where every family has the opportunity to thrive.

</p>

</div>

<div className="mission-box">

<h3>Mission</h3>

<p>

To provide servant leadership through integrity,
innovation,
accountability
and inclusive development.

</p>

</div>

</motion.div>

</div>

<div className="values-grid">

{values.map((item,index)=>(

<motion.div

key={index}

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

transition={{delay:index*.15}}

className="value-card">

<div className="value-icon">

{item.icon}

</div>

<h3>

{item.title}

</h3>

<p>

{item.text}

</p>

</motion.div>

))}

</div>

</div>

</section>

)

}

export default About;