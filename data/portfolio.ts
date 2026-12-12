export interface Profile {
  name: string; title: string; location: string; summary: string; email: string;
  github: string; linkedin: string; leetcode: string; skillrack: string; resume: string; image: string;
}
export interface Project {
  slug: string; featured?: boolean; order?: number; demo?: string; completionDate?: string; images?: string[]; title: string; subtitle: string; category: string; summary: string;
  problem: string; solution: string; method: string; features: string[]; stack: string[];
  image: string; imageAlt: string; year: string; repo: string | null;
}
export interface SkillGroup { category: string; items: string[] }
export interface Experience { company: string; role: string; period: string; summary: string; stack: string[] }
export interface Education { school: string; degree: string; period: string; detail: string }
export interface Achievement { id: string; featured?: boolean; order?: number; category: string; location?: string; photos?: string[]; title: string; date: string; summary: string; image: string; certificate: string }
export interface Certificate { id: string; featured?: boolean; order?: number; category: string; pdf?: string; title: string; issuer: string; date: string; image: string; verify: string | null }

export const profile: Profile = {
  "name": "Naveenkumar P",
  "title": "AI & Data Science Student · Full Stack Developer",
  "location": "Tamil Nadu, India",
  "summary": "I’m studying Artificial Intelligence and Data Science at Sri Eshwar College of Engineering. My projects bring machine learning and full-stack development together, from turning study notes into visual maps to helping small businesses evaluate export markets.",
  "email": "naveenkumar.p2024aids@sece.ac.in",
  "github": "https://github.com/naveen-637",
  "linkedin": "https://www.linkedin.com/in/naveenkumar-p-bb76a4333",
  "leetcode": "https://leetcode.com/u/naveen63/",
  "skillrack": "https://www.skillrack.com/faces/resume.xhtml?id=514484&key=9953f1a59e3dd5e61a16d277294d7a18f0da277c",
  "resume": "/media/Naveenkumar_P_Resume.pdf",
  "image": "/media/profile.webp"
};

export const projects: Project[] = [
  {
    "slug": "notes-to-mind-map", "featured": true, "order": 1,
    "title": "Notes to Mind Map",
    "subtitle": "AI-based concept mapping",
    "category": "Natural language processing",
    "summary": "A Python project that turns a document’s key concepts into a visual map for revision.",
    "problem": "A long set of notes can bury the connections between concepts. Finding those relationships by hand adds another step to revision.",
    "solution": "The generator extracts important concepts from a document and presents them together as a mind map.",
    "method": "The documented workflow uses Python in Google Colab. Natural language processing identifies key concepts before the generator arranges them visually.",
    "features": [
      "Extract key concepts from study material",
      "Generate a visual mind map",
      "Use the map as a compact study summary"
    ],
    "stack": [
      "Python",
      "Google Colab",
      "NLP"
    ],
    "image": "/media/project_ai_notes.webp",
    "imageAlt": "Supplied project artwork showing a branching concept map",
    "year": "2025",
    "repo": null
  },
  {
    "slug": "healthcare-platform", "featured": true, "order": 2,
    "title": "Healthcare Platform",
    "subtitle": "Online healthcare and virtual consultation",
    "category": "Full-stack development",
    "summary": "An appointment and consultation platform with separate access for doctors and patients.",
    "problem": "Booking a consultation involves coordinating a doctor’s availability while keeping patient records accessible to the people involved in care.",
    "solution": "A role-based portal brings appointment scheduling, virtual consultations and patient records into one workflow.",
    "method": "Spring Boot exposes REST endpoints. Spring Security checks JSON Web Tokens, while JPA and Hibernate connect the application to PostgreSQL.",
    "features": [
      "Doctor availability and appointment scheduling",
      "Virtual consultation workflows",
      "Role-based access to patient records"
    ],
    "stack": [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "REST APIs",
      "Hibernate",
      "JPA",
      "JWT"
    ],
    "image": "/media/project_healthcare.webp",
    "imageAlt": "Supplied healthcare project artwork showing an appointment dashboard on a laptop",
    "year": "2025",
    "repo": null
  },
  {
    "slug": "exportready", "featured": true, "order": 3,
    "title": "ExportReady",
    "subtitle": "Export readiness and market intelligence",
    "category": "Data analytics",
    "summary": "A market research workspace for small businesses weighing overseas demand, compliance and shipping costs.",
    "problem": "Before entering a new market, a small exporter needs to compare shipping costs, assess potential margins and understand destination-specific paperwork.",
    "solution": "ExportReady brings market recommendations, compliance checklists and a cost–profit simulator into a single decision workflow.",
    "method": "Pandas pipelines organise tariff and shipping information. Regression models estimate costs, and destination-specific checklists guide documentation.",
    "features": [
      "Explore potential export markets",
      "Compare costs and estimated margins",
      "Review destination-specific compliance documents"
    ],
    "stack": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Regression modeling",
      "Data analytics"
    ],
    "image": "/media/project_exportready.webp",
    "imageAlt": "Supplied ExportReady project artwork with a world map and market analytics",
    "year": "",
    "repo": null
  }
];

export const skills: SkillGroup[] = [
  {
    "category": "Programming",
    "items": [
      "Python",
      "Java",
      "C++",
      "C",
      "SQL",
      "JavaScript"
    ]
  },
  {
    "category": "Frontend",
    "items": [
      "HTML",
      "CSS",
      "React.js",
      "Next.js"
    ]
  },
  {
    "category": "Backend",
    "items": [
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "JPA",
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "JWT"
    ]
  },
  {
    "category": "Databases",
    "items": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Firebase"
    ]
  },
  {
    "category": "Cloud",
    "items": [
      "Cloud Deployment"
    ]
  },
  {
    "category": "Version control",
    "items": [
      "Git",
      "GitHub"
    ]
  },
  {
    "category": "AI and machine learning",
    "items": [
      "Scikit-Learn",
      "NLP",
      "IBM Granite 3.2",
      "Hugging Face",
      "OpenAI API",
      "LangChain",
      "Regression Modeling",
      "CUDA",
      "Vector DB",
      "Embeddings"
    ]
  },
  {
    "category": "Data analytics",
    "items": [
      "Pandas",
      "NumPy",
      "Data Analytics",
      "Power BI",
      "Tableau"
    ]
  },
  {
    "category": "Tools and platforms",
    "items": [
      "VS Code",
      "Jupyter Notebook",
      "Figma",
      "PyPDF"
    ]
  },
  {
    "category": "Computer science",
    "items": [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks"
    ]
  }
];

export const experience: Experience[] = [
  {
    "company": "Better Tomorrow",
    "role": "MERN Stack Developer Intern",
    "period": "1–19 December 2025",
    "summary": "Built and deployed a full-stack capstone application, working across the React interface, Express API and MongoDB data layer.",
    "stack": [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js"
    ]
  }
];

export const education: Education[] = [
  {
    "school": "Sri Eshwar College of Engineering",
    "degree": "B.Tech Artificial Intelligence & Data Science",
    "period": "2024 – 2028",
    "detail": "7.11 / 10"
  },
  {
    "school": "P.A. Vidya Bhavan Higher Secondary School",
    "degree": "Higher Secondary Certificate (HSC)",
    "period": "Completed 2024",
    "detail": "79.16% (State Board Examination)"
  },
  {
    "school": "P.A. Vidya Bhavan Higher Secondary School",
    "degree": "Secondary School Leaving Certificate (SSLC)",
    "period": "Completed 2022",
    "detail": "92.4% (State Board Examination)"
  }
];

export const achievements: Achievement[] = [
  {
    "id": "axios-25", "featured": true, "order": 1, "category": "Hackathon", "title": "AXIOS ’25",
    "date": "October 2025",
    "summary": "Participated in the intercollegiate technical festival at PSG College of Technology.",
    "image": "/media/hack1.webp",
    "certificate": "/media/hackathon_axios.webp"
  },
  {
    "id": "genai-hackathon", "featured": true, "order": 2, "category": "Hackathon", "title": "GenAI Hackathon",
    "date": "December 2025",
    "summary": "Built and presented an AI solution at the FutureSkills Prime GenAI Hackathon.",
    "image": "/media/hack2.webp",
    "certificate": "/media/hackathon_genai.webp"
  }
];

export const certificates: Certificate[] = [
  {
    "id": "dsa", "featured": true, "order": 1, "category": "Programming", "title": "Mastering Data Structures & Algorithms using C and C++",
    "issuer": "Udemy (Instructor: Abdul Bari)",
    "date": "May 19, 2025",
    "image": "/media/dsa_bari.webp",
    "verify": "https://ude.my/UC-ea1f07f2-0010-4ea4-a4af-504c82e7ee06"
  },
  {
    "id": "mern", "featured": true, "order": 2, "category": "Full-stack development", "title": "MERN Stack Internship with Capstone Project",
    "issuer": "Better Tomorrow",
    "date": "December 2025",
    "image": "/media/mern_better_tomorrow.webp",
    "verify": null
  },
  {
    "id": "powerbi", "featured": true, "order": 3, "category": "Data analytics", "title": "Data Visualization With Power BI",
    "issuer": "Great Learning Academy",
    "date": "November 2024",
    "image": "/media/powerbi_greatlearning.webp",
    "verify": "https://www.mygreatlearning.com/certificate/HXEKPTPN"
  },
  {
    "id": "python-ml", "featured": true, "order": 4, "category": "AI and data science", "title": "Python-Introduction to Data Science and Machine learning A-Z",
    "issuer": "Udemy (Instructor: Yassin Marco MBA)",
    "date": "May 5, 2025",
    "image": "/media/python_udemy.webp",
    "verify": "https://ude.my/UC-275c7ee5-fef5-4502-9928-10e5c5fd208e"
  },
  {
    "id": "intro-c", "featured": false, "order": 5, "category": "Programming", "title": "Introduction to C",
    "issuer": "Sololearn",
    "date": "January 13, 2025",
    "image": "/media/c_sololearn.webp",
    "verify": null
  },
  {
    "id": "c-training", "featured": false, "order": 6, "category": "Programming", "title": "Certificate for the Completion of C Training",
    "issuer": "Spoken Tutorial Project, IIT Bombay",
    "date": "December 20, 2024",
    "image": "/media/cert1.webp",
    "verify": null
  },
  {
    "id": "cpp-training", "featured": false, "order": 7, "category": "Programming", "title": "Certificate for the Completion of Cpp Training",
    "issuer": "Spoken Tutorial Project, IIT Bombay",
    "date": "December 20, 2024",
    "image": "/media/cert2.webp",
    "verify": null
  },
  {
    "id": "sql", "featured": false, "order": 8, "category": "Databases", "title": "SQL (Intermediate)",
    "issuer": "HackerRank",
    "date": "November 5, 2025",
    "image": "/media/cert3.webp",
    "verify": "https://www.hackerrank.com/certificates/5785A8602BF7"
  }
];

export const featuredLimits = { projects: 3, certificates: 4, achievements: 2 };
export function ordered<T extends {order?: number}>(items: T[]): T[] { return [...items].sort((a,b)=>(a.order??999)-(b.order??999)); }
export function featured<T extends {featured?: boolean; order?: number}>(items:T[],limit:number):T[]{return ordered(items.filter(item=>item.featured)).slice(0,limit);}
