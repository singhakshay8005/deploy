import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminLogin = () => {

     const [email, setEmail] = useState("");
     const [pass, setPass] = useState("");
     const navigate = useNavigate();

     const handleSubmit = async (e) => {
          e.preventDefault();
          const res = await fetch("/api/admin/login", {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify({ email, pass })
          });
          const data = await res.json();
          if (res.ok) {
               localStorage.setItem("adminToken", data.token);
               navigate("/admin/dashboard");
          } else {
               alert(data.message || "Login failed");
          }
     }

  return (
    <div>
     <form onSubmit={handleSubmit}>
          <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" name="pass" value={pass} onChange={(e) => setPass(e.target.value)} />
          <button type='submit'>Login Now</button>
     </form>
    </div>
  )
}

export default AdminLogin