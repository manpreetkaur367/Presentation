import {
  Code, Palette, Layout, Globe, Database, GitBranch,
  Smartphone, Figma, Terminal, Boxes, Cpu, Layers,
  GraduationCap, School, BookOpen, Award, MapPin,
  Phone, Github, Linkedin, Mail, ExternalLink, User,
} from "lucide-react";
import slideLaptop1 from "@/assets/slide-laptop-1.jpg";
import slideLaptop2 from "@/assets/slide-laptop-2.jpg";

interface SlideRendererProps {
  slideId: number;
  onViewMore: () => void;
}

const SlideRenderer = ({ slideId, onViewMore }: SlideRendererProps) => {
  switch (slideId) {
    case 1:
      return (
        <div className="h-full flex flex-col md:flex-row items-center p-4 md:p-8 lg:p-10 gap-4 md:gap-10">
          <div className="flex-1 space-y-2 md:space-y-5 animate-fade-slide">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-xs font-medium">
              Slide 1 of 8
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-display text-foreground leading-tight">
              Ravinder Kaur
            </h1>
            <p className="text-base md:text-xl text-primary font-medium">Web Developer</p>
            <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm">
              <MapPin className="w-3 h-3 md:w-4 md:h-4" />
              <span>Baru Sahib, Himachal Pradesh</span>
            </div>
            <p className="text-xs md:text-base text-muted-foreground leading-relaxed max-w-md">
              Passionate web developer crafting modern, responsive, and user-centric web experiences with cutting-edge technologies.
            </p>
            <button onClick={onViewMore} className="view-more-btn mt-2 text-xs md:text-sm">
              <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />
              View More
            </button>
          </div>
          <div className="flex-1 flex justify-center w-full">
            <div className="relative w-full max-w-xs md:max-w-md">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl" />
              <img
                src={slideLaptop1}
                alt="Professional workspace"
                className="relative w-full rounded-xl md:rounded-2xl shadow-2xl border border-border/30"
              />
            </div>
          </div>
        </div>
      );
    case 2:
      return (
        <div className="h-full flex flex-col p-4 md:p-8 lg:p-10 animate-fade-slide">
          <div className="mb-4 md:mb-6">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] md:text-xs font-medium mb-2 md:mb-3">
              Skills Overview
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Ravinder Kaur</h2>
            <p className="text-muted-foreground mt-1 text-xs md:text-base">Web Development & Design Expertise</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 flex-1">
            {[
              { icon: Code, label: "HTML/CSS/JS", desc: "Core web technologies" },
              { icon: Layout, label: "React.js", desc: "Component architecture" },
              { icon: Palette, label: "UI/UX Design", desc: "User-centered design" },
              { icon: Globe, label: "Responsive", desc: "Mobile-first approach" },
              { icon: GitBranch, label: "Git/GitHub", desc: "Version control" },
              { icon: Database, label: "Databases", desc: "SQL & NoSQL" },
            ].map((skill, i) => (
              <div key={i} className="glass-card p-3 md:p-5 flex flex-col items-center text-center gap-1 md:gap-2 hover:border-primary/30 transition-all">
                <skill.icon className="w-5 h-5 md:w-7 md:h-7 text-emerald-400" />
                <span className="font-semibold text-xs md:text-sm text-foreground">{skill.label}</span>
                <span className="text-[10px] md:text-xs text-muted-foreground hidden md:block">{skill.desc}</span>
              </div>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn self-start mt-3 md:mt-4 text-xs md:text-sm">
            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
          </button>
        </div>
      );
    case 3:
      return (
        <div className="h-full flex flex-col p-4 md:p-8 lg:p-10 animate-fade-slide overflow-y-auto">
          <div className="mb-4 md:mb-8">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] md:text-xs font-medium mb-2 md:mb-3">
              Education
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Ravinder Kaur</h2>
          </div>
          <div className="space-y-3 md:space-y-6 flex-1">
            <div className="glass-card p-4 md:p-6 flex items-start gap-3 md:gap-5">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm md:text-lg font-semibold text-foreground">BCA – Bachelor of Computer Applications</h3>
                <p className="text-primary font-medium text-xs md:text-sm">Eternal University, Baru Sahib</p>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Pursuing degree with focus on software development, web technologies, and computer science fundamentals.</p>
              </div>
            </div>
            <div className="glass-card p-4 md:p-6 flex items-start gap-3 md:gap-5">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <School className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm md:text-lg font-semibold text-foreground">Vidya Rattan School</h3>
                <p className="text-primary font-medium text-xs md:text-sm">Higher Secondary Education</p>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Completed schooling with a strong foundation in science and mathematics.</p>
              </div>
            </div>
          </div>
          <button onClick={onViewMore} className="view-more-btn self-start mt-3 md:mt-4 text-xs md:text-sm">
            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
          </button>
        </div>
      );
    case 4:
      return (
        <div className="h-full flex flex-col items-center justify-center p-4 md:p-8 lg:p-10 animate-fade-slide">
          <div className="text-center mb-4 md:mb-8">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] md:text-xs font-medium mb-2 md:mb-3">
              Get in Touch
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Ravinder Kaur</h2>
            <p className="text-muted-foreground mt-1 text-xs md:text-base">Let's collaborate on something amazing</p>
          </div>
          <div className="space-y-2 md:space-y-4 w-full max-w-lg">
            {[
              { icon: Phone, label: "Phone", value: "99150 17403", href: "tel:9915017403" },
              { icon: Github, label: "GitHub", value: "Ravinder-kaur21", href: "https://github.com/Ravinder-kaur21" },
              { icon: Linkedin, label: "LinkedIn", value: "ravinder-kaur", href: "https://www.linkedin.com/in/ravinder-kaur-125474334/" },
            ].map((c, i) => (
              <a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                className="glass-card p-3 md:p-5 flex items-center gap-3 md:gap-4 hover:border-rose-500/30 transition-all cursor-pointer block">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-rose-500/10 flex items-center justify-center">
                  <c.icon className="w-4 h-4 md:w-5 md:h-5 text-rose-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] md:text-xs text-muted-foreground">{c.label}</p>
                  <p className="text-xs md:text-base text-foreground font-medium truncate">{c.value}</p>
                </div>
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
              </a>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn mt-4 md:mt-6 text-xs md:text-sm">
            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
          </button>
        </div>
      );
    case 5:
      return (
        <div className="h-full flex flex-col md:flex-row items-center p-4 md:p-8 lg:p-10 gap-4 md:gap-10">
          <div className="flex-1 space-y-2 md:space-y-5 animate-fade-slide">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] md:text-xs font-medium">
              Slide 5 of 8
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-display text-foreground leading-tight">
              Manpreet Kaur
            </h1>
            <p className="text-base md:text-xl text-violet-400 font-medium">Web Developer</p>
            <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm">
              <MapPin className="w-3 h-3 md:w-4 md:h-4" />
              <span>Baru Sahib, Himachal Pradesh</span>
            </div>
            <p className="text-xs md:text-base text-muted-foreground leading-relaxed max-w-md">
              Dedicated web developer focused on building clean, efficient, and scalable web applications using modern frameworks and tools.
            </p>
            <button onClick={onViewMore} className="view-more-btn mt-2 text-xs md:text-sm">
              <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
            </button>
          </div>
          <div className="flex-1 flex justify-center w-full">
            <div className="relative w-full max-w-xs md:max-w-md">
              <div className="absolute inset-0 bg-violet-500/20 rounded-2xl blur-2xl" />
              <img
                src={slideLaptop2}
                alt="Tech workspace"
                className="relative w-full rounded-xl md:rounded-2xl shadow-2xl border border-border/30"
              />
            </div>
          </div>
        </div>
      );
    case 6:
      return (
        <div className="h-full flex flex-col p-4 md:p-8 lg:p-10 animate-fade-slide">
          <div className="mb-4 md:mb-6">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] md:text-xs font-medium mb-2 md:mb-3">
              Skills Overview
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Manpreet Kaur</h2>
            <p className="text-muted-foreground mt-1 text-xs md:text-base">Web Development Focus</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 flex-1">
            {[
              { icon: Code, label: "HTML/CSS/JS", desc: "Frontend fundamentals" },
              { icon: Layout, label: "React.js", desc: "Modern UI framework" },
              { icon: Terminal, label: "Node.js", desc: "Backend development" },
              { icon: Smartphone, label: "Responsive", desc: "Cross-device design" },
              { icon: GitBranch, label: "Git/GitHub", desc: "Code collaboration" },
              { icon: Layers, label: "Tailwind CSS", desc: "Utility-first styling" },
            ].map((skill, i) => (
              <div key={i} className="glass-card p-3 md:p-5 flex flex-col items-center text-center gap-1 md:gap-2 hover:border-cyan-500/30 transition-all">
                <skill.icon className="w-5 h-5 md:w-7 md:h-7 text-cyan-400" />
                <span className="font-semibold text-xs md:text-sm text-foreground">{skill.label}</span>
                <span className="text-[10px] md:text-xs text-muted-foreground hidden md:block">{skill.desc}</span>
              </div>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn self-start mt-3 md:mt-4 text-xs md:text-sm">
            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
          </button>
        </div>
      );
    case 7:
      return (
        <div className="h-full flex flex-col p-4 md:p-8 lg:p-10 animate-fade-slide overflow-y-auto">
          <div className="mb-4 md:mb-8">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] md:text-xs font-medium mb-2 md:mb-3">
              Education
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Manpreet Kaur</h2>
          </div>
          <div className="space-y-3 md:space-y-6 flex-1">
            <div className="glass-card p-4 md:p-6 flex items-start gap-3 md:gap-5">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-sm md:text-lg font-semibold text-foreground">BCA – Bachelor of Computer Applications</h3>
                <p className="text-primary font-medium text-xs md:text-sm">Eternal University, Baru Sahib</p>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Currently pursuing BCA with specialization in web development, programming, and software engineering.</p>
              </div>
            </div>
            <div className="glass-card p-4 md:p-6 flex items-start gap-3 md:gap-5">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                <School className="w-5 h-5 md:w-6 md:h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-sm md:text-lg font-semibold text-foreground">Govt. Sen. Sec. School</h3>
                <p className="text-primary font-medium text-xs md:text-sm">Higher Secondary Education</p>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Completed secondary education with strong academic performance.</p>
              </div>
            </div>
          </div>
          <button onClick={onViewMore} className="view-more-btn self-start mt-3 md:mt-4 text-xs md:text-sm">
            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
          </button>
        </div>
      );
    case 8:
      return (
        <div className="h-full flex flex-col items-center justify-center p-4 md:p-8 lg:p-10 animate-fade-slide">
          <div className="text-center mb-4 md:mb-8">
            <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-[10px] md:text-xs font-medium mb-2 md:mb-3">
              Let's Connect
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Manpreet Kaur</h2>
            <p className="text-muted-foreground mt-1 text-xs md:text-base">Open for collaboration & opportunities</p>
          </div>
          <div className="space-y-2 md:space-y-4 w-full max-w-lg">
            {[
              { icon: Phone, label: "Phone", value: "6230911789", href: "tel:6230911789" },
              { icon: Github, label: "GitHub", value: "manpreetkaur367", href: "https://github.com/manpreetkaur367" },
              { icon: Linkedin, label: "LinkedIn", value: "manpreet-kaur", href: "https://www.linkedin.com/in/manpreet-kaur-9696a4338/" },
            ].map((c, i) => (
              <a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                className="glass-card p-3 md:p-5 flex items-center gap-3 md:gap-4 hover:border-pink-500/30 transition-all cursor-pointer block">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-pink-500/10 flex items-center justify-center">
                  <c.icon className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] md:text-xs text-muted-foreground">{c.label}</p>
                  <p className="text-xs md:text-base text-foreground font-medium truncate">{c.value}</p>
                </div>
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
              </a>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn mt-4 md:mt-6 text-xs md:text-sm">
            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 inline mr-2" />View More
          </button>
        </div>
      );
    default:
      return null;
  }
};

export default SlideRenderer;
