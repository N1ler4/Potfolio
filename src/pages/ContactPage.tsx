import { motion } from "framer-motion";
import { Button, Input, Form } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  SendOutlined,
  GithubOutlined,
  LinkedinOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import AnimatedSection from "../components/AnimatedSection";
import { resumeData } from "../data/resumeData";

const { TextArea } = Input;

const ContactPage = () => {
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
    { icon: <GlobalOutlined />, href: resumeData.social.website, label: "Website" },
  ];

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
            Get In{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl">
            Have a project in mind? Let's discuss how we can work together
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Contact Info - Left */}
          <div className="lg:col-span-2">
            <AnimatedSection direction="left">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 text-white h-full relative overflow-hidden">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">
                  Contact Information
                </h2>

                <div className="space-y-4 lg:space-y-6 mb-8 lg:mb-10">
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
                          className="flex items-center gap-4 p-4 lg:p-5 rounded-xl lg:rounded-2xl bg-white/10 hover:bg-white/20 transition-colors group"
                        >
                          <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/20 flex items-center justify-center text-xl lg:text-2xl flex-shrink-0 group-hover:bg-white/30 transition-colors">
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <p className="text-blue-200 text-sm">{item.label}</p>
                            <p className="font-semibold text-base lg:text-lg truncate">
                              {item.value}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-4 lg:p-5 rounded-xl lg:rounded-2xl bg-white/10">
                          <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/20 flex items-center justify-center text-xl lg:text-2xl flex-shrink-0">
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <p className="text-blue-200 text-sm">{item.label}</p>
                            <p className="font-semibold text-base lg:text-lg truncate">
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
                  <p className="text-blue-200 mb-4 text-base">Follow me</p>
                  <div className="flex gap-3">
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
                            className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/20 flex items-center justify-center text-xl lg:text-2xl hover:bg-white hover:text-blue-600 transition-all"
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
              <div className="bg-white rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-gray-100 h-full">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-8">
                  Send me a message
                </h2>

                <Form layout="vertical" size="large">
                  <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
                    <Form.Item
                      label={<span className="text-gray-700 font-medium">First Name</span>}
                      className="mb-0"
                    >
                      <Input
                        placeholder="John"
                        className="h-12 lg:h-14 rounded-xl text-base"
                      />
                    </Form.Item>
                    <Form.Item
                      label={<span className="text-gray-700 font-medium">Last Name</span>}
                      className="mb-0"
                    >
                      <Input
                        placeholder="Doe"
                        className="h-12 lg:h-14 rounded-xl text-base"
                      />
                    </Form.Item>
                  </div>

                  <Form.Item
                    label={<span className="text-gray-700 font-medium">Email</span>}
                    className="mt-4 lg:mt-6 mb-0"
                  >
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      className="h-12 lg:h-14 rounded-xl text-base"
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span className="text-gray-700 font-medium">Subject</span>}
                    className="mt-4 lg:mt-6 mb-0"
                  >
                    <Input
                      placeholder="Project Discussion"
                      className="h-12 lg:h-14 rounded-xl text-base"
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span className="text-gray-700 font-medium">Message</span>}
                    className="mt-4 lg:mt-6 mb-0"
                  >
                    <TextArea
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="rounded-xl resize-none text-base py-3"
                    />
                  </Form.Item>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 lg:mt-8"
                  >
                    <Button
                      type="primary"
                      size="large"
                      icon={<SendOutlined />}
                      className="w-full h-14 lg:h-16 text-base lg:text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 border-none rounded-xl shadow-lg shadow-blue-400/30 hover:shadow-xl hover:shadow-blue-400/40 transition-shadow"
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
          <div className="mt-8 lg:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 lg:p-10 text-center">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2">
              {resumeData.footerMessage}
            </h3>
            <p className="text-gray-600 text-sm lg:text-base">
              Currently based in {resumeData.contact.location}
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default ContactPage;
