import mongoose from "mongoose";
import Book from "../models/Book.js";
import Review from "../models/Review.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const addReview = async (req, res) => {
	try {
		const { bookId } = req.params;
		const { reviewerName, rating, comment } = req.body;

		const errors = {};
		if (!rating) errors.rating = "Rating is required";
		if (rating && (rating < 1 || rating > 5))
			errors.rating = "Rating must be between 1 and 5";

		if (Object.keys(errors).length > 0)
			return sendError(res, "Validation error", 400, errors);

		if (!mongoose.Types.ObjectId.isValid(bookId))
			return sendError(res, "Invalid book ID", 400);

		const book = await Book.findById(bookId);
		if (!book) return sendError(res, "Book not found", 404);

		const review = await Review.create({
			book: book._id,
			reviewerName: reviewerName || "Anonymous",
			rating,
			comment: comment || "", // Default to empty string if undefined
		});

		return sendSuccess(res, "Review added successfully", review, 201);
	} catch (err) {
		return sendError(res, "Server error", 500, { error: err.message });
	}
};

export const getReviewsForBook = async (req, res) => {
	try {
		const { bookId } = req.params;

		if (!mongoose.Types.ObjectId.isValid(bookId)) {
			return res
				.status(400)
				.json({ success: false, message: "Invalid book ID" });
		}

		const reviews = await Review.find({ book: bookId }).sort({ createdAt: -1 });

		return sendSuccess(res, "Reviews fetched successfully", reviews);
	} catch (err) {
		return sendError(res, "Server error", 500, { error: err.message });
	}
};
