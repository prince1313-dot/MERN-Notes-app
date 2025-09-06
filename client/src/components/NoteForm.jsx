import React, { useState, useEffect } from "react";
import api from "../api";

export default function NoteForm({ note = null, onDone = () => {}, onCancel = () => {} }) {
    const [title, setTitle] = useState(note ? note.title : "");
    const [content, setContent] = useState(note ? note.content : "");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setTitle(note ? note.title : "");
        setContent(note ? note.content : "");
    }, [note]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            setLoading(true);
            if (note) {
                await api.put(`/notes/${note._id}`, { title, content });
            } else {
                await api.post("/notes", { title, content });
            }
            onDone();
            setTitle("");
            setContent("");
        } catch (err) {
            setError(err?.response?.data?.message || "Could not save note");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h3>{note ? "Edit Note" : "New Note"}</h3>
            <form onSubmit={handleSubmit} className="form">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                    required
                />
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Content"
                    required
                />
                <div style={{ display: "flex", gap: "8px" }}>
                    <button className="btn" type="submit" disabled={loading}>
                        {note ? "Update" : "Add"}
                    </button>
                    {note ? (
                        <button
                            type="button"
                            className="btn outline"
                            onClick={onCancel}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                    ) : null}
                </div>
                {error && <p className="error">{error}</p>}
            </form>
        </div>
    );
}
