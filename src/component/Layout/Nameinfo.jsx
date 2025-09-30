import {
    Box,
    Button,
    Divider,
    Paper,
    Stack,
    TextField,
    Typography,
    useMediaQuery,
    Grid,
    Autocomplete,
    Modal,
} from "@mui/material";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,

} from "@mui/material";

import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Col, Row } from "antd";
import SaveIcon from "@mui/icons-material/Save";
import DescriptionIcon from "@mui/icons-material/Description";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

const Nameinfo = () => {
    const navigate = useNavigate();

    const { parameterId } = useParams();
    const [studentNames, setStudentNames] = useState([]);
    const [allStudents, setAllStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const paymentModes = ["Online", "Offline"];
    const [showHistory, setShowHistory] = useState(false);
    const [paymentHistory, setPaymentHistory] = useState([]);
    const [showAmountTable, setShowAmountTable] = useState(false);
    const [showPrintDialog, setShowPrintDialog] = useState(false);

    const [idData, setIdData] = useState({
        fkcpayid: '',
    });

    const [payData, setPayData] = useState({
        fkcpayid: "",
        candidateName: "",
        paymentday: "",
        paymentDate: "",
        paymentMode: "",
        address: "",
    });
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (selectedStudent) {
            setOpen(true);
        }
    }, [selectedStudent]);

    const [isLoading, setLoading] = useState(false);
    const isEditing = !!parameterId;

    useEffect(() => {
        axios.get("http://127.0.0.1:3003/studentdata")
            .then((res) => {
                setAllStudents(res.data);
                const names = res.data.map(s => s.sname);
                setStudentNames(names);
            })
            .catch((err) => console.error("Failed to fetch student data", err));
    }, []);

    const handleSave = async () => {
        try {
            setLoading(true);

            if (!selectedStudent || !payData.paymentday || !payData.paymentDate || !payData.paymentMode || !payData.address) {
                toast.error("Please fill out all required fields.");
                setLoading(false);
                return;
            }

            const data1 = {
                fkcpayid: Number(selectedStudent?.sid || selectedStudent?.id || selectedStudent?._id),
                paymode: payData.paymentMode,
                paidpayment: Number(payData.paymentday),
                paydate: payData.paymentDate || null, // ✅ Keep raw string like "2025-07-21"

                address: payData.address,
            };

            console.log("Sending data:", data1);

            const res = await axios.post(`http://127.0.0.1:3003/candidatepays`, data1);

            // ✅ Save latest payment in localStorage
            localStorage.setItem("latestPayment", JSON.stringify({
                ...res.data,
                student: selectedStudent
            }));
// ❌ Yeh line hata do
// navigate("/printform");

// ✅ Modal dikhane ke liye
setShowPrintDialog(true);

            toast.success("Payment data saved successfully!");

            // Clear form
            setPayData({
                candidateName: "",
                paymentday: "",
                paymentDate: "",
                paymentMode: "",
                address: "",
            });
            setSelectedStudent(null);

            // 🛑 Hide amount table after saving
            setShowAmountTable(false);
            setPaymentHistory([])
            setShowHistory(false)
            // 🟢 Show print dialog
            setShowPrintDialog(true);
            setTimeout(() => {
                setLoading(false);
            }, 1000);

        } catch (error) {
            console.error("Error saving payment:", error.response?.data || error.message);
            toast.error("Error saving candidate payment.");
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPayData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleDescription = async (value) => {
        if (!value) {
            toast.error("Please select a student.");
            setSelectedStudent(null);
            setShowHistory(false);
            setPaymentHistory([]);
            setShowAmountTable(false); // 🛑 hide if no student
            return;
        }

        setSelectedStudent(value);
        setShowAmountTable(true); // ✅ show amount table on student selection

        setPayData((prev) => ({
            ...prev,
            candidateName: value?.sname || "",
        }));

        setIdData((prev) => ({
            ...prev,
            fkcpayid: value.sid || "",
        }));

        try {
            const res = await axios.get("http://127.0.0.1:3003/candidatepays");
            const allPayments = res.data;

            const filteredPayments = allPayments.filter(
                (entry) => entry.fkcpayid === value.sid
            );

            setPaymentHistory(filteredPayments);
            setShowHistory(true);
        } catch (error) {
            toast.error("Failed to load payment history");
            console.error(error);
        }
    };

    // reaming fee data starts
    const totalOnline = paymentHistory
        .filter(p => p.paymode === 'Online')
        .reduce((sum, p) => sum + (parseFloat(p.paidpayment) || 0), 0);

    const totalOffline = paymentHistory
        .filter(p => p.paymode === 'Offline')
        .reduce((sum, p) => sum + (parseFloat(p.paidpayment) || 0), 0);

    const totalAmount = parseFloat(selectedStudent?.amount || 0);
    const remaining = totalAmount - totalOnline - totalOffline;



    return (
        <Container fluid className="mainpaper myForm mt-3 my-5">
            <Paper elevation={7} style={{ padding: "12px 0", borderRadius: 12 }} className="RegPaper">
                <Grid xs={20} sm={20} md={20} className="head-bg">
                    <h4 className="heading head"style={{marginLeft:'25px'}}>
                        Payment From
                    </h4>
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
                        "& .MuiTypography-root": {
                            fontSize: 12,
                        },
                        padding: 4,
                    }}
                    noValidate
                    autoComplete="off"
                >
                    <Row gutter={[32, 32]}>

                        <Col xl={12} md={12} sm={24} xs={24}>
                            <Autocomplete
                                options={allStudents}
                                getOptionLabel={(option) => option.sname || ""}
                                isOptionEqualToValue={(option, value) => option.sid === value.sid}
                                value={selectedStudent}
                                onChange={(event, value) => handleDescription(value)} // ✅ just this
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Student Name"
                                        required
                                        name="candidateName"
                                        fullWidth
                                        InputLabelProps={{ shrink: true }}
                                        style={{ width: "100%" }}
                                    />
                                )}
                            />
                        </Col>

                        <Col xl={12} md={12} sm={24} xs={24}>
                            <Autocomplete
                                options={paymentModes}
                                value={payData.paymentMode || ""}
                                onChange={(event, newValue) => {
                                    setPayData(prev => ({
                                        ...prev,
                                        paymentMode: newValue || ""
                                    }));
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Payment Mode"
                                        required
                                        InputLabelProps={{ shrink: true }}
                                        style={{ width: "100%" }}
                                    />
                                )}
                            />
                        </Col>
                    </Row>

                    <Row gutter={[32, 32]}>
                        <Col xl={12} md={12} sm={24} xs={24}>
                            <TextField
                                label="Paid Payment"
                                required
                                type="text"
                                inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                                InputLabelProps={{ shrink: true }}
                                style={{ width: "100%", marginTop: '10%' }}
                                value={payData.paymentday}
                                onChange={(e) => {
                                    const onlyNums = e.target.value.replace(/[^0-9]/g, "");
                                    handleInputChange({
                                        target: { name: "paymentday", value: onlyNums }
                                    });
                                }}
                                name="paymentday"
                            />
                        </Col>
                        <Col xl={12} md={12} sm={24} xs={24}>
                            <TextField
                                label="Payment Date"
                                required
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                style={{ width: "100%", marginTop: "10%" }}
                                value={payData.paymentDate}
                                onChange={handleInputChange}
                                name="paymentDate"
                            />
                        </Col>
                    </Row>
                    <Row gutter={[32, 32]}>
                        <Col xl={12} md={12} sm={12} style={{ marginTop: '50px' }}><TextField label="Description" name="address" required style={{ width: "100%" }} fullWidth multiline
                            rows={2} InputLabelProps={{ shrink: true }} inputProps={{ maxLength: 500 }} value={payData.address} onChange={handleInputChange} sx={{
                                "& .MuiOutlinedInput-root": {
                                    minHeight: "80px",
                                    paddingTop: "10px",
                                    paddingBottom: "10px",
                                },
                            }} />
                        </Col>
                    </Row>

                    {/* ***************************** */}
                    <Row gutter={[32, 32]}>
                        <Col xl={12} md={12} sm={24} xs={24} >
                            {selectedStudent ? (
                                <TableContainer component={Paper} sx={{ marginTop: '10%' }}>
                                    <Table size="small" >
                                        <TableHead >
                                            <TableRow >
                                                <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Field</b></TableCell>
                                                <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Value</b></TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            <TableRow><TableCell >Name</TableCell><TableCell>{selectedStudent.sname}</TableCell></TableRow>
                                            <TableRow><TableCell>Email</TableCell><TableCell>{selectedStudent.email}</TableCell></TableRow>
                                            <TableRow><TableCell>Mobile</TableCell><TableCell>{selectedStudent.mobileno}</TableCell></TableRow>
                                            <TableRow><TableCell>Second Mobile</TableCell><TableCell>{selectedStudent.secondmobileno}</TableCell></TableRow>
                                            <TableRow><TableCell>Language</TableCell><TableCell>{selectedStudent.lang}</TableCell></TableRow>
                                            <TableRow><TableCell>Month</TableCell><TableCell>{selectedStudent.month}</TableCell></TableRow>
                                            <TableRow><TableCell>Amount</TableCell><TableCell>{selectedStudent.amount}</TableCell></TableRow>
                                            <TableRow><TableCell>Address</TableCell><TableCell>{selectedStudent.address}</TableCell></TableRow>
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            ) : (
                                <p style={{ marginTop: "10px" }}>Please select a student to view details.</p>
                            )}
                        </Col>
                        <Col xl={12} md={12} sm={24} xs={24} >
                            {showHistory && (
                                <Row gutter={[32, 32]}>
                                    <Col xl={24} md={24} sm={24} xs={24}>
                                        <TableContainer component={Paper} sx={{ marginTop: 2, marginTop: '10%' }} >
                                            <Table size="small">
                                                <TableHead >
                                                    <TableRow >
                                                        <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Student Name</b></TableCell>
                                                        <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Payment Mode</b></TableCell>
                                                        <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Payment Date</b></TableCell>
                                                        <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Paid Payment</b></TableCell>
                                                        <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Description</b></TableCell>

                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {paymentHistory.map((entry, index) => {
                                                        const student = allStudents.find(s => s.sid === entry.fkcpayid);
                                                        return (
                                                            <TableRow key={index}>
                                                                <TableCell>{student ? student.sname : "Unknown"}</TableCell>
                                                                <TableCell>{entry.paymode}</TableCell>
                                                                <TableCell>
                                                                    {entry.paydate || "-"}

                                                                </TableCell>

                                                                <TableCell>{entry.paidpayment}</TableCell>
                                                                <TableCell>{entry.address}</TableCell>

                                                            </TableRow>
                                                        );
                                                    })}

                                                    <TableRow>
                                                        <TableCell colSpan={3} sx={{ textAlign: "right", fontWeight: "bold" }}>
                                                            Total
                                                        </TableCell>
                                                        <TableCell sx={{ fontWeight: "bold" }}>
                                                            ₹{paymentHistory.reduce((sum, entry) => sum + (parseFloat(entry.paidpayment) || 0), 0)}
                                                        </TableCell>
                                                    </TableRow>
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Col>
                                </Row>
                            )}
                        </Col>
                    </Row>


                    {showAmountTable && (
                        <Row gutter={[32, 32]}>
                            <Col xl={12} md={12} sm={24} xs={24}>
                                <TableContainer component={Paper} sx={{ marginTop: 2, marginLeft: "600px" }}>
                                    <Table size="small">
                                        <TableHead >
                                            <TableRow>
                                                <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Amount</b></TableCell>
                                                <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Online Amount</b></TableCell>
                                                <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Offline Amount</b></TableCell>
                                                <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Remaining</b></TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell>₹{totalAmount}</TableCell>
                                                <TableCell>₹{totalOnline}</TableCell>
                                                <TableCell>₹{totalOffline}</TableCell>
                                                <TableCell>₹{remaining}</TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Col>
                        </Row>
                    )}
                </Box>

                <Stack
                    direction="row"
                    spacing={2}
                    padding="14px 20px"
                    justifyContent="end"
                >
                    <Button
                        variant={isLoading ? "outlined" : "contained"}
                        size="medium"
                        startIcon={
                            isLoading ? (
                                <CircularProgress size={20} />
                            ) : (
                                <SaveIcon fontSize="small" />
                            )
                        }
                        onClick={handleSave}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span style={{ color: "#1976d2" }}>
                                {isEditing ? "Updating..." : "Saving..."}
                                <span className="spinner"></span>
                            </span>
                        ) : (
                            isEditing ? "Update" : "Save"
                        )}
                    </Button>
                    {/* <Button
                        variant="contained"
                        size="medium"
                        color="success"
                        startIcon={<DescriptionIcon fontSize="small" />}
                        onClick={handleDescription}
                    >
                        History
                    </Button> */}
                    <Button variant="contained" color="success" startIcon={<DescriptionIcon />} onClick={() => navigate("/applayout/home/layoutprint")}>
                        go to print page
                    </Button>
                </Stack>
                <Dialog open={showPrintDialog} onClose={() => setShowPrintDialog(false)}>
                    <DialogTitle sx={{ color: 'green', fontWeight: 'bold', mb: 3 }}> Payment successfully!</DialogTitle>

                    <DialogContent>

                        {/* ✅ confirmation Message */}
                        <DialogContentText sx={{ color: 'red', fontWeight: 'bold', mb: 4 }} >
                            Print Confirmation
                        </DialogContentText>
                        {/* ✅ Print Confirmation Question */}
                        <DialogContentText>
                            Do you want to print the payment receipt?
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setShowPrintDialog(false)} color="error">
                            Cancel
                        </Button>
                        <Button
                            onClick={() => {
                                setShowPrintDialog(false);
                                navigate("/applayout/home/layoutprint");
                            }}
                            color="primary"
                            autoFocus
                        >
                            OK
                        </Button>
                    </DialogActions>
                </Dialog>

            </Paper>
        </Container>
    );
};

export default Nameinfo;
