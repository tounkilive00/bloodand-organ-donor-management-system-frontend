import api from "../api/api";

export const getAllCollectionSites = () => api.get("/collection-sites/all");
export const getFreeCollectionSites = () => api.get("/collection-sites/free");
export const createCollectionSite = (data) => api.post("/collection-sites/save", data);
export const updateCollectionSite = (id, data) => api.put(`/collection-sites/update/${id}`, data);
export const deleteCollectionSite = (id) => api.delete(`/collection-sites/delete/${id}`);
