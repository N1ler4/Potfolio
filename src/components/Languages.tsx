import { GlobalOutlined } from "@ant-design/icons";

interface Language {
  name: string;
  level: string;
}

interface LanguagesProps {
  languages: Language[];
}

const Languages = ({ languages }: LanguagesProps) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-white p-4 sm:p-5 lg:p-6 xl:p-8 rounded-xl lg:rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow h-full">
      <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold text-blue-900 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2">
        <GlobalOutlined className="text-blue-500 text-lg sm:text-xl lg:text-2xl" /> Languages
      </h3>
      <div className="space-y-2 sm:space-y-3 lg:space-y-4">
        {languages.map((lang, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center p-2 sm:p-3 lg:p-4 bg-white rounded-lg lg:rounded-xl border border-blue-50"
          >
            <span className="text-gray-700 text-sm sm:text-base lg:text-lg font-medium">
              {lang.name}
            </span>
            <span className="text-blue-600 text-xs sm:text-sm lg:text-base bg-blue-100 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
              {lang.level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Languages;
