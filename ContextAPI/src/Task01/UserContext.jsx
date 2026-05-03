import React, { createContext } from "react";

export const userContext = createContext();

function UserDetails({ children }) {
  let user = {
    name: "pankaj",
    age: 25,
  };


  return <userContext.Provider value={user}>{children}</userContext.Provider>;
}
export default UserDetails;
