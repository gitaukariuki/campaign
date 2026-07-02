import { motion } from "framer-motion";
import "./Statistics.css";

const stats = [

{
number:"2,500+",
label:"Supporters"
},

{
number:"48",
label:"Community Meetings"
},

{
number:"150",
label:"Youth Volunteers"
},

{
number:"18",
label:"Development Priorities"
}

];

function Statistics(){

return(

<section className="statistics">

<div className="container">

<div className="stats-grid">

{

stats.map((item,index)=>(

<motion.div

key={index}

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

transition={{delay:index*.15}}

className="stat-box"

>

<h2>

{item.number}

</h2>

<p>

{item.label}

</p>

</motion.div>

))

}

</div>

</div>

</section>

)

}

export default Statistics;