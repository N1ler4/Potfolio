import { motion } from "framer-motion";
import { Tag, Button } from "antd";
import { GithubOutlined, EyeOutlined } from "@ant-design/icons";
import AnimatedSection from "../components/AnimatedSection";
import { resumeData } from "../data/resumeData";

const ProjectsPage = () => {
  return (
    <div className="min-h-screen pb-12 md:pb-16 lg:pb-20">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-8 md:py-12 lg:py-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl">
            A selection of projects I've built and contributed to
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {resumeData.projects.map((project, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1} direction="up">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 h-full flex flex-col"
              >
                {/* Project Image */}
                <div className="h-40 lg:h-48 bg-gradient-to-br from-blue-400 to-blue-700 relative overflow-hidden">
                  <motion.div
                    animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                    transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-5xl lg:text-6xl font-bold">
                      {project.name.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 lg:p-6 flex flex-col flex-1">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm lg:text-base flex-1 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((tech) => (
                      <Tag
                        key={tech}
                        color="blue"
                        className="text-xs lg:text-sm px-2.5 py-0.5"
                      >
                        {tech}
                      </Tag>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Button
                      type="primary"
                      icon={<EyeOutlined />}
                      className="flex-1 h-11 bg-gradient-to-r from-blue-600 to-blue-700 border-none text-sm lg:text-base"
                    >
                      Demo
                    </Button>
                    <Button
                      icon={<GithubOutlined />}
                      className="flex-1 h-11 text-sm lg:text-base"
                    >
                      Code
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* More Projects CTA */}
        <AnimatedSection delay={0.4}>
          <div className="mt-12 lg:mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl lg:rounded-3xl p-8 lg:p-12 text-center">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              Want to see more?
            </h3>
            <p className="text-gray-600 mb-6 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
              Check out my GitHub for more projects and contributions
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={resumeData.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="large"
                icon={<GithubOutlined />}
                className="h-12 lg:h-14 px-8 border-2 border-blue-300 text-blue-600 hover:border-blue-500 text-sm lg:text-base font-medium"
              >
                View GitHub Profile
              </Button>
            </motion.a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default ProjectsPage;
