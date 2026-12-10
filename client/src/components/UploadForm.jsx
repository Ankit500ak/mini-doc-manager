import { useState } from "react";
import { api } from "../api.js";

export default function UploadForm({ onUploaded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMsg("");
    if (!file) return setError("Please select a file");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    try {
      await api("/api/documents", { method: "POST", body: formData });
      setTitle("");
      setDescription("");
      setFile(null);
      e.target.reset();
      setMsg("Uploaded successfully");
      onUploaded();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="box">
      <h2>Upload Document</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <small>pdf, doc, docx, txt, jpg, png - max 5 MB</small>
        {error && <p className="error">{error}</p>}
        {msg && <p className="success">{msg}</p>}
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}
