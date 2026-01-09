import ProjectCard from "./ProjectCard";

interface ProjectData {
  name: string;
  description: string;
  tech: string[];
}

interface ProjectsProps {
  projects: ProjectData[];
}

const Projects = ({ projects }: ProjectsProps) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 mb-6 pb-2 border-b-2 border-blue-200">
        Featured Projects
      </h2>
      <div className="grid gap-4">
        {projects.map((project, idx) => (
          <ProjectCard
            key={idx}
            name={project.name}
            description={project.description}
            tech={project.tech}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
