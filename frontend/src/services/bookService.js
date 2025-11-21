import apiClient from "../api/axiosClient";

export const bookService = {
	getBooks: async (params) => {
		// params: { page, limit, sort, q }
		const response = await apiClient.get("/books", { params });
		return response.data || response;
	},
	createBook: async (data) => {
		return await apiClient.post("/books", data);
	},
	addReview: async (bookId, data) => {
		return await apiClient.post(`/books/${bookId}/reviews`, data);
	},
};
