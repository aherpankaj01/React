import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// MUI components
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
} from "@mui/material";

const Form = () => {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [data, setData] = useState([]);

  const handleShow = () => {
    nav("/usertable");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const userObj = {
      userName: name,
      userMobile: mobile,
    };

    axios
      .post("http://localhost:3000/user", userObj)
      .then((res) => {
        alert("User created successfully");
        setData([...data, res.data]);
        setName("");
        setMobile("");
      })
      .catch(() => {
        alert("Something went wrong");
      });
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={4} sx={{ padding: 4, marginTop: 5 }}>
        <Typography variant="h4" gutterBottom align="center">
          User Form
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Mobile Number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 2,
            }}
          >
            <Button variant="contained" color="primary" type="submit">
              Submit
            </Button>

            <Button variant="outlined" color="secondary" onClick={handleShow}>
              Show Data
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Form;
