import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Table = () => {
    const[userdata,setUserdata]=useState([]);
            useEffect(()=>{
 axios.get('http://localhost:3001/logins')
.then((response)=>{
    console.log(response);
    setUserdata(response.data)
})

            },[])
    return (
        <div>
            <table style={{border:'1px soid black'}} >
                <thead>

                    <tr>
                        <td>id</td>

                        <td>name</td>
                        <td>email</td>
                        <td>phonenumber</td>

                    </tr>
                </thead>

                <tbody>
                    {
                        userdata.map((data) =>
                            <tr key={data.id}>

                                <td>{data.name}</td>
                                <td>{data.email}</td>
                                <td>{data.phonenumber}</td>

                            </tr>

                        )
                    }
                </tbody>
            </table>



        </div>
    )
}

export default Table