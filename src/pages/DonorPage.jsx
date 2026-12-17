import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readError, readSuccess } from "../api/api";
import {
  createDonor,
  deleteDonor,
  getAllDonors,
  searchDonorsByLastName,
  updateDonor,
} from "../services/donorService";

const initialForm = {
  firstName: "",
  lastName: "",
  donorCode: "",
  bloodType: "",
  phone: "",
};

function DonorPage() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadDonors() {
    try {
      setLoading(true);
      const res = await getAllDonors();
      setDonors(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDonors();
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
        donorCode: form.donorCode.trim(),
        bloodType: form.bloodType.trim(),
        phone: form.phone.trim(),
      };
      const res = editingId
        ? await updateDonor(editingId, payload)
        : await createDonor(payload);
      setMessage(
        readSuccess(res, editingId ? "Donor updated successfully." : "Donor saved successfully.")
      );
      setForm(initialForm);
      setEditingId(null);
      await loadDonors();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(donor) {
    setEditingId(donor.id);
    setForm({
      firstName: donor.firstName ?? "",
      lastName: donor.lastName ?? "",
      donorCode: donor.donorCode ?? "",
      bloodType: donor.bloodType ?? "",
      phone: donor.phone ?? "",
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
    if (!window.confirm("Are you sure you want to delete this donor?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const res = await deleteDonor(id);
      setMessage(readSuccess(res, "Donor deleted successfully."));
      await loadDonors();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      setLoading(true);
      const res = await searchDonorsByLastName(searchText.trim());
      setDonors(res.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  function handleShowAll() {
    setSearchText("");
    setMessage("");
    setError("");
    loadDonors();
  }

  return (
    <div>
      <h2>Donors</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="card">
        <h3>{editingId ? "Edit Donor" : "Add Donor"}</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="donorCode">Donor Code</label>
            <input
              id="donorCode"
              type="text"
              name="donorCode"
              value={form.donorCode}
              onChange={handleChange}
              placeholder="e.g. DN-2048"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="bloodType">Blood Type</label>
            <input
              id="bloodType"
              type="text"
              name="bloodType"
              value={form.bloodType}
              onChange={handleChange}
              placeholder="e.g. O+"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="text"
              name="phone"
              value={form.phone}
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
        <form onSubmit={handleSearch} className="toolbar">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by lastName"
          />
          <button type="submit">Search</button>
          <button type="button" className="secondary" onClick={handleShowAll}>
            Show all
          </button>
        </form>

        {loading ? (
          <p>Loading...</p>
        ) : donors.length === 0 ? (
          <p>No donor found</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Donor Code</th>
                  <th>Blood Type</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donors.map((donor) => (
                  <tr key={donor.id}>
                    <td>{donor.id}</td>
                    <td>{donor.firstName}</td>
                    <td>{donor.lastName}</td>
                    <td>{donor.donorCode}</td>
                    <td>{donor.bloodType}</td>
                    <td>{donor.phone}</td>
                    <td className="actions-cell">
                      <button type="button" className="info" onClick={() => handleEdit(donor)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(donor.id)}
                      >
                        Delete
                      </button>
                      <Link
                        to={"/donors/" + donor.donorCode + "/blood-units"}
                        className="btn-link secondary"
                      >
                        History
                      </Link>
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

export default DonorPage;
