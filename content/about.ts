/**
 * Chapter 1. Paragraph strings carry the same markers the rest of the paper
 * uses, resolved by `src/components/paper/prose.tsx`: `_text_` renders italics
 * and `[label](href)` renders a link.
 */

export type AboutSection = {
  number: string;
  heading: string;
  paragraphs: string[];
};

export const aboutChapter = {
  number: "1",
  title: "About",
  opening: [
    "I'm a Master of Business Analytics candidate at MIT Sloan and a 2026 graduate of Princeton, where I studied Operations Research and Financial Engineering with a minor in French. Throughout my time at Princeton, I was consistently driven to find solutions to healthcare's clinical and operational challenges, and that's still what I spend most of my time on.",
    "My interest in healthcare came well before I had any technical means of acting on it. Pre-med coursework, volunteer work, and a research internship gave me first-hand exposure to those affected by these issues: patients, clinicians, and administrators. In tandem, I developed the knowledge I'd need to begin addressing them in a disciplined, quantitative way.",
  ],
  plate: {
    src: "/images/Zach_Photo.png",
    label: "Figure 1.1",
    caption: "The author.",
    alt: "Zachary Yaninek",
  },
};

export const aboutSections: AboutSection[] = [
  {
    number: "1.1",
    heading: "Education",
    paragraphs: [
      "ORFE isn't a major most people have heard of, which is something I've written about at greater length in [What is ORFE?](/blog/what-is-orfe). The short version is that it's applied math and statistics mixed with computer and data science. What I appreciated most was the way the core classes fit together into a complete picture of quantitative decision making. You start with statistics, which is your first introduction to how data can be used to make precise predictions about the world. Then you take probability and stochastic processes, which teach you to rigorously understand and quantify uncertainty. Then, in optimization, you finally transition from data to decisions. My electives went further into statistical learning, networks, and optimal control.",
      "I graduated _summa cum laude_ in 2026. I'm now at MIT Sloan, where I'm especially excited by the hands-on experience offered by the Analytics Lab and the Capstone, and by the chance to work on healthcare analytics research through the Operations Research Center. I expect to finish in 2027.",
    ],
  },
  {
    number: "1.2",
    heading: "Interests",
    paragraphs: [
      "My interests are healthcare analytics, data-driven optimization, and machine learning. My senior thesis is probably the best illustration of what I mean by all three, and I've described it in [Chapter 2](/projects).",
      "On the technical side, I work mostly in Python, though I'm comfortable in Java and SQL as well. I use PyTorch for modeling, Gurobi for optimization, and pandas for nearly everything else.",
    ],
  },
  {
    number: "1.3",
    heading: "Activities",
    paragraphs: [
      "I've been figure skating for most of my life. I was on the United States Figure Skating Association's National Development Team from 2019 to 2022, and I skated at Princeton and now skate at MIT. I also led a skating volunteering project while I was at Princeton.",
      "I'm very fortunate to have spent three consecutive summers in France: a course and internship in Aix-en-Provence, a research internship at l'Institut Pasteur in Paris, and a Princeton program in the Basque country. That's where the French minor came from, and I've reflected on what those summers did for me in [Travel Changes You](/blog/travel-changes-you).",
      "At Princeton I also worked as a course assistant in the math department and served as president of Friends of Doctors Without Borders.",
    ],
  },
];
