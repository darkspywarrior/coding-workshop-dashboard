import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const response = await API.post("/login", {
        email,
        password,
      });

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          padding: "40px",
          borderRadius: "20px",
          backgroundColor: "#111827",
          border: "1px solid #1E293B",
        }}
      >

        <Typography
          variant="h4"
          align="center"
          sx={{
            mb: 4,
            color: "#F8FAFC",
          }}
        >
          Welcome Back
        </Typography>

        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            label="Email"
            onChange={(e) =>
              setEmail(e.target.value)
            }

            InputLabelProps={{
              style: { color: "#94A3B8" },
            }}

            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",

                "& fieldset": {
                  borderColor: "#334155",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            type="password"
            label="Password"

            onChange={(e) =>
              setPassword(e.target.value)
            }

            InputLabelProps={{
              style: { color: "#94A3B8" },
            }}

            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",

                "& fieldset": {
                  borderColor: "#334155",
                },
              },
            }}
          />
        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={handleLogin}

          sx={{
            py: 1.5,
            borderRadius: "12px",
            backgroundColor: "#2563EB",

            "&:hover": {
              backgroundColor: "#1D4ED8",
            },
          }}
        >
          Login
        </Button>

      </Paper>
    </Container>
  );
}

export default Login;