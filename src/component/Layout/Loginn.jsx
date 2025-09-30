import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "antd";
import { Box, TextField, Button, Grid, Typography } from '@mui/material';
// import loginimg from '../Images/login-bg.jpg';
import axios from "axios";

function Login() {
  const [formInputs, setFormInputs] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInputs((prev) => ({
      ...prev,
      [name]: value,
      // [name]: name === 'password' ? Number(value) : value,
    }));
  };


  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:3003//logindata', formInputs);

      console.log('Login Response:', response.data);

      const { token, userId } = response.data;
      // if (response.data.userName) {
      //   alert('Login successful!');
      //   navigate('/userdashboard'); // ✅ Redirect to dashboard
      // }

      localStorage.setItem('token', token);
      localStorage.setItem('userId', userId);
      alert('login sucessful!')
      navigate('/applayout');
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Login failed');
    }
  };



  return (
    <>
      <Layout style={{ minHeight: '100vh' }}>
        <Box
          component="form"
          onSubmit={handleLogin}
          sx={{
            maxWidth: 400,
            width: '100%',
            mx: 'auto',
            mt: 10,
            p: 3,
            boxShadow: 5,
            borderRadius: 2,
            backgroundColor: '#f9f9f9'
          }}
        >
          <Typography
            variant="h5"
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold', color: '#333', borderRadius: '10px' }}
          >
            Log In
          </Typography>
          <Grid container >
            {/* spacing={2} */}
            {/* Username */}
            <div style={{marginLeft:'20px'}}>
              <Grid item xs={12}>
              <TextField
                label="UserName"
                variant="outlined"
                fullWidth
                name="username"
                value={formInputs.username}
                required
                onChange={handleChange}
                InputLabelProps={{ style: { color: '#555' } }}
                InputProps={{
                  style: { color: '#333' },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '15px',
                    '& fieldset': { borderColor: '#ccc' },
                    '&:hover fieldset': { borderColor: '#888' },
                    '&.Mui-focused fieldset': { borderColor: '#1976d2' },
                    width: '300px',
                        margin:'13px'
                  },
                }}
              />
            </Grid>

            {/* Password */}
            <Grid item xs={12}>
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                name="password"
                value={formInputs.password}
                onChange={handleChange} 
                required
                InputLabelProps={{ style: { color: '#555' } }}
                InputProps={{
                  style: { color: '#333' },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '15px',
                    '& fieldset': { borderColor: '#ccc' },
                    '&:hover fieldset': { borderColor: '#888' },
                    '&.Mui-focused fieldset': { borderColor: '#1976d2' },
                    width: '300px',
                        margin:'13px'

                  },
                }}
              />
            </Grid>
            </div>

            {/* Submit Button */}
     <div style={{display:'flex' ,marginTop:'5px'}}>
             <Grid item xs={12}>
              <Button
                type="submit"
                color="primary"
                variant="contained"
                fullWidth
                sx={{
                  py: 1,
                  fontSize: 16,
                  marginLeft: '55px',

                  textTransform: 'none',
                  backgroundColor: '#1976d2',
                  borderRadius: '15px',
                  '&:hover': {
                    backgroundColor: '#1565c0',
                  },
                }}
              >
                Log In
              </Button>
              </Grid>
              <Grid item xs={12} >
                <Link to="/user" style={{ color: "blue"  ,marginLeft:'100px'}}>New User</Link>
              </Grid>
     </div>
            
          </Grid>
        </Box>
      </Layout>
    </>
  );
}

export default Login;