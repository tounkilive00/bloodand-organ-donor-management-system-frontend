import api from "../api/api";

export const getAllDonations = () => api.get("/donations/all");
export const getDonationById = (id) => api.get(`/donations/${id}`);
export const getDonationsByStatus = (status) =>
  api.get("/donations/by-status", { params: { status } });
export const createDonation = (data) => api.post("/donations/save", data);
export const changeDonationStatus = (id, status) =>
  api.patch(`/donations/${id}/status`, null, { params: { status } });
export const deleteDonation = (id) => api.delete(`/donations/delete/${id}`);
export const getDonationStatsByStatus = () => api.get("/donations/stats/by-status");
export const getDonationsBetween = (start, end) =>
  api.get("/donations/between", { params: { start, end } });
