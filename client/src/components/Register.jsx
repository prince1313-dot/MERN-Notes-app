import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register(){
    const [form,setForm]=useState({username:"",password:""});
    const [error,setError]=useState("");
    const navigate=useNavigate();

    const handleChange = e => setForm({ ...form,[e.target.name]:e.target.value});
    const handleSubmit = async(e) => {
        e.preventDefault();
        setError("");

        try {
            const res=await api.post("/auth/register",form);
            localStorage.setItem("token",res.data.token);
            navigate("/notes");
        } catch (err) {
            setError(err?.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="card">
            <h2>Register</h2>
            <form onSubmit={handleSubmit} className="form">
                <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required/>
                <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required/>
                <button className="btn" type="submit">Register</button>
                {error && <p className="error">{error}</p>}
            </form>
        </div>
    );
}