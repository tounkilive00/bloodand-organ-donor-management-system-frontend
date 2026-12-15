import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Turns an Axios error into a sentence we can show to the user
export function readError(error) {
  if (error.response) {
    const data = error.response.data;
    if (typeof data === "object" && data !== null) {
      return error.response.status + ": " + (data.message || JSON.stringify(data));
    }
    return error.response.status + ": " + data;
  }
  return "Cannot reach the server. Is Spring Boot running?";
}

// Extracts a readable message from a successful response
export function readSuccess(response, fallback = "Operation completed successfully.") {
  const data = response?.data;
  if (typeof data === "string" && data.trim().length > 0) {
    return data;
  }
  if (typeof data === "object" && data !== null && data.message) {
    return data.message;
  }
  return fallback;
}

export default api;
