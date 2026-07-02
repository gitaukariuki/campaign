import "./Gallery.css";

const gallery = [

"/images/vote1.jpg",

"/images/vote2.jpg",

"/images/vote3.jpg",

"/images/vote4.jpg",

"/images/vote.jpg",

"/images/vote6.jpg"

];

function Gallery(){

return(

<section
className="gallery">

<div className="container">

<div className="text-center">

<span className="section-tag">

Gallery

</span>

<h2>

Campaign Moments

</h2>

</div>

<div className="gallery-grid">

{

gallery.map((image,index)=>(

<img

key={index}

src={image}

alt="Campaign"

/>

))

}

</div>

</div>

</section>

)

}

export default Gallery;