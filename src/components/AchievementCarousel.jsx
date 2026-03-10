import React from "react";
import "./AchievementCarousel.css";

import img1 from "../images/techmeraki.jpg";
import img2 from "../images/techmeraki.jpg";
import img3 from "../images/techmeraki.jpg";
import img4 from "../images/techmeraki.jpg";
import img5 from "../images/techmeraki.jpg";
import img6 from "../images/techmeraki.jpg";
import img7 from "../images/techmeraki.jpg";
import img8 from "../images/techmeraki.jpg";
import img9 from "../images/techmeraki.jpg";
import img10 from "../images/techmeraki.jpg";

const AchievementCarousel = () => {

const images = [
img1,img2,img3,img4,img5,
img6,img7,img8,img9,img10
];

return (

<section className="achievement-section">

<div className="achievement-header">

<p className="achievement-subtitle">
LEGACY OF SUCCESS
</p>

<h2 className="achievement-title">
Our <span>Achievements</span>
</h2>

<p className="achievement-description">
Discover the milestones, victories, and innovations that define our journey.
</p>

</div>


<div className="achievement-carousel">

{images.map((img,index)=>(
<div key={index} className="achievement-card">

<img src={img} alt="achievement"/>

<div className="achievement-overlay">

<span className="achievement-badge">
ACHIEVEMENT
</span>

<h3>TechMeraki</h3>

<p>Innovation & Hackathon Success</p>

<a href="#">
Explore Story →
</a>

</div>

</div>
))}

</div>

</section>

);

};

export default AchievementCarousel;