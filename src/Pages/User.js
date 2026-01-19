import { useParams } from "react-router"
import React from 'react'

function User() {
    const val=useParams();
  return (
    <div>
      <h1>UserId is:{val.id}</h1>
    </div>
  )
}

export default User
