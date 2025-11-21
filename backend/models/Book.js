import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
	{
		title: { type: String, required: true, trim: true },
		author: { type: String, required: true, trim: true },
		description: { type: String },
		publishedYear: { type: Number },
	},
	{ timestamps: true, versionKey: false }
);

export default mongoose.model("Book", BookSchema);
