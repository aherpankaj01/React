import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

function ConditionalExapmle8() {

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("");
  const [user, setUser] = useState([]);
  const [editIndex, setEditIndex] = useState("");
  const [skills, setSkills] = useState([]);
  const [country, setCountry] = useState("");

  const handleCheckbox = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setSkills([...skills, value]);
    } else {
      setSkills(skills.filter((item) => item !== value));
    }
  };

  const handaleSubmit = (e) => {
    e.preventDefault();

    const newEntry = {
      id: uuidv4(),
      userNmae: name,
      userMobile: mobile,
      userGender: gender,
      userSkills: skills,
      userCountry: country
    };

    if (editIndex !== "") {
      const updatedUsers = [...user];
      updatedUsers[editIndex] = newEntry;
      setUser(updatedUsers);
      setEditIndex("");
    } else {
      setUser((prev) => [...prev, newEntry]);
    }

    setName("");
    setMobile("");
    setGender("");
    setSkills([]);
    setCountry("");
  };

  const editUser = (index) => {
    const selectedUser = user[index];
    setName(selectedUser.userNmae);
    setMobile(selectedUser.userMobile);
    setGender(selectedUser.userGender);
    setSkills(selectedUser.userSkills);
    setCountry(selectedUser.userCountry);
    setEditIndex(index);
  };

  const deleteUser = (index) => {
    const updatedUsers = user.filter((_, i) => i !== index);
    setUser(updatedUsers);
  };

  // 🎨 Styles
  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "40px 10px",
    fontFamily: "Segoe UI"
  };

  const card = {
    maxWidth: "950px",
    margin: "auto",
    background: "#fff",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
  };

  const row = {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "15px"
  };

  const input = {
    flex: "1",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none"
  };

  const sectionTitle = {
    fontWeight: "600",
    marginBottom: "5px"
  };

  const btn = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(45deg, #ff7e5f, #feb47b)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold"
  };

  const table = {
    width: "100%",
    marginTop: "25px",
    borderCollapse: "collapse"
  };

  const th = {
    background: "#667eea",
    color: "white",
    padding: "12px"
  };

  const td = {
    padding: "10px",
    textAlign: "center",
    borderBottom: "1px solid #ddd"
  };

  return (
    <div style={pageStyle}>
      <div style={card}>

        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          🚀 User Management Form
        </h2>

        <form onSubmit={handaleSubmit}>

          {/* Name & Mobile */}
          <div style={row}>
            <input
              style={input}
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              style={input}
              type="tel"
              placeholder="Enter Mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          {/* Gender */}
          <div style={row}>
            <div>
              <div style={sectionTitle}>Gender</div>
              <label>
                <input type="radio" value="Male" checked={gender === "Male"} onChange={(e) => setGender(e.target.value)} /> Male
              </label>
              &nbsp;&nbsp;
              <label>
                <input type="radio" value="Female" checked={gender === "Female"} onChange={(e) => setGender(e.target.value)} /> Female
              </label>
            </div>
          </div>

          {/* Skills */}
          <div style={row}>
            <div>
              <div style={sectionTitle}>Skills</div>
              {["HTML", "CSS", "Java", "JS", "React"].map((skill) => (
                <label key={skill} style={{ marginRight: "10px" }}>
                  <input
                    type="checkbox"
                    value={skill}
                    checked={skills.includes(skill)}
                    onChange={handleCheckbox}
                  /> {skill}
                </label>
              ))}
            </div>
          </div>

          {/* Country */}
          <div style={row}>
            <select
              style={input}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>
          </div>

          {/* Button */}
          <div style={{ textAlign: "center" }}>
            <button style={btn} type="submit">
              {editIndex !== "" ? "Update User" : "Add User"}
            </button>
          </div>
        </form>

        {/* Table */}
        {user.length > 0 && (
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Name</th>
                <th style={th}>Mobile</th>
                <th style={th}>Gender</th>
                <th style={th}>Skills</th>
                <th style={th}>Country</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {user.map((ele, index) => (
                <tr key={index} style={{ background: index % 2 === 0 ? "#f9f9f9" : "#fff" }}>
                  <td style={td}>{ele.id.slice(0, 5)}</td>
                  <td style={td}>{ele.userNmae}</td>
                  <td style={td}>{ele.userMobile}</td>
                  <td style={td}>{ele.userGender}</td>
                  <td style={td}>{ele.userSkills.join(", ")}</td>
                  <td style={td}>{ele.userCountry}</td>
                  <td style={td}>
                    <button
                      style={{ ...btn, background: "#ffc107", marginRight: "5px" }}
                      onClick={() => editUser(index)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...btn, background: "#dc3545" }}
                      onClick={() => deleteUser(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
}

export default ConditionalExapmle8;