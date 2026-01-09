import { motion } from "framer-motion";

interface FooterProps {
  message: string;
}

const Footer = ({ message }: FooterProps) => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-6 sm:py-8 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-blue-200 text-xs sm:text-sm mb-2">{message}</p>
        <p className="text-blue-300 text-xs">
          © {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
