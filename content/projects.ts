export type Project = {
  id?: string;
  title: string;
  category: string;
  description: string;
  recognition?: string;
  details?: { label: string; text: string }[];
  href?: string;
  repositoryUrl?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    id: "analytics-lab",
    title: "Preventive Service for Scrub Dispensers",
    category: "MIT Sloan Analytics Lab",
    recognition: "Analytics Lab Trophy · Best of 20 projects",
    description:
      "Analyzed repeat service calls for IPA (Roper), which makes automated scrub dispensers for hospitals.",
    href: "/projects/analytics-lab",
    linkLabel: "read more →",
    details: [
      {
        label: "Methods",
        text: "We matched service tickets to machine logs. I independently checked the pipeline and wrote a Python tool to compare ticket rates by model, age, and installation cohort.",
      },
      {
        label: "Findings",
        text: "Nearly one in four of the 6,600+ Salesforce tickets was followed by another unplanned ticket on the same machine within 30 days. The analysis also flagged touchscreen connectors for engineering review.",
      },
      {
        label: "Business impact",
        text: "We recommended using service history to decide which machines to check first and where to focus product design reviews. Fewer repeat visits would free up technicians and help keep dispensers available to hospital staff.",
      },
    ],
  },
  {
    id: "hurricane-repair-crew-staging",
    title: "Hurricane Repair Crew Staging",
    category: "MIT Machine Learning",
    description:
      "Combined hurricane forecasts and past outages to test where utilities should stage repair crews before a storm.",
    href: "/projects/hurricane-repair-crew-staging",
    repositoryUrl: "https://github.com/zach-yaninek/mlopt-project",
    linkLabel: "read more →",
    details: [
      {
        label: "Methods",
        text: "We matched National Hurricane Center advisories to EAGLE-I outage records. We compared how different forecasts allocated the same limited fleet across counties, with a higher penalty for unmet demand than for idle crews.",
      },
      {
        label: "My contribution",
        text: "I co-developed the outage forecasting and crew staging methods. I added the hurricane advisories and outage records to the project repository, helped define how we measured outages above normal levels, and compared crew plans across different shortage costs. I also selected the forecast-error plots and Hurricane Milton maps for the report.",
      },
      {
        label: "Results",
        text: "Across 51 historical storms from 2018 to 2025, a policy based on the 80th-percentile outage forecast had the lowest average modeled dispatch loss, about 1.5% below a rule that used forecast wind and customer counts. The paired 95% confidence interval included zero. The estimated advantage was larger when leaving outage demand unmet carried a higher penalty. We recommended testing the policy on future storms.",
      },
    ],
  },
  {
    id: "a-primer-for-every-child",
    title: "A Primer for Every Child",
    category: "MIT Optimization Methods",
    description:
      "Built an optimization model to schedule 20 minutes of daily arithmetic practice around skill prerequisites.",
    href: "/projects/a-primer-for-every-child",
    linkLabel: "read more →",
    details: [
      {
        label: "Methods",
        text: "The mixed-integer linear program assigns exercises across skills over a rolling 10-session window, then replans after each session. We compared it with a greedy scheduler that chooses the available exercise with the highest estimated gain per minute.",
      },
      {
        label: "Findings",
        text: "We tested both approaches on the same 200 held-out learner profiles in each simulator. The planner improved a score that equally weights mastery during practice and retention after 30 days by 4.81 percentage points over greedy scheduling using fitted learning and forgetting curves. In the simpler simulator, where skills are learned in one step and retained indefinitely, the gain was 0.25 percentage points.",
      },
      {
        label: "Proposed pilot",
        text: "We proposed an eight-week pilot comparing the two approaches with equal practice time and a common pretest. The pilot would test whether the simulated gains carry over to a real assessment and whether the benefits differ by starting proficiency.",
      },
    ],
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
