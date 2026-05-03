import React, { useEffect, useState } from "react";
import {
  Card,
  TextField,
  Button,
  Typography,
  Box,
  Container,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState([]);

  const nav = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/users").then((res) => {
      setData(res.data);
    });
  }, []);

  const handleLogin = () => {
    if (!name || !password) {
      alert("Please enter username and password");
      return;
    }

    const user = data.find(
      (item) =>
        item.userName.toLowerCase().trim() === name.toLowerCase().trim() &&
        item.userPassword === password.trim(),
    );

    if (user) {
      alert("Login successful");
      nav("/home");
    } else {
      alert("Invalid username or password");
    }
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
            Login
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

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleLogin}
          >
            Login
          </Button>

          <Button
            variant="text"
            fullWidth
            sx={{ mt: 1 }}
            onClick={() => nav("/register")}
          >
            Don't have an account? Sign Up
          </Button>
        </Card>
      </Box>
    </Container>
  );
};

export default Login;
