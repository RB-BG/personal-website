import { LOGOS } from "@/content/logos"

export type Discipline = "Product" | "Design" | "Build" | "Research"

export type CaseStudySection = {
  heading: string
  body: string
}

export type CaseStudy = {
  intro: string
  sections: ReadonlyArray<CaseStudySection>
  outcomes: ReadonlyArray<string>
}

export type Project = {
  slug: string
  /** Short name used as the lead of the work-list row (e.g. "BERP"). */
  shortTitle: string
  /** Role held, shown after the tagline. */
  role: string
  /** One-line summary shown in the work-list row. */
  tagline: string
  /** Disciplines this work counts towards; drives the filter. */
  disciplines: ReadonlyArray<Discipline>
  company: string
  /** Company logo URL (from `LOGOS`). Omit to show the company name only. */
  logo?: string
  /** Client logos shown in the work-list row (e.g. projects done via an agency). */
  clients?: ReadonlyArray<{ name: string; logo: string }>
  period: string
  badge?: string
  title: string
  body: string
  tags: ReadonlyArray<string>
  /** Gradient stops for the image placeholder card. */
  gradient: { from: string; via: string; to: string }
  /** Hex used for the parallax blob behind the section. */
  blobColor: string
  /** If true, image is rendered on the left, content on the right. */
  imgLeft: boolean
  /** Optional real screenshot. Path relative to /public (e.g. "/images/berp-dashboard.png"). */
  screenshot?: string
  /** Optional real images for the gallery. Fills slots from index 0 upward; remaining slots use gradient placeholders. */
  galleryImages?: ReadonlyArray<{ src: string; ratio: number; caption: string }>
  /** Expanded case study content shown in the slide-in drawer. */
  caseStudy: CaseStudy
}

export const projects: ReadonlyArray<Project> = [
  {
    slug: "brand-boekhouders",
    shortTitle: "BERP",
    role: "IT Manager & product lead",
    tagline: "A new generation ERP for bookkeepers",
    disciplines: ["Product", "Build"],
    company: "Brand Boekhouders",
    logo: LOGOS.brandBoekhouders,
    period: "Mar 2025 – now",
    badge: "Current role",
    title: "IT Manager & product lead building a new generation ERP.",
    body: "Responsible for Brand Boekhouders' IT and product development. I'm rebuilding a legacy client portal that had no clear direction into BERP: one ERP for both our clients and our own staff.",
    tags: ["Product Strategy", "React 19", "TypeScript", "Django 5", "IT Management"],
    gradient: { from: "#3730a3", via: "#6366f1", to: "#a78bfa" },
    blobColor: "#7c3aed",
    imgLeft: true,
    screenshot: "/images/BrandLogin.png",
    galleryImages: [
      { src: "/images/BrandDashboard.png", ratio: 16 / 9, caption: "BERP Dashboard" },
    ],
    caseStudy: {
      intro:
        "Brand Boekhouders is an accounting and tax firm in Amsterdam with around 35 to 40 people. When I joined in early 2025 there was a client portal, but it was legacy software without a clear product direction. My job: give it that direction, and grow it into a full ERP for clients and staff.",
      sections: [
        {
          heading: "The problem",
          body: "The existing portal had grown without a plan. Features were added when someone needed them, and nobody owned the bigger picture. That made it hard to change safely, and hard to know what clients and colleagues actually needed from it.",
        },
        {
          heading: "Direction first",
          body: "Before building, I mapped how the portal was used and which workflows mattered most, and set up a proper way of working: version control, a staging environment and a deployment pipeline.",
        },
        {
          heading: "Building BERP",
          body: "I defined the architecture for BERP and made the technology choices: React 19 with TypeScript on the frontend, and Django 5 with Django REST Framework on the backend. I lead the product strategy, write the specifications and work with the team to ship it module by module, for clients and for our own staff.",
        },
      ],
      outcomes: [
        "Legacy client portal rebuilt and extended into one ERP for clients and staff",
        "First modules live for internal users in Q3 2025",
        "Version control, staging and a deployment pipeline set up as the way of working",
      ],
    },
  },
  {
    slug: "netcompany",
    shortTitle: "Public platforms",
    role: "Interface consultant",
    tagline: "Three government platforms, designed for accessibility",
    disciplines: ["Design", "Build"],
    company: "Netcompany",
    logo: LOGOS.netcompany,
    clients: [
      { name: "DuboCalc", logo: LOGOS.dubocalc },
      { name: "VfPf", logo: LOGOS.vfpf },
      { name: "Studielink", logo: LOGOS.studielink },
    ],
    period: "Oct 2024 – Mar 2025",
    title: "Interface consultant on three public-sector platforms.",
    body: "Interface designer and UX specialist in scrum teams for public-sector clients: usability, accessibility and customer journeys in the analysis, low- and high-fidelity prototypes, help with the React front-end, and visual QA in testing. Clients: DuboCalc (Rijkswaterstaat), the VfPf portal for primary education and Studielink.",
    tags: ["UX Design", "Prototyping", "React", "WCAG 2.0", "Customer journeys"],
    gradient: { from: "#0c4a6e", via: "#0284c7", to: "#38bdf8" },
    blobColor: "#0284c7",
    imgLeft: false,
    screenshot: "/images/DubocalcMaterials.png",
    galleryImages: [
      { src: "/images/DubocalcMaterials.png", ratio: 1946 / 1206, caption: "DuboCalc: National Environmental Database" },
      { src: "/images/VfpfDashboard.png", ratio: 1680 / 1057, caption: "VfPf: benefits dashboard" },
      { src: "/images/DubocalcMki.png", ratio: 1946 / 1580, caption: "DuboCalc: environmental cost indicators & life-cycle analysis" },
      { src: "/images/VfpfDetail.png", ratio: 1680 / 1370, caption: "VfPf: benefit details & decision" },
    ],
    caseStudy: {
      intro:
        "At Netcompany I worked as an interface consultant across three scrum teams, each building a digital platform for a Dutch public-sector client. Every project came with its own stakeholders and constraints, and with WCAG 2.0 AA as the accessibility target. Besides design, I helped implement the front-end in React and checked builds for visual front-end bugs during testing.",
      sections: [
        {
          heading: "DuboCalc (Rijkswaterstaat)",
          body: "DuboCalc is the sustainability calculation tool used by engineers on Dutch infrastructure projects. I worked on the interface for its complex multi-step forms, designed components with WCAG 2.0 AA in mind, and delivered Figma prototypes that the development team built from.",
        },
        {
          heading: "VfPf portal",
          body: "VfPf (Vervangingsfonds and Participatiefonds) supports school boards in Dutch primary education with the costs of replacing absent staff, and with unemployment benefits and reintegration. I designed dashboards and detail screens for its portal that had to be both data-rich and easy to read, with attention to contrast, typographic hierarchy and plain-language copy.",
        },
        {
          heading: "Studielink",
          body: "Studielink is the enrolment portal used by every prospective student in the Netherlands. Here I worked as a business analyst rather than a designer, focused on the international student login flow. I reworked the phone-number verification step: mapping the existing journey, specifying the requirements and edge cases, and aligning the flow with the development team.",
        },
      ],
      outcomes: [
        "Interface designs for DuboCalc and VfPf, with WCAG 2.0 AA as the target",
        "Low- and high-fidelity prototypes that guided refinement and development",
        "Helped build the React front-end and caught visual bugs during testing",
        "Specified the reworked phone-number verification flow for international students on Studielink",
      ],
    },
  },
  {
    slug: "ranj",
    shortTitle: "AI feedback",
    role: "AI Game Research Intern",
    tagline: "Personalised feedback inside serious games",
    disciplines: ["Research", "Design"],
    company: "&Ranj",
    logo: LOGOS.ranj,
    period: "Nov 2023 – Aug 2024",
    badge: "MSc thesis · 8.5",
    title: "Automatic feedback generation in serious games with generative AI.",
    body: "My MSc thesis research, done as an intern at &Ranj: a feedback system built on GPT that gives players of the leadership game Take 5 personalised feedback, designed to be reusable beyond one game.",
    tags: ["Generative AI", "Serious games", "Design science", "UX Research"],
    gradient: { from: "#78350f", via: "#d97706", to: "#fde68a" },
    blobColor: "#d97706",
    imgLeft: true,
    screenshot: "/images/RanjPoster.jpg",
    galleryImages: [
      { src: "/images/RanjPoster.jpg", ratio: 2600 / 1839, caption: "Thesis poster: designing an automatic feedback system with generative AI" },
      { src: "/images/RanjDesignScience.png", ratio: 1968 / 1285, caption: "Design science approach: discover, define, develop, deliver" },
      { src: "/images/RanjSystem.png", ratio: 1496 / 1010, caption: "Conceptual model of the feedback system: game data, learning goals and a pre-trained transformer" },
    ],
    caseStudy: {
      intro:
        "&Ranj is a Dutch serious game studio. For my MSc thesis in Human-Computer Interaction I did my research there: can generative AI give players of a serious game feedback that is personal and useful, without a human writing a response for every possible choice?",
      sections: [
        {
          heading: "The problem",
          body: "A teacher can give each student specific feedback. A game cannot, unless someone writes feedback for every combination of choices a player can make. That is labour-intensive, and it breaks down completely for open-ended answers. The goal was a feedback system that is reusable across feedback types, domains and games, and that makes serious games faster to produce.",
        },
        {
          heading: "The context: Take 5",
          body: "The system was designed for Take 5, a narrative-driven &Ranj game that teaches new managers leadership skills in short lessons of a few minutes. I worked with a scoped-down, adapted version of the game. Good feedback, in the literature I used, is specific, actionable, personalised and timely, and that became the yardstick for the design.",
        },
        {
          heading: "A design science approach",
          body: "I followed design science (Wieringa, 2014) with a double diamond: discover, define, develop, deliver. Each phase had its own research question, from what GPT-based models can do for feedback, to which design principles matter, to building a prototype and evaluating it. The poster lists the hard parts: contextual accuracy, personalisation, real-time integration, privacy and bias, and the accuracy and consistency of generated text.",
        },
        {
          heading: "Evaluation",
          body: "The feedback system was built over several iterations and evaluated in the adapted game, combining a questionnaire on specificity, actionability and personalisation with qualitative interviews. I also analysed how much the generated feedback varied semantically compared with how players behaved, as a way to validate that it was really personalised.",
        },
      ],
      outcomes: [
        "MSc thesis on automatic feedback generation in serious games, graded 8.5",
        "Design science framework and a working feedback system for Take 5",
        "Presented as a poster at the Beyond Technology: Utrecht AI Event, with around 800 professionals from business, government, academia and healthcare",
        "Insights informed new AI practices and mechanics at &Ranj",
      ],
    },
  },
  {
    slug: "long-covid-toolkit",
    shortTitle: "Long Covid Toolkit",
    role: "Design & project specialist (freelance, then volunteer)",
    tagline: "Helping people live well with Long Covid",
    disciplines: ["Design", "Product"],
    company: "Long Covid Toolkit",
    logo: LOGOS.longCovidToolkit,
    period: "May – Sep 2023",
    title: "A toolkit empowering people to live well with Long Covid.",
    body: "Design and project specialist, first freelance and later as a volunteer, in the start-up phase of a public health platform that aimed to combine scientific evidence with patient and clinician experience. I supported the project manager with website design, project requirements, marketing, sponsor search and community management.",
    tags: ["UX Design", "Healthcare", "Project management", "Freelance"],
    gradient: { from: "#831843", via: "#ec4899", to: "#f0abfc" },
    blobColor: "#ec4899",
    imgLeft: false,
    screenshot: "/images/LongCovidMedicine.png",
    galleryImages: [
      { src: "/images/LongCovidMedicine.png", ratio: 1438 / 1234, caption: "Long Covid Toolkit: medicine effectiveness & evidence" },
      { src: "/images/LongCovidTreatments.png", ratio: 1440 / 1024, caption: "Long Covid Toolkit: treatments overview" },
    ],
    caseStudy: {
      intro:
        "In 2023 I worked as design and project specialist for the Long Covid Toolkit, an initiative in its start-up phase: first as a freelancer, and afterwards as a volunteer picking up smaller tasks when needed. The goal: an evidence-based online resource for people living with Long Covid that is also easy to use. I left before the platform went live.",
      sections: [
        {
          heading: "The challenge",
          body: "Long Covid patients are dealing with dozens of fluctuating symptoms, a medical community still catching up, and an internet full of misinformation. The toolkit needed to be rigorously evidence-based and clinician-approved, while also being accessible, non-overwhelming and empowering, not clinical and cold.",
        },
        {
          heading: "Design process",
          body: "I tried to ground the design in what patients need rather than in assumptions. What information do you look for on a bad day? What makes you feel more in control? That pointed to short, actionable content over long clinical summaries, which shaped the content structure.",
        },
        {
          heading: "Design, requirements and more",
          body: "I worked on the website design, from information architecture to UI, and on the project requirements. Next to that I helped with marketing, the search for sponsors and community management.",
        },
      ],
      outcomes: [
        "Website design and information architecture for the start-up phase",
        "Project requirements written for the build",
        "Support on marketing, sponsor search and community management",
      ],
    },
  },
]
