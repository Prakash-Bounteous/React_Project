import React, { useState } from 'react'
import { useNavigate } from 'react-router'
const Login = () => {
    const [username,setUsername]=useState("");
    const navigate=useNavigate();
const handleSubmit = (e) => {
    e.preventDefault();  
    console.log(username);
    navigate('/dashboard');
}   
  return (
    
    <div className='forms'>
        <center>
        <form onSubmit={handleSubmit} className="form">
    
    <div className="form-group">
        <label htmlFor="id">Enter ID</label>
        <input
            type="text"
            id="id"
            placeholder="Enter your ID"
            onChange={(e) => setUsername(e.target.value)}
        />
        <br/>
    </div>

    <div className="form-group">
        <label htmlFor="email">Enter Email</label>
        <input
            type="email"
            id="email"
            placeholder="Enter your email"
            required
        />
        <br />
    </div>

    <div className="form-group">
        <label htmlFor="password">Enter Password</label>
        <input
            type="password"
            id="password"
            placeholder="Enter your password"
            required
        /> <br />
    </div>

    <button type="submit" className="submit-btn">
        Submit
    </button>

</form>
</center>
    </div>
    
  )
}

export default Login
