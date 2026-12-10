import { api } from "../api.js";

export default function DocumentList({ documents, onDeleted }) {
  async function handleDelete(id) {
    if (!confirm("Delete this document?")) return;
    try {
      await api("/api/documents/" + id, { method: "DELETE" });
      onDeleted();
    } catch (err) {
      alert(err.message);
    }
  }

  if (documents.length === 0) return <p>No documents found.</p>;

  return (
    <ul className="doc-list">
      {documents.map((doc) => (
        <li key={doc._id}>
          <b>{doc.title}</b>
          {doc.description && <p>{doc.description}</p>}
          <small>{doc.fileName} - {(doc.fileSize / 1024).toFixed(1)} KB</small>
          <br />
          <a href={"/uploads/" + doc.filePath} target="_blank">View</a>{" "}
          <button onClick={() => handleDelete(doc._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
