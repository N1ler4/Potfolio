import { motion } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection";
import { resumeData } from "../data/resumeData";

const ExperiencePage = () => {
  return (
    <div className="min-h-screen pb-12 md:pb-16 lg:pb-20">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-8 md:py-12 lg:py-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Work{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Experience
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl">
            My professional journey and career milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 lg:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-blue-400 to-blue-300 hidden sm:block" />

          {/* Experience Items */}
          <div className="space-y-6 lg:space-y-8">
            {resumeData.experiences.map((exp, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.15} direction="left">
                <div className="relative pl-0 sm:pl-16 lg:pl-20">
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 + 0.3, type: "spring" }}
                    className="absolute left-4 lg:left-6 top-8 w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-blue-500 border-4 border-white shadow-lg z-10 hidden sm:block"
                  />

                  {/* Card */}
                  <motion.div
                    whileHover={{ scale: 1.01, x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl border border-gray-100 transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900">
                          {exp.title}
                        </h3>
                        <p className="text-blue-600 font-semibold text-base lg:text-lg">
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm lg:text-base font-medium whitespace-nowrap self-start">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.15 + i * 0.1 + 0.4 }}
                          className="flex items-start gap-3 text-gray-600 text-sm lg:text-base"
                        >
                          <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <AnimatedSection delay={0.5}>
          <div className="mt-12 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              { number: "6+", label: "Years Experience" },
              { number: "50+", label: "Projects Completed" },
              { number: "1M+", label: "Users Served" },
              { number: "15+", label: "Technologies" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-5 lg:p-8 text-center text-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, type: "spring", stiffness: 200 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-blue-100 text-xs sm:text-sm lg:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default ExperiencePage;
