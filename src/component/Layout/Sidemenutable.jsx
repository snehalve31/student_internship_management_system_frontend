import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const SubmenuTable = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  // Fetch submenu list
  const fetchData = () => {
    axios
      .get(`http://127.0.0.1:3003/sidemenumasters`)
      .then(response => setData(response.data))
      .catch(error => console.error('Error fetching data:', error));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this record?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://127.0.0.1:3003/sidemenumasters/${id}`);
      // Remove from UI
      setData(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting record:', error);
      alert('Failed to delete record');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <div
        style={{
          width: '70%',
          height: '500px',
          margin: 'auto',
          overflowY: 'auto',
          boxShadow: '0 4px 8px rgba(238, 177, 238, 0.5)',
          border: '2px solid purple',
          borderRadius: '8px',
          padding: '10px',
          backgroundColor: '#fff',
        }}
      >
        <h2 style={{ textAlign: 'center' }}>Sub-Menu Details</h2>
        <table
          cellPadding="10"
          style={{
            borderCollapse: 'collapse',
            width: '100%',
          }}
        >
          <thead style={{ background: 'lightgray' }}>
            <tr style={{ borderBottom: '2px solid purple' }}>
              <th>ID</th>
              <th>Action</th>
              <th>Label</th>
              <th>Icon</th>
              <th>Path</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id} style={{ borderBottom: '1px solid purple' }}>
                <td>{item.id}</td>
                <td>
                  <Button onClick={() => navigate(`/parametermasterfrom/${item.id}`)}>Edit</Button>
                  <Button        
                    
                    style={{ marginLeft: '7px' }}
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </Button>
                </td>
                <td>{item.label}</td>
                <td>
                  <img
                    src={`http://localhost:3003/uploadImages/${item.icon}`}
                    alt="icon"
                    width="50"
                    height="50"
                  />
                </td>
                <td>{item.path}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubmenuTable;
