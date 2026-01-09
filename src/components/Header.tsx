import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  LinkedinOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

interface HeaderProps {
  name: string;
  title: string;
  summary: string;
  initials: string;
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  social: {
    github?: string;
    linkedin?: string;
    website?: string;
  };
}

const Header = ({ name, title, summary, initials, contact, social }: HeaderProps) => {
  return (
    <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white p-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/50 flex items-center justify-center text-5xl font-bold shadow-lg">
          {initials}
        </div>

        {/* Name & Title */}
        <div className="text-center md:text-left flex-1">
          <h1 className="text-4xl font-bold mb-2">{name}</h1>
          <p className="text-xl text-blue-100 mb-4">{title}</p>
          <p className="text-blue-200 max-w-xl">{summary}</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4 text-sm">
        <a
          href={`mailto:${contact.email}`}
          className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-colors"
        >
          <MailOutlined /> {contact.email}
        </a>
        <a
          href={`tel:${contact.phone}`}
          className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-colors"
        >
          <PhoneOutlined /> {contact.phone}
        </a>
        <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
          <EnvironmentOutlined /> {contact.location}
        </span>
      </div>

      {/* Social Links */}
      <div className="mt-4 flex justify-center md:justify-start gap-3">
        {social.github && (
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-lg"
          >
            <GithubOutlined />
          </a>
        )}
        {social.linkedin && (
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-lg"
          >
            <LinkedinOutlined />
          </a>
        )}
        {social.website && (
          <a
            href={social.website}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-lg"
          >
            <GlobalOutlined />
          </a>
        )}
      </div>
    </div>
  );
};

export default Header;
