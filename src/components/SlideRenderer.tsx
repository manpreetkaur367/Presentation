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
        <div className="h-full flex flex-col sm:flex-row items-center p-4 sm:p-6 md:p-8 lg:p-10 gap-4 sm:gap-6 md:gap-10 overflow-hidden">
          <div className="flex-1 space-y-2 sm:space-y-3 md:space-y-5 animate-fade-slide min-w-0">
            <div className="inline-block px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-xs font-medium">
              Slide 1 of 8
            </div>
            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground leading-tight">
              Ravinder Kaur
            </h1>
            <p className="text-sm sm:text-base md:text-xl text-primary font-medium">Web Developer</p>
            <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm">
              <MapPin className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              <span>Baru Sahib, Himachal Pradesh</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed max-w-md hidden sm:block">
              Passionate web developer crafting modern, responsive, and user-centric web experiences with cutting-edge technologies.
            </p>
            <button onClick={onViewMore} className="view-more-btn mt-1">
              <ExternalLink className="w-3.5 h-3.5" />
              View More
            </button>
          </div>
          <div className="flex-1 flex justify-center w-full max-w-[200px] sm:max-w-xs md:max-w-md shrink-0">
            <div className="relative w-full">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl" />
              <img
                src={slideLaptop1}
                alt="Professional workspace"
                className="relative w-full rounded-xl md:rounded-2xl shadow-2xl border border-border/30 object-cover"
              />
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="h-full flex flex-col p-4 sm:p-6 md:p-8 lg:p-10 animate-fade-slide overflow-hidden">
          {/* Header */}
          <div className="mb-3 md:mb-5 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] md:text-xs font-medium mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Skills Overview
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Ravinder Kaur</h2>
            <p className="text-muted-foreground mt-0.5 text-xs md:text-sm">Web Development & Design Expertise</p>
          </div>

          {/* Skill cards */}
          <div className="grid grid-cols-3 gap-2 md:gap-3 flex-1 min-h-0">
            {[
              { icon: Code,      label: "HTML/CSS/JS",  desc: "Core web technologies", level: 90 },
              { icon: Layout,    label: "React.js",     desc: "Component architecture", level: 82 },
              { icon: Palette,   label: "UI/UX Design", desc: "User-centered design",  level: 78 },
              { icon: Globe,     label: "Responsive",   desc: "Mobile-first approach", level: 88 },
              { icon: GitBranch, label: "Git/GitHub",   desc: "Version control",       level: 80 },
              { icon: Database,  label: "Databases",    desc: "SQL & NoSQL",           level: 72 },
            ].map((skill, i) => (
              <div
                key={i}
                className="glass-card p-2.5 md:p-4 flex flex-col items-center text-center gap-1.5 md:gap-2.5
                           hover:border-emerald-500/40 hover:shadow-emerald-500/10 hover:shadow-lg
                           hover:-translate-y-0.5 transition-all duration-300 group overflow-hidden"
              >
                {/* Icon bubble */}
                <div className="w-8 h-8 md:w-11 md:h-11 rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500/20 flex items-center justify-center transition-colors shrink-0">
                  <skill.icon className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />
                </div>
                {/* Label */}
                <span className="font-semibold text-[10px] sm:text-xs md:text-sm text-foreground leading-tight">{skill.label}</span>
                {/* Description — hidden on xs */}
                <span className="text-[9px] md:text-[11px] text-muted-foreground leading-tight hidden sm:block">{skill.desc}</span>
                {/* Progress bar */}
                <div className="w-full mt-auto">
                  <div className="flex justify-between items-center mb-0.5 hidden md:flex">
                    <span className="text-[9px] text-muted-foreground">Proficiency</span>
                    <span className="text-[9px] font-semibold text-emerald-400">{skill.level}%</span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={onViewMore} className="view-more-btn self-start mt-3 shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />View More
          </button>
        </div>
      );

    case 3:
      return (
        <div className="h-full flex flex-col p-4 sm:p-6 md:p-8 lg:p-10 animate-fade-slide overflow-y-auto">
          <div className="mb-3 md:mb-6 shrink-0">
            <div className="inline-block px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] md:text-xs font-medium mb-2">
              Education
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Ravinder Kaur</h2>
          </div>
          <div className="space-y-3 md:space-y-5 flex-1">
            {[
              {
                icon: GraduationCap,
                title: "BCA – Bachelor of Computer Applications",
                sub: "Eternal University, Baru Sahib",
                desc: "Pursuing degree with focus on software development, web technologies, and computer science fundamentals.",
              },
              {
                icon: School,
                title: "Vidya Rattan School",
                sub: "Higher Secondary Education",
                desc: "Completed schooling with a strong foundation in science and mathematics.",
              },
            ].map((item, i) => (
              <div key={i} className="glass-card p-3 sm:p-4 md:p-6 flex items-start gap-3 md:gap-5">
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 md:w-6 md:h-6 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-foreground leading-tight">{item.title}</h3>
                  <p className="text-primary font-medium text-[10px] sm:text-xs md:text-sm mt-0.5">{item.sub}</p>
                  <p className="text-muted-foreground text-[10px] sm:text-xs md:text-sm mt-1 leading-relaxed hidden sm:block">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn self-start mt-3 shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />View More
          </button>
        </div>
      );

    case 4:
      return (
        <div className="h-full flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 animate-fade-slide overflow-hidden">
          <div className="text-center mb-4 md:mb-7 shrink-0">
            <div className="inline-block px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] md:text-xs font-medium mb-2">
              Get in Touch
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Ravinder Kaur</h2>
            <p className="text-muted-foreground mt-1 text-xs md:text-sm">Let's collaborate on something amazing</p>
          </div>
          <div className="space-y-2 md:space-y-3 w-full max-w-md">
            {[
              { icon: Phone,    label: "Phone",    value: "99150 17403",      href: "tel:9915017403" },
              { icon: Github,   label: "GitHub",   value: "Ravinder-kaur21",  href: "https://github.com/Ravinder-kaur21" },
              { icon: Linkedin, label: "LinkedIn", value: "ravinder-kaur",    href: "https://www.linkedin.com/in/ravinder-kaur-125474334/" },
            ].map((c, i) => (
              <a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                className="glass-card p-3 md:p-4 flex items-center gap-3 hover:border-rose-500/30 transition-all block">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-rose-500/10 flex items-center justify-center shrink-0">
                  <c.icon className="w-4 h-4 md:w-5 md:h-5 text-rose-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-muted-foreground">{c.label}</p>
                  <p className="text-xs md:text-sm text-foreground font-medium truncate">{c.value}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              </a>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn mt-4 shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />View More
          </button>
        </div>
      );

    case 5:
      return (
        <div className="h-full flex flex-col sm:flex-row items-center p-4 sm:p-6 md:p-8 lg:p-10 gap-4 sm:gap-6 md:gap-10 overflow-hidden">
          <div className="flex-1 space-y-2 sm:space-y-3 md:space-y-5 animate-fade-slide min-w-0">
            <div className="inline-block px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] md:text-xs font-medium">
              Slide 5 of 8
            </div>
            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground leading-tight">
              Manpreet Kaur
            </h1>
            <p className="text-sm sm:text-base md:text-xl text-violet-400 font-medium">Web Developer</p>
            <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm">
              <MapPin className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              <span>Baru Sahib, Himachal Pradesh</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed max-w-md hidden sm:block">
              Dedicated web developer focused on building clean, efficient, and scalable web applications using modern frameworks and tools.
            </p>
            <button onClick={onViewMore} className="view-more-btn mt-1">
              <ExternalLink className="w-3.5 h-3.5" />View More
            </button>
          </div>
          <div className="flex-1 flex justify-center w-full max-w-[200px] sm:max-w-xs md:max-w-md shrink-0">
            <div className="relative w-full">
              <div className="absolute inset-0 bg-violet-500/20 rounded-2xl blur-2xl" />
              <img
                src={slideLaptop2}
                alt="Tech workspace"
                className="relative w-full rounded-xl md:rounded-2xl shadow-2xl border border-border/30 object-cover"
              />
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="h-full flex flex-col p-4 sm:p-6 md:p-8 lg:p-10 animate-fade-slide overflow-hidden">
          {/* Header */}
          <div className="mb-3 md:mb-5 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] md:text-xs font-medium mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Skills Overview
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Manpreet Kaur</h2>
            <p className="text-muted-foreground mt-0.5 text-xs md:text-sm">Web Development Focus</p>
          </div>

          {/* Skill cards */}
          <div className="grid grid-cols-3 gap-2 md:gap-3 flex-1 min-h-0">
            {[
              { icon: Code,       label: "HTML/CSS/JS",  desc: "Frontend fundamentals", level: 88 },
              { icon: Layout,     label: "React.js",     desc: "Modern UI framework",   level: 83 },
              { icon: Terminal,   label: "Node.js",      desc: "Backend development",   level: 75 },
              { icon: Smartphone, label: "Responsive",   desc: "Cross-device design",   level: 86 },
              { icon: GitBranch,  label: "Git/GitHub",   desc: "Code collaboration",    level: 80 },
              { icon: Layers,     label: "Tailwind CSS", desc: "Utility-first styling", level: 85 },
            ].map((skill, i) => (
              <div
                key={i}
                className="glass-card p-2.5 md:p-4 flex flex-col items-center text-center gap-1.5 md:gap-2.5
                           hover:border-cyan-500/40 hover:shadow-cyan-500/10 hover:shadow-lg
                           hover:-translate-y-0.5 transition-all duration-300 group overflow-hidden"
              >
                {/* Icon bubble */}
                <div className="w-8 h-8 md:w-11 md:h-11 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/20 flex items-center justify-center transition-colors shrink-0">
                  <skill.icon className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
                </div>
                {/* Label */}
                <span className="font-semibold text-[10px] sm:text-xs md:text-sm text-foreground leading-tight">{skill.label}</span>
                {/* Description — hidden on xs */}
                <span className="text-[9px] md:text-[11px] text-muted-foreground leading-tight hidden sm:block">{skill.desc}</span>
                {/* Progress bar */}
                <div className="w-full mt-auto">
                  <div className="flex justify-between items-center mb-0.5 hidden md:flex">
                    <span className="text-[9px] text-muted-foreground">Proficiency</span>
                    <span className="text-[9px] font-semibold text-cyan-400">{skill.level}%</span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={onViewMore} className="view-more-btn self-start mt-3 shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />View More
          </button>
        </div>
      );

    case 7:
      return (
        <div className="h-full flex flex-col p-4 sm:p-6 md:p-8 lg:p-10 animate-fade-slide overflow-y-auto">
          <div className="mb-3 md:mb-6 shrink-0">
            <div className="inline-block px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] md:text-xs font-medium mb-2">
              Education
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Manpreet Kaur</h2>
          </div>
          <div className="space-y-3 md:space-y-5 flex-1">
            {[
              {
                icon: GraduationCap,
                title: "BCA – Bachelor of Computer Applications",
                sub: "Eternal University, Baru Sahib",
                desc: "Currently pursuing BCA with specialization in web development, programming, and software engineering.",
              },
              {
                icon: School,
                title: "Govt. Sen. Sec. School",
                sub: "Higher Secondary Education",
                desc: "Completed secondary education with strong academic performance.",
              },
            ].map((item, i) => (
              <div key={i} className="glass-card p-3 sm:p-4 md:p-6 flex items-start gap-3 md:gap-5">
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 md:w-6 md:h-6 text-orange-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-foreground leading-tight">{item.title}</h3>
                  <p className="text-primary font-medium text-[10px] sm:text-xs md:text-sm mt-0.5">{item.sub}</p>
                  <p className="text-muted-foreground text-[10px] sm:text-xs md:text-sm mt-1 leading-relaxed hidden sm:block">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn self-start mt-3 shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />View More
          </button>
        </div>
      );

    case 8:
      return (
        <div className="h-full flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 animate-fade-slide overflow-hidden">
          <div className="text-center mb-4 md:mb-7 shrink-0">
            <div className="inline-block px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-[10px] md:text-xs font-medium mb-2">
              Let's Connect
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground">Manpreet Kaur</h2>
            <p className="text-muted-foreground mt-1 text-xs md:text-sm">Open for collaboration & opportunities</p>
          </div>
          <div className="space-y-2 md:space-y-3 w-full max-w-md">
            {[
              { icon: Phone,    label: "Phone",    value: "6230911789",     href: "tel:6230911789" },
              { icon: Github,   label: "GitHub",   value: "manpreetkaur367",href: "https://github.com/manpreetkaur367" },
              { icon: Linkedin, label: "LinkedIn", value: "manpreet-kaur",  href: "https://www.linkedin.com/in/manpreet-kaur-9696a4338/" },
            ].map((c, i) => (
              <a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                className="glass-card p-3 md:p-4 flex items-center gap-3 hover:border-pink-500/30 transition-all block">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-pink-500/10 flex items-center justify-center shrink-0">
                  <c.icon className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-muted-foreground">{c.label}</p>
                  <p className="text-xs md:text-sm text-foreground font-medium truncate">{c.value}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              </a>
            ))}
          </div>
          <button onClick={onViewMore} className="view-more-btn mt-4 shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />View More
          </button>
        </div>
      );

    default:
      return null;
  }
};

export default SlideRenderer;
