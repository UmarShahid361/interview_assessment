const BookCardSkeleton = () => (
	<div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col h-full animate-pulse">
		<div className="flex justify-between items-start mb-4">
			<div className="flex-1">
				<div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
				<div className="flex gap-2">
					<div className="h-4 bg-slate-200 rounded w-1/4"></div>
					<div className="h-4 bg-slate-200 rounded w-1/4"></div>
				</div>
			</div>
			<div className="h-8 w-12 bg-slate-200 rounded ml-2"></div>
		</div>
		<div className="space-y-2 mb-6 grow">
			<div className="h-4 bg-slate-200 rounded w-full"></div>
			<div className="h-4 bg-slate-200 rounded w-full"></div>
			<div className="h-4 bg-slate-200 rounded w-2/3"></div>
		</div>
		<div className="h-16 bg-slate-100 rounded-lg mb-4"></div>
		<div className="h-10 bg-slate-200 rounded-lg"></div>
	</div>
);

export default BookCardSkeleton;
