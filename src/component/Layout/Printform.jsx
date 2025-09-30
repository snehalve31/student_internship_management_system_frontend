import React, { useEffect, useState, forwardRef } from "react";
import axios from "axios";
import {
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableContainer,
  TableHead,
  Box,
  Grid,
  useMediaQuery,
  useTheme,
  CircularProgress,
} from "@mui/material";
 
const PrintForm = forwardRef((props, ref) => {
  const [paymentData, setPaymentData] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [todayDate, setTodayDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const today = new Date();
        const formattedDate = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`;
        setTodayDate(formattedDate);
 
        const latestPayment = JSON.parse(localStorage.getItem("latestPayment") || "null");
        console.log("Latest payment from localStorage:", latestPayment);
 
        if (latestPayment && latestPayment.fkcpayid) {
          setPaymentData(latestPayment);
 
          const response = await axios.get(`http://127.0.0.1:3003/studentdata/${latestPayment.fkcpayid}`);
          console.log("Student data received:", response.data);
          setStudentData(response.data);
        } else {
          setError("No payment data found. Please make a payment first.");
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load student data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
 
    fetchData();
  }, []);
 
  const convertNumberToWords = (num) => {
    if (!num || isNaN(num)) return "Invalid amount";
 
    const a = [
      "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
      "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
      "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    ];
    const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
 
    const numToWords = (n) => {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " and " + numToWords(n % 100) : "");
      if (n < 100000) return numToWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + numToWords(n % 1000) : "");
      if (n < 10000000) return numToWords(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + numToWords(n % 100000) : "");
      return numToWords(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + numToWords(n % 10000000) : "");
    };
 
    return num === 0 ? "Zero" : numToWords(parseInt(num));
  };
 
  if (loading) {
    return (
      <Container maxWidth="md">
        <Paper elevation={1} sx={{ p: 4, textAlign: "center" }}>
          <CircularProgress sx={{ mb: 2 }} />
          <Typography variant="h6">Loading student report...</Typography>
        </Paper>
      </Container>
    );
  }
 
  if (error) {
    return (
      <Container maxWidth="md">
        <Paper elevation={1} sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6" color="error">
            {error}
          </Typography>
        </Paper>
      </Container>
    );
  }
 
  if (!studentData || !paymentData) {
    return (
      <Container maxWidth="md">
        <Paper elevation={1} sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6" color="error">
            No data available for printing
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Please ensure you have selected a student and made a payment first.
          </Typography>
        </Paper>
      </Container>
    );
  }
 
  return (
    <div ref={ref}>
      <Container maxWidth="md">
        <Paper elevation={1} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 3 }}>
          {/* ... rest of your JSX remains the same ... */}
          <Grid
            container
            justifyContent="space-between"
            alignItems="flex-start"
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Grid item xs={12} sm={12}>
              <Typography variant="h6" gutterBottom>
                Dear Sir/Madam,
                <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                  <Typography variant="h6" component="b" sx={{ ml: 25 }}>
                    {studentData.sname}
                  </Typography>
                  <Typography variant="body1" sx={{ ml: 1, mt: 0.5 }}>
                    ({studentData.mobileno})
                  </Typography>
                </Box>
              </Typography>
            </Grid>
 
            <Grid
              item
              xs={12}
              sm={6}
              textAlign={isSmallScreen ? "left" : "right"}
            >
              <Typography variant="subtitle1">
                <b>Date:</b> {todayDate}
              </Typography>
            </Grid>
          </Grid>
 
          <Grid item xs={12}>
            <Box
              sx={{
                borderBottom: "2px dashed #000",
                width: "100%",
                my: 3,
                mt: -3,
              }}
            />
          </Grid>
 
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#d9d6d6" }}>
                  <TableCell
                    sx={{
                      fontWeight: "bold",
                      borderRight: "1px solid #ccc",
                      width: "80px",
                      maxWidth: "80px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Sr.No.
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "bold",
                      borderRight: "1px solid #ccc",
                    }}
                  >
                    Description
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "bold",
                      width: "80px",
                      maxWidth: "80px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Amount
                  </TableCell>
                </TableRow>
              </TableHead>
 
              <TableBody>
                <TableRow>
                  <TableCell sx={{ borderRight: "1px solid #ccc" }}>1</TableCell>
                  <TableCell sx={{ borderRight: "1px solid #ccc" }}>
                    <div>
                      <b>Paid Date:</b>{" "}
                      {new Intl.DateTimeFormat("en-GB").format(
                        new Date(paymentData.paydate)
                      )}
                    </div>
                    <div>
                      <b>Payment Mode:</b> {paymentData.paymode}
                    </div>
                    <div>
                      <b>Specialization:</b> {studentData.lang}
                    </div>
                    <div>
                      <b>Month:</b> {studentData.month}
                    </div>
                  </TableCell>
                  <TableCell>₹{paymentData.paidpayment}</TableCell>
                </TableRow>
 
                <TableRow>
                  <TableCell
                    colSpan={2}
                    sx={{
                      fontStyle: "italic",
                      fontSize: "0.9rem",
                      borderRight: "1px solid #ccc",
                      position: "relative",
                    }}
                  >
                    Amount in words:{" "}
                    {convertNumberToWords(Number(paymentData.paidpayment)).replace(
                      /(^\w|\s\w)/g,
                      (m) => m.toUpperCase()
                    )}{" "}
                    Rupees Only
                    <Box
                      sx={{
                        position: "absolute",
                        right: 16,
                        bottom: 8,
                        fontWeight: "bold",
                      }}
                    >
                      Total:
                    </Box>
                  </TableCell>
 
                  <TableCell sx={{ fontWeight: "bold" }}>
                    ₹{paymentData.paidpayment}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
 
          <Box mt={4} display="flex" justifyContent="center"></Box>
        </Paper>
      </Container>
    </div>
  );
});
 
PrintForm.displayName = "PrintForm";
 
export default PrintForm;