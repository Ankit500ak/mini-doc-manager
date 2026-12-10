import { api } from "../api.js";
export default function DocumentList({ documents, onDeleted }) {
  async function handleDelete(id) {
    try {
      await api("/api/documents/" + id, { method: "DELETE" });
      onDeleted();
    } catch (err) {
      alert(err.message);
    }
  }
  return (
    <ul className="doc-list">
      {documents.map((doc) => (
        <li key={doc._id}>
          <b>{doc.title}</b>
          {doc.description && <p>{doc.description}</p>}
          <a href={"/uploads/" + doc.filePath} target="_blank">View</a>{" "}
          <button onClick={() => handleDelete(doc._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
