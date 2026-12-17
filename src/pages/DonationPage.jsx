import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readError, readSuccess } from "../api/api";
import {
  changeDonationStatus,
  deleteDonation,
  getAllDonations,
  getDonationsBetween,
  getDonationsByStatus,
} from "../services/donationService";

const STATUS_CLASSES = {
  REGISTERED: "status-registered",
  SCREENED: "status-screened",
  COLLECTED: "status-collected",
  DEFERRED: "status-deferred",
};

function DonationPage() {
  const [donations, setDonations] = useState([]);
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadDonations(selectedStatus = status) {
    try {
      setLoading(true);
      const res =
        selectedStatus === "All"
          ? await getAllDonations()
          : await getDonationsByStatus(selectedStatus);
      setDonations(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDonations(status);
  }, [status]);

  async function handleBetweenSearch(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      setLoading(true);
      const res = await getDonationsBetween(startDate, endDate);
      setDonations(res.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  function handleResetDates() {
    setStartDate("");
    setEndDate("");
    setMessage("");
    setError("");
    loadDonations(status);
  }

  async function handleStatusChange(id, newStatus) {
    setMessage("");
    setError("");
    try {
      const res = await changeDonationStatus(id, newStatus);
      setMessage(readSuccess(res, "Donation status updated successfully."));
      await loadDonations(status);
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this donation?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const res = await deleteDonation(id);
      setMessage(readSuccess(res, "Donation deleted successfully."));
      await loadDonations(status);
    } catch (err) {
      setError(readError(err));
    }
  }

  function renderStatusButtons(donation) {
    if (donation.status === "REGISTERED") {
      return (
        <>
          <button
            type="button"
            className="info"
            onClick={() => handleStatusChange(donation.id, "SCREENED")}
          >
            SCREENED
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => handleStatusChange(donation.id, "DEFERRED")}
          >
            DEFERRED
          </button>
        </>
      );
    }
    if (donation.status === "SCREENED") {
      return (
        <>
          <button
            type="button"
            className="success-btn"
            onClick={() => handleStatusChange(donation.id, "COLLECTED")}
          >
            COLLECTED
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => handleStatusChange(donation.id, "DEFERRED")}
          >
            DEFERRED
          </button>
        </>
      );
    }
    return null;
  }

  return (
    <div>
      <h2>Donations</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="card">
        <div className="toolbar">
          <Link to="/donations/new" className="btn-link">
            + New donation
          </Link>

          <label htmlFor="statusFilter">Filter by status:</label>
          <select
            id="statusFilter"
            value={status}
            onChange={(e) => {
              setStartDate("");
              setEndDate("");
              setStatus(e.target.value);
            }}
          >
            <option value="All">All</option>
            <option value="REGISTERED">REGISTERED</option>
            <option value="SCREENED">SCREENED</option>
            <option value="COLLECTED">COLLECTED</option>
            <option value="DEFERRED">DEFERRED</option>
          </select>
        </div>

        <form onSubmit={handleBetweenSearch} className="toolbar">
          <label htmlFor="fromDate">From:</label>
          <input
            id="fromDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          <label htmlFor="toDate">To:</label>
          <input
            id="toDate"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
          <button type="submit">Show</button>
          {(startDate || endDate) && (
            <button type="button" className="secondary" onClick={handleResetDates}>
              Reset
            </button>
          )}
        </form>

        {loading ? (
          <p>Loading...</p>
        ) : donations.length === 0 ? (
          <p>No donations found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Donation Date</th>
                  <th>Donor</th>
                  <th>Coordinator</th>
                  <th>Urgency</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((e) => (
                  <tr key={e.id}>
                    <td>
                      <Link to={"/donations/" + e.id}>{e.donationDate}</Link>
                    </td>
                    <td>{e.donor ? e.donor.firstName : "-"}</td>
                    <td>{e.coordinator ? e.coordinator.firstName : "-"}</td>
                    <td>{e.urgency}</td>
                    <td className={STATUS_CLASSES[e.status] || ""}>{e.status}</td>
                    <td className="actions-cell">
                      {renderStatusButtons(e)}
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(e.id)}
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

export default DonationPage;
