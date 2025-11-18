import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Box, Button, Card, CardContent, TextField, Typography, Alert } from '@mui/material';

function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/api/users",
        { name, email, role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/dashboard");
    } catch (err) {
      setError("Could not add user. Please check details.");
    }
  };

  return (
    <Box className="centerBox">
      <Card variant="outlined" sx={{ minWidth: 350, p: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" fontWeight={600} gutterBottom>Add User</Typography>
          <form onSubmit={handleSubmit}>
            <TextField 
              label="Name" 
              variant="outlined" 
              margin="normal" 
              fullWidth 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
            <TextField 
              label="Email" 
              type="email" 
              variant="outlined" 
              margin="normal" 
              fullWidth 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
            <TextField 
              label="Role" 
              variant="outlined" 
              margin="normal" 
              fullWidth 
              value={role} 
              onChange={e => setRole(e.target.value)} 
              required 
            />
            {error && <Alert severity="error" sx={{ my: 1 }}>{error}</Alert>}
            <Button color="primary" variant="contained" fullWidth sx={{ mt: 2 }} type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default UserForm;
