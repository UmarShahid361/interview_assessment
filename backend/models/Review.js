import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
	{
		book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
		reviewerName: { type: String, required: true },
		rating: { type: Number, min: 1, max: 5, required: true },
		comment: { type: String },
		createdAt: { type: Date, default: Date.now },
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

export default mongoose.model("Review", ReviewSchema);
