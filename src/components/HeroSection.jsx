import React, { useEffect, useState } from "react";
import "./HeroSection.css";

export default function HeroSection() {

  const targetDate = new Date("April 14, 2026 00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days:0,
    hours:0,
    minutes:0,
    seconds:0
  });

  useEffect(()=>{

    const timer = setInterval(()=>{

      const now = new Date().getTime();
      const distance = targetDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
      const minutes = Math.floor((distance % (1000*60*60))/(1000*60));
      const seconds = Math.floor((distance % (1000*60))/1000);

      setTimeLeft({days,hours,minutes,seconds});

    },1000);

    return ()=>clearInterval(timer);

  },[]);

  return (

    <section className="hero">

      {/* BACKGROUND SHAPES */}

      <div className="circle big"></div>
      <div className="circle small"></div>
      <div className="circle tiny"></div>

      {/* CONTENT */}

      <div className="hero-content">

        <h3 className="college">
          PSNA College of Engineering and Technology
        </h3>

        <h1 className="title">
          TECH MERAKI 4.0
        </h1>

        <h3 className="dept">
          Department of
        </h3>

        <h2 className="ai">
          ARTIFICIAL INTELLIGENCE & DATA SCIENCE
        </h2>

        {/* COUNTDOWN */}

        <div className="countdown">

          <div className="time-box">
            <h2>{timeLeft.days}</h2>
            <p>Days</p>
          </div>

          <div className="time-box">
            <h2>{timeLeft.hours}</h2>
            <p>Hours</p>
          </div>

          <div className="time-box">
            <h2>{timeLeft.minutes}</h2>
            <p>Minutes</p>
          </div>

          <div className="time-box">
            <h2>{timeLeft.seconds}</h2>
            <p>Seconds</p>
          </div>

        </div>

      </div>

    </section>

  );
}