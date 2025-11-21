import { Star } from "lucide-react";

const RatingDisplay = ({ rating, count }) => (
	<div className="flex items-center gap-1 text-yellow-500">
		<Star className="w-4 h-4 fill-current" />
		<span className="font-bold text-slate-800">{rating || "N/A"}</span>
		{count !== undefined && (
			<span className="text-xs text-slate-400">({count})</span>
		)}
	</div>
);

export default RatingDisplay;
