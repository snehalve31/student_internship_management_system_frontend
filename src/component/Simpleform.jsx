import React, { useState, useEffect } from 'react';
import { AutoComplete, Button } from 'antd';
import axios from 'axios';

const Simpleform = () => {
  const [userOptions, setUserOptions] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const fetchUsernames = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:3003/getts');
        console.log(response.data)
        const options = response.data.map(user => ({
          label: user.username,
          value: user.username,
          id:user.id,
          userData: user, // Store full user object
          
        }));
        setUserOptions(options);
        setSelectedUserId(options.id);
      } catch (err) {
        console.error('Error fetching usernames:', err);
      }
    };

    fetchUsernames();
  }, []);

  const handleChange = (value) => {
    setInputValue(value);
    setSelectedUserId(null); // Reset selection if user is typing
  };

  const handleSelect = (value, option) => {
    setInputValue(value);
    setSelectedUserId(option.userData.id); // Use userData to access ID
  };

  const handleSubmit = async () => {
    if (!selectedUserId) {
      alert('Please select a valid username from the list.');
      return;
    }

    try {
      console.log('Submitting User ID:', selectedUserId);
      // const payload={
      //    fkusernameid: selectedUserId,
      //    id:inputValue
      // }
      // console.log(payload)
      await axios.post('http://127.0.0.1:3003/fetchnameids',  {fkusernameid: selectedUserId}   
);

      alert('User ID submitted successfully');

      // Reset the form
      setInputValue('');
      setSelectedUserId(null);
    } catch (err) {
      console.error('Error submitting:', err);
      alert('Failed to submit user ID');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Simple Form</h1>

      <AutoComplete
        style={{ width: 200 }}
        options={userOptions}
        value={inputValue}
        onChange={handleChange}
        onSelect={handleSelect}
        placeholder="Select a username"
        filterOption={(inputValue, option) =>
          option.label.toLowerCase().includes(inputValue.toLowerCase())
        }
      />

      <Button type="primary" onClick={handleSubmit} style={{ marginLeft: 10 }}>
        Submit
      </Button>
    </div>
  );
};

export default Simpleform;
