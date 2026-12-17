import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readError, readSuccess } from "../api/api";
import {
  createCoordinator,
  deleteCoordinator,
  getAllCoordinators,
  updateCoordinator,
} from "../services/coordinatorService";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
};

function CoordinatorPage() {
  const [coordinators, setCoordinators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadCoordinators() {
    try {
      setLoading(true);
      const res = await getAllCoordinators();
      setCoordinators(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCoordinators();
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
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
      };
      const res = editingId
        ? await updateCoordinator(editingId, payload)
        : await createCoordinator(payload);
      setMessage(
        readSuccess(
          res,
          editingId ? "Coordinator updated successfully." : "Coordinator saved successfully."
        )
      );
      setForm(initialForm);
      setEditingId(null);
      await loadCoordinators();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(p) {
    setEditingId(p.id);
    setForm({
      firstName: p.firstName ?? "",
      lastName: p.lastName ?? "",
      email: p.email ?? "",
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
    if (!window.confirm("Are you sure you want to delete this coordinator?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const res = await deleteCoordinator(id);
      setMessage(readSuccess(res, "Coordinator deleted successfully."));
      await loadCoordinators();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <h2>Coordinators</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="card">
        <h3>{editingId ? "Edit Coordinator" : "Add Coordinator"}</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="coordFirstName">First Name</label>
            <input
              id="coordFirstName"
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="coordLastName">Last Name</label>
            <input
              id="coordLastName"
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="coordEmail">Email</label>
            <input
              id="coordEmail"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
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
        ) : coordinators.length === 0 ? (
          <p>No coordinators found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Collection site</th>
                  <th>Donation types</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {coordinators.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <Link to={"/coordinators/" + p.id}>{p.firstName}</Link>
                    </td>
                    <td>{p.lastName}</td>
                    <td>{p.email}</td>
                    <td>{p.collectionSite ? p.collectionSite.siteNumber : "-"}</td>
                    <td>
                      {p.donationTypes && p.donationTypes.length > 0
                        ? p.donationTypes.map((c) => c.name).join(", ")
                        : "-"}
                    </td>
                    <td className="actions-cell">
                      <button type="button" className="info" onClick={() => handleEdit(p)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(p.id)}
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

export default CoordinatorPage;
