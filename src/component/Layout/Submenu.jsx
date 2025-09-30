import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Grid, Typography } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import {  useNavigate, useParams } from "react-router-dom";

const Submenu = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Get id from URL params

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState();
  const [formData, setFormData] = useState({
    name: '',
    selectedUser: '',
  });

  const userOptions = [
    { label: '/dashboard' },
    { label: '/about' },
    { label: '/content' },
    { label: '/document' },
    { label: '/information' },
  ];

  // 🟡 Fetch submenu for editing
  useEffect(() => {
    if (id) {
      fetch(`http://127.0.0.1:3003/sidemenumasters/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            name: data.label || '',
            selectedUser: data.path || '',
          });
          setPreview(`http://127.0.0.1:3003/uploadImages/${data.icon}`);
        })
        .catch(err => console.error('Error loading submenu:', err));
    }
  }, [id]);

  const handleUserSelect = (event, value) => {
    setFormData((prev) => ({
      ...prev,
      selectedUser: value ? value.label : '',
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleicon = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!formData.name || !formData.selectedUser) {
      alert('Please fill all required fields');
      return;
    }

    const formDataToSend = new FormData();
    if (file) {
      formDataToSend.append('icon', file);
    }
    formDataToSend.append('label', formData.name);
    formDataToSend.append('path', formData.selectedUser);

    try {
      const url = id
        ? `http://127.0.0.1:3003/sidemenumasters/${id}`
        : 'http://127.0.0.1:3003/sidemenumasters';

      const method = id ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: formDataToSend,
      });

      if (!res.ok) throw new Error('Upload failed');

      // const data = await res.json();
      alert('Submenu saved successfully!');
      navigate('/sidetable');
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload failed!');
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 300,
        mx: 'auto',
        mt: 5,
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
        backgroundColor: '#f9f9f9',
      }}
    >
      <Typography variant="h5" gutterBottom align="center">
        Sub-Menu Form
      </Typography>

      <Grid item xs={12}>
        <TextField
          fullWidth
          label="SubMenu Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </Grid>

      <Grid item xs={12} sx={{ mt: 3 }}>
        <input type="file" name="file" onChange={handleicon} />
        {preview && (
          <img
            src={preview}
            alt="Selected icon"
            width="50px"
            style={{ marginTop: '10px' }}
          />
        )}
      </Grid>

      <Grid item xs={12}>
        <Autocomplete
          disablePortal
          options={userOptions}
          getOptionLabel={(option) => option.label}
          value={userOptions.find((u) => u.label === formData.selectedUser) || null}
          onChange={handleUserSelect}
          renderInput={(params) => (
            <TextField {...params} label="Select URL" sx={{ mt: 2, width: '100%' }} />
          )}
        />
      </Grid>

      <Button
        onClick={handleUpload}
        type="submit"
        color="primary"
        variant="contained"
        fullWidth
        sx={{
          mt: 4,
          py: 1,
          fontSize: 16,
          textTransform: 'none',
          borderRadius: '15px',
          backgroundColor: '#1976d2',
          '&:hover': {
            backgroundColor: '#1565c0',
          },
        }}
      >
        {id ? 'Update' : 'Submit'}
      </Button>
{/* 
      <Grid item xs={12} mt={1}>
        <Link to="/sidetable" style={{ color: "blue" }}>Go to table view</Link>
      </Grid> */}
    </Box>
  );
};

export default Submenu;
