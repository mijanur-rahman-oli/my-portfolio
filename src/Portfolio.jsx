import React, { useState, useEffect, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Twitter, Facebook, Mail, Phone, MessageCircle, Download, Menu, X, ExternalLink, Briefcase, Award } from 'lucide-react';

// Sample Data
const portfolioData = {
  personalInfo: {
    name: "Mijanur Rahman Oli",
    designation: "Full Stack Developer",
    tagline: "Building modern web applications.",
    email: "sheikhmijanurrahmanoli@gmail.com",
    phone: "+88001779933459",
    whatsapp: "+8801779933459",
    location: "Sylhet, Bangladesh",
    profileImage: "https://i.ibb.co.com/Q7vg0Txm/profile-pic.png",
    resumeUrl: "#"
  },
  socialLinks: {
    github: "https://github.com/mijanur-rahman-oli",
    linkedin: "https://www.linkedin.com/in/mijanur-rahman-oli/",
    // twitter: "https://twitter.com/mijanur-rahman-oli",
    facebook: "https://facebook.com/mijanur.rahman.oli"
  },
  about: {
    intro: "Passionate Full Stack Developer with 1+ years of experience in creating web applications.",
    journey: "My programming journey started in 2024 when I built my first website.",
    workStyle: "I thrive on challenging projects that push boundaries.",
    hobbies: "When not coding, I enjoy football, photography, and reading."
  },
  skills: {
    frontend: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 85 }
    ],
    backend: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 75 }
    ],
    tools: [
      { name: "Git", level: 85 },
      { name: "VS Code", level: 90 }
    ]
  },
  education: [
    {
      degree: "Bachelor of Computer Science & Engineering",
      institution: "Metropolitan University",
      year: "2023 - 2027",
      gpa: "3.7/4.0"
    }
  ],
  experience: [
    {
      position: "LMS Project Manager",
      company: "Meson",
      duration: "2025 - Present",
      location: "Remote",
      description: "Managing Learning Management System Website"
    }
  ],
  projects: [
    {
      id: 1,
      name: "Vehicle Rental System",
      image: "https://i.ibb.co.com/hJrzF5t6/Screenshot-2025-12-06-163624.png",
      shortDesc: "Full-featured shopping platform",
      tech: ["React", "Node.js", "MongoDB"],
      fullDescription: "A comprehensive e-commerce platform with authentication and payments",
      liveLink: "https://effulgent-speculoos-591922.netlify.app/all-vehicles",
      githubLink: "https://github.com/mijanur-rahman-oli/travel-ease-client",
      challenges: "Implementing real-time features was challenging",
      improvements: "Planning to add advance fitering"
    },
    {
      id: 2,
      name: "Course Management Website",
      image: "https://i.ibb.co.com/sdqGzvhQ/Screenshot-2025-12-06-164012.png",
      shortDesc: "Open MarketPlace for online Courses",
      tech: ["Next.js", "Firebase"],
      fullDescription: "Real-time task management application",
      liveLink: "https://mentor-lab-frontend-bh91.vercel.app/",
      githubLink: "https://github.com/mijanur-rahman-oli/mentor-lab-frontend",
      challenges: "Real-time sync was complex",
      improvements: "Adding Kanban board"
    },
    {
      id: 3,
      name: "Kids Toy MarketPlace",
      image: "https://i.ibb.co.com/0yxkW0vM/Screenshot-2025-12-06-164240.png",
      shortDesc: "Weather forecasting app",
      tech: ["React", "API"],
      fullDescription: "Interactive weather dashboard",
      liveLink: "https://brilliant-pasca-6f47be.netlify.app/",
      githubLink: "https://github.com/mijanur-rahman-oli/kids-toy-marketplace",
      challenges: "API rate limiting",
      improvements: "Adding alerts"
    }
  ]
};

const useScrollSpy = (sectionIds) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const { offsetTop } = section;
          if (scrollPosition >= offsetTop) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
};

// Custom Hook for Intersection Observer - FIXED
const useInView = () => {
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsInView(true);
          setHasAnimated(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasAnimated]);

  return [ref, isInView];
};

// Navbar Component
const Navbar = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useScrollSpy(['home', 'about', 'skills', 'education', 'experience', 'projects', 'contact']);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 70;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900 shadow-lg' : 'bg-gray-900/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button onClick={() => scrollToSection('home')} className="text-xl font-bold text-blue-400 hover:text-blue-300 transition">
            Portfolio
          </button>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === item.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left px-6 py-3 transition ${
                activeSection === item.id ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
});

const Hero = () => {
  const { personalInfo, socialLinks } = portfolioData;

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl && personalInfo.resumeUrl !== '#') {
      window.open(personalInfo.resumeUrl, '_blank');
    } else {
      alert('Resume will be available soon!');
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold animate-fade-in">
              Hi, I'm <span className="text-blue-400">{personalInfo.name}</span>
            </h1>
            <h2 className="text-3xl font-semibold text-gray-300">
              {personalInfo.designation}
            </h2>
            <p className="text-lg text-gray-400">
              {personalInfo.tagline}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleResumeClick}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all hover:scale-105"
              >
                <Download size={20} /> Download Resume
              </button>
              <button 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg transition-all"
              >
                Contact Me
              </button>
            </div>

            <div className="flex gap-4 pt-4">
              {Object.entries(socialLinks).map(([platform, url]) => {
                const icons = { github: Github, linkedin: Linkedin, twitter: Twitter, facebook: Facebook };
                const Icon = icons[platform];
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-700 hover:bg-blue-600 rounded-full transition-all hover:scale-110"
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-blue-400 shadow-2xl"
              />
              <div className="absolute inset-0 rounded-full border-4 border-blue-400 animate-pulse opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Component
const About = () => {
  const [ref, isInView] = useInView();
  const { about } = portfolioData;

  const sections = [
    { title: 'Introduction', content: about.intro },
    { title: 'My Journey', content: about.journey },
    { title: 'Work Style', content: about.workStyle },
    { title: 'Beyond Coding', content: about.hobbies }
  ];

  return (
    <section id="about" ref={ref} className="min-h-screen flex items-center py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className={`text-4xl font-bold text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          About <span className="text-blue-400">Me</span>
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {sections.map((section, idx) => (
            <div
              key={idx}
              className={`bg-gray-700 p-6 rounded-lg transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-3">{section.title}</h3>
              <p className="text-lg text-gray-300 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Component
const Skills = () => {
  const [ref, isInView] = useInView();
  const { skills } = portfolioData;

  return (
    <section id="skills" ref={ref} className="min-h-screen flex items-center py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className={`text-4xl font-bold text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          My <span className="text-blue-400">Skills</span>
        </h2>

        {Object.entries(skills).map(([category, skillList], idx) => (
          <div key={category} className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-blue-400 capitalize">{category}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skillList.map((skill, i) => (
                <div
                  key={i}
                  className={`transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  }`}
                  style={{ transitionDelay: `${(idx * 200) + (i * 100)}ms` }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-200">{skill.name}</span>
                    <span className="text-blue-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: isInView ? `${skill.level}%` : '0%',
                        transitionDelay: `${(idx * 200) + (i * 100)}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Education Component
const Education = () => {
  const [ref, isInView] = useInView();
  const { education } = portfolioData;

  return (
    <section id="education" ref={ref} className="min-h-screen flex items-center py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className={`text-4xl font-bold text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-blue-400">Education</span>
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className={`bg-gray-700 p-6 rounded-lg flex gap-4 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <Award className="text-blue-400 flex-shrink-0 mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">{edu.degree}</h3>
                <p className="text-gray-300 mb-1 font-medium">{edu.institution}</p>
                <p className="text-gray-400 text-sm mb-2">{edu.year}</p>
                <p className="text-blue-400 font-semibold">GPA: {edu.gpa}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Experience Component
const Experience = () => {
  const [ref, isInView] = useInView();
  const { experience } = portfolioData;

  return (
    <section id="experience" ref={ref} className="min-h-screen flex items-center py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className={`text-4xl font-bold text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Work <span className="text-blue-400">Experience</span>
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className={`bg-gray-800 p-6 rounded-lg flex gap-4 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <Briefcase className="text-blue-400 flex-shrink-0 mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">{exp.position}</h3>
                <p className="text-gray-300 mb-1 font-medium">{exp.company} • {exp.location}</p>
                <p className="text-gray-400 text-sm mb-3">{exp.duration}</p>
                <p className="text-gray-300 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Component
const Projects = () => {
  const [ref, isInView] = useInView();
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects } = portfolioData;

  return (
    <>
      <section id="projects" ref={ref} className="min-h-screen flex items-center py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <h2 className={`text-4xl font-bold text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Featured <span className="text-blue-400">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className={`bg-gray-700 rounded-lg overflow-hidden transition-all duration-700 hover:scale-105 hover:shadow-2xl ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <img src={project.image} alt={project.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{project.name}</h3>
                  <p className="text-gray-300 mb-4">{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-600 text-xs rounded-full">{tech}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-80" 
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 md:p-8">
                <button 
                  onClick={() => setSelectedProject(null)} 
                  className="float-right text-gray-400 hover:text-white transition"
                >
                  <X size={24} />
                </button>
                
                <img src={selectedProject.image} alt={selectedProject.name} className="w-full h-64 object-cover rounded-lg mb-6" />
                <h3 className="text-3xl font-bold mb-4 text-white">{selectedProject.name}</h3>
                
                <div className="mb-6">
                  <h4 className="text-xl font-semibold mb-3 text-blue-400">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-600 rounded-full text-sm">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 text-gray-300">
                  <div>
                    <h4 className="text-xl font-semibold mb-2 text-blue-400">Description</h4>
                    <p className="leading-relaxed">{selectedProject.fullDescription}</p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-2 text-blue-400">Challenges</h4>
                    <p className="leading-relaxed">{selectedProject.challenges}</p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-2 text-blue-400">Future Improvements</h4>
                    <p className="leading-relaxed">{selectedProject.improvements}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-8">
                  <a 
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                  >
                    <ExternalLink size={20} /> Live Demo
                  </a>
                  <a 
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition"
                  >
                    <Github size={20} /> View Code
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// Contact Component
const Contact = () => {
  const [ref, isInView] = useInView();
  const { personalInfo } = portfolioData;

  const contacts = [
    { icon: Mail, label: 'Email', value: personalInfo.email, link: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, link: `tel:${personalInfo.phone}` },
    { icon: MessageCircle, label: 'WhatsApp', value: personalInfo.phone, link: `https://wa.me/${personalInfo.whatsapp}` }
  ];

  return (
    <section id="contact" ref={ref} className="min-h-screen flex items-center py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <h2 className={`text-4xl font-bold text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Get In <span className="text-blue-400">Touch</span>
        </h2>

        <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-lg space-y-6">
          {contacts.map((contact, idx) => {
            const Icon = contact.icon;
            return (
              <div 
                key={idx}
                className={`flex items-center gap-4 p-4 bg-gray-700 rounded-lg transition-all duration-700 hover:bg-gray-600 ${
                  isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <Icon className="text-blue-400 flex-shrink-0" size={28} />
                <div>
                  <p className="text-gray-400 text-sm">{contact.label}</p>
                  <a 
                    href={contact.link} 
                    className="text-lg text-white hover:text-blue-400 transition"
                  >
                    {contact.value}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const { personalInfo } = portfolioData;
  
  return (
    <footer className="bg-gray-800 py-8 text-center border-t border-gray-700">
      <p className="text-gray-400 mb-2">© 2024 {personalInfo.name}. All rights reserved.</p>
      <p className="text-gray-500 text-sm">Built with React, Tailwind CSS & Framer Motion</p>
    </footer>
  );
};

// Main App
function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default Portfolio;