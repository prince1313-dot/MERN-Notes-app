import React, { useState } from "react";
import api from "../api";

export default function NoteCard({note,onDeleted = () => {}, onEdit =() => {}}){
    const [deleting,setDeleting] = useState(false);
    const handleDelete = async() => {
        if(!window.confirm("Delete this note?")) return;
        try {
            setDeleting(true);
            await api.delete(`/notes/${note._id}`);
            onDeleted();
        } catch (err){
            alert (err?.response?.data?.message || "Delete failed");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="note-card">
          <h4>{note.title}</h4>
          <p className="content">{note.content}</p>
          <div  className="note-footer">
            <small>{new Date(note.createdAt).toLocaleString()}</small>
            <div>
                <button onClick={() => onEdit(note)} className="btn small">Edit</button>
                <button onClick={handleDelete} className="btn small danger" disabled={deleting}>
                    {deleting ? "Deleting..." : "Delete"}
                </button>
            </div>
          </div>
        </div>
    )
}