import {
  CodeOutlined,
  DatabaseOutlined,
  CloudOutlined,
} from "@ant-design/icons";
import { Tag } from "antd";
import SkillBar from "./SkillBar";

interface Skill {
  name: string;
  level: number;
}

interface SkillsProps {
  frontend: Skill[];
  backend: Skill[];
  devops: string[];
}

const Skills = ({ frontend, backend, devops }: SkillsProps) => {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6 h-full">
      {/* Frontend Skills */}
      {frontend.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-white p-4 sm:p-5 lg:p-6 xl:p-8 rounded-xl lg:rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow h-full">
          <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold text-blue-900 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2">
            <CodeOutlined className="text-blue-500 text-lg sm:text-xl lg:text-2xl" /> Frontend
          </h3>
          <div className="space-y-2.5 sm:space-y-3 lg:space-y-4">
            {frontend.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                gradientFrom="#3b82f6"
                gradientTo="#1e40af"
              />
            ))}
          </div>
        </div>
      )}

      {/* Backend Skills */}
      {backend.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-white p-4 sm:p-5 lg:p-6 xl:p-8 rounded-xl lg:rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow h-full">
          <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold text-blue-900 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2">
            <DatabaseOutlined className="text-blue-500 text-lg sm:text-xl lg:text-2xl" /> Backend
          </h3>
          <div className="space-y-2.5 sm:space-y-3 lg:space-y-4">
            {backend.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                gradientFrom="#60a5fa"
                gradientTo="#2563eb"
              />
            ))}
          </div>
        </div>
      )}

      {/* DevOps Skills */}
      {devops.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-white p-4 sm:p-5 lg:p-6 xl:p-8 rounded-xl lg:rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow h-full">
          <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold text-blue-900 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2">
            <CloudOutlined className="text-blue-500 text-lg sm:text-xl lg:text-2xl" /> DevOps & Tools
          </h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2 lg:gap-3">
            {devops.map((skill) => (
              <Tag
                key={skill}
                color="blue"
                className="px-2.5 sm:px-3 lg:px-4 py-1 sm:py-1.5 text-xs sm:text-sm lg:text-base"
              >
                {skill}
              </Tag>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Skills;
