import cors from "cors";
import express from "express";
import morgan from "morgan";
import connectDB from "./config/db.js";
import booksRoute from "./routes/bookRoutes.js";

const app = express();

const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
	console.error("❌ Missing MONGO_URI environment variable");
	process.exit(1);
}

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Connect DB
connectDB(MONGO_URI);

// Routes
app.use("/api/books", booksRoute);

app.get("/", (req, res) => {
	res.send("Book Review API");
});

app.listen(PORT, () => {
	console.log(`🚀 Server running on port ${PORT}`);
});
