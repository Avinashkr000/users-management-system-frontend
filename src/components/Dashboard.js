import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Box, Button, Card, CardContent, Typography, Avatar, Grid } from "@mui/material";
import PersonAddIcon from '@mui/icons-material/PersonAdd';

function Dashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8080/api/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch {
        navigate("/");
      }
    };
    fetchUsers();
  }, [navigate]);

  return (
    <Box sx={{ pt: 8, px: 2, maxWidth: 800, mx: "auto" }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight={600}>User Management</Typography>
        <Link to="/add-user" style={{ textDecoration: "none" }}>
          <Button startIcon={<PersonAddIcon />} variant="contained" color="primary">Add User</Button>
        </Link>
      </Box>
      <Grid container spacing={2}>
        {users.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <Card variant="outlined" sx={{ my: 1 }}>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
                    {user.name?.charAt(0) || "U"}
                  </Avatar>
                  <Box>
                    <Typography fontWeight={600}>{user.name}</Typography>
                    <Typography color="text.secondary">{user.email}</Typography>
                    <Typography color="text.secondary" fontSize={13}>Role: {user.role}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Dashboard;
