import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useCreateBook } from "../../hooks/useBooks";

const CreateBookForm = ({ onClose }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();
	const { mutate, isPending } = useCreateBook();

	const onSubmit = (data) => {
		mutate(
			{ ...data, publishedYear: Number(data.publishedYear) },
			{ onSuccess: onClose }
		);
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			<div>
				<label className="block text-sm font-medium text-slate-700 mb-1">
					Title
				</label>
				<input
					{...register("title", { required: "Title is required" })}
					className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
					placeholder="e.g. The Great Gatsby"
				/>
				{errors.title && (
					<span className="text-xs text-red-500">{errors.title.message}</span>
				)}
			</div>
			<div>
				<label className="block text-sm font-medium text-slate-700 mb-1">
					Author
				</label>
				<input
					{...register("author", { required: "Author is required" })}
					className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
					placeholder="e.g. F. Scott Fitzgerald"
				/>
				{errors.author && (
					<span className="text-xs text-red-500">{errors.author.message}</span>
				)}
			</div>
			<div className="grid grid-cols-2 gap-4">
				<div>
					<label className="block text-sm font-medium text-slate-700 mb-1.5">
						Published Year
					</label>
					<input
						type="number"
						{...register("publishedYear", {
							required: "Year is required",
							min: { value: 1000, message: "Must be after 1000" },
							max: {
								value: new Date().getFullYear(),
								message: "Cannot be in the future",
							},
						})}
						className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
						placeholder="e.g. 1925"
					/>
					{errors.publishedYear && (
						<span className="text-xs text-red-500 font-medium mt-1">
							{errors.publishedYear.message}
						</span>
					)}
				</div>
			</div>
			<div>
				<label className="block text-sm font-medium text-slate-700 mb-1">
					Description
				</label>
				<textarea
					{...register("description", { required: "Description is required" })}
					className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-24 resize-none"
					placeholder="Write a short summary..."
				/>
				{errors.description && (
					<span className="text-xs text-red-500 font-medium mt-1">
						{errors.description.message}
					</span>
				)}
			</div>
			<button
				type="submit"
				disabled={isPending}
				className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 flex justify-center items-center gap-2 touch-manipulation"
			>
				{isPending ? (
					<Loader2 className="w-4 h-4 animate-spin" />
				) : (
					"Create Book"
				)}
			</button>
		</form>
	);
};

export default CreateBookForm;
