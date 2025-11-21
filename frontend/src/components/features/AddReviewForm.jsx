import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useAddReview } from "../../hooks/useBooks";

const AddReviewForm = ({ bookId, onClose }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();
	const { mutate, isPending } = useAddReview();

	const onSubmit = (data) => {
		mutate(
			{ bookId, data: { ...data, rating: Number(data.rating) } },
			{ onSuccess: onClose }
		);
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			<div>
				<label className="block text-sm font-medium text-slate-700 mb-1">
					Your Name
				</label>
				<input
					{...register("reviewerName", { required: "Name is required" })}
					className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
					placeholder="Alice Reader"
				/>
				{errors.reviewerName && (
					<span className="text-xs text-red-500">
						{errors.reviewerName.message}
					</span>
				)}
			</div>

			<div>
				<label className="block text-sm font-medium text-slate-700 mb-1">
					Rating
				</label>
				<div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 sm:pb-0">
					{[1, 2, 3, 4, 5].map((num) => (
						<label key={num} className="cursor-pointer shrink-0">
							<input
								type="radio"
								value={num}
								{...register("rating", { required: "Please select a rating" })}
								className="sr-only peer"
							/>
							<div className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 peer-checked:bg-yellow-100 peer-checked:border-yellow-400 peer-checked:text-yellow-700 hover:bg-slate-50 transition-all font-medium text-sm sm:text-base">
								{num}
							</div>
						</label>
					))}
				</div>
				{errors.rating && (
					<span className="text-xs text-red-500">{errors.rating.message}</span>
				)}
			</div>

			<div>
				<label className="block text-sm font-medium text-slate-700 mb-1">
					Comment (Optional)
				</label>
				<textarea
					{...register("comment")}
					className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-24 resize-none"
					placeholder="What did you think?"
				/>
			</div>

			<button
				type="submit"
				disabled={isPending}
				className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 touch-manipulation"
			>
				{isPending ? (
					<Loader2 className="w-4 h-4 animate-spin" />
				) : (
					"Submit Review"
				)}
			</button>
		</form>
	);
};

export default AddReviewForm;
