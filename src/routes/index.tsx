import { createFileRoute, linkOptions } from "@tanstack/react-router";
import Header from "@/components/Header";

export const Route = createFileRoute("/")({ component: Home });

const menuItems = linkOptions([
	{ label: "Home", to: "/" },
	{ label: "Services", to: "/services" },
	{ label: "About", to: "/about" },
]);

function Home() {
	return (
		<>
			<Header menu_items={menuItems} />
			<div className="p-8">
				<h1 className="text-4xl font-bold text-indigo-600">
					Welcome to TanStack Start
				</h1>
				<p className="mt-4 text-lg">
					Edit <code>src/routes/index.tsx</code> to get started.
				</p>
			</div>
		</>
	);
}
