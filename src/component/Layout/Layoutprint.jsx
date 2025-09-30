// import React, { useRef, useState } from "react";
// import { Container, Button, CircularProgress, Box, Alert } from "@mui/material";
// import PrintForm from "./Printform";
// import Headerprint from "./Headerprint";
// import Footerp from "./Footerp";
 
// const Layoutprint = () => {
//   const [isPrinting, setIsPrinting] = useState(false);
//   const [error, setError] = useState(null);
 
//   const handlePrint = () => {
//     setIsPrinting(true);
//     setError(null);
 
//     try {
//       // Get the HTML content of the printable area
//       const printableElement = document.getElementById('printable-content');
 
//       if (!printableElement) {
//         throw new Error("Printable content not found");
//       }
 
//       // Create a new window for printing
//       const printWindow = window.open('', '_blank');
 
//       if (!printWindow) {
//         throw new Error("Popup blocked. Please allow popups for this site.");
//       }
 
//       // Write the printable content to the new window
//       printWindow.document.write(`
//         <!DOCTYPE html>
//         <html>
//           <head>
//             <title>Student Report</title>
//             <style>
//               body {
//                 font-family: Arial, sans-serif;
//                 margin: 0;
//                 padding: 20px;
//                 color: #000;
//               }
//               @media print {
//                 body {
//                   margin: 0;
//                   padding: 0;
//                 }
//                 .no-print {
//                   display: none !important;
//                 }
//               }
//               .print-container {
//                 width: 100%;
//               }
//               table {
//                 width: 100%;
//                 border-collapse: collapse;
//               }
//               th, td {
//                 border: 1px solid #ddd;
//                 padding: 8px;
//                 text-align: left;
//               }
//               th {
//                 background-color: #f2f2f2;
//               }
//             </style>
//           </head>
//           <body>
//             <div class="print-container">
//               ${printableElement.innerHTML}
//             </div>
//             <script>
//               window.onload = function() {
//                 window.print();
//                 setTimeout(function() {
//                   window.close();
//                 }, 100);
//               };
//             </script>
//           </body>
//         </html>
//       `);
 
//       printWindow.document.close();
 
 
//       printWindow.onbeforeunload = () => {
//         setIsPrinting(false);
//       };
 
//     } catch (err) {
//       setIsPrinting(false);
//       setError(err.message);
//       console.error("Print error:", err);
//     }
//   };
 
//   return (
//     <div>
 
//       <div id="printable-content">
//         <Headerprint />
//         <Container>
//           <PrintForm />
//         </Container>
//         <Footerp />
//       </div>
 
 
//       <Container>
//         <Box sx={{
//           textAlign: "center",
//           marginTop: "20px",
//           padding: "15px",
 
//           borderRadius: "4px"
//         }}>
//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}
 
//           <Button
//             onClick={handlePrint}
//             variant="contained"
//             color="primary"
//             disabled={isPrinting}
//             sx={{
//               padding: "10px 25px",
//               fontSize: "16px",
//               fontWeight: "bold",
//               minWidth: "150px"
//             }}
//           >
//             {isPrinting ? (
//               <CircularProgress size={24} color="inherit" />
//             ) : (
//               "Print"
//             )}
//           </Button>
 
 
//         </Box>
//       </Container>
//     </div>
//   );
// };
 
// export default Layoutprint;

import React, { useState, useRef } from "react";
import { Container, Button, CircularProgress, Box, Alert } from "@mui/material";
import { Print } from "@mui/icons-material";
import PrintForm from "./Printform";
import Headerprint from "./Headerprint";
import Footerp from "./Footerp";
import './LayoutPrint.css';

const Layoutprint = () => {
  const [isPrinting, setIsPrinting] = useState(false);
  const [error, setError] = useState(null);
  const printableContentRef = useRef(null);
 
  const handlePrint = () => {
    setIsPrinting(true);
    setError(null);
 
    try {
      // Use a small delay to ensure state updates before printing
      setTimeout(() => {
        window.print();
        setIsPrinting(false);
      }, 100);
    } catch (err) {
      setIsPrinting(false);
      setError(err.message);
      console.error("Print error:", err);
    }
  };
 
  return (
    <div>
      {/* Printable content  */}
      <div
        id="printable-content"
        ref={printableContentRef}
        className="printable-content"
      >
 
        <div className="print-header">
          <Container style={{ textAlign: 'center', justifyContent: 'center' }}>
            <Headerprint />
          </Container>
        </div>
 
        {/* Main content */}
        <div className="print-main-content">
          <Container>
            <PrintForm />
          </Container>
        </div>
 
 
        <div className="print-footer" style={{ textAlign: 'center', justifyContent: 'center' }}>
          <Container>
            <Footerp />
          </Container>
        </div>
      </div>
 
      {/* Print controls */}
      <Container className="no-print">
        <Box sx={{
          textAlign: "center",
          marginTop: "20px",
          padding: "15px",
          borderRadius: "4px"
        }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
 
          <Button
            onClick={handlePrint}
            variant="contained"
            color="primary"
            disabled={isPrinting}
            startIcon={isPrinting ? <CircularProgress size={20} /> : <Print />}
            sx={{
              padding: "10px 25px",
              fontSize: "16px",
              fontWeight: "bold",
              minWidth: "150px"
            }}
          >
            {isPrinting ? "Print" : "Print"}
          </Button>
        </Box>
      </Container>
    </div>
  );
};
 
export default Layoutprint;