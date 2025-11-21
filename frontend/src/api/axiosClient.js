import axios from "axios";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
	baseURL: API_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

// Response interceptor for global error handling
apiClient.interceptors.response.use(
	(response) => response.data,
	(error) => {
		const message =
			error.response?.data?.message || error.message || "Something went wrong";
		// Prevent spamming toasts if multiple requests fail at once
		toast.error(message, { id: "api-error" });
		return Promise.reject(error);
	}
);

export default apiClient;
