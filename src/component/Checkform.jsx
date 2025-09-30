import React from 'react';
// import { Input } from 'antd';
import './Chfo.css';

const Checkform = () => {
  return (
    <div>
      <Form.Item
      label="name"
      name="name"
      rul
      >

      </Form.Item>
      <br />
      <Form.Item
          label="email"
          name="email"
          rules={[{required:true,message:'plese input your email'}]}
          >
              <Input  value={email}  onChange={(e)=>{setEmail(e.target.value)}}/>
      </Form.Item >
    </div>
  );
}

export default Checkform;
