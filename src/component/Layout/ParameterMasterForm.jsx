import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  TextField,
  Grid,
  CircularProgress,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Col, Row } from "antd";
import SaveIcon from "@mui/icons-material/Save";
import { useNavigate, useParams } from "react-router-dom";
import Autocomplete from "@mui/material/Autocomplete";
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from "react-router-dom";

const ParameterMasterFrom = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // id for edit mode

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState();
  const [isLoading, setLoading] = useState(false);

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

  const isEditing = !!id;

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUserSelect = (event, value) => {
    setFormData((prev) => ({
      ...prev,
      selectedUser: value ? value.label : '',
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

    setLoading(true);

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

      alert('Submenu saved successfully!');
      navigate('/sidetable');
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="mainpaper myForm mt-3 my-5">
      <Paper
        elevation={7}
        style={{ padding: "12px 0", borderRadius: 12 }}
        className="RegPaper"
      >
        <Grid xs={20} sm={20} md={20} className="head-bg">
          <h4 className="heading head">Role Masterr</h4>
        </Grid>

        <Divider sx={{ borderWidth: 1, borderColor: "black", margin: "10px 0" }} />

        <Box
          component="form"
          sx={{
            "& .MuiTextField-root": { m: "0.1rem", width: "35ch" },
            "& .MuiInputBase-root": { height: 45 },
            "& .MuiFormLabel-root": {
              color: "#003590",
              fontWeight: "600",
              fontSize: 19,
              backgroundColor: "#fff",
              paddingRight: 1,
            },
            padding: 4,
          }}
          noValidate
          autoComplete="off"
        >
          <Row gutter={[32, 32]} style={{ marginBottom: '50px' }}>
            <Col xl={12} md={12} sm={24} xs={24}>
              <TextField
                label="SubMenu Name"
                required
                InputLabelProps={{ shrink: true }}
                value={formData.name}
                onChange={handleChange}
                name="name"
                style={{ width: "100%" }}
              />
            </Col>

           <Col xl={8} md={8} sm={24} xs={24}>
  <Box display="flex" alignItems="center" gap={2}>
    <input
      type="file"
      id="file-upload"
      accept="image/*"
      hidden
      onChange={handleicon} // <-- Your original handler
    />
    <label htmlFor="file-upload">
      <Button
        variant="outlined"
        component="span"
        startIcon={<SaveIcon />}
        
        sx={{
          color: "#003590",
          borderColor: "#003590",
          textTransform: "none",
          '&:hover': { backgroundColor: "#e3f2fd", borderColor: "#003590" },
          fontWeight: 300,
        }}
      >
        Upload Icon
      </Button>
    </label>

    {preview && (
      <div style={{ marginTop: 10, position: 'relative', display: 'inline-block' }}>
        <img
          src={preview}
          alt="Selected icon"
          style={{ maxWidth: 60, maxHeight: 60, borderRadius: 4 }}
        />
        <IconButton
          onClick={() => {
            setFile(null);
            setPreview(null);
          }}
          size="small"
          style={{ position: 'absolute', top: -10, right: 0, background: 'white' }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </div>
    )}
  </Box>
</Col>

          </Row>

          <Row gutter={[32, 32]}>
            <Col xl={12} md={12} sm={24} xs={24}>
              <Autocomplete
                options={userOptions}
                getOptionLabel={(option) => option.label}
                value={userOptions.find((u) => u.label === formData.selectedUser) || null}
                onChange={handleUserSelect}
                renderInput={(params) => (
                  <TextField {...params} label="Select URL" />
                )}
              />
            </Col>
          </Row>
        </Box>

        <Stack direction="row" spacing={2} padding="14px 20px" justifyContent="end">
          <Button
            onClick={handleUpload}
            variant={isLoading ? "outlined" : "contained"}
            size="medium"
            startIcon={
              isLoading ? <CircularProgress size={20} /> : <SaveIcon fontSize="small" />
            }
            disabled={isLoading}
          >
            {isLoading ? (
              <span style={{ color: "#1976d2" }}>
                {isEditing ? "Updating..." : "Saving..."}
              </span>
            ) : (
              isEditing ? "Update" : "Submit"
            )}
          </Button>
           {/* <Row>
            <Col xl={12} md={12} sm={24} xs={24}>
                 <Grid item xs={12} display="flex" justifyContent="center" mt={1}>
                                              <Link to="/rolemaster" style={{ color: "blue" }}>go to submit</Link>
                                            </Grid>
                                </Col>
          
                   
                    </Row> */}
        </Stack>
      </Paper>
    </Container>
  );
};

export default ParameterMasterFrom;







 




