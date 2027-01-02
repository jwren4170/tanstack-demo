import { Link, type LinkOptions } from "@tanstack/react-router";

export type MenuItem = LinkOptions & {
	label: string;
};

interface HeaderProps {
	menu_items: readonly MenuItem[];
}

function Header({ menu_items }: HeaderProps) {
	return (
		<div className="flex items-center justify-center">
			<nav className="flex items-center justify-center gap-4 p-4 mt-5 bg-indigo-200 rounded-full w-1/2">
				{menu_items.map(({ label, ...linkProps }) => (
					<Link
						{...linkProps}
						key={label}
						className="transition-transform"
						activeOptions={{ exact: true }}
						activeProps={{ className: "font-extrabold scale-110" }}
					>
						{label}
					</Link>
				))}
			</nav>
		</div>
	);
}

export default Header;
