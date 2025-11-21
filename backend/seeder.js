import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Book from "./models/Book.js";
import Review from "./models/Review.js";

const MONGO_URI = process.env.MONGO_URI;

// Connect to DB
connectDB(MONGO_URI);

const books = [
	{
		title: "The Clean Coder",
		author: "Robert C. Martin",
		description:
			"A handbook for software craftsmanship. It covers the disciplines, techniques, tools, and practices of true software craftsmanship.",
		publishedYear: 2011,
	},
	{
		title: "JavaScript: The Good Parts",
		author: "Douglas Crockford",
		description:
			"A deep dive into the parts of JavaScript that make it a beautiful, elegant, and highly expressive language.",
		publishedYear: 2008,
	},
	{
		title: "Design Patterns",
		author: "Erich Gamma",
		description:
			"Capturing a wealth of experience about the design of object-oriented software, four top-notch designers present a catalog of simple and succinct solutions to commonly occurring design problems.",
		publishedYear: 1994,
	},
	{
		title: "Refactoring",
		author: "Martin Fowler",
		description:
			"Refactoring is a controlled technique for improving the design of an existing code base. Its essence is applying a series of small behavior-preserving transformations.",
		publishedYear: 1999,
	},
	{
		title: "The Pragmatic Programmer",
		author: "Andrew Hunt",
		description:
			"The Pragmatic Programmer illustrates the best practices and major pitfalls of many different aspects of software development.",
		publishedYear: 1999,
	},
];

const reviews = [
	{
		reviewerName: "Alice Dev",
		rating: 5,
		comment: "This book changed my career! A must-read.",
	},
	{
		reviewerName: "Junior Joe",
		rating: 4,
		comment: "A bit dense, but full of great insights.",
	},
	{
		reviewerName: "Tech Lead Tom",
		rating: 5,
		comment: "Timeless advice. I gift this to every new hire.",
	},
	{
		reviewerName: "Grumpy Cat",
		rating: 2,
		comment: "Overrated. The examples are outdated.",
	},
];

const importData = async () => {
	try {
		// 1. Clear existing data
		await Book.deleteMany();
		await Review.deleteMany();
		console.log("🗑️  Data Destroyed...");

		// 2. Insert Books
		const createdBooks = await Book.insertMany(books);

		// 3. Insert Reviews (Linked to random books)
		const reviewDocs = [];

		// Add a specific review to the first book for consistency
		reviewDocs.push({ ...reviews[0], book: createdBooks[0]._id });
		reviewDocs.push({ ...reviews[1], book: createdBooks[0]._id });

		// Add random reviews to other books
		createdBooks.slice(1).forEach((book) => {
			const randomReview = reviews[Math.floor(Math.random() * reviews.length)];
			reviewDocs.push({ ...randomReview, book: book._id });
		});

		await Review.insertMany(reviewDocs);

		console.log("🌱 Data Imported Successfully!");
		process.exit();
	} catch (err) {
		console.error(`${err}`);
		process.exit(1);
	}
};

const destroyData = async () => {
	try {
		await Book.deleteMany();
		await Review.deleteMany();
		console.log("🗑️  Data Destroyed!");
		process.exit();
	} catch (err) {
		console.error(`${err}`);
		process.exit(1);
	}
};

if (process.argv[2] === "-d") {
	destroyData();
} else {
	// importData();
	destroyData();
}
