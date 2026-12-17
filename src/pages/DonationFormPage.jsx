import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { readError } from "../api/api";
import { getAllCoordinators } from "../services/coordinatorService";
import { createDonation } from "../services/donationService";
import { getAllDonors } from "../services/donorService";

const initialForm = {
  donorId: "",
  coordinatorId: "",
  donationDate: "",
  urgency: "",
};

function DonationFormPage() {
  const navigate = useNavigate();
  const [donors, setDonors] = useState([]);
  const [coordinators, setCoordinators] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLists() {
      try {
        setLoading(true);
        const [donorsRes, coordinatorsRes] = await Promise.all([
          getAllDonors(),
          getAllCoordinators(),
        ]);
        setDonors(donorsRes.data);
        setCoordinators(coordinatorsRes.data);
        setError("");
      } catch (err) {
        setError(readError(err));
      } finally {
        setLoading(false);
      }
    }

    loadLists();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        donationDate: form.donationDate,
        urgency: form.urgency.trim(),
        donor: { id: Number(form.donorId) },
        coordinator: { id: Number(form.coordinatorId) },
      };
      await createDonation(payload);
      navigate("/donations");
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/donations" className="btn-link secondary">
          Back to donations
        </Link>
      </div>

      <h2>New Donation</h2>

      {error && <div className="message error">{error}</div>}

      <div className="card">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-field">
              <label htmlFor="donorId">Donor</label>
              <select
                id="donorId"
                name="donorId"
                value={form.donorId}
                onChange={handleChange}
                required
              >
                <option value="">-- Select donor --</option>
                {donors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.firstName} {d.lastName} ({d.donorCode})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="coordinatorId">Coordinator</label>
              <select
                id="coordinatorId"
                name="coordinatorId"
                value={form.coordinatorId}
                onChange={handleChange}
                required
              >
                <option value="">-- Select coordinator --</option>
                {coordinators.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.firstName} {c.lastName}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="donationDate">Donation Date</label>
              <input
                id="donationDate"
                type="date"
                name="donationDate"
                value={form.donationDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="urgency">Urgency</label>
              <input
                id="urgency"
                type="text"
                name="urgency"
                list="urgency-options"
                value={form.urgency}
                onChange={handleChange}
                placeholder="e.g. NORMAL, URGENT"
                required
              />
              <datalist id="urgency-options">
                <option value="NORMAL" />
                <option value="URGENT" />
                <option value="HIGH" />
                <option value="ROUTINE" />
              </datalist>
            </div>

            <button type="submit">Save Donation</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default DonationFormPage;
