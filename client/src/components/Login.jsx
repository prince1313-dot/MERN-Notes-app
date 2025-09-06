import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login(){
    const [form,setForm] = useState({username: "", password: ""});
    const [error,setError] = useState("");
    const navigate=useNavigate();

    const handleChange= e => setForm({...form,[e.target.name]:e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await api.post("/auth/login",form);
            localStorage.setItem("token",res.data.token);
            navigate("/notes");
        } catch (err) {
            setError(err?.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="card">
            <h2>Login</h2>
            <form onSubmit={handleSubmit} className="form">
                <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required />
                <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required/>
                <button className="btn" type="submit">Login</button>
                {error && <p className="error">{error}</p>}
            </form>
        </div>
    )
}