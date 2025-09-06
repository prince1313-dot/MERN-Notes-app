import React from "react";
import {BrowserRouter,Routes,Route,Link,useNavigate} from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Notes from "./components/Notes";
import ProtectedRoute from "./components/ProtectedRoute";

function Nav(){
    const navigate=useNavigate();
    const token=localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="nav">
            <Link to="/" className="brand">NotesApp</Link>
            <div>
                {token ? (
                    <>
                    <Link to="/notes" className="nav-link">My Notes</Link>
                    <button onClick={logout} className="btn">Logout</button>
                    </>
                ) : (
                    <>
                    <Link to="/login" className="nav-link">Login</Link>
                    <Link to="/register" className="nav-link">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default function App() {
    return ( 
        <BrowserRouter>
         <Nav/>
         <main className="container">
         <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/notes" element={
            <ProtectedRoute>
            <Notes/>
            </ProtectedRoute>
        } />
        <Route path="*" element={<NotFound/>}/>
         </Routes>
         </main>  
        </BrowserRouter>
    )
}

function Home() {
    return (
        <div>
          <h2>Welcome to NotesApp</h2>
          <p>Register or login to create and manage your notes.</p>
        </div>
    );
}

function NotFound(){
    return <h2>Page Not Found</h2>
}