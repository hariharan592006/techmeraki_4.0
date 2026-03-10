import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Navbar.css";

import psnaLogo from "../images/logo.png";
import merakiLogo from "../images/techmeraki.jpg";

export default function Navbar() {

  const items = ["Home","About","Events","Rules","Gallery","Contact"];

  const circleRefs = useRef([]);
  const tlRefs = useRef([]);

  useEffect(()=>{

    circleRefs.current.forEach((circle,i)=>{

      const pill = circle.parentElement;
      const label = pill.querySelector(".label");

      gsap.set(circle,{
        scale:0
      });

      const tl = gsap.timeline({paused:true});

      tl.to(circle,{
        scale:1,
        duration:0.35,
        ease:"power3.out"
      });

      tl.to(label,{
        color:"#274b78",
        y:-2,
        duration:0.35
      },0);

      tlRefs.current[i]=tl;

    });

  },[]);

  const enter = i => tlRefs.current[i].play();
  const leave = i => tlRefs.current[i].reverse();

  return (

    <nav className="navbar">

      {/* LEFT LOGOS */}
      <div className="nav-left">

        <img src={psnaLogo} className="psna" alt="psna" />
        <img src={merakiLogo} className="meraki" alt="meraki" />
      </div>

      {/* MENU */}
      <ul className="nav-menu">

        {items.map((item,i)=>(
          <li key={i}>

            <a 
            className="pill"
            onMouseEnter={()=>enter(i)}
            onMouseLeave={()=>leave(i)}
            >

              <span
              className="circle"
              ref={el=>circleRefs.current[i]=el}
              />

              <span className="label">{item}</span>

            </a>

          </li>
        ))}

      </ul>

    </nav>

  )
}