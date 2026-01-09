import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HomeOutlined,
  UserOutlined,
  ProjectOutlined,
  MailOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";

const navItems = [
  { path: "/", label: "Home", icon: <HomeOutlined /> },
  { path: "/experience", label: "Experience", icon: <UserOutlined /> },
  { path: "/projects", label: "Projects", icon: <ProjectOutlined /> },
  { path: "/contact", label: "Contact", icon: <MailOutlined /> },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const location = useLocation();

  return (
    <>
      {/* Desktop - Vertical Right Sidebar */}
      <motion.nav
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="hidden md:flex fixed right-6 lg:right-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-3"
      >
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          const isHovered = hoveredItem === item.path;

          return (
            <motion.div
              key={item.path}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-center justify-end"
              onMouseEnter={() => setHoveredItem(item.path)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Label tooltip */}
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="absolute right-16 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap shadow-lg"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              <NavLink to={item.path}>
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
              </NavLink>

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

      {/* Mobile - Bottom floating button */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-xl transition-all ${
            isOpen
              ? "bg-gray-900 text-white"
              : "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-blue-400/50"
          }`}
        >
          {isOpen ? <CloseOutlined /> : <MenuOutlined />}
        </motion.button>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-20 right-0 flex flex-col gap-3"
            >
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 justify-end"
                  >
                    <span
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-700"
                      }`}
                    >
                      {item.label}
                    </span>
                    <NavLink to={item.path} onClick={() => setIsOpen(false)}>
                      <motion.div
                        whileTap={{ scale: 0.95 }}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-lg ${
                          isActive
                            ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white"
                            : "bg-white text-gray-600"
                        }`}
                      >
                        {item.icon}
                      </motion.div>
                    </NavLink>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navigation;
