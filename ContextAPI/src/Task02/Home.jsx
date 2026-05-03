import React, { createContext } from "react";

export const userContext = createContext();

function Home({ children }) {
  let user = {
    name: "pankaj",
    age: 25,
  };

  return <userContext.Provider value={user}>{children}</userContext.Provider>;
}

export default Home;


export let userContext= createContext();

let Home=({children})=> {
  let user={
    name:"pankaj",
    age:24
  }

  return <userContext.Provider value={user}>{children} </userContext.Provider>
}