import {
	Calendar,
	ChevronDown,
	MessageSquare,
	Plus,
	Star,
	User,
} from "lucide-react";
import { useState } from "react";
import Modal from "../ui/Modal";
import RatingDisplay from "../ui/RatingDisplay";
import AddReviewForm from "./AddReviewForm";

const BookCard = ({ book }) => {
	const [isReviewModalOpen, setReviewModalOpen] = useState(false);
	const [isExpanded, setIsExpanded] = useState(false);
	const latest = book.latestReview;

	// A simple heuristic: if text is longer than ~150 chars, consider it "long"
	const isLongDescription = book.description && book.description.length > 150;

	return (
		<div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-indigo-100 transition-all duration-300 flex flex-col h-full group">
			{/* Card Header */}
			<div className="flex justify-between items-start mb-4">
				<div>
					<h3 className="text-xl font-bold text-slate-900 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
						{book.title}
					</h3>
					<div className="flex items-center gap-3 text-slate-500 text-xs font-medium uppercase tracking-wide">
						<div className="flex items-center gap-1.5">
							<User className="w-3.5 h-3.5" />
							<span>{book.author}</span>
						</div>
						<div className="w-1 h-1 bg-slate-300 rounded-full"></div>
						<div className="flex items-center gap-1.5">
							<Calendar className="w-3.5 h-3.5" />
							<span>{book.publishedYear}</span>
						</div>
					</div>
				</div>
				<div className="flex flex-col items-end shrink-0 ml-2">
					<RatingDisplay rating={book.avgRating} />
				</div>
			</div>

			{/* Description with Expand/Collapse Logic */}
			<div className="mb-6 grow">
				<p
					className={`text-slate-600 text-sm leading-relaxed transition-all ${
						!isExpanded ? "line-clamp-3" : ""
					}`}
				>
					{book.description}
				</p>
				{isLongDescription && (
					<button
						onClick={() => setIsExpanded(!isExpanded)}
						className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 mt-2 focus:outline-none transition-colors"
					>
						{isExpanded ? (
							<>
								Read less <ChevronUp className="w-3 h-3" />
							</>
						) : (
							<>
								Read more <ChevronDown className="w-3 h-3" />
							</>
						)}
					</button>
				)}
			</div>

			{/* Latest Review Section */}
			{latest && (
				<div className="bg-slate-50/80 rounded-xl p-4 mb-4 border border-slate-100/50 flex flex-col gap-2.5 transition-colors hover:bg-slate-50">
					<div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
						<span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
							<MessageSquare className="w-3 h-3" />
							Latest Activity
						</span>
						<span className="text-[10px] text-slate-400 font-medium">
							{new Date(latest.createdAt).toLocaleDateString()}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<div className="flex items-center gap-1 text-yellow-400">
							{[...Array(5)].map((_, i) => (
								<Star
									key={i}
									className={`w-3.5 h-3.5 ${
										i < latest.rating
											? "fill-current"
											: "text-slate-200 fill-slate-200"
									}`}
								/>
							))}
						</div>
						<span className="text-xs font-semibold text-slate-600 truncate max-w-[120px]">
							{latest.reviewerName || "Anonymous"}
						</span>
					</div>

					<div className="relative pl-3 mt-1">
						<div className="absolute left-0 top-1 bottom-1 w-0.5 bg-indigo-200 rounded-full"></div>
						<p className="text-sm text-slate-600 italic leading-relaxed line-clamp-2">
							{latest.comment}
						</p>
					</div>
				</div>
			)}

			<button
				onClick={() => setReviewModalOpen(true)}
				className="w-full py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center justify-center gap-2 group/btn mt-auto"
			>
				<Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" />
				Add Review
			</button>

			<Modal
				isOpen={isReviewModalOpen}
				onClose={() => setReviewModalOpen(false)}
				title={`Reviewing: ${book.title}`}
			>
				<AddReviewForm
					bookId={book._id}
					onClose={() => setReviewModalOpen(false)}
				/>
			</Modal>
		</div>
	);
};

export default BookCard;
