import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { bookService } from "../services/bookService";

export const useBooks = (filters) => {
	return useQuery({
		queryKey: ["books", filters],
		queryFn: () => bookService.getBooks(filters),
		keepPreviousData: true,
		staleTime: 5000,
	});
};

export const useCreateBook = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: bookService.createBook,
		onSuccess: () => {
			toast.success("Book created successfully!");
			queryClient.invalidateQueries(["books"]);
		},
	});
};

export const useAddReview = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ bookId, data }) => bookService.addReview(bookId, data),
		onSuccess: () => {
			toast.success("Review added successfully!");
			queryClient.invalidateQueries(["books"]);
		},
	});
};
