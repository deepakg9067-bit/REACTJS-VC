import React from "react";

import Parot from "../assets/Parrot.jpg";

function Hero() {
  return (
    <div className="main">
      <div className="left">
        <img src={Parot} alt="Good Morning" />
      </div>
      <div className="right">
        <h1>Enhance your, photos</h1>
        <p>
          Enhance your photos with our AI-powered photo enhancement tool. Our
          advanced algorithms automatically improve the quality of your images,
        </p>
        <div className="btn">
          <button>Try it now</button>
          <button>Learn more</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
