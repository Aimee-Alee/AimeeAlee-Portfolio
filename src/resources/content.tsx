import type { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Button, Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Aima",
  lastName: "Ali",
  name: "Aima Ali",
  role: "Customer Support Specialist | Data Science & NLP | Full Stack Developer",
  avatar: "/aima_profile.jpeg",
  email: "aimaali0414@gmail.com",
  location: "Asia/Karachi",
  languages: ["English (Native-Level)", "Urdu"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about software engineering and leadership</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Aimee-Alee",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/aima-ali-4b410b31a/",
    essential: true,
  },
  {
    name: "Medium",
    icon: "book",
    link: "https://medium.com/@aimaali0414",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing work as a ${person.role}`,
  headline: <>Delivering Excellence through Communication & Code</>,
  featured: {
    display: true,
    title: (
        <Row gap="12" vertical="center">
            <strong className="ml-4">Support Ticket Engine</strong>{" "}
            <Line background="brand-alpha-strong" vert height="20" />
            <Text marginRight="4" onBackground="brand-medium">
                Featured work
            </Text>
        </Row>
    ),
    href: "/#projects",
  },
  subline: (
    <>
    I am Aima, a <Text as="span" size="xl" weight="strong">BSSE student</Text> and professional <Text as="span" size="xl" weight="strong">Support Specialist</Text>, <br /> combining 2+ years of global leadership with a deep technical edge in NLP and Data Science.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I am a results-driven Customer Support Specialist and BSSE student with 2+ years of experience leading global operations at AISEC Pakistan. I am proficient in CRM platforms (Zendesk, Salesforce), high-volume multi-channel communication, and de-escalation techniques.
        <br /><br />
        With native-level English fluency and a background in Software Engineering, I specialize in bridging the gap between technical complexity and empathy-driven service. I am currently seeking a remote Call Center or Customer Success role where my expertise in AHT/CSAT targets and technical problem-solving can deliver measurable results for your team.
        <br /><br />
        <Row gap="12">
            <Button href="#" prefixIcon="link" label="Download Full CV" size="s" variant="secondary" />
        </Row>
      </>
    ),
  },
  work: {
    display: true,
    title: "Professional Experience",
    experiences: [
      {
        company: "AISEC Pakistan",
        timeframe: "2023 - 2025",
        role: "Director of Global Operations (Customer Success Lead)",
        achievements: [
          <span key="aisec-1">
            I managed a high-volume global inquiry pipeline, handling inbound and outbound communications across email, chat, and calls with international stakeholders.
          </span>,
          <span key="aisec-2">
            I optimized customer success workflows using CRM best practices, consistently reducing average resolution times and improving overall CSAT scores.
          </span>,
          <span key="aisec-3">
            I led and quality-assessed a team of 15+ support associates in professional communication, ticketing management, and live conflict de-escalation.
          </span>,
          <span key="aisec-4">
            I maintained CRM records, escalation logs, and SLA compliance reports for global cross-border leadership programmes with zero escalation failures.
          </span>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "National University of Computer and Emerging Sciences (FAST-NUCES)",
        description: <>Bachelor of Science in Software Engineering (2023 – Present). Relevant coursework includes OOP, Data Structures, Discrete Structures, and Linear Algebra.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Core Competencies",
    skills: [
      {
        title: "Call Center & CRM Support",
        description: (
          <>I deliver top-tier inbound/outbound support using industry-leading CRM tools and professional etiquette to meet AHT and CSAT goals.</>
        ),
        tags: [
          { name: "Zendesk & Salesforce" },
          { name: "Ticketing Systems" },
          { name: "Live Chat & Email" },
          { name: "De-escalation" },
          { name: "SLA Compliance" },
        ],
        images: [],
      },
      {
        title: "Data Science & NLP",
        description: (
          <>I build intelligent data-driven systems, specializing in Natural Language Processing and ETL pipelines for large-scale analytics.</>
        ),
        tags: [
          { name: "NLP (TF-IDF/GloVe)" },
          { name: "Python (Expert)" },
          { name: "DuckDB & Streamlit" },
          { name: "ETL Pipelines" },
          { name: "Pandas & NumPy" },
        ],
        images: [],
      }
    ],
  },
  projects: {
    display: true,
    title: "Technical Projects",
    items: [
      {
        title: "Support Ticket Retrieval Engine",
        description: "I built a hybrid NLP retrieval engine combining TF-IDF and GloVe embeddings to instantly surface historical resolutions — perfect for knowledge-base automation.",
        images: [],
        link: "https://github.com/Aimee-Alee/customer-support-ticket-retrieval-engine",
        tags: ["NLP", "TF-IDF", "GloVe", "Python"],
      },
      {
        title: "Urban Environmental Intelligence Dashboard",
        description: "I engineered a data science pipeline diagnosing urban air quality anomalies using PCA and high-density temporal heatmaps on live sensory data.",
        images: [],
        link: "https://github.com/Aimee-Alee/urban-environmental-intelligence",
        tags: ["Python", "PCA", "OpenAQ", "Pandas"],
      },
      {
        title: "NYC Congestion Pricing Audit",
        description: "I built a large-scale ETL pipeline and interactive Streamlit dashboard auditing NYC’s 2025 congestion pricing policy at scale.",
        images: [],
        link: "https://github.com/Aimee-Alee/nyc-congestion-pricing-audit",
        tags: ["ETL", "DuckDB", "Streamlit", "Python"],
      },
      {
        title: "Personal Portfolio Website",
        description: "I designed and deployed this high-performance portfolio showcasing my technical writing and professional background.",
        images: [],
        link: "/",
        tags: ["Next.js", "Vercel", "TailwindCSS"],
      }
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing",
  description: "Read my latest technical write-ups and thoughts on leadership.",
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: "Experience",
  description: "A summary of my professional journey.",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Moments",
  description: "Glimpses of my global leadership journey at AISEC.",
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
