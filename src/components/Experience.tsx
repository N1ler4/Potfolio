import ExperienceItem from "./ExperienceItem";

interface ExperienceData {
  title: string;
  company: string;
  period: string;
  description: string[];
}

interface ExperienceProps {
  experiences: ExperienceData[];
}

const Experience = ({ experiences }: ExperienceProps) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 mb-6 pb-2 border-b-2 border-blue-200">
        Work Experience
      </h2>
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <ExperienceItem
            key={idx}
            title={exp.title}
            company={exp.company}
            period={exp.period}
            description={exp.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Experience;
