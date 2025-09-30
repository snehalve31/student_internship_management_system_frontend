import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Table, TableHead, TableBody, TableRow, TableCell,
  TableContainer, Paper, Typography, Button
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Stable = () => {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:3003/studentdata")
      .then((res) => setStudents(res.data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <TableContainer component={Paper} sx={{ mt: 4, p: 2 }}>
      <Typography variant="h6" gutterBottom align="center">
        Student Data Table
      </Typography>
      <Button variant="contained" sx={{ mb: 2 }} onClick={() => navigate("/applayout/home")}>
        Add New Student
      </Button>
      <Table>
        <TableHead >
          <TableRow>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Name</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Mobile No</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Language</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Month</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Amount</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>email</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b> BirthdateDate</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b> RegistrationDate</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b> JoiningdateDate</b></TableCell>
            <TableCell sx={{ backgroundColor: 'skyblue' }}><b> Address</b></TableCell>

            <TableCell sx={{ backgroundColor: 'skyblue' }}><b>Action</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} align="center">No records found.</TableCell>
            </TableRow>
          ) : (
            students.map((student) => (
              <TableRow key={student.sid}>
                <TableCell>{student.sname}</TableCell>
                <TableCell>{student.mobileno}</TableCell>
                <TableCell>{student.fkspeid}</TableCell>
                <TableCell>{student.month}</TableCell>
                <TableCell>{student.amount}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.joininigdate || "-"}</TableCell>
                <TableCell>{student.regisdate || "-"}</TableCell>
                <TableCell>{student.birthdate || "-"}</TableCell>


                <TableCell>{student.address}</TableCell>

                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    // onClick={() => navigate(`/form/${student.sid}`)}
                    onClick={() => navigate(`/applayout/home/${student.sid}`)}

                  >
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default Stable;
