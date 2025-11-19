import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  withCredentials: true, // IMPORTANT — allows JWT cookie to be saved
});

export default axiosInstance;
