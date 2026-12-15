import api from "../api/api";

export const getAllCoordinators = () => api.get("/coordinators/all");
export const getCoordinatorById = (id) => api.get(`/coordinators/${id}`);
export const createCoordinator = (data) => api.post("/coordinators/save", data);
export const updateCoordinator = (id, data) => api.put(`/coordinators/update/${id}`, data);
export const deleteCoordinator = (id) => api.delete(`/coordinators/delete/${id}`);
export const addDonationTypeToCoordinator = (coordinatorId, donationTypeId) =>
  api.put(`/coordinators/${coordinatorId}/donation-types/${donationTypeId}`);
export const changeCoordinatorCollectionSite = (coordinatorId, siteNumber) =>
  api.patch(`/coordinators/${coordinatorId}/collection-site`, null, {
    params: { siteNumber },
  });
