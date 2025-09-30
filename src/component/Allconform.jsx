import { Input, Form, DatePicker, Radio, Button, Checkbox } from 'antd';
import React, { useState } from 'react';
import axios from 'axios';

const CheckboxGroup = Checkbox.Group;
const options = ['CSE', 'Civil', 'IT'];

const genderOptions = {
  male: 1,
  female: 2
};

const departmentOptions = {
  CSE: 1,
  Civil: 2,
  IT: 3
};

const Allconform = () => {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [checkedList, setCheckedList] = useState([]);
  const [birthDate, setBirthDate] = useState(null); // moment object

  const onChangeDate = (date) => {
    setBirthDate(date); // store moment date object
  };

  const onGenderChange = (e) => {
    setGender(e.target.value);
  };

  const onCheckdata = (list) => {
    setCheckedList(list);
  };

  const savedata = async () => {
    const fkgenderid = genderOptions[gender];
    const fkdepartmentid = departmentOptions[checkedList[0]]; // single department

    const savedataa = {
      name,
      lastname,
      email,
      password: Number(password), // if required
      date_of_birth: birthDate ? birthDate.valueOf() : null, // ✔️ send as number (timestamp)
      fkgenderid,
      fkdepartmentid
    };

    console.log('Data to be sent:', savedataa);

    try {
      const response = await axios.post('http://127.0.0.1:3003/allcontentforms', savedataa, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Server response:', response.data);
      alert('Data submitted successfully');
    } catch (error) {
      console.error('Error during post:', error);
      alert('Something went wrong');
    }
  };

  return (
    <div style={{ width: '400px', marginTop: '100px', marginLeft: '400px' }}>
      <Form layout="vertical">
        <Form.Item label="Name" required>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Item>

        <Form.Item label="Last Name" required>
          <Input value={lastname} onChange={(e) => setLastname(e.target.value)} />
        </Form.Item>

        <Form.Item label="Date of Birth" required>
          <DatePicker
            onChange={onChangeDate}
            format="YYYY-MM-DD"
            placeholder="Select birth date"
          />
        </Form.Item>

        <Form.Item label="Email" required>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </Form.Item>

        <Form.Item label="Password" required>
          <Input.Password value={password} onChange={(e) => setPassword(e.target.value)} />
        </Form.Item>

        <Form.Item label="Gender" required>
          <Radio.Group onChange={onGenderChange} value={gender}>
            <Radio value="male">Male</Radio>
            <Radio value="female">Female</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item label="Department Name">
          <CheckboxGroup options={options} value={checkedList} onChange={onCheckdata} />
        </Form.Item>

        <Button type="primary" onClick={savedata}>
          Submit
        </Button>
      </Form>
    </div>
  );
};

export default Allconform;
