"use client"

import { useState } from "react"
import { Box, Card, TextField, Button, Typography, InputAdornment, IconButton, Link, Alert } from "@mui/material"
import {
  Search as SearchIcon,
  Visibility,
  VisibilityOff,
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
} from "@mui/icons-material"
import { useNavigate } from "react-router-dom"

// Hardcoded credentials
const VALID_EMAIL = "linsuperadmin@gmail.com"
const VALID_PASSWORD = "lin123"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  // Handle login submission
  const handleLogin = (event) => {
    event.preventDefault()
    setError("")

    // Validate credentials
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      // Store authentication status in localStorage
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userEmail", email)

      // Redirect to dashboard
      navigate("/")
    } else {
      setError("Invalid email or password. Please try again.")
    }
  }

  // Toggle password visibility
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #E0F2FE 0%, #F0F9FF 50%, #FEF3C7 100%)",
        position: "relative",
        overflow: "hidden",
        padding: { xs: 2, sm: 3 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: "10%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "300px",
          height: "300px",
          opacity: 0.6,
          display: { xs: "none", lg: "block" },
        }}
      >
        <img
          src="/cartoon-book-with-character-illustration.jpg"
          alt="Decorative illustration"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </Box>

      <Box
        sx={{
          position: "absolute",
          right: "10%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "350px",
          height: "300px",
          opacity: 0.6,
          display: { xs: "none", lg: "block" },
        }}
      >
        <img
          src="/colorful-buildings-and-trees-illustration.jpg"
          alt="Decorative buildings"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </Box>

      <Card
        sx={{
          width: "100%",
          maxWidth: 500,
          background: "linear-gradient(180deg, #10B981 0%, #059669 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          borderRadius: { xs: 3, sm: 4 },
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            padding: { xs: 2, sm: 2.5, md: 3 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid rgba(255,255,255,0.2)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: { xs: 35, sm: 40 },
                height: { xs: 35, sm: 40 },
                borderRadius: "50%",
                background: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                color: "#10B981",
                fontSize: { xs: "16px", sm: "18px" },
              }}
            >
              MS
            </Box>
            <Typography
              variant="h5"
              sx={{
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: { xs: "18px", sm: "20px", md: "24px" },
                lineHeight: 1.3,
              }}
            >
              Melsoft School
              <br />
              Premium
            </Typography>
          </Box>
          <IconButton sx={{ color: "#FFFFFF" }}>
            <SearchIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box sx={{ padding: { xs: 3, sm: 3.5, md: 4 } }}>
          <Typography
            variant="h4"
            sx={{
              color: "#FFFFFF",
              fontWeight: 700,
              marginBottom: { xs: 2.5, md: 3 },
              fontSize: { xs: "24px", sm: "28px", md: "34px" },
            }}
          >
            Admin Login
          </Typography>

          {error && (
            <Alert severity="error" sx={{ marginBottom: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              type="email"
              placeholder="mpsuperadmin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              sx={{
                marginBottom: 2,
                backgroundColor: "#F3F4F6",
                borderRadius: 2,
                "& .MuiInputBase-input": {
                  fontSize: { xs: "0.875rem", sm: "1rem" },
                  padding: { xs: "12px 14px", sm: "14px 16px" },
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "transparent",
                  },
                  "&:hover fieldset": {
                    borderColor: "transparent",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#FFFFFF",
                  },
                },
              }}
            />

            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePasswordVisibility} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                marginBottom: { xs: 2.5, md: 3 },
                backgroundColor: "#F3F4F6",
                borderRadius: 2,
                "& .MuiInputBase-input": {
                  fontSize: { xs: "0.875rem", sm: "1rem" },
                  padding: { xs: "12px 14px", sm: "14px 16px" },
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "transparent",
                  },
                  "&:hover fieldset": {
                    borderColor: "transparent",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#FFFFFF",
                  },
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: "#F97316",
                color: "#FFFFFF",
                padding: { xs: "12px", sm: "14px" },
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 600,
                textTransform: "none",
                borderRadius: 2,
                marginBottom: 2,
                "&:hover": {
                  backgroundColor: "#EA580C",
                },
              }}
            >
              Sign In
            </Button>
          </form>

          <Link
            href="#"
            underline="none"
            sx={{
              display: "block",
              textAlign: "center",
              color: "#FFFFFF",
              fontSize: { xs: "14px", sm: "16px" },
              marginBottom: { xs: 2.5, md: 3 },
              fontWeight: 500,
            }}
          >
            Forgot Password?
          </Link>

          <Box
            sx={{
              display: "flex",
              gap: { xs: 1.5, sm: 2 },
              justifyContent: "center",
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            <Button
              variant="contained"
              startIcon={<FacebookIcon />}
              sx={{
                flex: 1,
                backgroundColor: "#4267B2",
                color: "#FFFFFF",
                padding: { xs: "10px", sm: "12px" },
                textTransform: "none",
                borderRadius: 2,
                "&:hover": {
                  backgroundColor: "#365899",
                },
              }}
            ></Button>

            <Button
              variant="contained"
              startIcon={<InstagramIcon />}
              sx={{
                flex: 1,
                background: "linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)",
                color: "#FFFFFF",
                padding: { xs: "10px", sm: "12px" },
                textTransform: "none",
                borderRadius: 2,
                "&:hover": {
                  opacity: 0.9,
                },
              }}
            ></Button>
          </Box>
        </Box>
      </Card>
    </Box>
  )
}

export default Login
