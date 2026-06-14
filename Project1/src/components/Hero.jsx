import React from "react";
import flower from "../assets/flower.webp";
import butterfly from "../assets/butterfly.webp";
import koa from "../assets/koa.webp";

function Hero() {
  return (
    <div className="hero">
      <img src={flower} alt="" width="300px" />
      <img src={butterfly} alt="" width="300px" />
      <img src={koa} alt="" width="300px" />
    </div>
  );
}

export default Hero;
