import { Calendar } from "lucide-react";
import "./News.css";

const news = [

{
title:"Campaign officially launched",

date:"12 July 2026",

image:"/images/news1.jpg"

},

{
title:"Meeting with youth leaders",

date:"20 July 2026",

image:"/images/news2.jpg"

},

{
title:"Community tree planting",

date:"25 July 2026",

image:"/images/news3.jpg"

}

];

function News(){

return(

<section
id="news"
className="news">

<div className="container">

<div className="text-center">

<span className="section-tag">

Latest News

</span>

<h2>

Campaign Updates

</h2>

</div>

<div className="news-grid">

{

news.map((item,index)=>(

<div
className="news-card"
key={index}>

<img
src={item.image}
alt={item.title}
/>

<div className="news-body">

<small>

<Calendar size={15}/>

{" "}

{item.date}

</small>

<h3>

{item.title}

</h3>

<p>

Read the latest updates from the campaign.

</p>

</div>

</div>

))

}

</div>

</div>

</section>

)

}

export default News;