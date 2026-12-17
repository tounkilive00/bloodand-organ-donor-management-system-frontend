import { useEffect, useState } from "react";
import { readError } from "../api/api";
import { getFreeCollectionSites } from "../services/collectionSiteService";
import { getAllCoordinators } from "../services/coordinatorService";
import { getDonationStatsByStatus } from "../services/donationService";
import { getAllDonors } from "../services/donorService";

function normalizeStats(data) {
  if (Array.isArray(data)) {
    return data.map((item) => {
      if (Array.isArray(item)) {
        return { status: item[0], count: item[1] };
      }
      if (item && typeof item === "object") {
        return {
          status: item.status ?? item.label ?? Object.keys(item)[0],
          count: item.count ?? item.total ?? Object.values(item)[1] ?? 0,
        };
      }
      return { status: String(item), count: 0 };
    });
  }
  if (data && typeof data === "object") {
    return Object.entries(data).map(([status, count]) => ({ status, count }));
  }
  return [];
}

function HomePage() {
  const [counts, setCounts] = useState({
    donors: 0,
    coordinators: 0,
    freeSites: 0,
  });
  const [statusStats, setStatusStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSummary() {
      try {
        setLoading(true);
        const [donorsRes, coordinatorsRes, freeSitesRes] = await Promise.all([
          getAllDonors(),
          getAllCoordinators(),
          getFreeCollectionSites(),
        ]);
        setCounts({
          donors: donorsRes.data.length,
          coordinators: coordinatorsRes.data.length,
          freeSites: freeSitesRes.data.length,
        });
        setError("");

        try {
          const statsRes = await getDonationStatsByStatus();
          setStatusStats(normalizeStats(statsRes.data));
        } catch {
          setStatusStats([]);
        }
      } catch (err) {
        setError(readError(err));
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, []);

  return (
    <div>
      <div className="card">
        <h2>Welcome to Blood and Organ Donor Management System</h2>
        <p>
          The Blood and Organ Donor Management System connects donors with medical centres and
          coordinators to register donations, track screening and collection, and manage collected
          blood units.
        </p>
      </div>

      {error && <div className="message error">{error}</div>}

      {loading ? (
        <div className="card">
          <p>Loading...</p>
        </div>
      ) : (
        !error && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{counts.donors}</div>
                <div className="stat-label">Donors</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{counts.coordinators}</div>
                <div className="stat-label">Coordinators</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{counts.freeSites}</div>
                <div className="stat-label">Free collection sites</div>
              </div>
            </div>

            <div className="card" style={{ marginTop: "1rem" }}>
              <h3>Donations by Status</h3>
              {statusStats.length === 0 ? (
                <p>No donation statistics available.</p>
              ) : (
                <div className="detail-list">
                  {statusStats.map((item) => (
                    <p key={item.status}>
                      <strong>{item.status}:</strong> {item.count}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </>
        )
      )}
    </div>
  );
}

export default HomePage;
