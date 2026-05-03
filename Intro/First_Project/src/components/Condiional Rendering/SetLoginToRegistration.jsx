import React, { useState } from "react";

function SetLoginToRegistration() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(true);

  const toggleForm = () => {
    setIsRegister(!isRegister);
  };

  return (
    <div style={boxStyle}>
      <h1>{isRegister ? "Login Form" : "Registration Form"}</h1>

      <label>Name:</label>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <label>Password:</label>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <div style={flexStyle}>
        <button>
          {isRegister ? "Login" : "Register"}
        </button>

        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            toggleForm();
          }}
        >
          {isRegister ? "Register now..." : "Back to Login"}
        </a>
      </div>
    </div>
  );
}

const boxStyle = {
  height: "500px",
  width: "500px",
  border: "2px solid black",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
};

const flexStyle = {
  display: "flex",
  gap: "10px",
};

export default SetLoginToRegistration;