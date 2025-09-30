// PrintForm.jsx
import React, { useEffect, useState } from "react";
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
  Button,
  Box,
  Grid,
  useMediaQuery,
  useTheme,
} from "@mui/material";



const Printpage= () => {
  const [paymentData, setPaymentData] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [todayDate, setTodayDate] = useState("");

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const today = new Date().toLocaleDateString("en-GB");
    setTodayDate(today);

    const latestPayment = JSON.parse(localStorage.getItem("latestPayment"));

    if (latestPayment) {
      setPaymentData(latestPayment);

      axios
        .get(`http://127.0.0.1:3003/studentdata/${latestPayment.fkcpayid}`)
        .then((res) => setStudentData(res.data))
        .catch((err) => console.error("Error fetching student:", err));
    }
  }, []);

  // const handlePrint = () => {
  //   window.print();
  // };

  if (!paymentData || !studentData) {
    return <div>Loading...</div>;
  }
  const convertNumberToWords = (num) => {
    const a = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
      'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen',
      'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
    ];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const numToWords = (n) => {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '');
      if (n < 1000) return a[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' and ' + numToWords(n % 100) : '');
      if (n < 100000) return numToWords(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + numToWords(n % 1000) : '');
      if (n < 10000000) return numToWords(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + numToWords(n % 100000) : '');
      return numToWords(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + numToWords(n % 10000000) : '');
    };

    return num === 0 ? 'Zero' : numToWords(num);
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={1} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 3 }}>
        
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
              <br />
              <div className="a d-flex">
                <b style={{ marginLeft: '200px', marginTop: '25px' }}>{studentData.sname}</b>
                <h6 style={{ marginTop: '30px', marginLeft: '10px' }}>({studentData.mobileno})</h6>

              </div>
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} textAlign={isSmallScreen ? "left" : "right"}>
            <Typography variant="subtitle1">
              <b>Date:</b> {todayDate}
            </Typography>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Box
            sx={{
              borderBottom: "2px dashed #000", // dashed line
              width: "100%",
              my: 3, // vertical spacing
              mt: -3,
            }}
          />
        </Grid>
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#d9d6d6ff" }}>
                <TableCell
                  sx={{
                    fontWeight: "bold",
                    borderRight: "1px solid #ccc", // right border
                    width: "80px", // or "60px", adjust as needed
                    maxWidth: "80px",
                    whiteSpace: "nowrap", // prevents text wrapping
                  }}
                >
                  Sr.No.
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: "bold",
                    borderRight: "1px solid #ccc", // right border
                  }}
                >
                  Description
                </TableCell>
                <TableCell sx={{
                  fontWeight: "bold", width: "80px", // or "60px", adjust as needed
                  maxWidth: "80px",
                  whiteSpace: "nowrap",
                }}>
                  Amount
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {/* Row 1 */}
              <TableRow>
                <TableCell sx={{ borderRight: "1px solid #ccc" }}>1</TableCell>
                <TableCell sx={{ borderRight: "1px solid #ccc" }}>
                  <div>
                    <b>Paid Date:</b>{' '}
                    {new Intl.DateTimeFormat('en-GB').format(new Date(paymentData.paydate))}
                  </div>
                  <div><b>Payment Mode:</b> {paymentData.paymode}</div>
                  {/* <div><b>Mobile No:</b> {studentData.mobileno}</div> */}
                  {/* <div><b>Note:</b> {paymentData.address}</div> */}
                  <div><b>Specializaton:</b> {studentData.lang}</div>
                  <div><b>Month:</b> {studentData.month}</div>

                </TableCell>
                <TableCell>₹{paymentData.paidpayment}</TableCell>
              </TableRow>

              {/* Total Row */}

              <TableRow>
                {/* Amount in words (2-column span, italic, capitalized) */}
                <TableCell colSpan={2} sx={{ fontStyle: "italic", fontSize: "0.9rem",borderRight: "1px solid #ccc" }}>
                  Amount in words:{" "}
                  {convertNumberToWords(Number(paymentData.paidpayment))
                    .replace(/(^\w|\s\w)/g, m => m.toUpperCase())}{" "}
                  Rupees Only
                  <p className="totall" style={{marginLeft:'600px'}}><b> Total:</b></p>
                </TableCell>

                {/* Label "Total" */}
                {/* <TableCell sx={{ fontWeight: "bold",  marginLeft:'100px', textAlign: "right", borderRight: "1px solid #ccc" }}>
                  Total
                </TableCell> */}

                {/* Amount in numbers */}
                <TableCell sx={{ fontWeight: "bold" }}>
                  ₹{paymentData.paidpayment}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>


      <Box mt={4} display="flex" justifyContent="center">
{/* <Button
  onClick={() => window.print()}
  variant="contained"
  className="no-print"
>
  Print
</Button> */}

</Box>
 
      </Paper>
    </Container>
  );
};

export default Printpage;
