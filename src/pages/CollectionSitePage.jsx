import { useEffect, useState } from "react";
import { readError, readSuccess } from "../api/api";
import {
  createCollectionSite,
  deleteCollectionSite,
  getAllCollectionSites,
  getFreeCollectionSites,
  updateCollectionSite,
} from "../services/collectionSiteService";

const initialForm = { siteNumber: "", name: "" };

function CollectionSitePage() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [onlyFree, setOnlyFree] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadSites(freeFilter = onlyFree) {
    try {
      setLoading(true);
      const res = freeFilter
        ? await getFreeCollectionSites()
        : await getAllCollectionSites();
      setSites(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSites(false);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const payload = {
        siteNumber: Number(form.siteNumber),
        name: form.name.trim(),
      };
      const res = editingId
        ? await updateCollectionSite(editingId, payload)
        : await createCollectionSite(payload);
      setMessage(
        readSuccess(
          res,
          editingId ? "Collection site updated successfully." : "Collection site saved successfully."
        )
      );
      setForm(initialForm);
      setEditingId(null);
      await loadSites(onlyFree);
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(site) {
    setEditingId(site.id);
    setForm({
      siteNumber: site.siteNumber ?? "",
      name: site.name ?? "",
    });
    setMessage("");
    setError("");
  }

  function handleCancel() {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this collection site?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const res = await deleteCollectionSite(id);
      setMessage(readSuccess(res, "Collection site deleted successfully."));
      await loadSites(onlyFree);
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleFilterAll() {
    setOnlyFree(false);
    loadSites(false);
  }

  function handleFilterFree() {
    setOnlyFree(true);
    loadSites(true);
  }

  return (
    <div>
      <h2>Collection Sites</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="card">
        <h3>{editingId ? "Edit Collection Site" : "Add Collection Site"}</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="siteNumber">Site Number</label>
            <input
              id="siteNumber"
              type="number"
              name="siteNumber"
              value={form.siteNumber}
              onChange={handleChange}
              placeholder="e.g. 1"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="siteName">Name</label>
            <input
              id="siteName"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Kigali Central Site"
              required
            />
          </div>
          <button type="submit">{editingId ? "Update" : "Save"}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <div className="toolbar">
          <button
            type="button"
            className={!onlyFree ? "" : "secondary"}
            onClick={handleFilterAll}
          >
            All collection sites
          </button>
          <button
            type="button"
            className={onlyFree ? "" : "secondary"}
            onClick={handleFilterFree}
          >
            Free collection sites
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : sites.length === 0 ? (
          <p>No collection sites found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Site Number</th>
                  <th>Name</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sites.map((site) => (
                  <tr key={site.id}>
                    <td>{site.id}</td>
                    <td>{site.siteNumber}</td>
                    <td>{site.name}</td>
                    <td className="actions-cell">
                      <button type="button" className="info" onClick={() => handleEdit(site)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(site.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default CollectionSitePage;
