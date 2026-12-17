import { useEffect, useState } from "react";
import { readError, readSuccess } from "../api/api";
import {
  createDonationType,
  deleteDonationType,
  getAllDonationTypes,
  updateDonationType,
} from "../services/donationTypeService";

const initialForm = { name: "" };

function DonationTypePage() {
  const [donationTypes, setDonationTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadDonationTypes() {
    try {
      setLoading(true);
      const res = await getAllDonationTypes();
      setDonationTypes(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDonationTypes();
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
      const payload = { name: form.name.trim() };
      const res = editingId
        ? await updateDonationType(editingId, payload)
        : await createDonationType(payload);
      setMessage(
        readSuccess(
          res,
          editingId ? "Donation type updated successfully." : "Donation type saved successfully."
        )
      );
      setForm(initialForm);
      setEditingId(null);
      await loadDonationTypes();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({ name: item.name || "" });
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
    if (!window.confirm("Are you sure you want to delete this donation type?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const res = await deleteDonationType(id);
      setMessage(readSuccess(res, "Donation type deleted successfully."));
      await loadDonationTypes();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <h2>Donation Types</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="card">
        <h3>{editingId ? "Edit Donation Type" : "Add Donation Type"}</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="donationTypeName">Name</label>
            <input
              id="donationTypeName"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Whole Blood"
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
        {loading ? (
          <p>Loading...</p>
        ) : donationTypes.length === 0 ? (
          <p>No donation types found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donationTypes.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td className="actions-cell">
                      <button type="button" className="info" onClick={() => handleEdit(item)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(item.id)}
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

export default DonationTypePage;
