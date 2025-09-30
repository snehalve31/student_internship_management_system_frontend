import React from 'react';
import { Input } from 'antd';
const checkboxform = () => {
  return (
    <div>
      <form>
        <label htmlFor="name">Name</label>
         <input type="text" name='name'placeholder='name'/><br />
         <label htmlFor="lastname">Lastname</label>
         <input type="text" name='lastname' placeholder='Lastname'/>

      </form>
    </div>
  );
}

export default checkboxform;
