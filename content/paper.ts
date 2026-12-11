/**
 * Copy for the homepage, set as a paper.
 *
 * Paragraph strings carry two markers, resolved by `src/components/paper/prose.tsx`:
 * `[[n]]` renders a numbered citation linking to the reference list, and `_text_`
 * renders italics.
 */

export const paper = {
  title: "On Turning Data Into Decisions in Clinical Care",
  author: "Zachary Yaninek",
  affiliation: "MIT Sloan School of Management · Princeton University",
  date: "September 2026",
  abstractLabel: "Abstract",
  abstract:
    "The United States' healthcare sector faces rising costs, overcrowding, and treatment guided by the average case rather than the patient in front of it. I work on the part of that problem that is quantitative. My senior thesis modeled CT scanning in a neurology intensive care unit as a rolling horizon integer program and trained a neural network against the decisions its predictions induce rather than the error they minimize [[1]]. The approach beat every other loss I tried and still did not reach the oracle. That gap is where the work continues. There is beauty in truth itself, and more of it when the truth is visible in something of _this_ world.",
};

/** The short form, for the front-matter variant. */
export const shortAbstract =
  "I am a Master of Business Analytics candidate at MIT Sloan and a 2026 graduate of Princeton's Operations Research and Financial Engineering department. I work on turning clinical data into decisions people can act on.";

export const coverTitle = "On Turning Data Into Decisions in Clinical Care";

export const coverLines = [
  ["Zachary Yaninek"],
  ["Master of Business Analytics Candidate", "MIT Sloan School of Management"],
  [
    "B.S.E. Summa Cum Laude in Operations Research",
    "and Financial Engineering, Princeton University",
  ],
  ["September 2026"],
];

export type PaperSectionContent = {
  id: string;
  number: string;
  heading: string;
  paragraphs: string[];
};

export const sections: PaperSectionContent[] = [
  {
    id: "background",
    number: "1",
    heading: "Background",
    paragraphs: [
      "I study operations research. At Princeton I majored in Operations Research and Financial Engineering, a department whose core sequence moves deliberately from data to decisions: statistics first, then probability and stochastic processes, then optimization. I graduated summa cum laude in 2026 with a minor in French.",
      "I am now a Master of Business Analytics candidate at MIT Sloan. I came for the Analytics Lab and the Capstone, which exist to turn a stakeholder's problem into something deployed, and for the chance to do healthcare analytics research at the Operations Research Center.",
      "The interest in healthcare came first and the methods came second. Pre-medical coursework, volunteering, and a summer at l'Institut Pasteur put me in front of the people the system fails — patients, clinicians, administrators — before I had any technical means of helping them. Most of my education since has been an effort to acquire those means.",
    ],
  },
  {
    id: "research",
    number: "2",
    heading: "Research",
    paragraphs: [
      "My senior thesis asked how a neurology intensive care unit should schedule CT scans for patients at risk of malignant cerebral edema following a large middle cerebral artery infarction. Clinicians currently rely on physical examination, laboratory data, vital signs, and experience; care guidelines acknowledge that this often detects a patient's deterioration only after further injury has occurred. Continuous imaging is not an alternative, because scanners are scarce, transport carries risk, and radiation accumulates.",
      "I modeled the problem as a rolling horizon value maximization integer program in which the value of scanning each patient at each time step is uncertain and must be predicted from data. The instinct is to fit those values against mean squared error and hand the predictions to the optimizer. That is the wrong objective. For an optimization problem the _direction_ of a prediction error matters more than its distance from the truth [[1]], so I trained the regressor end to end against the SPO+ loss, a convex upper bound on the regret its decisions incur.",
      "The decision-focused model outperformed every other regressor loss and a multi-class classifier baseline, offline and in simulation-driven online tests, and it admitted an interpretable feature importance structure. It did not close the whole gap. A rolling horizon oracle far outstrips the historical clinical baseline, and my model does not yet reach the oracle. That gap is the interesting part, and it is the reason the work continues [[2]].",
      "Before that I spent a summer at l'Institut Pasteur in Paris on wet lab and computational work on _Listeria monocytogenes_, advised by Prof. Marc Lecuit. It is the only laboratory bench I have worked at, and it taught me more about where clinical data comes from than any dataset has.",
    ],
  },
];

export const correspondence = {
  id: "correspondence",
  number: "6",
  heading: "Correspondence",
  intro:
    "I welcome correspondence about healthcare analytics, decision-focused learning, ORFE, figure skating, or France. Email is the surest way to reach me.",
};

export const workSection = {
  id: "work",
  number: "3",
  heading: "Selected Work",
  intro:
    "Code for most of this is public. The thesis simulator and the network study are the two I would point at first.",
};

export const writingSection = {
  id: "writing",
  number: "4",
  heading: "Writing",
  intro:
    "Short essays, mostly about why I chose what I chose. Each is linked in full.",
};

export const honorsSection = {
  id: "honors",
  number: "5",
  heading: "Honors",
};

export type Box = {
  kind: "Proposition" | "Hypothesis" | "Axiom" | "Corollary" | "Definition";
  number: string;
  body: string;
  qed: boolean;
};

export const boxes: Box[] = [
  {
    kind: "Proposition",
    number: "1",
    body: "A model trained to minimize prediction error is not, in general, the model that induces the best decision. The feasible region determines which directions of error are costly, so two predictions equidistant from the truth need not be equally good.",
    qed: true,
  },
  {
    kind: "Hypothesis",
    number: "1",
    body: "The binding constraint on healthcare analytics is not methodological. The methods exist. What is scarce is people who can state a clinical problem precisely enough to optimize it and who are trusted by the clinicians whose decisions they propose to change. I am trying to become one of them. This is a claim about where my effort is best spent, not a result.",
    qed: false,
  },
];

/** The front-matter variant opens on a definition rather than a proposition. */
export const orfeDefinition: Box = {
  kind: "Definition",
  number: "1",
  body: "Operations Research and Financial Engineering is a contemporary liberal education. Contemporary because it is grounded in STEM, data, and technology; liberal because, although the program spends most of its application on finance, what it teaches you about data-driven decision making applies to almost anything.",
  qed: false,
};

export type Reference = {
  n: number;
  authors: string;
  title: string;
  source: string;
  href?: string;
};

export const references: Reference[] = [
  {
    n: 1,
    authors: "Elmachtoub AN, Grigas P.",
    title: "Smart “Predict, then Optimize”.",
    source: "Management Science. 2022.",
    href: "https://doi.org/10.1287/mnsc.2020.3922",
  },
  {
    n: 2,
    authors: "Yaninek Z.",
    title:
      "Leveraging decision-focused learning to optimize stroke patients' CT scanning regimens.",
    source:
      "Senior thesis, Department of Operations Research and Financial Engineering, Princeton University. April 2026.",
    href: "https://github.com/zach-yaninek/Senior-Thesis",
  },
];

export const figure = {
  label: "Figure 1",
  theorem: "The Fundamental Theorem of Linear Programming",
  caption:
    "If an optimal solution exists, there exists an optimal solution at an extreme point of the feasible region Ω. Which extreme point depends on the direction of the objective — which is why the direction of a prediction error matters more than its magnitude.",
  alt: "A wireframe polyhedron drawn in projection, labelled omega, illustrating the fundamental theorem of linear programming. One vertex, labelled x-star, is marked with a filled black dot. A black arrow points outward from that vertex, and a faint dashed line passes through the vertex perpendicular to the arrow.",
};

export type ContentsEntry = {
  number?: string;
  label: string;
  href: string;
  folio: string;
  sub?: boolean;
};

export const contents: ContentsEntry[] = [
  { label: "Abstract", href: "#abstract", folio: "i" },
  { number: "1", label: "About", href: "/about", folio: "1" },
  { number: "2", label: "Research and Projects", href: "/projects", folio: "7" },
  { number: "3", label: "Writing", href: "/blog", folio: "13" },
  {
    number: "3.1",
    label: "What is ORFE?",
    href: "/blog/what-is-orfe",
    folio: "13",
    sub: true,
  },
  {
    number: "3.2",
    label: "Knowledge and Its Applications",
    href: "/blog/knowledge-and-its-applications",
    folio: "17",
    sub: true,
  },
  {
    number: "3.3",
    label: "Travel Changes You",
    href: "/blog/travel-changes-you",
    folio: "20",
    sub: true,
  },
  {
    number: "3.4",
    label: "Skating as a Sport for Life",
    href: "/blog/skating-as-a-sport-for-life",
    folio: "23",
    sub: true,
  },
  { number: "4", label: "Curriculum Vitae", href: "/resume", folio: "27" },
  { number: "5", label: "Honors and Awards", href: "/awards", folio: "31" },
  { number: "6", label: "Correspondence", href: "/contact", folio: "35" },
];

export const acknowledgements = {
  heading: "Acknowledgements",
  body: "The thesis owes a great deal to Prof. Bartolomeo Stellato, who advised it, to Prof. Agni Orfanoudaki, whose healthcare analytics research established its motivation and who helped me reach the data, and to Stefan Clarke, who led my research cohort. I am also grateful for my family and friends and for the ORFE Department, which remains the best department at Princeton.",
};

export const colophon = {
  rights: "© 2026 Zachary Yaninek",
  domain: "zachyaninek.me",
};
