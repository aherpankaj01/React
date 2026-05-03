import axios from "axios";
import React, { useState } from "react";
import {
  Card,
  TextField,
  Button,
  Typography,
  Box,
  Container,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [conformPass, setConformPass] = useState("");

  const nav = useNavigate();

  const handleSignup = () => {
    if (!name || !password || !conformPass) {
      alert("Please fill all fields");
      return;
    }

    if (password !== conformPass) {
      alert("Passwords do not match");
      return;
    }

    const userobj = {
      userName: name,
      userPassword: password,
    };

    axios.post("http://localhost:3000/users", userobj).then(() => {
      alert("Signup successful");
      nav("/");
    });
  };

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <Card sx={{ p: 4, width: "100%", borderRadius: 3, boxShadow: 5 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Register
          </Typography>

          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <TextField
            label="Confirm Password"
            type="password"
            fullWidth
            margin="normal"
            value={conformPass}
            onChange={(e) => setConformPass(e.target.value)}
          />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleSignup}
          >
            Sign Up
          </Button>

          <Button
            variant="text"
            fullWidth
            sx={{ mt: 1 }}
            onClick={() => nav("/")}
          >
            Already have an account? Login
          </Button>
        </Card>
      </Box>
    </Container>
  );
};

export default Register;
