import { useState } from "react";

interface SkillCardProps {
	skill: string;
}

const SkillCard = ({ skill }: SkillCardProps) => {
	const [liked, setLiked] = useState(false);
	const likes = liked ? 1 : 0;

	return (
		<article className="grid grid-cols-[250px_1fr] p-4 rounded-lg mb-4">
			<p>Skill</p>
			<h2>{skill}</h2>
			<p>
				{likes} {likes === 1 ? "like" : "likes"}
			</p>
			<button
				className="cursor-pointer border-0 bg-indigo-600 text-white py-2 px-4 rounded-lg w-[100px]"
				type="button"
				onClick={() => setLiked((current) => !current)}
			>
				Like
			</button>
		</article>
	);
};

export default SkillCard;
