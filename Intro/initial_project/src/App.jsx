import { useState } from "react";
import Home from "./Home";
import Profile from "./Profile";

let App = () => {
  const [name, setName] = useState("React");
  const[did, setdid]= useState(Home)

  return (
    <>
      <h1>Hello {name}</h1>
      <button onClick={() => setName("Pankaj")}>Change</button>

      <Home></Home>
      <Profile></Profile>
    </>
  );
};

export default App;