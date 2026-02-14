import React from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate,Link } from "react-router-dom";

function Dashboard(){
    const navigate = useNavigate();

    const handleSignout = async (e)=>{
        e.preventDefault();
        await signOut(auth);
        navigate('/');
    }

    return(
        <div style={{textAlign:'center',marginTop:'50px'}}>
            <h1>Welcome to Dashboard</h1>
            <p>You are now Logged in.</p>
            <button onClick={handleSignout} style={{background: 'red', color: 'white', padding: '10px', border: 'none' }}>Logout</button>
        </div>
    )
}

export default Dashboard;

