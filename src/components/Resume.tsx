import { ConfigProvider, Divider } from "antd";
import Header from "./Header";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Education from "./Education";
import Languages from "./Languages";
import Footer from "./Footer";
import { resumeData } from "../data/resumeData";

const Resume = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1e40af",
          colorInfo: "#3b82f6",
        },
      }}
    >
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <Header
            name={resumeData.name}
            title={resumeData.title}
            summary={resumeData.summary}
            initials={resumeData.initials}
            contact={resumeData.contact}
            social={resumeData.social}
          />

          {/* Main Content */}
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Left Column - Skills */}
              <div className="md:col-span-1 space-y-6">
                <Skills
                  frontend={resumeData.skills.frontend}
                  backend={resumeData.skills.backend}
                  devops={resumeData.skills.devops}
                />
                <Education education={resumeData.education} />
                <Languages languages={resumeData.languages} />
              </div>

              {/* Right Column - Experience & Projects */}
              <div className="md:col-span-2 space-y-6">
                <Experience experiences={resumeData.experiences} />
                <Divider className="border-blue-200" />
                <Projects projects={resumeData.projects} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <Footer message={resumeData.footerMessage} />
        </div>
      </div>
    </ConfigProvider>
  );
};

export default Resume;
