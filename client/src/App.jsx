import { useEffect, useState } from "react";
import { api } from "./api.js";
import AuthForm from "./components/AuthForm.jsx";
import UploadForm from "./components/UploadForm.jsx";
import DocumentList from "./components/DocumentList.jsx";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

  async function loadDocuments() {
    try {
      const data = await api(`/api/documents?search=${encodeURIComponent(search)}&page=${page}&limit=5`);
      setDocuments(data.documents);
      setTotalPages(data.totalPages);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user) loadDocuments();
  }, [user, search, page]);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  if (!user)
    return (
      <div className="container">
        <h1>Mini Document Manager</h1>
        <AuthForm onLogin={setUser} />
      </div>
    );

  return (
    <div className="container">
      <h1>Mini Document Manager</h1>
      <p>Hi, {user.name} <button onClick={logout}>Logout</button></p>

      <UploadForm onUploaded={loadDocuments} />

      <h2>My Documents</h2>
      <input placeholder="Search..." value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      {error && <p className="error">{error}</p>}
      <DocumentList documents={documents} onDeleted={loadDocuments} />

      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
