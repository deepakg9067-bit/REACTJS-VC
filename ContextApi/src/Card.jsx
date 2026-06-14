import React, { useContext } from "react";
import { data1 } from "./context/Story";

function Card() {
  let kahani = useContext(data1);
  console.log(kahani);
  return (
    <div className="card">
      <h1>{kahani.name}</h1>
      <p>{kahani.storyLine}</p>
    </div>
  );
}

export default Card;
