import { BookOpen, Library, Loader2, Plus, Search, X } from "lucide-react";
import React, { useState } from "react";
import BookCard from "../components/features/BookCard";
import CreateBookForm from "../components/features/CreateBookForm";
import BookCardSkeleton from "../components/ui/BookCardShimmer";
import Modal from "../components/ui/Modal";
import { useBooks } from "../hooks/useBooks";

const BookLibrary = () => {
	const [filters, setFilters] = useState({
		page: 1,
		limit: 6,
		sort: "newest",
		q: "",
	});
	const [isAddBookOpen, setAddBookOpen] = useState(false);

	const { data, isLoading, isError } = useBooks(filters);

	const handleSearch = (e) => {
		// Simple manual debounce
		const val = e.target.value;
		setTimeout(() => {
			setFilters((prev) => ({ ...prev, q: val, page: 1 }));
		}, 500);
	};

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
			{/* Header */}
			<header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
				<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="bg-indigo-600 p-2 rounded-lg">
							<BookOpen className="w-5 h-5 text-white" />
						</div>
						<h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-600 to-violet-600">
							BookReads
						</h1>
					</div>
					<button
						onClick={() => setAddBookOpen(true)}
						className="flex items-center gap-2 bg-slate-900 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors touch-manipulation"
					>
						<Plus className="w-4 h-4" />
						<span className="hidden sm:inline">Add Book</span>
					</button>
				</div>
			</header>

			<main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
				{/* Controls Bar */}
				<div className="flex flex-col md:flex-row gap-4 mb-8">
					<div className="relative flex-1">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
						<input
							type="text"
							placeholder="Search by title or author..."
							className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none shadow-sm transition-all"
							onChange={handleSearch}
						/>
					</div>

					<div className="grid grid-cols-2 md:flex items-center gap-2 bg-white p-1 border border-slate-200 rounded-xl shadow-sm">
						<button
							onClick={() =>
								setFilters((prev) => ({ ...prev, sort: "newest" }))
							}
							className={`px-4 py-2 md:py-1.5 rounded-lg text-sm font-medium transition-all text-center ${
								filters.sort === "newest"
									? "bg-indigo-50 text-indigo-700 shadow-sm"
									: "text-slate-600 hover:text-slate-900"
							}`}
						>
							Newest Comment
						</button>
						<button
							onClick={() =>
								setFilters((prev) => ({ ...prev, sort: "rating" }))
							}
							className={`px-4 py-2 md:py-1.5 rounded-lg text-sm font-medium transition-all text-center ${
								filters.sort === "rating"
									? "bg-indigo-50 text-indigo-700 shadow-sm"
									: "text-slate-600 hover:text-slate-900"
							}`}
						>
							Top Rated
						</button>
					</div>
				</div>

				{/* Content Area */}
				{isLoading ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{[1, 2, 3, 4, 5, 6].map((i) => (
							<BookCardSkeleton key={i} />
						))}
					</div>
				) : isError ? (
					<div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center text-red-800 max-w-lg mx-auto mt-10">
						<div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
							<X className="w-8 h-8 text-red-500" />
						</div>
						<h3 className="text-lg font-bold mb-2">Connection Error</h3>
						<p className="text-red-600 mb-6">
							Unable to connect to the library server. Is your backend running?
						</p>
						<button
							onClick={() => window.location.reload()}
							className="px-6 py-2.5 bg-white border border-red-200 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors shadow-sm text-red-700"
						>
							Retry Connection
						</button>
					</div>
				) : (
					<>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{data?.books?.map((book) => (
								<BookCard key={book._id} book={book} />
							))}
						</div>

						{data?.books?.length === 0 && (
							<div className="flex flex-col items-center justify-center py-24 px-4 text-center">
								<div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
									<Library className="w-10 h-10 text-slate-400" />
								</div>
								<h3 className="text-xl font-bold text-slate-800 mb-2">
									No books found
								</h3>
								<p className="text-slate-500 max-w-sm mb-8">
									We couldn't find any books matching "{filters.q}". Try
									adjusting your search or add a new book.
								</p>
								<button
									onClick={() => setAddBookOpen(true)}
									className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
								>
									Add New Book
								</button>
							</div>
						)}

						{/* Pagination Controls */}
						{data?.meta && data.meta.totalPages > 1 && (
							<div className="flex justify-center mt-10 gap-2">
								<button
									disabled={filters.page === 1}
									onClick={() =>
										setFilters((p) => ({ ...p, page: p.page - 1 }))
									}
									className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
								>
									Previous
								</button>
								<span className="px-4 py-2 text-sm text-slate-600 font-medium bg-white rounded-lg border border-slate-200 flex items-center">
									Page {filters.page} of {data.meta.totalPages}
								</span>
								<button
									disabled={filters.page === data.meta.totalPages}
									onClick={() =>
										setFilters((p) => ({ ...p, page: p.page + 1 }))
									}
									className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
								>
									Next
								</button>
							</div>
						)}
					</>
				)}
			</main>

			<Modal
				isOpen={isAddBookOpen}
				onClose={() => setAddBookOpen(false)}
				title="Add to Library"
			>
				<CreateBookForm onClose={() => setAddBookOpen(false)} />
			</Modal>
		</div>
	);
};

export default BookLibrary;
