import React from "react";
import "./App.css";

function Box({ name = "Kotlin", course = "Developer" }) {
  return (
    <div className="box">
      <h1>{name}</h1>
      <h2>{course}</h2>
    </div>
  );
}

export default Box;
