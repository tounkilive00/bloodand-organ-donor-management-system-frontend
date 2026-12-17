import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readError, readSuccess } from "../api/api";
import {
  addDonationTypeToCoordinator,
  changeCoordinatorCollectionSite,
  getCoordinatorById,
} from "../services/coordinatorService";
import { getAllDonationTypes } from "../services/donationTypeService";
import { getFreeCollectionSites } from "../services/collectionSiteService";
import { getDonorsOfCoordinator } from "../services/donorService";

function CoordinatorDetailPage() {
  const { id } = useParams();
  const [coordinator, setCoordinator] = useState(null);
  const [donors, setDonors] = useState([]);
  const [donationTypes, setDonationTypes] = useState([]);
  const [freeSites, setFreeSites] = useState([]);
  const [selectedDonationTypeId, setSelectedDonationTypeId] = useState("");
  const [selectedSiteNumber, setSelectedSiteNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadOptions() {
    try {
      const [typesRes, sitesRes] = await Promise.all([
        getAllDonationTypes(),
        getFreeCollectionSites(),
      ]);
      setDonationTypes(typesRes.data);
      setFreeSites(sitesRes.data);
    } catch (err) {
      setError((prev) => prev || readError(err));
    }
  }

  async function loadCoordinatorData() {
    try {
      setLoading(true);
      setError("");
      const coordRes = await getCoordinatorById(id);
      setCoordinator(coordRes.data);

      try {
        const donorsRes = await getDonorsOfCoordinator(id);
        setDonors(donorsRes.data);
      } catch (donorErr) {
        setDonors([]);
        setError(readError(donorErr));
      }
    } catch (err) {
      setCoordinator(null);
      setDonors([]);
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCoordinatorData();
    loadOptions();
  }, [id]);

  async function handleAddDonationType(e) {
    e.preventDefault();
    if (!selectedDonationTypeId) return;
    setMessage("");
    setError("");
    try {
      const res = await addDonationTypeToCoordinator(id, selectedDonationTypeId);
      setMessage(readSuccess(res, "Donation type added to coordinator."));
      await loadCoordinatorData();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleChangeCollectionSite(e) {
    e.preventDefault();
    if (!selectedSiteNumber) return;
    setMessage("");
    setError("");
    try {
      const res = await changeCoordinatorCollectionSite(id, Number(selectedSiteNumber));
      setMessage(readSuccess(res, "Collection site updated successfully."));
      setSelectedSiteNumber("");
      await loadCoordinatorData();
      await loadOptions();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/coordinators" className="btn-link secondary">
          Back to coordinators
        </Link>
      </div>

      <h2>Coordinator Details</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      {loading ? (
        <div className="card">
          <p>Loading...</p>
        </div>
      ) : (
        coordinator && (
          <>
            <div className="card detail-list">
              <h3>
                {coordinator.firstName} {coordinator.lastName}
              </h3>
              <p>
                <strong>ID:</strong> {coordinator.id}
              </p>
              <p>
                <strong>First Name:</strong> {coordinator.firstName}
              </p>
              <p>
                <strong>Last Name:</strong> {coordinator.lastName}
              </p>
              <p>
                <strong>Email:</strong> {coordinator.email}
              </p>
              <p>
                <strong>Collection site:</strong>{" "}
                {coordinator.collectionSite
                  ? `${coordinator.collectionSite.siteNumber} - ${coordinator.collectionSite.name}`
                  : "-"}
              </p>
              <p>
                <strong>Donation types:</strong>{" "}
                {coordinator.donationTypes && coordinator.donationTypes.length > 0
                  ? coordinator.donationTypes.map((dt) => dt.name).join(", ")
                  : "-"}
              </p>
            </div>

            <div className="card">
              <h3>Manage Coordinator Assignments</h3>
              <form onSubmit={handleAddDonationType} className="toolbar">
                <select
                  value={selectedDonationTypeId}
                  onChange={(e) => setSelectedDonationTypeId(e.target.value)}
                  required
                >
                  <option value="">-- Select donation type --</option>
                  {donationTypes.map((dt) => (
                    <option key={dt.id} value={dt.id}>
                      {dt.name}
                    </option>
                  ))}
                </select>
                <button type="submit">Add donation type</button>
              </form>

              <form onSubmit={handleChangeCollectionSite} className="toolbar">
                <select
                  value={selectedSiteNumber}
                  onChange={(e) => setSelectedSiteNumber(e.target.value)}
                  required
                >
                  <option value="">-- Select free collection site --</option>
                  {freeSites.map((site) => (
                    <option key={site.id} value={site.siteNumber}>
                      {site.siteNumber} - {site.name}
                    </option>
                  ))}
                </select>
                <button type="submit">Change collection site</button>
              </form>
            </div>

            <div className="card">
              <h3>Donors of this coordinator</h3>
              {donors.length === 0 ? (
                <p>No donors found for this coordinator.</p>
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
                      </tr>
                    </thead>
                    <tbody>
                      {donors.map((d) => (
                        <tr key={d.id}>
                          <td>{d.id}</td>
                          <td>{d.firstName}</td>
                          <td>{d.lastName}</td>
                          <td>{d.donorCode}</td>
                          <td>{d.bloodType}</td>
                          <td>{d.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )
      )}
    </div>
  );
}

export default CoordinatorDetailPage;
