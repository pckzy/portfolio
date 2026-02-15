import pj1 from "./pictures/pj1.png";
import pj2 from "./pictures/pj2.png";
import pj3 from "./pictures/pj3.png";
import pj4 from "./pictures/pj4.png";
import pj5 from "./pictures/pj5.png";
import itpost from "./pictures/itpost.png";
import medlog from "./pictures/medlog.png";
import havenhub from "./pictures/havenhub.png";
import petsitter from "./pictures/petsitter.png";
import cert1 from "./pictures/cert1.png";
import cert2 from "./pictures/cert2.png";
import cert3 from "./pictures/cert3.png";
import cert4 from "./pictures/cert4.png";
import cert5 from "./pictures/cert5.png";

export interface Project {
  project: string;
  name: string;
  type: string;
  description: string;
  version: string;
  image: any;
  techs: string[];
}

export const projects: Project[] = [
  {
    project: "ITPost",
    name: "Centralized Web Application for Faculty Announcements",
    image: pj1,
    type: "FULLSTACK & CLOUD",
    version: "1.2.3",
    techs: [
      "https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white",
      "https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white",
      "https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white",
    ],
    description:
      "IT-POST is a web application designed to serve as a central hub for disseminating news, announcements, and activities within the faculty...",
  },
  {
    project: "MedLog",
    name: "Intelligent Medical Laboratory Activity Logging",
    image: pj2,
    type: "FULLSTACK",
    version: "1.2.3",
    techs: [
      "https://img.shields.io/badge/-MongoDB-13aa52?style=for-the-badge&logo=mongodb&logoColor=white",
      "https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white",
      "https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white",
    ],
    description:
      "MedLog is a comprehensive web-based logging specifically for medical laboratory environments. The primary objective of this project is to enhance the traceability and transparency of laboratory workflows—ranging from Lab Orders and Results to final Approvals.",
  },
  {
    project: "HavenHub",
    name: "The monthly rental management system",
    image: pj3,
    type: "BACKEND",
    version: "1.2.3",
    techs: [
      "https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white",
      "https://img.shields.io/badge/express.js-000000?style=for-the-badge&logo=express&logoColor=white",
      "https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=SQLite&logoColor=white",
    ],
    description:
      "The monthly rental management system was developed to help property owners manage their rooms more easily...",
  },
  {
    project: "FoodMood",
    name: "Mood-Based Food Recommendation System",
    image: pj4,
    type: "MOBILE APPLICATION",
    version: "1.2.3",
    techs: [
      "https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white",
      "https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white",
      "https://shields.io/badge/supabase-black?logo=supabase&style=for-the-badge",
    ],
    description:
      "FoodMood is a mobile application designed to solve the perennial problem of 'What should I eat?' by offering personalized food recommendations based on the user's current mood and local weather conditions.",
  },
  {
    project: "Petsitter-Finder",
    name: "Matching pet owners with trusted sitters",
    image: pj5,
    type: "FULLSTACK & DevOps",
    version: "1.2.3",
    techs: [
      "https://img.shields.io/badge/docker-257bd6?style=for-the-badge&logo=docker&logoColor=white",
      "https://img.shields.io/badge/Nginx-009639?logo=nginx&logoColor=white&style=for-the-badge",
      "https://img.shields.io/badge/GCP-4285F4?&style=for-the-badge&logo=Google%20Cloud&logoColor=white",
    ],
    description:
      "Petsitter-Finder is a web-based platform designed to connect pet owners with reliable pet sitters, ensuring safe and convenient care for their beloved animals.",
  },
];

export const projectInfo = [
  {
    project: "ITPost",
    type: "Django / AWS",
    image: pj1,
    img_arc: itpost,
    description:
      "IT-POST is a web application designed to serve as a central hub for disseminating news, announcements, and activities within the faculty, providing a unified digital space for students and staff to stay informed. The system replaces fragmented communication channels with a centralized, easy-to-navigate dashboard. Powered by a robust backend and a modern user interface, IT-POST ensures that vital information reaches the right audience instantly, improving engagement and operational efficiency within the department.",
    legacy_constraints: {
      icon: "warning",
      header:
        "The previous deployment relied on a single, fragile local server where application code, database, and media files were tightly coupled. A single server failure meant total downtime, and scaling required manual hardware upgrades, leading to inconsistent performance and high maintenance overhead.",
      body: "Single Point of Failure | 0% Fault Tolerance",
    },
    challenge:
      "Migrating a traditional web application to a scalable cloud infrastructure was the core challenge. We needed to design a self-healing architecture that could recover from instance failures automatically without manual intervention, while strictly adhering to the AWS Free Tier cost constraints.",
    bullet: [
      "Ensure high availability with self-healing capabilities.",
      "Decouple stateful components (Database, Media Files) from the compute layer.",
      "Optimize resource usage to remain within budget limits.",
    ],
    tech: [
      {
        name: "AWS",
        icon: "devicon-amazonwebservices-plain-wordmark",
      },
      {
        name: "PostgreSQL",
        icon: "devicon-postgresql-plain",
      },
      {
        name: "Django",
        icon: "devicon-django-plain",
      },
      {
        name: "RESTful APIs",
        icon: "devicon-djangorest-plain",
      },
      {
        name: "TailwindCSS",
        icon: "devicon-tailwindcss-original",
      },
      {
        name: "Javascript",
        icon: "devicon-javascript-plain",
      },
    ],
    solution:
      "We re-architected ITPost as a cloud-native application on AWS, decoupling the monolithic structure into managed services. The compute layer runs on an Auto Scaling Group for resilience, while data is offloaded to RDS and S3. A custom Lambda function orchestrates Elastic IP re-association, ensuring the application endpoint remains reachable even after instance replacement.",
    key_feature: [
      {
        icon: "layers",
        color: "text-yellow-400",
        header: "Resilient Compute Layer",
        body: "Auto Scaling Group monitors instance health and automatically replaces failed nodes, ensuring zero-touch recovery.",
      },
      {
        icon: "storage",
        color: "text-green-400",
        header: "Decoupled Data Storage",
        body: "PostgreSQL on Amazon RDS for managed database reliability, and Amazon S3 for scalable, durable storage of static and media assets.",
      },
      {
        icon: "wifi_password",
        color: "text-blue-600",
        header: "Smart Network Automation",
        body: "AWS Lambda triggers on ASG events to automatically remap the Elastic IP to new instances, maintaining a consistent entry point.",
      },
    ],
    demo: "",
    github: "https://github.com/pckzy/CloudComputing-ITPost",
  },
  {
    project: "MedLog",
    type: "MERN Stack",
    image: pj2,
    img_arc: medlog,
    description:
      "MedLog is a comprehensive web-based logging specifically for medical laboratory environments. The primary objective of this project is to enhance the traceability and transparency of laboratory workflows—ranging from Lab Orders and Results to final Approvals.",
    legacy_constraints: {
      icon: "warning",
      header:
        "Laboratory operations relied on fragmented paper trails and decentralized spreadsheets, making real-time tracking impossible. The lack of a unified digital audit log meant that verifying sample history or identifying approval bottlenecks took days instead of seconds, creating significant compliance risks.",
      body: "Audit Time > 72 Hours | Zero Real-time Visibility",
    },
    challenge:
      "Designing a centralized audit system that ensures complete traceability of medical laboratory workflows was the primary challenge. We needed to handle complex state changes—from initial lab orders to final approvals—while enforcing strict Role-Based Access Control (RBAC) to protect sensitive patient data.",
    bullet: [
      "Establish a comprehensive audit trail for all user actions.",
      "Implement granular filtering for rapid data retrieval and reporting.",
      "Secure sensitive data through hierarchical user permissions.",
    ],
    tech: [
      {
        name: "MongoDB",
        icon: "devicon-mongodb-plain",
      },
      {
        name: "mongoose",
        icon: "devicon-mongoose-original",
      },
      {
        name: "Express.js",
        icon: "devicon-express-original",
      },
      {
        name: "React 19.2",
        icon: "devicon-react-original",
      },
      {
        name: "TailwindCSS",
        icon: "devicon-tailwindcss-original",
      },
      {
        name: "Node.js",
        icon: "devicon-nodejs-plain",
      },
      {
        name: "Javascript",
        icon: "devicon-javascript-plain",
      },
      {
        name: "axios",
        icon: "devicon-axios-plain",
      },
    ],
    solution:
      "We engineered a centralized logging platform using the MERN stack to unify the fragmented laboratory workflow. The system leverages React for a responsive interface, while a robust Node.js and Express backend handles complex state transitions. MongoDB’s flexible schema was utilized to store diverse log types, ensuring that every user action is immutable and traceable.",
    key_feature: [
      {
        icon: "lock_person",
        color: "text-orange-400",
        header: "Role-Based Access Control (RBAC)",
        body: "Secure JWT authentication to enforce strict data visibility rules.",
      },
      {
        icon: "filter_list",
        color: "text-blue-400",
        header: "Dynamic Filtering Engine",
        body: "Optimized MongoDB aggregation pipelines enabling real-time search.",
      },
      {
        icon: "description",
        color: "text-green-400",
        header: "Automated Reporting System",
        body: "Integrated server-side processing for generating PDF and Excel files.",
      },
    ],
    demo: "https://medlog-l3js.onrender.com/",
    github: "https://github.com/pckzy/MedLog",
  },
  {
    project: "HavenHub",
    type: "Node.js / EJS",
    image: pj3,
    img_arc: havenhub,
    description: "The monthly rental management system was developed to help property owners manage their rooms more easily and efficiently. It streamlines operations by automating utility calculations and tracking payment status, significantly reducing the burden of manual paperwork and human error.",
    legacy_constraints: {
      icon: "warning",
      header:
        "Dormitory operations previously relied on disconnected spreadsheets, paper receipts, and informal chat applications. This fragmentation led to frequent billing discrepancies, lost maintenance requests, and a lack of historical data, causing frustration for both administrators and residents",
      body: "High Billing Errors | Lost Maintenance Tickets",
    },
    challenge:
      "Transforming the chaotic, manual processes of dormitory management into a streamlined digital experience was the core challenge. We needed to eliminate the inefficiencies of paper-based record-keeping by building a unified platform that automates billing, centralizes maintenance requests, and ensures real-time communication between landlords and tenants.",
    bullet: [
      "Automate utility calculation (Water/Electricity) to prevent human error.",
      "Centralize maintenance tickets for faster resolution and tracking.",
      "Create a transparent dashboard for managing room status and tenant contracts.",
    ],
    tech: [
      {
        name: "Node.js",
        icon: "devicon-nodejs-plain",
      },
      {
        name: "Express.js",
        icon: "devicon-express-original",
      },
      {
        name: "Bootstrap",
        icon: "devicon-bootstrap-plain",
      },
      {
        name: "Javascript",
        icon: "devicon-javascript-plain",
      },
      {
        name: "SQLite",
        icon: "devicon-sqlite-plain",
      },
    ],
    solution:
      "We developed \"HavenHub\" a comprehensive dormitory management system designed to modernize residential administration. The platform integrates lease management, automated billing, and issue tracking into a single intuitive interface, reducing administrative workload by over 40%.",
    key_feature: [
      {
        icon: "currency_bitcoin",
        color: "text-green-300",
        header: "Automated Billing Engine",
        body: "Generates monthly invoices instantly by calculating rent, water, and electricity usage based on meter inputs, minimizing calculation errors.",
      },
      {
        icon: "construction",
        color: "text-grey-400",
        header: "Digital Maintenance Tracker",
        body: "Empowers tenants to report issues directly through the app, allowing admins to assign technicians and update status (Pending/In Progress/Done) in real-time.",
      },
      {
        icon: "dashboard",
        color: "text-blue-400",
        header: "Smart Occupancy Dashboard",
        body: "Provides a visual overview of room availability, contract statuses, and payment history, enabling data-driven decisions for property managers.",
      },
    ],
    demo: "",
    github: "https://github.com/pckzy/WebPro-Project",
  },
  {
    project: "FoodMood",
    type: "Mobile Application",
    image: pj4,
    img_arc: pj4,
    description: "FoodMood is a mobile application designed to solve the perennial problem of 'What should I eat?' by offering personalized food recommendations based on the user's current mood and local weather conditions.",
    legacy_constraints: {
      icon: "warning",
      header:
        "Existing food delivery apps overwhelm users with endless lists and static filters, leading to decision fatigue. Users often spend more time scrolling than eating, with no personalized guidance to match their emotional or environmental context",
      body: "Decision Fatigue | 0% Context Awareness",
    },
    challenge:
      "Overcoming the \"Choice Overload\" paradox in daily dining decisions was the primary challenge. We needed to design an algorithm that effectively correlates abstract user moods and real-time weather data with specific culinary profiles, while delivering a highly responsive UI that keeps users engaged.",
    bullet: [
      "Translate subjective \"moods\" into concrete food recommendations.",
      "Integrate real-time weather API to influence menu suggestions.",
      "Optimize image loading and swipe performance for a native feel.",
    ],
    tech: [
      {
        name: "Flutter",
        icon: "devicon-flutter-plain",
      },
      {
        name: "Dart",
        icon: "devicon-dart-plain",
      },
      {
        name: "Supabase",
        icon: "devicon-supabase-plain",
      },
    ],
    solution:
      "We engineered \"FoodMood\" a mood-centric dining assistant built on Flutter and Supabase. The app utilizes a \"Swipe-to-Decide\" mechanic to simplify choices, backed by a PostgreSQL database that learns from user preferences to refine future suggestions",
    key_feature: [
      {
        icon: "swipe",
        color: "text-green-300",
        header: "Interactive Swipe Interface",
        body: "Gamified discovery process using a Tinder-like card stack, allowing users to quickly \"Like\" or \"Pass\" on menu ideas.",
      },
      {
        icon: "emoji_food_beverage",
        color: "text-yellow-400",
        header: "Context-Aware Recommendation Engine",
        body: "Suggests comfort food during rainy days or refreshing drinks for hot weather, analyzing user mood inputs against a categorized database.",
      },
      {
        icon: "balance",
        color: "text-blue-400",
        header: "Scalable Serverless Backend",
        body: "Leverages Supabase (PostgreSQL) for secure user authentication, real-time database updates, and efficient storage of high-resolution food imagery.",
      },
    ],
    demo: "",
    github: "https://github.com/pckzy/FoodMood",
  },
  {
    project: "Petsitter-Finder",
    type: "FULLSTACK / DEVOPS",
    image: pj5,
    img_arc: petsitter,
    description: "FoodMood is a mobile application designed to solve the perennial problem of 'What should I eat?' by offering personalized food recommendations based on the user's current mood and local weather conditions.",
    legacy_constraints: {
      icon: "warning",
      header:
        "Pet owners previously faced limited options, relying on expensive pet hotels or the uncertain availability of friends and family. Finding a sitter through social media lacked verification, leaving owners vulnerable to unreliable service and causing anxiety about their pet's well-being.",
      body: "High Anxiety | Unverified Service Providers",
    },
    challenge:
      "Bridging the trust gap between pet owners and strangers was the primary challenge. We needed to create a secure environment that facilitates transparent matchmaking while handling distinct user roles (Owners, Sitters, Admins) and ensuring that every service listing meets community safety standards",
    bullet: [
      "Verify sitter credibility through an admin-approval workflow.",
      "Design a multi-criteria search engine for precise matching.",
      "Manage complex user permissions to protect personal data.",
    ],
    tech: [
      {
        name: "PostgreSQL",
        icon: "devicon-postgresql-plain",
      },
      {
        name: "Django",
        icon: "devicon-django-plain",
      },
      {
        name: "RESTful APIs",
        icon: "devicon-djangorest-plain",
      },
      {
        name: "Google Cloud Platform",
        icon: "devicon-googlecloud-plain",
      },
      {
        name: "NGINX",
        icon: "devicon-nginx-original",
      },
      {
        name: "Docker",
        icon: "devicon-docker-plain",
      },
      {
        name: "TailwindCSS",
        icon: "devicon-tailwindcss-original",
      },
      {
        name: "Javascript",
        icon: "devicon-javascript-plain",
      },
    ],
    solution:
      "We engineered \"Petsitter-Finder\" a centralized web application that streamlines the pet care booking process. Built on Django, the system enforces a strict approval pipeline where sitters must submit credentials for admin review before their profiles go live, ensuring a high-quality service pool",
    key_feature: [
      {
        icon: "lock_person",
        color: "text-orange-400",
        header: "Role-Based Access Control (RBAC)",
        body: "Distinct interfaces for Pet Owners to book services and Pet Sitters to manage their profiles and jobs.",
      },
      {
        icon: "admin_panel_settings",
        color: "text-yellow-400",
        header: "Admin Vetting Dashboard",
        body: "A dedicated portal for administrators to review, approve, or reject sitter applications and monitor platform activity.",
      },
      {
        icon: "filter_list",
        color: "text-blue-400",
        header: "Smart Filtering System",
        body: "Allows owners to filter sitters by specific criteria such as location, price range, and pet type compatibility.",
      },
    ],
    demo: "",
    github: "https://github.com/pckzy/Petsitter-Finder",
  },
];

export const backend = [
  {
    name: "Node.js",
    type: "Runtime",
    color: ["text-green-500", "hover:border-green-500/50"],
    icon: "devicon-nodejs-plain",
  },
  {
    name: "Express",
    type: "Framework",
    color: ["text-gray-300", "hover:border-gray-500"],
    icon: "devicon-express-original",
  },
  {
    name: "Django",
    type: "Framework",
    color: ["text-green-900", "hover:border-green-900/50"],
    icon: "devicon-django-plain",
  },
  {
    name: "Postgres",
    type: "Database",
    color: ["text-blue-400", "hover:border-blue-400/50"],
    icon: "devicon-postgresql-plain",
  },
  {
    name: "MongoDB",
    type: "Database",
    color: ["text-green-500", "hover:border-green-500/50"],
    icon: "devicon-mongodb-plain",
  },
];

export const frontend = [
  {
    name: "React",
    level: "w-[75%]",
    note: "v19.2",
    icon: "devicon-react-original",
    color: {
      level: "bg-blue-500",
      icon: "text-blue-400",
      hover: "hover:border-blue-500/30",
    },
  },
  {
    name: "Javascript",
    level: "w-[80%]",
    note: "ES2025",
    icon: "devicon-javascript-plain",
    color: {
      level: "bg-yellow-500",
      icon: "text-yellow-400",
      hover: "hover:border-yellow-500/30",
    },
  },
  {
    name: "Bootstrap",
    level: "w-[80%]",
    note: "v5",
    icon: "devicon-bootstrap-plain",
    color: {
      level: "bg-purple-400",
      icon: "text-purple-400",
      hover: "hover:border-purple-400/30",
    },
  },
  {
    name: "Tailwindcss",
    level: "w-[96%]",
    note: "v4",
    icon: "devicon-tailwindcss-original",
    color: {
      level: "bg-cyan-400",
      icon: "text-cyan-400",
      hover: "hover:border-cyan-400/30",
    },
  },
];

export const devops = [
  {
    name: "Docker",
    icon: "devicon-docker-plain",
    color: { icon: "text-blue-500", dot: "bg-blue-500" },
  },
  {
    name: "AWS",
    icon: "devicon-amazonwebservices-plain-wordmark",
    color: { icon: "text-orange-400", dot: "bg-orange-500" },
  },
  {
    name: "Google Cloud",
    icon: "devicon-googlecloud-plain",
    color: { icon: "text-blue-400", dot: "bg-blue-500" },
  },
  {
    name: "Jenkins",
    icon: "devicon-jenkins-line",
    color: { icon: "text-red-600", dot: "bg-red-600" },
  },
];


export const certs = [
  {
    name: 'Discovery Piscine for (Basic Web Development)',
    img: cert1,
    issued: 'Sep 2024',
  },
  {
    name: 'Junior Cybersecurity Analyst Career Path',
    img: cert2,
    issued: 'Mar 2025',
  },
  {
    name: 'Cybersecurity Essentials',
    img: cert3,
    issued: 'Mar 2025',
  },
  {
    name: 'Discovery Piscine Introduction to Python',
    img: cert4,
    issued: 'Sep 2025',
  },
  {
    name: 'Voxy Proficiency Assessment',
    img: cert5,
    issued: 'Dec 2025',
  },
]