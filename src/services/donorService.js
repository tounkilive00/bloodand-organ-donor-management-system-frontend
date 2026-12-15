import api from "../api/api";

export const getAllDonors = () => api.get("/donors/all");
export const createDonor = (data) => api.post("/donors/save", data);
export const updateDonor = (id, data) => api.put(`/donors/update/${id}`, data);
export const deleteDonor = (id) => api.delete(`/donors/delete/${id}`);
export const searchDonorsByLastName = (lastName) =>
  api.get("/donors/by-last-name", { params: { lastName } });
export const getDonorsOfCoordinator = (coordinatorId) =>
  api.get(`/donors/of-coordinator/${coordinatorId}`);
