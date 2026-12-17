import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readError, readSuccess } from "../api/api";
import { deleteBloodUnit, getBloodUnitsByDonor } from "../services/bloodUnitService";

function DonorHistoryPage() {
  const { donorCode } = useParams();
  const [bloodUnits, setBloodUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadBloodUnits() {
    try {
      setLoading(true);
      const res = await getBloodUnitsByDonor(donorCode);
      setBloodUnits(res.data);
      setError("");
    } catch (err) {
      setBloodUnits([]);
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBloodUnits();
  }, [donorCode]);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this blood unit?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const res = await deleteBloodUnit(id);
      setMessage(readSuccess(res, "Blood unit deleted successfully."));
      await loadBloodUnits();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/donors" className="btn-link secondary">
          Back to donors
        </Link>
      </div>

      <h2>Blood Unit History — {donorCode}</h2>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="card">
        {loading ? (
          <p>Loading...</p>
        ) : bloodUnits.length === 0 ? (
          <p>No blood unit yet</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Collected Date</th>
                  <th>Component</th>
                  <th>Remarks</th>
                  <th>Volume (mL)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bloodUnits.map((unit) => (
                  <tr key={unit.id}>
                    <td>{unit.collectedDate || "-"}</td>
                    <td>{unit.component || "-"}</td>
                    <td>{unit.remarks || "-"}</td>
                    <td>{unit.volumeMl ?? "-"}</td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(unit.id)}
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

export default DonorHistoryPage;
