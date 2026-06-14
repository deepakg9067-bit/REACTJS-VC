import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  let name = useRef("");
  console.log(name);

  return (
    <>
      <input type="text" ref={name} value={"Ajay Sharma"} />
    </>
  );
}

export default App;
