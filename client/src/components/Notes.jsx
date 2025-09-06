import React, { useEffect, useState } from "react";
import api from "../api";
import NoteForm from "./NoteForm";
import NoteCard from "./NoteCard";

export default function Notes() {
    const [notes,setNotes] = useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [editingNote,setEditingNote]=useState(null);

    const fetchNotes= async () => {
        try {
            setLoading(true);
            const res = await api.get("/notes");
            setNotes(res.data);
        } catch (err){
            setError(err?.response?.data?.message || "Could not fetch notes");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {fetchNotes();},[]);
    
    const handleEdit = (note) => setEditingNote(note);
    const handleCancelEdit = () => setEditingNote(null);

    return (
        <div>
            <h2>My Notes</h2>
            <NoteForm
            key={editingNote ? editingNote._id :"new"}
            note={editingNote}
            onDone={() => {setEditingNote(null);fetchNotes();}}
            onCancel={handleCancelEdit}
            />

            {loading ? <p>Loading Notes</p> : null}
            {error && <p className="error">{error}</p>}

            <div className="grid">
                {notes.length === 0 && !loading ? <p>No notes yet</p> : null}
                {notes.map(n=>(
                    <NoteCard key={n._id} note ={n} onDeleted={fetchNotes} onEdit={()=> handleEdit(n)} />
                ))}
            </div>
        </div>
    )
}