// rafce  <enter
import React, { useState } from 'react'

const StudentLogin = () => {

     // useState hook
     const[email, setEmail] = useState("");
     const[pass, setPass] = useState("");

  return (
    <div> 
     <form onSubmit={""}>
          <input type="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input type="password" name="pass" value={pass} onChange={(e)=>setPass(e.target.value)}/>
          <button type='submit' >Login Now</button>
     </form>
    </div>
  )
}

export default StudentLogin