import mongoose from "mongoose";
import Book from "../models/Book.js";
import Review from "../models/Review.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const createBook = async (req, res) => {
	try {
		const { title, author, description, publishedYear } = req.body;

		const errors = {};
		if (!title) errors.title = "Title is required";
		if (!author) errors.author = "Author is required";
		if (!description) errors.description = "Description is required";
		if (publishedYear === undefined || publishedYear === null)
			errors.publishedYear = "Published year is required";

		if (Object.keys(errors).length > 0)
			return sendError(res, "Validation error", 400, errors);

		const book = await Book.create({
			title,
			author,
			description,
			publishedYear,
		});

		return sendSuccess(res, "Book created successfully", book, 201);
	} catch (err) {
		return sendError(res, "Internal server error", 500, { error: err.message });
	}
};

export const getBookById = async (req, res) => {
	try {
		const { id } = req.params;
		if (!mongoose.Types.ObjectId.isValid(id))
			return res.status(400).json({ error: "Invalid book ID" });

		const book = await Book.findById(id).lean();
		if (!book) return res.status(404).json({ error: "Book not found" });

		const agg = await Review.aggregate([
			{ $match: { book: book._id } },
			{ $sort: { createdAt: -1 } },
			{
				$group: {
					_id: "$book",
					avgRating: { $avg: "$rating" },
					latestReview: {
						$first: { comment: "$comment", createdAt: "$createdAt" },
					},
				},
			},
		]);

		const meta = agg[0] || {};
		book.avgRating = meta.avgRating ? Number(meta.avgRating.toFixed(2)) : null;
		book.latestReview = meta.latestReview || null;

		return sendSuccess(res, "Book fetched successfully", book);
	} catch (err) {
		return sendError(res, "Internal server error", 500, { error: err.message });
	}
};

export const getBooks = async (req, res) => {
	try {
		const { q, sort, page = 1, limit = 10 } = req.query;
		const pageNum = Number(page);
		const limitNum = Number(limit);
		const skip = (pageNum - 1) * limitNum;

		// 1. Build the match stage (Search)
		const matchStage = {};
		if (q) {
			matchStage.$or = [
				{ title: { $regex: q, $options: "i" } },
				{ author: { $regex: q, $options: "i" } },
			];
		}

		// 2. Build the sort stage
		let sortStage = { createdAt: -1 }; // Default: Newest books first
		if (sort === "rating") {
			sortStage = { avgRating: -1 };
		} else if (sort === "newest") {
			sortStage = { "latestReview.createdAt": -1 };
		}

		// 3. Main Aggregation Pipeline
		const pipeline = [
			{ $match: matchStage },
			{
				$lookup: {
					from: "reviews", // Ensure this matches your collection name in MongoDB (usually lowercase plural)
					localField: "_id",
					foreignField: "book",
					as: "reviews",
				},
			},
			{
				$addFields: {
					avgRating: { $ifNull: [{ $avg: "$reviews.rating" }, 0] },
					latestReview: {
						$arrayElemAt: [
							{
								$sortArray: {
									input: "$reviews",
									sortBy: { createdAt: -1 },
								},
							},
							0,
						],
					},
				},
			},
			{
				$project: {
					reviews: 0, // Remove heavy reviews array from output
				},
			},
			{ $sort: sortStage },
			{
				$facet: {
					metadata: [{ $count: "total" }],
					data: [{ $skip: skip }, { $limit: limitNum }],
				},
			},
		];

		const result = await Book.aggregate(pipeline);

		const books = result[0].data;
		const total = result[0].metadata[0] ? result[0].metadata[0].total : 0;

		const responsePayload = {
			books,
			meta: {
				total,
				page: pageNum,
				limit: limitNum,
				totalPages: Math.ceil(total / limitNum),
			},
		};

		return sendSuccess(res, "Books fetched successfully", responsePayload);
	} catch (err) {
		return sendError(res, "Internal server error", 500, { error: err.message });
	}
};
