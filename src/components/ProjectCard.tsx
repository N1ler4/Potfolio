import { Tag } from "antd";

interface ProjectCardProps {
  name: string;
  description: string;
  tech: string[];
}

const ProjectCard = ({ name, description, tech }: ProjectCardProps) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-lg border border-blue-100 hover:shadow-md transition-all hover:border-blue-300">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{name}</h3>
      <p className="text-gray-600 text-sm mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <Tag key={t} color="geekblue" className="text-xs">
            {t}
          </Tag>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
