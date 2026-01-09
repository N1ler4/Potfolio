import { Progress } from "antd";

interface SkillBarProps {
  name: string;
  level: number;
  gradientFrom?: string;
  gradientTo?: string;
}

const SkillBar = ({
  name,
  level,
  gradientFrom = "#3b82f6",
  gradientTo = "#1e40af",
}: SkillBarProps) => {
  return (
    <div>
      <div className="flex justify-between text-xs sm:text-sm lg:text-base mb-1 sm:mb-1.5">
        <span className="text-gray-700 font-medium">{name}</span>
        <span className="text-blue-600 font-semibold">{level}%</span>
      </div>
      <Progress
        percent={level}
        showInfo={false}
        strokeColor={{
          "0%": gradientFrom,
          "100%": gradientTo,
        }}
        trailColor="#e0e7ff"
        size="small"
        className="[&_.ant-progress-bg]:!h-1.5 sm:[&_.ant-progress-bg]:!h-2 lg:[&_.ant-progress-bg]:!h-2.5"
      />
    </div>
  );
};

export default SkillBar;
