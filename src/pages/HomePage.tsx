import { motion } from "framer-motion";
import {
  GithubOutlined,
  LinkedinOutlined,
  GlobalOutlined,
  DownloadOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Button, Tag } from "antd";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Languages from "../components/Languages";
import { resumeData } from "../data/resumeData";

// Floating tech stacks data
const floatingTechs = [
  { name: "React", color: "blue", x: "5%", y: "15%", duration: 4, delay: 0 },
  { name: "TypeScript", color: "blue", x: "85%", y: "10%", duration: 5, delay: 0.5 },
  { name: "Python", color: "gold", x: "10%", y: "75%", duration: 4.5, delay: 1 },
  { name: "Django", color: "green", x: "90%", y: "70%", duration: 5.5, delay: 0.3 },
  { name: "PostgreSQL", color: "blue", x: "15%", y: "45%", duration: 4, delay: 0.8 },
  { name: "Next.js", color: "default", x: "75%", y: "85%", duration: 5, delay: 0.2 },
  { name: "NestJS", color: "red", x: "3%", y: "90%", duration: 4.5, delay: 1.2 },
  { name: "Node.js", color: "green", x: "92%", y: "40%", duration: 5, delay: 0.7 },
  { name: "Tailwind", color: "cyan", x: "8%", y: "30%", duration: 4.2, delay: 0.4 },
  { name: "Zustand", color: "orange", x: "80%", y: "25%", duration: 4.8, delay: 0.9 },
  { name: "MUI", color: "blue", x: "20%", y: "60%", duration: 5.2, delay: 0.6 },
  { name: "Antd", color: "blue", x: "70%", y: "55%", duration: 4.3, delay: 1.1 },
  { name: "Redis", color: "red", x: "25%", y: "85%", duration: 4.7, delay: 0.1 },
  { name: "PyTorch", color: "orange", x: "65%", y: "15%", duration: 5.3, delay: 0.85 },
  { name: "DRF", color: "red", x: "50%", y: "5%", duration: 4.6, delay: 0.55 },
  { name: "GitHub", color: "default", x: "45%", y: "92%", duration: 5.1, delay: 0.35 },
  { name: "MongoDB", color: "green", x: "35%", y: "20%", duration: 4.9, delay: 0.65 },
];

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden py-8 lg:py-12">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 -left-32 w-[300px] sm:w-[400px] lg:w-[600px] h-[300px] sm:h-[400px] lg:h-[600px] bg-blue-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 -right-32 w-[300px] sm:w-[400px] lg:w-[600px] h-[300px] sm:h-[400px] lg:h-[600px] bg-blue-600/20 rounded-full blur-3xl"
          />
        </div>

        {/* Floating Tech Tags */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingTechs.map((tech, index) => (
            <motion.div
              key={index}
              className="absolute hidden sm:block"
              style={{ left: tech.x, top: tech.y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [0.9, 1.1, 0.9],
                y: [0, -20, 0],
                x: [0, 10, 0],
              }}
              transition={{
                duration: tech.duration,
                repeat: Infinity,
                delay: tech.delay,
                ease: "easeInOut",
              }}
            >
              <Tag
                color={tech.color}
                className="px-3 py-1.5 text-sm font-medium shadow-lg backdrop-blur-sm border-0"
              >
                {tech.name}
              </Tag>
            </motion.div>
          ))}
        </div>

        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  Available for work
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 lg:mb-8"
              >
                Hi, I'm{" "}
                <span className="text-red-600">
                  {resumeData.name}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl lg:text-2xl text-blue-600 font-medium mb-6 lg:mb-8"
              >
                {resumeData.title}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-gray-600 text-base lg:text-lg mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                {resumeData.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
              >
                <Link to="/contact">
                  <Button
                    type="primary"
                    size="large"
                    icon={<ArrowRightOutlined />}
                    className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-blue-600 to-blue-700 border-none shadow-lg shadow-blue-400/40 hover:shadow-xl"
                  >
                    Contact Me
                  </Button>
                </Link>
                <Button
                  size="large"
                  icon={<DownloadOutlined />}
                  className="w-full sm:w-auto h-14 px-8 text-base border-2 border-blue-300 text-blue-600 hover:border-blue-500 hover:text-blue-700"
                >
                  Download CV
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex gap-4 justify-center lg:justify-start"
              >
                {[
                  { href: resumeData.social.github, icon: <GithubOutlined /> },
                  { href: resumeData.social.linkedin, icon: <LinkedinOutlined /> },
                  { href: resumeData.social.website, icon: <GlobalOutlined /> },
                ].map(
                  (social, idx) =>
                    social.href && (
                      <motion.a
                        key={idx}
                        whileHover={{ scale: 1.1, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all text-xl shadow-lg"
                      >
                        {social.icon}
                      </motion.a>
                    )
                )}
              </motion.div>
            </div>

            {/* Avatar */}
            <div className="flex justify-center order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
                className="relative"
              >
                {/* Rotating border */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[-8px] rounded-full bg-gradient-to-r from-blue-400 via-blue-600 to-blue-800"
                />

                {/* Main avatar */}
                <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-5xl sm:text-6xl lg:text-8xl font-bold shadow-2xl shadow-blue-400/50 relative z-10">
                  {resumeData.initials}
                </div>

                {/* Orbiting tags around avatar */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[-60px] sm:inset-[-80px] lg:inset-[-100px]"
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-1/2 -translate-x-1/2"
                  >
                    <Tag color="blue" className="px-2 sm:px-3 py-1 text-xs sm:text-sm shadow-lg font-medium">
                      React
                    </Tag>
                  </motion.div>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2"
                  >
                    <Tag color="green" className="px-2 sm:px-3 py-1 text-xs sm:text-sm shadow-lg font-medium">
                      Django
                    </Tag>
                  </motion.div>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 top-1/2 -translate-y-1/2"
                  >
                    <Tag color="blue" className="px-2 sm:px-3 py-1 text-xs sm:text-sm shadow-lg font-medium">
                      TypeScript
                    </Tag>
                  </motion.div>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute right-0 top-1/2 -translate-y-1/2"
                  >
                    <Tag color="gold" className="px-2 sm:px-3 py-1 text-xs sm:text-sm shadow-lg font-medium">
                      Python
                    </Tag>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-4">
              My{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto text-base lg:text-lg">
              Technologies and tools I work with daily
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatedSection delay={0.1} direction="up">
              <Skills frontend={resumeData.skills.frontend} backend={[]} devops={[]} />
            </AnimatedSection>
            <AnimatedSection delay={0.2} direction="up">
              <Skills frontend={[]} backend={resumeData.skills.backend} devops={[]} />
            </AnimatedSection>
            <AnimatedSection delay={0.3} direction="up" className="sm:col-span-2 lg:col-span-1">
              <Skills frontend={[]} backend={[]} devops={resumeData.skills.devops} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Education & Languages */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <AnimatedSection delay={0.1} direction="left">
              <Education education={resumeData.education} />
            </AnimatedSection>
            <AnimatedSection delay={0.2} direction="right">
              <Languages languages={resumeData.languages} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="w-full max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white shadow-2xl shadow-blue-400/30">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Let's Work Together
            </h2>
            <p className="text-blue-100 mb-8 text-base lg:text-lg max-w-2xl mx-auto">
              I'm always open to discussing new projects and opportunities
            </p>
            <Link to="/contact">
              <Button
                size="large"
                className="h-14 px-8 text-base bg-white text-blue-600 border-none hover:bg-blue-50 shadow-lg font-semibold"
              >
                Get In Touch
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default HomePage;
