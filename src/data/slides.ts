import slideLaptop1 from "@/assets/slide-laptop-1.jpg";
import slideLaptop2 from "@/assets/slide-laptop-2.jpg";

export interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  person: string;
  content: React.ReactNode;
  details: React.ReactNode;
  image?: string;
  gradient: string;
}

export const slides: SlideData[] = [
  {
    id: 1,
    title: "Introduction",
    subtitle: "Meet the Developer",
    person: "Ravinder Kaur",
    gradient: "from-primary/20 to-primary/5",
    image: slideLaptop1,
    content: null,
    details: null,
  },
  {
    id: 2,
    title: "Skills Overview",
    subtitle: "Web Development & Design",
    person: "Ravinder Kaur",
    gradient: "from-emerald-500/20 to-emerald-500/5",
    content: null,
    details: null,
  },
  {
    id: 3,
    title: "Education",
    subtitle: "Academic Background",
    person: "Ravinder Kaur",
    gradient: "from-amber-500/20 to-amber-500/5",
    content: null,
    details: null,
  },
  {
    id: 4,
    title: "Contact",
    subtitle: "Get in Touch",
    person: "Ravinder Kaur",
    gradient: "from-rose-500/20 to-rose-500/5",
    content: null,
    details: null,
  },
  {
    id: 5,
    title: "Introduction",
    subtitle: "Meet the Developer",
    person: "Manpreet Kaur",
    gradient: "from-violet-500/20 to-violet-500/5",
    image: slideLaptop2,
    content: null,
    details: null,
  },
  {
    id: 6,
    title: "Skills Overview",
    subtitle: "Web Development Focus",
    person: "Manpreet Kaur",
    gradient: "from-cyan-500/20 to-cyan-500/5",
    content: null,
    details: null,
  },
  {
    id: 7,
    title: "Education",
    subtitle: "Academic Journey",
    person: "Manpreet Kaur",
    gradient: "from-orange-500/20 to-orange-500/5",
    content: null,
    details: null,
  },
  {
    id: 8,
    title: "Contact",
    subtitle: "Let's Connect",
    person: "Manpreet Kaur",
    gradient: "from-pink-500/20 to-pink-500/5",
    content: null,
    details: null,
  },
];
