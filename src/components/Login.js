import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Card, CardContent, TextField, Typography, Alert } from '@mui/material';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", { username, password });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setError("");
        navigate("/dashboard");
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <Box className="centerBox">
      <Card variant="outlined" sx={{ minWidth: 350, p: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" fontWeight={600} gutterBottom>Login</Typography>
          <form onSubmit={handleSubmit}>
            <TextField 
              label="Username" 
              variant="outlined" 
              margin="normal" 
              fullWidth 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
            <TextField 
              label="Password" 
              type="password" 
              variant="outlined" 
              margin="normal" 
              fullWidth 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
            {error && <Alert severity="error" sx={{ my: 1 }}>{error}</Alert>}
            <Button color="primary" variant="contained" fullWidth sx={{ mt: 2 }} type="submit">Login</Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
