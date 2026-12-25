export const siteConfig = {
  name: "Zepeng Ma 马泽芃",
  title: "Sports analytics and machine learning",
  description:
    "Zepeng Ma (you can call me Brian) works on football and baseball analytics and machine learning.",
  accentColor: "#153e7e",
  // Leave a value empty to hide its icon.
  social: {
    email: "brian.ma@richmond.edu",
    phone: "+1 804-363-0392",
    linkedin: "",
    twitter: "",
    github: "https://github.com/Brian-1018",
  },
  aboutMe:
    "I'm a data analyst intern with Richmond Spider Football, where I turn practice and game data into scouting reports and models for the coaching staff. I also worked in the team's equipment room from 2023 to 2026. I studied computer science at the University of Richmond, with minors in data science and mathematics.",
  skills: [
    "Python",
    "SQL",
    "Java",
    "C++",
    "Polars",
    "pandas",
    "scikit-learn",
    "XGBoost",
    "PyTorch",
    "plotnine",
    "PostgreSQL",
    "Django",
  ],
  projects: [
    {
      name: "Play Call Drill",
      description:
        "A browser game for practicing play calls: 12 random situations, untimed or on a 15-second clock. Loads your own scouting CSV.",
      link: "https://brian-1018.github.io/PLAYCALL-SIM/",
      skills: ["JavaScript", "HTML"],
    },
    {
      name: "NFL Combine trends",
      description:
        "Average drill results by position and year, using combine data since 2000.",
      link: "https://github.com/Brian-1018/DOES-MISSING-DRILLS-IN-THE-COMBINE-AFFECT-YOUR-DRAFT-",
      skills: ["Polars", "Plotly"],
    },
    {
      name: "Fastball movement and plate discipline",
      note: "Private code",
      description:
        "How velocity, break, and release point relate to swing and miss rates, across 38,000 tracked pitches.",
      skills: ["Polars", "scikit-learn", "XGBoost"],
    },
    {
      name: "College Football Playoff drives",
      note: "Private code",
      description:
        "Drive-level breakdown of how big score gaps open up, comparing tempo and scoring efficiency.",
      skills: ["pandas", "Matplotlib"],
    },
    {
      name: "Beijing PM2.5 prediction",
      description:
        "Six models predicting hourly air pollution, 2010–2015, from weather and time features. R² of 0.88 to 0.90 in cross-validation.",
      link: "https://github.com/Brian-1018/PM_2.5-Prediction",
      skills: ["scikit-learn", "XGBoost", "Keras"],
    },
    {
      name: "GPT-BERT hybrid",
      description:
        "A three-person project on the BabyLM benchmarks. New sequence-length and batch-size schedules raised the EWOK score by 0.039.",
      link: "https://github.com/Brian-1018/395SharedTask",
      skills: ["PyTorch", "Hugging Face", "SLURM"],
    },
  ],
  experience: [
    {
      company: "Richmond Spider Football",
      title: "Data Analyst Intern",
      dateRange: "Jan 2026 – Present",
      bullets: [
        "Clean and visualize daily practice and game data for the coaching staff.",
        "Build scouting reports on opponent tendencies and situational splits before each game week.",
        "Develop predictive models for in-game decisions and present the results to coaches.",
      ],
    },
    {
      company: "University of Richmond",
      title: "Student Researcher, Phishing Filters",
      dateRange: "Jul 2025 – May 2026",
      bullets: [
        "Reworded phishing emails without changing their meaning, then tested open-source filters against them.",
        "Worked from a set of 71,584 real phishing emails.",
      ],
    },
    {
      company: "Sleep monitoring belt (health IoT)",
      title: "Backend Engineering Research Intern",
      dateRange: "May 2025 – Sep 2025",
      bullets: [
        "Built the APIs, authentication, and session management for a wearable sleep monitor with Django, Redis, and PostgreSQL.",
        "Wrote the integration guides used by the frontend and firmware teams.",
      ],
    },
    {
      company: "Data security governance research, Beijing",
      title: "Research Assistant",
      dateRange: "May 2024 – Oct 2024",
      bullets: [
        "Screened more than 700 data security firms to map where they cluster and how the field is changing.",
      ],
    },
    {
      company: "Richmond Spider Football",
      title: "Equipment Manager",
      dateRange: "Aug 2023 – May 2026",
      bullets: [
        "Supported daily practices and Saturday games for a Division I program.",
      ],
    },
  ],
  education: [
    {
      school: "University of Richmond",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2022 – 2026",
      achievements: ["Minors in Data Science and Mathematics"],
    },
  ],
};
