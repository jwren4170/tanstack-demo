import { createFileRoute, linkOptions } from "@tanstack/react-router";
import Header from "@/components/Header";

export const Route = createFileRoute("/services")({
	component: RouteComponent,
});

const menuItems = linkOptions([
	{ label: "Home", to: "/" },
	{ label: "Services", to: "/services" },
	{ label: "About", to: "/about" },
]);

function RouteComponent() {
	return (
		<>
			<Header menu_items={menuItems} />
			<div className="p-8">
				<h1 className="text-4xl font-bold text-indigo-600">
					Welcome to Services Page
				</h1>
			</div>
		</>
	);
}
