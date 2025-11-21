import { X } from "lucide-react";

const Modal = ({ isOpen, onClose, title, children }) => {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
			<div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 my-8">
				<div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50 sticky top-0">
					<h3 className="font-semibold text-slate-800">{title}</h3>
					<button
						onClick={onClose}
						className="p-1 hover:bg-slate-200 rounded-full transition-colors"
					>
						<X className="w-5 h-5 text-slate-500" />
					</button>
				</div>
				<div className="p-4">{children}</div>
			</div>
		</div>
	);
};

export default Modal;
