import { Router } from "express";

import {
	createBook,
	getBookById,
	getBooks,
} from "../controllers/bookController.js";

import {
	addReview,
	getReviewsForBook,
} from "../controllers/reviewController.js";

const router = Router();

// Book endpoints
router.post("/", createBook);
router.get("/", getBooks);
router.get("/:id", getBookById);

// Review endpoints linked with book endpoints
router.post("/:bookId/reviews", addReview);
router.get("/:bookId/reviews", getReviewsForBook);

export default router;
