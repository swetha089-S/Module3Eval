import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import "../styles/login.css";

export default function Login() {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const {login} =useAuth();
    const navigate =useNavigate();
    const handleLogin =() => {
        if(!email || !password){
            alert("please fill all fields");
            return;
        }
        const role =login(email,password);
        if(!role) {
            alert("Invalid credentials");
            return;
        }
        if(role === "admin") {
            navigate("/admin/dashboard");
        }else {
            navigate("/customers/dashboard");
        }
    };
    return (
        <div className="login-container">
            <h2>Login</h2>

            <input 
               type="email"
               placeholder="Email"
               value={email}
               onChange={(e)=> setEmail(e.target.value)} />
            <input 
               type="password"
               placeholder="password"
               value={password}
               onChange={(e)=> setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            
             
        </div>
    );
}