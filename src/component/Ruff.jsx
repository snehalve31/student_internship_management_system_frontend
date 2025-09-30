import { Space, Table, Typography } from 'antd';
import React, { useState, useEffect } from 'react';
import { TextField, Box, Grid, Button } from "@mui/material";
import axios from 'axios';

const { Title } = Typography;

function GridPage() {
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editButton, setEditButton] = useState(true);

  // Fetch data from the server
  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:4000/names');
      // const updatedata=(response.data.map((item,index)=> ({...item, id:index+1})     ));
      setData(response.data);


    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Validate form input
  const validateForm = () => {
    let newErrors = {};
    if (!name.trim()) {
      newErrors.firstName = "First name is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    setName(e.target.value);
    setErrors({ ...errors, name: "" });
  };

  // Handle form submission (Add new name)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await axios.post(`http://localhost:4000/names`, { name });
        alert("Form submitted successfully!");
        setName('');
        fetchData();
      } catch (error) {
        console.error("Error submitting form:", error.response?.data || error.message);
      }
    }
  };

  // Handle edit button click
  const edit = (record) => {
    setEditId(record.id);
    setName(record.name);
    setEditButton(false);
  };

  // Save edited name
  const saveEditName = async () => {
    try {
      await axios.patch(`http://localhost:4000/names/${editId}`, { name });
      setData(prevData =>
        prevData.map(item => (item.id === editId ? { ...item, name } : item))
      );
      setName('');
      setEditId(null);
      setEditButton(true);
    } catch (error) {
      console.error("Error updating name:", error);
    }
  };

  // Delete a record
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/names/${id}`);
          fetchData();    } 
    catch (error) {
      console.error("Error deleting record:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Define table columns
  const columns = [
    { title: 'Id', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <Space>
          <Button type="primary" onClick={() => edit(record)}>Edit</Button>
          <Button type="default" danger onClick={() => handleDelete(record.id)}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      {/* <Typography>
        <Title style={{ color: 'red' }}>This is the Grid Page</Title>
      </Typography> */}

      <Box
        component="form"
        onSubmit={editButton ? handleSubmit : (e) => { e.preventDefault(); saveEditName(); }}
        sx={{
          maxWidth: 800,
          mx: "auto",
          maxHeight: 180,
          overflowY: "auto",
          mt: 2,
          scrollbarWidth: "none",
          boxShadow: 5,
          color: 'white',
          p: 3,
          borderRadius: 2,
        }}
      >
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={name}
            onChange={handleChange}
            error={!!errors.firstName}
            helperText={errors.firstName}
            InputLabelProps={{ style: { color: 'black' } }}
            InputProps={{ style: { color: 'black' } }}
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: 'black' },
                '&.Mui-focused fieldset': { borderColor: 'black' }
              }
            }}
          />
        </Grid>

        <Grid container justifyContent="center" mt={3}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ width: "50%" }}
          >
            {editButton ? "Submit" : "Save"}
          </Button>
        </Grid>
      </Box>

      <br />
      <Table className='custom-table' columns={columns} dataSource={data} rowKey="id" pagination="false" scroll={{
        y: 300, }} style={{maxHeight:200, overflow:"auto", }}/>
    </>
  );
}

export default GridPage;



// import React from 'react'
// import { Form, Input, Button } from 'antd'
// import { useState, useEffect } from 'react'
// import axios from 'axios'

// const Getpost = () => {
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState(  );
//     const [userdata, setUserdata] = useState([]);
// const[updatedataapi,setUpdatedataapi]=useState({});
// const[data,setData]=useState();

//     const savedata = async () => {
//         const savedata = {
//             username: username,
//             password: parseInt(password)
//         };
//         console.log('sending data to server', savedata)
//         try {
//             const response = await axios.post('http://127.0.0.1:3002/getts', savedata, {
//                 headers: {
//                     'Content-Type': 'application/json'
//                 }
//             });
//             console.log('server response', response.data)
//             alert('data submited success fully');

//         } catch (error) {
//             console.log('error during post', error);
//             alert('something went wrong');
//         }
//     };

//     useEffect(() => {
//         axios.get('http://127.0.0.1:3002/getts')
//             .then((response) => {
//                 console.log(response);
//                 setUserdata(response.data)
//             })

//     }, [])
 // Update data (PUT)
//   const updatedata = (id) => {
//     const updatedData = {
//        username,
//     password: parseInt(password),
     
//     };
  
//     axios.put(`http://127.0.0.1:3002/getts/${id}`, updatedData)
//       .then((response) => {
//         console.log(response);
//         alert('User updated successfully');
//         setUsername('');
//         setPassword('');
        
//       })
//       .catch((error) => {
//   console.error("Error:", error.response?.data || error.message);
//         alert('Update failed');
//       });
//   };


// const handleUpdatedata=(data)=>setUpdatedataapi(data);

// useEffect(()=>{
//    updatedataapi && setUpdatedataapi({
// setusername:updatedataapi.username||"",
// setpassword:updatedataapi.password||"",
//    })
// },[updatedataapi]);
//     return (
//         <>
//             <div style={{ width: "500px", height: "300px", border: "1px solid black", alignItems: 'center', paddingTop: '10px', margin: '100px', padding: '20px' }}>
//                 <h1 style={{ textAlign: 'center', marginTop: '30px' }}>Login page</h1>
//                 <Form
// data={data} setData={setData} updatedataapi={updatedataapi} setUpdatedataapi={setUpdatedataapi}

//                 >
//                     <Form.Item
//                         label='username'
//                         name='username'
//                         rules={[{ required: true, message: 'plese enter ypur username' }]}>

//                         <Input value={username} onChange={(e) => { setUsername(e.target.value) }} />
//                     </Form.Item>
//                     <Form.Item
//                         label='password'
//                         name='password'
//                         rules={[{ required: true, message: 'please enter your password' }]}

//                     >
//                         <Input type='password' value={password} onChange={(e) => { setPassword(e.target.value) }} />
//                     </Form.Item>
//                    <Form.Item>
//                         <Button type='primary' onClick={savedata} style={{ alignItems: 'center', marginLeft: '100px' }}> Login</Button>
//                     </Form.Item>
                   

                  
//                 </Form>


//             </div>

//             <div>
//                 <table style={{ border:"1px solid black",marginLeft:'200px' }} >
//                     <thead>

//                         <tr style={{ border:"1px solid black" }}>
                        
//                             <td>username</td>
//                             <td>password</td>

//                         </tr>
//                     </thead>

//                     <tbody >
//                         {
//                             userdata.map((data) =>
//                                 <tr key={data.id} style={{ border:"1px solid black" }}>
//                                     <td>{data.username}</td>
//                                     <td>{data.password}</td>
//                                     <td><Button type='primary' onClick={ ()=>handleUpdatedata (data)} style={{ textAlign: 'center', marginLeft: '100px' }}> Update</Button>
//                                     </td>
//                                 </tr>

//                             )
//                         }
//                     </tbody>
//                 </table>



//             </div>
//         </>
//     )

// }
// export default Getpost