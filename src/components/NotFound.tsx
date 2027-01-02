import { Link, linkOptions, useLocation } from "@tanstack/react-router";
import Header from "@/components/Header";

const menuItems = linkOptions([
	{ label: "Home", to: "/" },
	{ label: "About", to: "/about" },
	{ label: "Services", to: "/services" },
]);

function NotFound() {
	const { pathname } = useLocation();

	return (
		<>
			<Header menu_items={menuItems} />
			<div className="flex min-h-[70vh] flex-col items-center justify-center p-8 text-center">
				<p className="text-sm font-semibold tracking-widest text-indigo-600 uppercase">
					404 Error
				</p>
				<h1 className="mt-2 text-4xl font-bold text-indigo-600">
					Page Not Found
				</h1>
				<p className="mt-4 max-w-md text-lg text-gray-600">
					We couldn&apos;t find a page at{" "}
					<code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm font-medium text-gray-800">
						{pathname}
					</code>
					.
				</p>
				<Link
					to="/"
					className="mt-6 inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
				>
					Go back home
				</Link>
			</div>
		</>
	);
}

export default NotFound;
