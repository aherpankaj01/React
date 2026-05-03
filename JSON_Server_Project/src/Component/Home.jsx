import React, { useState } from "react";
import axios from "axios";

const Home = () => {
  let [name, setName] = useState("");
  let [mobile, setMobile] = useState("");
  let [email, setEmail] = useState("");

  // useEffect(() => {
  //   axios("htpps://dummyjson.com/products").then((res) => {
  //     console.log(res)
  //   })

  // },[])

  let handaleSubmit = () => {
    let userObj = {
      name,
      mobile,
      email,
    };

    userObj.name = "";
    userObj.mobile = "";
    userObj.email = "";

    axios
      .post("http://localhost:3000/users", userObj)
      .then(() => {
        alert("user created");
      })
      .catch(() => {
        alert("error found");
      });
  };

  return (
    <div>
      <h1>Home component</h1>

      <form action="">
        <h1>Form filling....</h1>
        <br />
        <label htmlFor="">Name: </label>
        <input
          type="text"
          placeholder="enter the name: "
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <br /> <br />
        <label htmlFor=""> Mobile</label>
        <input
          type="tel"
          name=""
          id=""
          placeholder="enter the mobile: "
          onChange={(e) => {
            setMobile(e.target.value);
          }}
        />
        <br /> <br />
        <label htmlFor=""> email</label>
        <input
          type="email"
          name=""
          id=""
          placeholder="enter the email: "
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <br />
        <br />
        <button
          onClick={(e) => {
            e.preventDefault();
            handaleSubmit();
          }}
        >
          {" "}
          Submit
        </button>
      </form>
    </div>
  );
};

export default Home;
