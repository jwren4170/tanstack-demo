import { createFileRoute } from "@tanstack/react-router";
import SkillCard from "#/components/SkillCard";

export const Route = createFileRoute("/")({
	loader: () =>
		skills.map((skill) => ({
			skill,
			level: Math.round(Math.random() * 4) + 1,
		})),
	component: Home,
});

const skills = ["React", "Vue", "Angular", "Svelte", "Solid"];

function Home() {
	const skillItems = Route.useLoaderData();

	return (
		<main className="p-8">
			<h1 className="text-4xl font-bold text-indigo-600 mb-8">Skills</h1>
			{skillItems.map(({ skill }) => (
				<SkillCard key={skill} skill={skill} />
			))}
		</main>
	);
}
