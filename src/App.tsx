import { useState, useEffect } from "react";
import { ConfigProvider } from "antd";
import { motion, AnimatePresence } from "framer-motion";
import {
  GithubOutlined,
  LinkedinOutlined,
  DownloadOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  SendOutlined,
  EyeOutlined,
  HomeOutlined,
  CodeOutlined,
  UserOutlined,
  ProjectOutlined,
  BookOutlined,
  MenuOutlined,
  CloseOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { FaTelegramPlane } from "react-icons/fa";
import { Button, Tag, Input, Form } from "antd";
import AnimatedSection from "./components/AnimatedSection";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Languages from "./components/Languages";
import { resumeData } from "./data/resumeData";

const { TextArea } = Input;

const navItems = [
  { id: "home", label: "Home", icon: <HomeOutlined /> },
  { id: "skills", label: "Skills", icon: <CodeOutlined /> },
  { id: "experience", label: "Experience", icon: <UserOutlined /> },
  { id: "projects", label: "Projects", icon: <ProjectOutlined /> },
  { id: "education", label: "Education", icon: <BookOutlined /> },
  { id: "contact", label: "Contact", icon: <MailOutlined /> },
];

// Floating tech stacks data for DVD bounce effect
const floatingTechsData = [
  { name: "React", color: "blue" },
  { name: "TypeScript", color: "blue" },
  { name: "Python", color: "gold" },
  { name: "Django", color: "green" },
  { name: "PostgreSQL", color: "blue" },
  { name: "Next.js", color: "default" },
  { name: "JavaScript", color: "gold" },
  { name: "DRF", color: "red" },
  { name: "Tailwind", color: "cyan" },
  { name: "Zustand", color: "orange" },
  { name: "MUI", color: "blue" },
  { name: "Antd", color: "blue" },
  { name: "SQLite3", color: "cyan" },
  { name: "drf-yasg", color: "orange" },
  { name: "Astro", color: "purple" },
  { name: "GitHub", color: "default" },
  { name: "MySQL", color: "blue" },
];

// DVD Bounce component
const DVDBounceTag = ({ name, index }: { name: string; index: number }) => {
  const [position, setPosition] = useState({
    x: (index * 137 + 50) % 80 + 5,
    y: (index * 89 + 30) % 75 + 5,
  });
  const [velocity, setVelocity] = useState({
    vx: ((index % 2 === 0 ? 1 : -1) * 0.3),
    vy: ((index % 3 === 0 ? 1 : -1) * 0.22),
  });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setPosition((prev) => {
        let newX = prev.x + velocity.vx;
        let newY = prev.y + velocity.vy;
        let newVx = velocity.vx;
        let newVy = velocity.vy;

        // Bounce off walls
        if (newX <= 2 || newX >= 85) {
          newVx = -velocity.vx;
          newX = newX <= 2 ? 2 : 85;
        }
        if (newY <= 2 || newY >= 85) {
          newVy = -velocity.vy;
          newY = newY <= 2 ? 2 : 85;
        }

        if (newVx !== velocity.vx || newVy !== velocity.vy) {
          setVelocity({ vx: newVx, vy: newVy });
        }

        return { x: newX, y: newY };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [velocity, isHovered]);

  return (
    <motion.div
      className="absolute hidden sm:block cursor-pointer z-10"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transition: 'left 0.1s linear, top 0.1s linear',
      }}
      animate={{
        scale: isHovered ? 1.3 : 1,
        opacity: isHovered ? 1 : 0.7,
      }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          padding: '6px 10px',
          fontSize: '0.65rem',
          fontWeight: '500',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          color: '#3b82f6',
          boxShadow: '0 2px 8px rgba(59, 130, 246, 0.15)',
        }}
      >
        {name}
      </div>
    </motion.div>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentExpIndex, setCurrentExpIndex] = useState(0);

  const nextExp = () => {
    setCurrentExpIndex((prev) => (prev + 1) % resumeData.experiences.length);
  };

  const prevExp = () => {
    setCurrentExpIndex((prev) => (prev - 1 + resumeData.experiences.length) % resumeData.experiences.length);
  };

  // Auto-slide for experience
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentExpIndex((prev) => (prev + 1) % resumeData.experiences.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const contactInfo = [
    {
      icon: <MailOutlined />,
      label: "Email",
      value: resumeData.contact.email,
      href: `mailto:${resumeData.contact.email}`,
    },
    {
      icon: <PhoneOutlined />,
      label: "Phone",
      value: resumeData.contact.phone,
      href: `tel:${resumeData.contact.phone}`,
    },
    {
      icon: <EnvironmentOutlined />,
      label: "Location",
      value: resumeData.contact.location,
      href: null,
    },
  ];

  const socialLinks = [
    { icon: <GithubOutlined />, href: resumeData.social.github, label: "GitHub" },
    { icon: <LinkedinOutlined />, href: resumeData.social.linkedin, label: "LinkedIn" },
    { icon: <FaTelegramPlane />, href: resumeData.social.telegram, label: "Telegram" },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1e40af",
          colorInfo: "#3b82f6",
        },
      }}
    >
      <div className="min-h-screen">
        {/* Desktop Navigation - Right Sidebar */}
        <motion.nav
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="hidden md:flex fixed right-6 lg:right-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-3"
        >
          {navItems.map((item, index) => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredItem === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-center justify-end"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Label tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      style={{
                        position: "absolute",
                        right: "4.5rem",
                        padding: "6px 12px",
                        background: "linear-gradient(to right, #2563eb, #1d4ed8)",
                        color: "white",
                        fontSize: "1.1rem",
                        fontWeight: "500",
                        borderRadius: "16px",
                        whiteSpace: "nowrap",
                        boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
                      }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                <button onClick={() => scrollToSection(item.id)}>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl flex items-center justify-center text-xl lg:text-2xl transition-all duration-300 shadow-lg ${
                      isActive
                        ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-blue-400/50"
                        : "bg-white/90 backdrop-blur-sm text-gray-600 hover:text-blue-600 hover:bg-white"
                    }`}
                  >
                    {item.icon}
                  </motion.div>
                </button>

                {/* Active indicator line */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -right-3 lg:-right-4 w-1 h-8 bg-blue-500 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            );
          })}
        </motion.nav>

        {/* Mobile Navigation - Bottom floating button */}
        <div className="md:hidden fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-lg sm:text-xl shadow-xl transition-all ${
              isMenuOpen
                ? "bg-gray-900 text-white"
                : "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-blue-400/50"
            }`}
          >
            {isMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
          </motion.button>

          {/* Mobile menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-16 sm:bottom-20 right-0 flex flex-col gap-2 sm:gap-3"
              >
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-2 sm:gap-3 justify-end"
                    >
                      <span
                        className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium shadow-lg ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "bg-white text-gray-700"
                        }`}
                      >
                        {item.label}
                      </span>
                      <button onClick={() => scrollToSection(item.id)}>
                        <motion.div
                          whileTap={{ scale: 0.95 }}
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-lg sm:text-xl shadow-lg ${
                            isActive
                              ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white"
                              : "bg-white text-gray-600"
                          }`}
                        >
                          {item.icon}
                        </motion.div>
                      </button>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden py-16 sm:py-8 lg:py-12">
          {/* Animated Background Blobs */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/4 -left-16 sm:-left-32 w-[200px] sm:w-[300px] md:w-[400px] lg:w-[600px] h-[200px] sm:h-[300px] md:h-[400px] lg:h-[600px] bg-blue-400/20 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-1/4 -right-16 sm:-right-32 w-[200px] sm:w-[300px] md:w-[400px] lg:w-[600px] h-[200px] sm:h-[300px] md:h-[400px] lg:h-[600px] bg-blue-600/20 rounded-full blur-3xl"
            />
          </div>

          {/* Floating Tech Tags - DVD Bounce Effect */}
          <div className="absolute inset-0 overflow-hidden">
            {floatingTechsData.map((tech, index) => (
              <DVDBounceTag
                key={index}
                name={tech.name}
                index={index}
              />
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
                  style={{ marginBottom: "1rem" }}
                >
                  {/* <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Available for work
                  </span> */}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900"
                  style={{ marginBottom: "1rem" }}
                >
                  Hi, I'm{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                    {resumeData.name}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-600 font-medium"
                  style={{ marginBottom: "1rem" }}
                >
                  {resumeData.title}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
                  style={{ marginBottom: "2.5rem" }}
                >
                  {resumeData.summary}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
                  style={{ marginBottom: "2.5rem" }}
                >
                  <a href="#contact" className="w-full sm:w-auto">
                    <Button
                      type="primary"
                      size="large"
                      icon={<MailOutlined />}
                      className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base bg-gradient-to-r from-blue-600 to-blue-700 border-none shadow-lg shadow-blue-400/40 hover:shadow-xl"
                    >
                      Contact Me
                    </Button>
                  </a>
                  <Button
                    size="large"
                    icon={<DownloadOutlined />}
                    className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base border-2 border-blue-300 text-blue-600 hover:border-blue-500 hover:text-blue-700"
                  >
                    Download CV
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex gap-3 sm:gap-4 justify-center lg:justify-start"
                >
                  {socialLinks.map(
                    (social, idx) =>
                      social.href && (
                        <motion.a
                          key={idx}
                          whileHover={{ scale: 1.1, y: -3 }}
                          whileTap={{ scale: 0.95 }}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all text-lg sm:text-xl shadow-lg"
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
                  <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-2xl shadow-blue-400/50 relative z-10 overflow-hidden">
                    {/* Animated gradient waves */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-300/50 via-transparent to-blue-400/50"
                      />
                    </motion.div>
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      <motion.div
                        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute inset-8 rounded-full bg-gradient-to-bl from-cyan-300/40 via-transparent to-blue-500/40"
                      />
                    </motion.div>
                    <motion.div
                      animate={{ rotate: 180 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                        className="absolute inset-12 rounded-full bg-gradient-to-r from-indigo-400/30 via-transparent to-sky-400/30"
                      />
                    </motion.div>
                    {/* Morphing blob in center */}
                    <motion.div
                      animate={{
                        borderRadius: [
                          "60% 40% 30% 70%/60% 30% 70% 40%",
                          "30% 60% 70% 40%/50% 60% 30% 60%",
                          "60% 40% 30% 70%/60% 30% 70% 40%"
                        ],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-white/30 to-blue-200/20 backdrop-blur-sm"
                    />
                  </div>

                  {/* Orbiting tags around avatar */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[-50px] sm:inset-[-70px] md:inset-[-80px] lg:inset-[-100px]"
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
        <section id="skills" className="min-h-screen flex items-center justify-center py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="w-full max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
                My{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Skills
                </span>
              </h2>
              <p className="text-gray-600 text-center mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
                Technologies and tools I work with daily
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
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

        {/* Experience Section - Full Screen Slider */}
        <section id="experience" className="min-h-screen relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentExpIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900"
            />
          </AnimatePresence>

          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }} />
          </div>

          {/* Content */}
          <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-5xl mx-auto text-center text-white">
              {/* Navigation Buttons */}
              <button
                onClick={prevExp}
                className="absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/20"
              >
                <LeftOutlined className="text-xl lg:text-2xl" />
              </button>
              <button
                onClick={nextExp}
                className="absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/20"
              >
                <RightOutlined className="text-xl lg:text-2xl" />
              </button>

              {/* Slide Counter */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 sm:mb-8"
              >
                <span className="text-blue-200 text-base sm:text-lg">
                  {String(currentExpIndex + 1).padStart(2, '0')} / {String(resumeData.experiences.length).padStart(2, '0')}
                </span>
              </motion.div>

              {/* Main Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExpIndex}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-sm rounded-full text-xs sm:text-sm lg:text-base font-medium mb-6 sm:mb-8 border border-white/20"
                  >
                    {resumeData.experiences[currentExpIndex].period}
                  </motion.span>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-3 sm:mb-4 px-4 sm:px-0"
                  >
                    {resumeData.experiences[currentExpIndex].title}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-blue-200 font-medium mb-8 sm:mb-12"
                  >
                    {resumeData.experiences[currentExpIndex].company}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="max-w-3xl mx-auto px-4 sm:px-0"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:gap-4">
                      {resumeData.experiences[currentExpIndex].description.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          className="flex items-center gap-3 sm:gap-4 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl px-4 sm:px-6 py-3 sm:py-4 border border-white/10"
                        >
                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-300 flex-shrink-0" />
                          <span className="text-sm sm:text-base lg:text-lg text-left">{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Bar */}
              <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3">
                {resumeData.experiences.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentExpIndex(idx)}
                    className="relative h-1 w-8 sm:w-12 lg:w-16 bg-white/20 rounded-full overflow-hidden"
                  >
                    {idx === currentExpIndex && (
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear" }}
                        className="absolute inset-0 bg-white rounded-full"
                      />
                    )}
                    {idx < currentExpIndex && (
                      <div className="absolute inset-0 bg-white rounded-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen flex items-center justify-center py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="w-full max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
                My{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
              <p className="text-gray-600 text-center mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
                A selection of projects I've built and contributed to
              </p>
            </AnimatedSection>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {resumeData.projects.map((project, idx) => (
                <AnimatedSection key={idx} delay={idx * 0.1} direction="up">
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 h-full flex flex-col"
                  >
                    {/* Project Image */}
                    <div className="h-32 sm:h-40 lg:h-48 bg-gradient-to-br from-blue-400 to-blue-700 relative overflow-hidden">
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
                        <span className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold">
                          {project.name.charAt(0)}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-5 lg:p-6 flex flex-col flex-1">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2">
                        {project.name}
                      </h3>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base flex-1 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                        {project.tech.map((tech) => (
                          <Tag
                            key={tech}
                            color="blue"
                            className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-2.5 py-0.5"
                          >
                            {tech}
                          </Tag>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-2 sm:gap-3">
                        {project.demo && (
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1">
                            <Button
                              type="primary"
                              icon={<EyeOutlined />}
                              className="w-full h-9 sm:h-11 bg-gradient-to-r from-blue-600 to-blue-700 border-none text-xs sm:text-sm lg:text-base"
                            >
                              Demo
                            </Button>
                          </a>
                        )}
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className={project.demo ? "flex-1" : "w-full"}>
                          <Button
                            icon={<GithubOutlined />}
                            className="w-full h-9 sm:h-11 text-xs sm:text-sm lg:text-base"
                          >
                            Code
                          </Button>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>

            {/* More Projects CTA */}
            <AnimatedSection delay={0.4}>
              <div className="mt-8 sm:mt-12 lg:mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl sm:rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 text-center">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
                  Want to see more?
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-6 text-xs sm:text-sm md:text-base lg:text-lg max-w-2xl mx-auto">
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
                    className="h-10 sm:h-12 lg:h-14 px-6 sm:px-8 border-2 border-blue-300 text-blue-600 hover:border-blue-500 text-xs sm:text-sm lg:text-base font-medium"
                  >
                    View GitHub Profile
                  </Button>
                </motion.a>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Education & Languages */}
        <section id="education" className="min-h-screen flex items-center justify-center py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
          <div className="w-full max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
                Education &{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Languages
                </span>
              </h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              <AnimatedSection delay={0.1} direction="left">
                <Education education={resumeData.education} />
              </AnimatedSection>
              <AnimatedSection delay={0.2} direction="right">
                <Languages languages={resumeData.languages} />
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="w-full max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
                Get In{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-gray-600 text-center mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
                Have a project in mind? Let's discuss how we can work together
              </p>
            </AnimatedSection>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
              {/* Contact Info - Left */}
              <div className="lg:col-span-2">
                <AnimatedSection direction="left">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 text-white h-full relative overflow-hidden">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 lg:mb-8">
                      Contact Information
                    </h3>

                    <div className="space-y-3 sm:space-y-4 lg:space-y-6 mb-6 sm:mb-8 lg:mb-10">
                      {contactInfo.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 + 0.3 }}
                        >
                          {item.href ? (
                            <a
                              href={item.href}
                              className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl lg:rounded-2xl bg-white/10 hover:bg-white/20 transition-colors group"
                            >
                              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/20 flex items-center justify-center text-lg sm:text-xl lg:text-2xl flex-shrink-0 group-hover:bg-white/30 transition-colors">
                                {item.icon}
                              </div>
                              <div className="min-w-0">
                                <p className="text-blue-200 text-xs sm:text-sm">{item.label}</p>
                                <p className="font-semibold text-sm sm:text-base lg:text-lg truncate">
                                  {item.value}
                                </p>
                              </div>
                            </a>
                          ) : (
                            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl lg:rounded-2xl bg-white/10">
                              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/20 flex items-center justify-center text-lg sm:text-xl lg:text-2xl flex-shrink-0">
                                {item.icon}
                              </div>
                              <div className="min-w-0">
                                <p className="text-blue-200 text-xs sm:text-sm">{item.label}</p>
                                <p className="font-semibold text-sm sm:text-base lg:text-lg truncate">
                                  {item.value}
                                </p>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>

                    {/* Social Links */}
                    <div>
                      <p className="text-blue-200 mb-3 sm:mb-4 text-sm sm:text-base">Follow me</p>
                      <div className="flex gap-2 sm:gap-3">
                        {socialLinks.map(
                          (link, idx) =>
                            link.href && (
                              <motion.a
                                key={idx}
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/20 flex items-center justify-center text-lg sm:text-xl lg:text-2xl hover:bg-white hover:text-blue-600 transition-all"
                                title={link.label}
                              >
                                {link.icon}
                              </motion.a>
                            )
                        )}
                      </div>
                    </div>

                    {/* Decorative */}
                    <div className="absolute -bottom-16 -right-16 w-48 h-48 lg:w-64 lg:h-64 bg-white/10 rounded-full blur-3xl" />
                  </div>
                </AnimatedSection>
              </div>

              {/* Contact Form - Right */}
              <div className="lg:col-span-3">
                <AnimatedSection direction="right">
                  <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 shadow-xl border border-gray-100 h-full">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 lg:mb-8">
                      Send me a message
                    </h3>

                    <Form layout="vertical" size="large">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                        <Form.Item
                          label={<span className="text-gray-700 font-medium text-sm sm:text-base">First Name</span>}
                          className="mb-0"
                        >
                          <Input
                            placeholder="John"
                            className="h-10 sm:h-12 lg:h-14 rounded-lg sm:rounded-xl text-sm sm:text-base"
                          />
                        </Form.Item>
                        <Form.Item
                          label={<span className="text-gray-700 font-medium text-sm sm:text-base">Last Name</span>}
                          className="mb-0"
                        >
                          <Input
                            placeholder="Doe"
                            className="h-10 sm:h-12 lg:h-14 rounded-lg sm:rounded-xl text-sm sm:text-base"
                          />
                        </Form.Item>
                      </div>

                      <Form.Item
                        label={<span className="text-gray-700 font-medium text-sm sm:text-base">Email</span>}
                        className="mt-3 sm:mt-4 lg:mt-6 mb-0"
                      >
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          className="h-10 sm:h-12 lg:h-14 rounded-lg sm:rounded-xl text-sm sm:text-base"
                        />
                      </Form.Item>

                      <Form.Item
                        label={<span className="text-gray-700 font-medium text-sm sm:text-base">Subject</span>}
                        className="mt-3 sm:mt-4 lg:mt-6 mb-0"
                      >
                        <Input
                          placeholder="Project Discussion"
                          className="h-10 sm:h-12 lg:h-14 rounded-lg sm:rounded-xl text-sm sm:text-base"
                        />
                      </Form.Item>

                      <Form.Item
                        label={<span className="text-gray-700 font-medium text-sm sm:text-base">Message</span>}
                        className="mt-3 sm:mt-4 lg:mt-6 mb-0"
                      >
                        <TextArea
                          rows={4}
                          placeholder="Tell me about your project..."
                          className="rounded-lg sm:rounded-xl resize-none text-sm sm:text-base py-2 sm:py-3"
                        />
                      </Form.Item>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-4 sm:mt-6 lg:mt-8"
                      >
                        <Button
                          type="primary"
                          size="large"
                          icon={<SendOutlined />}
                          className="w-full h-12 sm:h-14 lg:h-16 text-sm sm:text-base lg:text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 border-none rounded-lg sm:rounded-xl shadow-lg shadow-blue-400/30 hover:shadow-xl hover:shadow-blue-400/40 transition-shadow"
                        >
                          Send Message
                        </Button>
                      </motion.div>
                    </Form>
                  </div>
                </AnimatedSection>
              </div>
            </div>

            {/* Bottom Info */}
            <AnimatedSection delay={0.3}>
              <div className="mt-6 sm:mt-8 lg:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-10 text-center">
                <h3 className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">
                  {resumeData.footerMessage}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm lg:text-base">
                  Currently based in {resumeData.contact.location}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
          <div className="w-full max-w-7xl mx-auto text-center">
            <p className="text-gray-400 text-xs sm:text-sm md:text-base">
              © {new Date().getFullYear()} {resumeData.name}. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </ConfigProvider>
  );
}

export default App;
