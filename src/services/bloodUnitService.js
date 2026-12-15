import api from "../api/api";

export const createBloodUnit = (donationId, data) =>
  api.post("/blood-units/save", data, { params: { donationId } });
export const getBloodUnitsByDonor = (donorCode) =>
  api.get(`/blood-units/donor/${donorCode}`);
export const deleteBloodUnit = (id) => api.delete(`/blood-units/delete/${id}`);
