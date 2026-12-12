export type Project = {
  id?: string;
  title: string;
  category: string;
  description: string;
  recognition?: string;
  details?: { label: string; text: string }[];
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    id: "analytics-lab",
    title: "Reducing Repeat Service Calls for Hospital Equipment",
    category: "MIT Sloan Analytics Lab",
    recognition: "Analytics Lab Trophy · Best of 20 projects",
    description:
      "Our team worked with IPA (Roper), a maker of automated scrub dispensers, to identify recurring service issues and help prioritize preventive maintenance.",
    details: [
      {
        label: "Methods",
        text: "Our team linked service tickets with machine event logs. I independently verified the data pipeline and built a reusable Python tool to compare ticket rates by machine model, age, and installation cohort.",
      },
      {
        label: "Findings",
        text: "Nearly one in four of the 6,600+ Salesforce service tickets was followed by another unplanned ticket on the same machine within 30 days. We also flagged touchscreen connectors for engineering review.",
      },
      {
        label: "Business impact",
        text: "We recommended using service history to prioritize preventive checks and guide product design reviews. The goal was to reduce repeat visits and keep dispensers available to hospital staff.",
      },
    ],
  },
  {
    title: "Hurricane Repair Crew Staging",
    category: "MIT Machine Learning",
    description:
      "We combined hurricane advisories with historical outage data to test where utilities should stage a limited fleet of repair crews. In a 51-storm backtest, quantile regression had the lowest average modeled allocation loss, about 1.5% below a rule based on forecast wind and customer exposure. The paired confidence interval included zero.",
    href: "https://github.com/zach-yaninek/mlopt-project",
    linkLabel: "read more →",
  },
  {
    title: "A Primer for Every Child",
    category: "MIT Optimization Methods",
    description:
      "We built a rolling-horizon mixed-integer program to allocate 20 minutes of daily arithmetic practice across skills while respecting prerequisites. Compared with a greedy scheduler, it raised a simulated score for mastery and 30-day retention by 4.81 percentage points under fitted learning and forgetting assumptions and by 0.25 points under simpler assumptions.",
  },
  {
    title: "Synapse",
    category: "Digital Health",
    description:
      "At Teleos Labs, I'm building a shared care record that helps families keep track of an aging parent's care and share updates during handoffs.",
    href: "https://teleoslabs.ai/",
    linkLabel: "read more →",
  },
  {
    title: "Glucose Coach",
    category: "Healthcare Analytics",
    description:
      "Built at MIT Sundai Hack 137, this research prototype estimates post-meal glucose responses from meal composition and explores how logged outcomes can personalize those estimates.",
    href: "https://github.com/zach-yaninek/sundai-cgm",
    linkLabel: "read more →",
  },
  {
    title: "Healthcare Analytics Pipeline",
    category: "Data Science",
    description:
      "End-to-end pipeline for cleaning, modeling, and visualizing clinical datasets with reproducible workflows using MIMIC-IV.",
    href: "#",
    linkLabel: "In development",
  },
  {
    title: "Research Tracker",
    category: "Software Development",
    description:
      "Created a local web app to stay up to date on publications within subject areas and from specific researchers.",
    href: "https://github.com/zach-yaninek/Research-Tracker",
    linkLabel: "read more →",
  },
  {
    title: "Portfolio Manager",
    category: "Financial Engineering",
    description:
      "Developed a regime-aware quantitative portfolio management application using statistical jump models, XBoost regime predictors, and Sharpe ratio optimization.",
    href: "https://github.com/zach-yaninek/Portfolio-Manager",
    linkLabel: "read more →",
  },
  {
    id: "senior-thesis",
    title: "Senior Thesis",
    category: "Operations Research",
    description:
      "Combined decision-focused learning with rolling horizon optimization to create a CT scanning regimen planning simulator.",
    href: "https://github.com/zach-yaninek/Senior-Thesis",
    linkLabel: "read more →",
  },
  {
    title: "ORFE Co-Author Network",
    category: "Network Science",
    description:
      "Mapped the Princeton ORFE Department's co-authorship network using a three-layer BFS web scraping. Researchers were organized by their subject areas and application domains of interest using zero-shot text classification.",
      href: "https://github.com/zach-yaninek/ORFE-Network-Project",
    linkLabel: "read more →",
  },
];
