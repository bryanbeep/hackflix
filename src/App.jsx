import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Button from "react-bootstrap/Button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-5 text-center">
      <h1>Hackflix 🎬</h1>
      <Button variant="danger">Ver películas</Button>
    </div>
  );
}

export default App;
