import React, { useState } from 'react';
import { Box, TextField, Button, Grid, Typography } from '@mui/material';
import { Layout } from 'antd';
import { Link, useNavigate } from "react-router-dom";
import Autocomplete from '@mui/material/Autocomplete';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
function UserRegistration() {
  const navigate = useNavigate();

  // Dummy user list for the dropdown
  const userOptions = [
    { label: 'Alice Johnson' },
    { label: 'Bob Smith' },
    { label: 'Charlie Brown' },
    { label: 'Diana Prince' },
    { label: 'Ethan Hunt' },
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    selectedUser: '', // store selected user from dropdown
  });

  // Handle text field changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'password' ? Number(value) : value,
    }));
  };

//   🔸 const { name, value } = e.target;
// जब कोई input field में user कुछ टाइप करता है, तो e.target उस input element को represent करता है।

// name: input field का नाम होता है (जैसे "username" या "password")

// value: input field में जो टाइप किया गया है, वो string के रूप में होता है

  // Handle dropdown change
  const handleUserSelect = (event, value) => {
    setFormData((prev) => ({
      ...prev,
      selectedUser: value ? value.label : '',
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://127.0.0.1:3003/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Registration successful');
        setFormData({
          name: '',
          email: '',
          password: '',
          selectedUser: '',
        });
        navigate('/login');
      } else {
        const errorData = await response.json();
        alert(`Registration failed: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to register. Please try again.');
    }
  };

  return (
    <Layout>
      <Box
        sx={{
          maxWidth: 525,
          height: '500px', // or just remove it completely
          mx: 'auto',
          mt: 5,
          p: 3,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: '#f9f9f9',
        }}
      >
        <Typography variant="h5" gutterBottom style={{ paddingLeft: '120px', marginBottom: '30px' }}>
          User Registration
        </Typography>

        <form onSubmit={handleSubmit} style={{paddingLeft:'25px'}}>
          <Grid container spacing={2}>
            {/* Username */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Username"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Grid>

            {/* Password */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Grid>
            {/* Dropdown with users */}
            <Grid item xs={12}>
              <Autocomplete
                disablePortal
                options={userOptions}
                getOptionLabel={(option) => option.label}
                value={userOptions.find(u => u.label === formData.selectedUser) || null}
                onChange={handleUserSelect}
                renderInput={(params) => (
                  <TextField {...params} label="Select User" style={{ width: '216px' }} />
                )}
              />
            </Grid>

            {/* checkbox field */}
            <Grid item xs={12}>
              <Grid container spacing={1} style={{ paddingLeft: '30px'  ,marginBottom:"10px"}}>
                <Grid item xs={6}>
                  <FormGroup>
                    {/* <FormControlLabel control={<Checkbox defaultChecked />} label="Label" /> */}
                    {/* <FormControlLabel disabled control={<Checkbox />} label="Disabled" /> */}
                                        <FormControlLabel required control={<Checkbox />} label="Required" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />

                    <FormControlLabel required control={<Checkbox />} label="Required" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />

                  </FormGroup>
                </Grid>
                <Grid item xs={6} style={{ paddingLeft: '110px' }}>
                  <FormGroup>
                    <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />
                    <FormControlLabel required control={<Checkbox />} label="Required" />

                  </FormGroup>
                </Grid>
              </Grid>
            </Grid>
          
            {/* Submit Button */}
        
          </Grid>
          <Grid item xl={6}>
              <Button type="submit"  variant="contained" color="primary" style={{marginLeft:'39%'}}>
                Register
              </Button>
            </Grid>
             <Grid item xs={12} display="flex" justifyContent="center" mt={1}>
                            <Link to="/submenu" style={{ color: "blue" }}>go to submit</Link>
                          </Grid>
        </form>
      </Box>
    </Layout>
  );
}

export default UserRegistration;
