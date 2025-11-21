import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import BookLibrary from "./pages/BookLibrary";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: 1,
			refetchOnWindowFocus: false,
		},
	},
});

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<Toaster position="top-right" toastOptions={{ duration: 4000 }} />
			<BookLibrary />
		</QueryClientProvider>
	);
}
