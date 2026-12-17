import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readError, readSuccess } from "../api/api";
import { createBloodUnit } from "../services/bloodUnitService";
import { getDonationById } from "../services/donationService";

const initialForm = {
  component: "",
  remarks: "",
  volumeMl: "",
};

const STATUS_CLASSES = {
  REGISTERED: "status-registered",
  SCREENED: "status-screened",
  COLLECTED: "status-collected",
  DEFERRED: "status-deferred",
};

function DonationDetailPage() {
  const { id } = useParams();
  const [donation, setDonation] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDonation() {
      try {
        setLoading(true);
        const res = await getDonationById(id);
        setDonation(res.data);
        setError("");
      } catch (err) {
        setDonation(null);
        setError(readError(err));
      } finally {
        setLoading(false);
      }
    }

    loadDonation();
  }, [id]);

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
        component: form.component.trim(),
        remarks: form.remarks.trim(),
        volumeMl: Number(form.volumeMl),
      };
      const res = await createBloodUnit(id, payload);
      setMessage(readSuccess(res, "Blood unit saved successfully."));
      setForm(initialForm);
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

      <h2>Donation Details</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      {loading ? (
        <div className="card">
          <p>Loading...</p>
        </div>
      ) : (
        donation && (
          <>
            <div className="card detail-list">
              <p>
                <strong>Donation Date:</strong> {donation.donationDate}
              </p>
              <p>
                <strong>Donor:</strong>{" "}
                {donation.donor
                  ? `${donation.donor.firstName} ${donation.donor.lastName} (${donation.donor.donorCode})`
                  : "-"}
              </p>
              <p>
                <strong>Coordinator:</strong>{" "}
                {donation.coordinator
                  ? `${donation.coordinator.firstName} ${donation.coordinator.lastName}`
                  : "-"}
              </p>
              <p>
                <strong>Urgency:</strong> {donation.urgency}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={STATUS_CLASSES[donation.status] || ""}>
                  {donation.status}
                </span>
              </p>

              {donation.donor && (
                <p style={{ marginTop: "0.75rem" }}>
                  <Link to={"/donors/" + donation.donor.donorCode + "/blood-units"}>
                    See all the blood units of this donor
                  </Link>
                </p>
              )}
            </div>

            <div className="card">
              <h3>Add Blood Unit</h3>
              {donation.status === "COLLECTED" ? (
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-field">
                    <label htmlFor="component">Component</label>
                    <input
                      id="component"
                      type="text"
                      name="component"
                      value={form.component}
                      onChange={handleChange}
                      placeholder="e.g. Red Cells"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="remarks">Remarks</label>
                    <input
                      id="remarks"
                      type="text"
                      name="remarks"
                      value={form.remarks}
                      onChange={handleChange}
                      placeholder="e.g. Tested and stored"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="volumeMl">Volume (mL)</label>
                    <input
                      id="volumeMl"
                      type="number"
                      min="1"
                      name="volumeMl"
                      value={form.volumeMl}
                      onChange={handleChange}
                      placeholder="e.g. 450"
                      required
                    />
                  </div>
                  <button type="submit">Save Blood Unit</button>
                </form>
              ) : (
                <p>Blood units are only for COLLECTED donations</p>
              )}
            </div>
          </>
        )
      )}
    </div>
  );
}

export default DonationDetailPage;
