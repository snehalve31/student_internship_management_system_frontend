import {
  Box, Button, Divider, Stack, TextField, Grid, Autocomplete, Paper
} from "@mui/material";
import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import { Col, Row } from "antd";
import SaveIcon from "@mui/icons-material/Save";
import DescriptionIcon from "@mui/icons-material/Description";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { useParams } from "react-router-dom";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,

// } from "@mui/material";
const languages = [{ label: 'php' }, { label: 'react' }];

const Form = () => {

  const navigate = useNavigate();
  const { id } = useParams();

  // const { parameterId } = useParams();

  // const [selectedDate, setSelectedDate] = useState(null);
  const [birthd, setBirthd] = useState(null);
  const [joining, setJoining] = useState(null);
  const [registrationd, setRegistrationd] = useState(null);
  const [specializations, setSpecializations] = useState([]);

  const [regData, setRegData] = useState({
    sname: "",
    mobileno: "",
    email: "",
    lang: "",
    secondmobileno: "",
    address: "",
    month: '',
    amount: '',
  });
  const [isLoading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [newStudent, setNewStudent] = useState("");
  const [nameOptions, setNameOptions] = useState([]);

  const handleSave = async () => {
    // ✅ Convert birthd string to timestamp
    // const birthDate = new Date(birthd);
    // const birthTimestamp = birthDate.getTime();
    const joinDate = new Date(joining);
    const joinTimestamp = joinDate.getTime();
    const regDate = new Date(registrationd);
   const data = {
  sname: regData.sname,
  mobileno: Number(regData.mobileno),
  email: regData.email,
  secondmobileno: Number(regData.secondmobileno),
  lang: regData.lang,
  fkspeid: regData.fkspeid,
  month: Number(regData.month),
  amount: Number(regData.amount),
  address: regData.address,
  birthdate: birthd || null,                      // 🟢 Raw string
  joininigdate: joining || null,              // 🟢 Raw string (e.g. "2025-07-21")
  regisdate: registrationd || null            // 🟢 Raw string
};
 console.log(" Submitting data:", data); // ADD THIS LINE
    try { 
      if (id) {
        // 🔁 Update student if editing
        await axios.put(`http://127.0.0.1:3003/studentdata/${id}`, data);
        alert("✅ Data successfully submitted!");
      } else {
        // 🆕 Create new student
        await axios.post("http://127.0.0.1:3003/studentdata", data);
        alert("✅ Data successfully submitted!");
        console.log("Saving student with data:", data);

      }

    } catch (err) {
      console.error("Save failed", err);
      toast.error("Something went wrong.");
    }

  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Allow only digits for mobile
    if (name === "mobileno" && !/^\d*$/.test(value)) return;

    // Allow only month 1 to 12
    if (name === "month" && (value === "" || (/^\d{1,2}$/.test(value) && +value >= 1 && +value <= 12))) {
      setRegData((prev) => ({ ...prev, [name]: value }));
      return;
    }
    // Allow only 2 decimal places for amount
    setRegData({ ...regData, [name]: value });
  };


  useEffect(() => {
    if (id) {
      axios.get(`http://127.0.0.1:3003/studentdata/${id}`)
        .then((res) => {
          const data = res.data;

          // Set date values properly from timestamps
          setBirthd(data.birthdate ? new Date(data.birthdate).toISOString().split("T")[0] : "");
          setJoining(data.joininigdate ? new Date(data.joininigdate).toISOString().split("T")[0] : "");
          setRegistrationd(data.regisdate ? new Date(data.regisdate).toISOString().split("T")[0] : "");

          // Set other fields
          setRegData({
            sname: data.sname || "",
            mobileno: data.mobileno?.toString() || "",
            lang: data.lang || "",
            month: data.month?.toString() || "",
            amount: data.amount?.toString() || "",
            secondmobileno: data.secondmobileno?.toString() || "",
            email: data.email || "",
            address: data.address || "",
            fkspeid: data.fkspeid || "",  // ✅ add this line

          });
        })
        .catch((err) => console.error("Failed to fetch data:", err));
    }
  }, [id]);
  const [formData, setFormData] = useState({
    fkspeid: '',
  });

  // 🟢 Load specialization data from API
  useEffect(() => {
    axios.get("http://127.0.0.1:3003/specializations") // your backend endpoint
      .then((res) => {
        console.log("👉 Specializations fetched:", res.data); // 👈 paste this result
        setSpecializations(res.data); // [{speid, language}, ...]
      })
      .catch((err) => {
        console.error("Failed to fetch specialization data", err);
      });
  }, []);
  // 🟢 Handle dropdown change
  const handleSpecializationChange = (event, value) => {
    setFormData(prev => ({
      ...prev,
      fkspeid: value ? value.speid : ""
    }));

    setRegData(prev => ({
      ...prev,
      lang: value ? value.lang : ""
    }));
  };

  return (
    <Container fluid className="mainpaper myForm mt-3 my-5">
      <Paper elevation={7} style={{ padding: "12px 0", borderRadius: 12 }}>
        <Grid xs={12} className="head-bg">
          <h3 className="heading head" style={{marginLeft:'20px'}}> Student Registration</h3>
        </Grid>
        <Divider sx={{ borderWidth: 1, borderColor: "black", margin: "10px 0" }} />
        <Box component="form"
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
            "& .MuiTypography-root": {
              fontSize: 12,
            },
            padding: 4,
          }}
          noValidate
          autoComplete="off">
          <Row gutter={[32, 32]}>
            <Col xl={12} md={12} sm={12}><TextField label="Name" name="sname" required InputLabelProps={{ shrink: true }} style={{ width: "100%" }}
              fullWidth inputProps={{ maxLength: 100 }} value={regData.sname} onChange={handleInputChange} /></Col>
            <Col xl={12} md={12} sm={12}><TextField label="Mobile No" name="mobileno" required InputLabelProps={{ shrink: true }} style={{ width: "100%" }}
              fullWidth inputProps={{ maxLength: 10 }} value={regData.mobileno} onChange={handleInputChange} /></Col>
          </Row>

          <Row gutter={[32, 32]}>
            <Col xl={12} md={12} sm={12} style={{ marginTop: '50px' }}><TextField label="Email" name="email" required InputLabelProps={{ shrink: true }} style={{ width: "100%" }}
              fullWidth value={regData.email} onChange={handleInputChange} /></Col>
            <Col xl={12} md={12} sm={12} style={{ marginTop: '50px' }}><TextField label="Second Mobile Number" name="secondmobileno" required InputLabelProps={{ shrink: true }} style={{ width: "100%" }}
              fullWidth inputProps={{ maxLength: 10 }} value={regData.secondmobileno} onChange={handleInputChange} /></Col>
          </Row>

          <Row gutter={[32, 32]}>
            <Col xl={6} md={6} sm={6} style={{ marginTop: '50px'}} >
              <Autocomplete
                options={specializations} // ← array of {speid, lang}
                getOptionLabel={(option) => option.language || ""}
                value={specializations.find(opt => opt.speid === regData.fkspeid) || null}
                isOptionEqualToValue={(option, value) => option.speid === value.speid}
                onChange={(event, value) => {
                  setRegData((prev) => ({
                    ...prev,
                    lang: value ? value.language : "",
                    fkspeid: value ? value.speid : "", // ✅ Save speid directly into regData
                  }));
                }
                }
                renderInput={(params) => <TextField {...params} label="Select Specialization" required InputLabelProps={{ shrink: true }}
                />}
              />
              {/* Hidden / read-only fkspeid */}
            </Col>
            <Col xl={6} md={6} sm={6} style={{ marginTop: '50px' }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>

                <TextField
                  label="BirthDate"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  style={{ width: "100%" }}
                  value={birthd}
                  onChange={(e) => setBirthd(e.target.value)}
                  name="date"
                />
              </LocalizationProvider>

            </Col>
            <Col xl={6} md={6} sm={6} style={{ marginTop: '50px'}}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <TextField
                  label="Registration Date"
                  value={registrationd}
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  style={{ width: "100%" }}
                  onChange={(e) => setRegistrationd(e.target.value)}
                  name="date"
                />
              </LocalizationProvider>
            </Col>
            <Col xl={6} md={6} sm={6} style={{ marginTop: '50px' }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <TextField
                  required
                  label="Joining Date"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  style={{ width: "100%" }}
                  value={joining}
                  onChange={(e) => setJoining(e.target.value)} // ✅ Fix this
                  name="date"
                />
              </LocalizationProvider>
            </Col>
          </Row>

          <Row gutter={[32, 32]}>
            <Col xl={12} md={12} sm={12} style={{ marginTop: '50px' }}><TextField label="Month" name="month" required InputLabelProps={{ shrink: true }}
              style={{ width: "100%" }} type="number" fullWidth value={regData.month} onChange={handleInputChange} /></Col>
            <Col xl={12} md={12} sm={12} style={{ marginTop: '50px' }}><TextField label="Amount" name="amount" required InputLabelProps={{ shrink: true }}
              style={{ width: "100%" }} type="number" fullWidth value={regData.amount} onChange={handleInputChange} /></Col>
          </Row>

          <Row gutter={[32, 32]}>
            <Col xl={12} md={12} sm={12} style={{ marginTop: '50px' }}><TextField label="Address" name="address" required style={{ width: "100%" }} fullWidth multiline
              rows={2} InputLabelProps={{ shrink: true }} inputProps={{ maxLength: 500 }} value={regData.address} onChange={handleInputChange} sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: "80px",
                  paddingTop: "10px",
                  paddingBottom: "10px",
                },
              }} />
            </Col>
          </Row>

        </Box>
        <Stack direction="row" spacing={2} padding="14px 20px" justifyContent="end">
          <Button variant={isLoading ? "outlined" : "contained"} startIcon={isLoading ? <CircularProgress size={20} /> : <SaveIcon />} onClick={handleSave} disabled={isLoading}>
            {isLoading ? "Saving..." : "Save"}
          </Button>
          <Button variant="contained" color="success" startIcon={<DescriptionIcon />} onClick={() => navigate("/applayout/home/stable")}   >
            Details
          </Button>
          <Button variant="contained" color="success" startIcon={<DescriptionIcon />} onClick={() => navigate("/applayout/home/nameinfo")}>
            Payment Form
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Form;
