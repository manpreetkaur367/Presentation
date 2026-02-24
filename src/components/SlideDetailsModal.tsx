import {
  Code, Layout, Globe, Database, GitBranch, Palette,
  Terminal, Smartphone, Layers, GraduationCap, School,
  MapPin, Phone, Github, Linkedin, ExternalLink, X,
} from "lucide-react";

interface SlideDetailsModalProps {
  slideId: number;
  isOpen: boolean;
  onClose: () => void;
}

const SlideDetailsModal = ({ slideId, isOpen, onClose }: SlideDetailsModalProps) => {
  if (!isOpen) return null;

  const getContent = () => {
    switch (slideId) {
      case 1:
        return {
          title: "About Ravinder Kaur",
          color: "primary",
          content: (
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Ravinder Kaur is a passionate and dedicated web developer based in Baru Sahib, Himachal Pradesh.
                With a keen eye for detail and a love for clean code, she specializes in creating modern,
                responsive web applications that deliver exceptional user experiences.
              </p>
              <div className="glass-card p-4 space-y-2">
                <h4 className="font-semibold text-foreground">Key Highlights</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                  <li>Full-stack web development capabilities</li>
                  <li>Strong understanding of UI/UX principles</li>
                  <li>Experience with modern JavaScript frameworks</li>
                  <li>Committed to continuous learning and growth</li>
                </ul>
              </div>
            </div>
          ),
        };
      case 2:
        return {
          title: "Ravinder's Technical Skills",
          color: "emerald",
          content: (
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                A comprehensive skill set spanning frontend development, UI/UX design, and database management.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {["HTML5 & CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Git & GitHub", "SQL Databases", "Responsive Design", "Figma & UI Tools"].map((s, i) => (
                  <div key={i} className="glass-card p-3 text-sm text-foreground text-center font-medium">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ),
        };
      case 3:
        return {
          title: "Ravinder's Education Details",
          color: "amber",
          content: (
            <div className="space-y-4">
              <div className="glass-card p-5">
                <h4 className="font-semibold text-foreground mb-2">BCA – Eternal University</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Currently pursuing Bachelor of Computer Applications at Eternal University, Baru Sahib.
                  Coursework includes Data Structures, Web Technologies, Database Management, Software Engineering,
                  and Computer Networks.
                </p>
              </div>
              <div className="glass-card p-5">
                <h4 className="font-semibold text-foreground mb-2">Vidya Rattan School</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Completed higher secondary education with strong academic performance in Science and Mathematics,
                  building a solid foundation for computer science studies.
                </p>
              </div>
            </div>
          ),
        };
      case 4:
        return {
          title: "Connect with Ravinder",
          color: "rose",
          content: (
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Feel free to reach out for collaboration, project inquiries, or just to connect!
              </p>
              <div className="space-y-3">
                <a href="tel:9915017403" className="glass-card p-4 flex items-center gap-3 hover:border-rose-500/30 transition-all block">
                  <Phone className="w-5 h-5 text-rose-400" />
                  <span className="text-foreground">99150 17403</span>
                </a>
                <a href="https://github.com/Ravinder-kaur21" target="_blank" rel="noopener noreferrer" className="glass-card p-4 flex items-center gap-3 hover:border-rose-500/30 transition-all block">
                  <Github className="w-5 h-5 text-rose-400" />
                  <span className="text-foreground">github.com/Ravinder-kaur21</span>
                </a>
                <a href="https://www.linkedin.com/in/ravinder-kaur-125474334/" target="_blank" rel="noopener noreferrer" className="glass-card p-4 flex items-center gap-3 hover:border-rose-500/30 transition-all block">
                  <Linkedin className="w-5 h-5 text-rose-400" />
                  <span className="text-foreground">linkedin.com/in/ravinder-kaur</span>
                </a>
              </div>
            </div>
          ),
        };
      case 5:
        return {
          title: "About Manpreet Kaur",
          color: "violet",
          content: (
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Manpreet Kaur is a motivated web developer from Baru Sahib, Himachal Pradesh.
                She is passionate about building clean, efficient web applications and continuously expanding her technical expertise.
              </p>
              <div className="glass-card p-4 space-y-2">
                <h4 className="font-semibold text-foreground">Key Highlights</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                  <li>Focused on modern web development practices</li>
                  <li>Strong problem-solving and analytical skills</li>
                  <li>Experience with React and Node.js ecosystems</li>
                  <li>Eager to work on real-world projects</li>
                </ul>
              </div>
            </div>
          ),
        };
      case 6:
        return {
          title: "Manpreet's Technical Skills",
          color: "cyan",
          content: (
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Proficient in a range of web technologies with a focus on frontend and full-stack development.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {["HTML5 & CSS3", "JavaScript (ES6+)", "React.js", "Node.js", "Tailwind CSS", "Git & GitHub", "REST APIs", "Responsive Design"].map((s, i) => (
                  <div key={i} className="glass-card p-3 text-sm text-foreground text-center font-medium">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ),
        };
      case 7:
        return {
          title: "Manpreet's Education Details",
          color: "orange",
          content: (
            <div className="space-y-4">
              <div className="glass-card p-5">
                <h4 className="font-semibold text-foreground mb-2">BCA – Eternal University</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Pursuing BCA at Eternal University, Baru Sahib with coursework in Programming,
                  Web Development, Data Structures, DBMS, and Operating Systems.
                </p>
              </div>
              <div className="glass-card p-5">
                <h4 className="font-semibold text-foreground mb-2">Govt. Sen. Sec. School</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Completed higher secondary education with a solid academic background,
                  developing foundational skills in analytical thinking and problem-solving.
                </p>
              </div>
            </div>
          ),
        };
      case 8:
        return {
          title: "Connect with Manpreet",
          color: "pink",
          content: (
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Open to collaborations, internship opportunities, and web development projects!
              </p>
              <div className="space-y-3">
                <a href="tel:6230911789" className="glass-card p-4 flex items-center gap-3 hover:border-pink-500/30 transition-all block">
                  <Phone className="w-5 h-5 text-pink-400" />
                  <span className="text-foreground">6230911789</span>
                </a>
                <a href="https://github.com/manpreetkaur367" target="_blank" rel="noopener noreferrer" className="glass-card p-4 flex items-center gap-3 hover:border-pink-500/30 transition-all block">
                  <Github className="w-5 h-5 text-pink-400" />
                  <span className="text-foreground">github.com/manpreetkaur367</span>
                </a>
                <a href="https://www.linkedin.com/in/manpreet-kaur-9696a4338/" target="_blank" rel="noopener noreferrer" className="glass-card p-4 flex items-center gap-3 hover:border-pink-500/30 transition-all block">
                  <Linkedin className="w-5 h-5 text-pink-400" />
                  <span className="text-foreground">linkedin.com/in/manpreet-kaur</span>
                </a>
              </div>
            </div>
          ),
        };
      default:
        return { title: "", color: "primary", content: null };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      <div
        className="relative w-full sm:w-[90vw] sm:max-w-md h-[85vh] sm:h-full bg-card rounded-t-2xl sm:rounded-none border-t sm:border-t-0 sm:border-l border-border shadow-2xl animate-slide-in overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-card/90 backdrop-blur-xl border-b border-border px-4 py-4 sm:p-5 flex items-center justify-between z-10">
          <h3 className="text-base sm:text-lg font-bold font-display text-foreground pr-2 leading-tight">{title}</h3>
          <button onClick={onClose} className="control-btn shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-5">{content}</div>
      </div>
    </div>
  );
};

export default SlideDetailsModal;
