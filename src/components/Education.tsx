import { BookOutlined } from "@ant-design/icons";

interface EducationData {
  degree: string;
  school: string;
  year: string;
}

interface EducationProps {
  education: EducationData[];
}

const Education = ({ education }: EducationProps) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-white p-4 sm:p-5 lg:p-6 xl:p-8 rounded-xl lg:rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow h-full">
      <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold text-blue-900 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2">
        <BookOutlined className="text-blue-500 text-lg sm:text-xl lg:text-2xl" /> Education
      </h3>
      <div className="space-y-3 sm:space-y-4 lg:space-y-5">
        {education.map((edu, idx) => (
          <div key={idx} className="border-l-2 border-blue-300 pl-3 sm:pl-4">
            <p className="font-medium text-gray-800 text-sm sm:text-base lg:text-lg">
              {edu.degree}
            </p>
            <p className="text-xs sm:text-sm lg:text-base text-blue-600">
              {edu.school}
            </p>
            <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500">
              {edu.year}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
