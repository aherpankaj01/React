import axios from "axios";
import React, { useEffect, useState } from "react";

const GetAssgnment = () => {
  let [stud, setStud] = useState([]);
  let [loading, isLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://placementstracker-4.onrender.com/api/students")
      .then((res) => {
        setStud(res.data);
        isLoading(false);
      })
      .catch(() => {
        alert("something is wrong");
        isLoading(false);
      });

    if (loading) {
      return <h2>Loading....</h2>;
    }
  });
  return (
    <>
    <div style={}>
        {
            stud.map((s) => {
                return(
                    <div key={s.student_id}> 

                    </div>
                )
            })
        }

    </div>
    </>
  )


};

export default GetAssgnment;
