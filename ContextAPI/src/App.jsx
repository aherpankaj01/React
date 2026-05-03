import React from "react";
import UserDetails from "./Task01/UserContext";
import User from "./Task01/User";
import Home from "./Task02/Home";
import Use from "./Task02/Use";

const App = () => {
  return (
    <div>
      {/* <UserDetails>
        <User />
      </UserDetails> */}
      <Home>
        <Use />
      </Home>
    </div>
  );
};

export default App;
