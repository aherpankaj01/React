import React, { useEffect, useState } from "react";
import axios from "axios";

const Get = () => {
  const [student, setStudent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios("https://placementstracker-4.onrender.com/api/students")
      .then((res) => {
        setStudent(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("error occurs");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={styles.container}>
      {student.map((s) => (
        <div key={s.student_id} style={styles.card}>
          <img
            src={s.personal_info?.profile_image}
            alt="profile"
            style={styles.image}
          />

          <h3>{s.personal_info?.full_name || "N/A"}</h3>

          <p>
            <b>ID:</b> {s.student_id}
          </p>
          <p>
            <b>Gender:</b> {s.personal_info?.gender}
          </p>
          <p>
            <b>DOB:</b> {s.personal_info?.date_of_birth}
          </p>

          <p>
            <b>Dept:</b> {s.academic_info?.department}
          </p>
          <p>
            <b>CGPA:</b> {s.academic_info?.cgpa}
          </p>

          <p>
            <b>Status:</b> {s.placement_status}
          </p>

          <p>
            <b>Skills:</b> {s.skills?.programming?.join(", ") || "N/A"}
          </p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
  card: {
    width: "250px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
  },
};

export default Get;
