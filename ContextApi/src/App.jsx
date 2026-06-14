import { useContext } from "react";
import "./App.css";
import { data } from "./context/UserContext";
import Card from "./Card";

function App() {
  let name = useContext(data);

  return (
    <>
      <h1>HI i am an APP COMPONENT along with {name}</h1>
      <Card></Card>
    </>
  );
}

export default App;
