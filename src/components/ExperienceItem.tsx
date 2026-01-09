interface ExperienceItemProps {
  title: string;
  company: string;
  period: string;
  description: string[];
}

const ExperienceItem = ({
  title,
  company,
  period,
  description,
}: ExperienceItemProps) => {
  return (
    <div className="relative pl-6 border-l-2 border-blue-300">
      <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow"></div>
      <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-lg border border-blue-100 hover:shadow-md transition-shadow">
        <div className="flex flex-wrap justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <span className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
            {period}
          </span>
        </div>
        <p className="text-blue-700 font-medium mb-3">{company}</p>
        <ul className="space-y-1">
          {description.map((item, i) => (
            <li
              key={i}
              className="text-gray-600 text-sm flex items-start gap-2"
            >
              <span className="text-blue-400 mt-1">●</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExperienceItem;
