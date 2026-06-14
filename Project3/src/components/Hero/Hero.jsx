import React from "react";
import "./Hero.css";
import Card from "../Card/Card";

import lamb from "../../assets/lamb.jpg";
import rangerover from "../../assets/rangerover.jpg";
import rolls from "../../assets/rolls.jpg";

function Hero() {
  return (
    <div className="hero">
      <Card name="Lamborghini" price="Rs 2cr" imageUrl={lamb} />
      <Card name="Range Rover" price="Rs 1.5cr" imageUrl={rangerover} />
      <Card name="Rolls Royce" price="Rs 4cr" imageUrl={rolls} />
    </div>
  );
}

export default Hero;
