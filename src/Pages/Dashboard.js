import React from 'react'
import { NavLink, Outlet } from 'react-router'
const Dashboard = () => {
  return (
    <div>
           <center>
           <NavLink to="/Dashboard/profile">Profile</NavLink><br></br>
            <NavLink to="/Dashboard/settings">Settings</NavLink><br></br>
            <NavLink to="/Dashboard/analytics">Analytics</NavLink>
           </center>
            
        <main>
            <Outlet/>
        </main>
    </div>
  )
}

export default Dashboard
