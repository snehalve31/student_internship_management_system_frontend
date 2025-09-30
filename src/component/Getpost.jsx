import React, { useState, useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Getpost = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userdata, setUserdata] = useState([]);
  const [editId, setEditId] = useState(null); // Track user being edited

  const fetchData = () => {
    axios
      .get('http://127.0.0.1:3003/getts')
      .then((res) => setUserdata(res.data))
      .catch((err) => console.error('Error fetching data:', err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const clearForm = () => {
    setUsername('');
    setPassword('');
    setEditId(null);
  };

  const savedata = async () => {
    if (!username.trim() || !password.trim()) {
      alert('Please fill in both fields');
      return;
    }

    const numericPassword = Number(password);
    if (isNaN(numericPassword)) {
      alert('Password must be numeric');
      return;
    }

    try {
      if (editId) {
        await axios.put(`http://127.0.0.1:3003/getts/${editId}`, {
          username,
          password: numericPassword
        });
        alert('User updated');
      } else {
        await axios.post('http://127.0.0.1:3003/getts', {
          username,
          password: numericPassword
        });
        alert('User added');
      }
      clearForm();
      fetchData();
    } catch (error) {
      console.error(error);
      alert('Error saving user');
    }
  };

  const populateForUpdate = (user) => {
    setUsername(user.username);
    setPassword(user.password);
    setEditId(user.id);
  };

  const deletedata = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:3003/getts/${id}`);
      alert('User deleted');
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <>
      <div style={{ padding: 20 }}>
        <Link to="/simpleform">Go to Simple Form</Link>
      </div>

      <div style={{ width: 500, border: '1px solid black', margin: '20px auto', padding: 20 }}>
        <h2 style={{ textAlign: 'center' }}>{editId ? 'Update User' : 'Login Page'}</h2>
        <Form layout="vertical">
          <Form.Item label="Username" required>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} />
          </Form.Item>
          <Form.Item label="Password (numeric)" required>
            <Input
              type="number"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" onClick={savedata} block>
              {editId ? 'Update' : 'Submit'}
            </Button>
          </Form.Item>
        </Form>
      </div>

      <div style={{ margin: '40px auto', width: '80%' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Password</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {userdata.map((user) => (
              <tr key={user.id}>
                <td style={{ border: '1px solid black', textAlign: 'center' }}>{user.username}</td>
                <td style={{ border: '1px solid black', textAlign: 'center' }}>{user.password}</td>
                <td style={{ border: '1px solid black', textAlign: 'center' }}>
                  <Button onClick={() => populateForUpdate(user)}>Edit</Button>
                </td>
                <td style={{ border: '1px solid black', textAlign: 'center' }}>
                  <Button danger onClick={() => deletedata(user.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Getpost;
