import api from "../api/api";

export const getAllDonationTypes = () => api.get("/donation-types/all");
export const createDonationType = (data) => api.post("/donation-types/save", data);
export const updateDonationType = (id, data) => api.put(`/donation-types/update/${id}`, data);
export const deleteDonationType = (id) => api.delete(`/donation-types/delete/${id}`);
