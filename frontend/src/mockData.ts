import { Job } from "./services/geminiService";

export const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "Angkor Tech Solutions",
    companyOverview: "Angkor Tech Solutions is a premier software development agency based in Siem Reap, specializing in building scalable web and mobile applications for the tourism and hospitality sectors across Southeast Asia.",
    description: "Join our team in Siem Reap to build world-class tourism platforms. You will be responsible for architecting and developing the frontend of our flagship booking engine, working closely with designers and backend engineers to deliver a seamless user experience.",
    requirements: [
      "5+ years of professional experience with React and modern JavaScript (ES6+).",
      "Deep understanding of state management (Redux, Zustand, or Context API).",
      "Experience with responsive design and CSS frameworks like Tailwind CSS.",
      "Strong problem-solving skills and ability to mentor junior developers."
    ],
    salary: "$1,500 - $2,500",
    location: { lat: 13.3633, lng: 103.8564, address: "Siem Reap, Cambodia" },
    category: "Engineering",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    type: "Full Time",
    deadline: "2026-05-15"
  },
  {
    id: "2",
    title: "Hospitality Manager",
    company: "Grand Heritage Hotel",
    companyOverview: "Grand Heritage Hotel is a 5-star luxury resort located just minutes away from the magnificent Angkor Wat. We pride ourselves on delivering exceptional service and unforgettable experiences to our guests.",
    description: "Lead our guest services team in the heart of Siem Reap. You will oversee daily operations, manage staff schedules, ensure the highest standards of customer satisfaction, and handle VIP guest relations.",
    requirements: [
      "Bachelor's degree in Hospitality Management or related field.",
      "Minimum 3 years of experience in a managerial role within a luxury hotel.",
      "Excellent communication and interpersonal skills.",
      "Fluency in English and Khmer; additional languages are a plus."
    ],
    salary: "$1,200 - $1,800",
    location: { lat: 13.3671, lng: 103.8448, address: "Siem Reap, Cambodia" },
    category: "Hospitality",
    skills: ["Management", "Customer Service", "English"],
    type: "Full Time",
    deadline: "2026-04-30"
  },
  {
    id: "3",
    title: "Software Architect",
    company: "Phnom Penh Digital",
    companyOverview: "Phnom Penh Digital is a fast-growing fintech startup revolutionizing digital payments and financial inclusion in Cambodia. We are backed by top regional investors and are scaling rapidly.",
    description: "Design scalable systems for the leading fintech in Cambodia. You will define the technical vision, establish best practices, and lead the development of our core transaction processing engine.",
    requirements: [
      "8+ years of software engineering experience, with at least 2 years in an architectural role.",
      "Expertise in designing distributed systems and microservices architecture.",
      "Strong proficiency in Node.js, AWS, and database design (SQL and NoSQL).",
      "Experience in the financial technology sector is highly preferred."
    ],
    salary: "$3,000 - $4,500",
    location: { lat: 11.5564, lng: 104.9282, address: "Phnom Penh, Cambodia" },
    category: "Engineering",
    skills: ["Node.js", "AWS", "System Design"],
    type: "Contract",
    deadline: "2026-06-01"
  },
  {
    id: "4",
    title: "Tour Operations Coordinator",
    company: "Siem Reap Adventures",
    companyOverview: "Siem Reap Adventures is an award-winning eco-tourism company dedicated to providing authentic and sustainable travel experiences around the Angkor archaeological park and beyond.",
    description: "Coordinate unique travel experiences around the Angkor temples. You will manage bookings, liaise with local guides and transport providers, and ensure all tours run smoothly and safely.",
    requirements: [
      "Previous experience in tour operations or travel agency work.",
      "Strong organizational and multitasking abilities.",
      "Excellent problem-solving skills under pressure.",
      "Passion for sustainable tourism and local culture."
    ],
    salary: "$800 - $1,200",
    location: { lat: 13.3500, lng: 103.8600, address: "Siem Reap, Cambodia" },
    category: "Tourism",
    skills: ["Logistics", "Communication", "Khmer"],
    type: "Part Time",
    deadline: "2026-04-20"
  },
  {
    id: "5",
    title: "Digital Marketing Specialist",
    company: "Mekong Media",
    companyOverview: "Mekong Media is a dynamic digital marketing agency helping local and international brands establish a strong online presence in the Cambodian market through creative campaigns and data-driven strategies.",
    description: "Drive growth for international brands in the Cambodian market. You will develop and execute comprehensive digital marketing campaigns, manage social media channels, and analyze performance metrics.",
    requirements: [
      "Proven experience in digital marketing, SEO, and social media management.",
      "Proficiency with analytics tools (Google Analytics, Facebook Ads Manager).",
      "Creative mindset with the ability to generate engaging content.",
      "Strong analytical skills to track and report on campaign ROI."
    ],
    salary: "$1,000 - $1,500",
    location: { lat: 11.5621, lng: 104.9151, address: "Phnom Penh, Cambodia" },
    category: "Marketing",
    skills: ["Social Media", "SEO", "Content Creation"],
    type: "Full Time",
    deadline: "2026-05-20"
  },
  {
    id: "6",
    title: "Sustainable Farming Expert",
    company: "Eco-Agri Battambang",
    description: "Consult on sustainable practices for farms near Siem Reap.",
    salary: "$1,200 - $2,000",
    location: { lat: 13.0957, lng: 103.2022, address: "Battambang, Cambodia" },
    category: "Agriculture",
    skills: ["Sustainability", "Agronomy", "Research"],
    type: "Contract",
    deadline: "2026-06-15"
  },
  {
    id: "7",
    title: "Full Stack Dev",
    company: "Cambodia Growth 1",
    description: "Exciting opportunity for a Full Stack Dev in Siem Reap. Join our growing team!",
    salary: "$1,000 - $2,000",
    location: { lat: 13.365, lng: 103.855, address: "Siem Reap, Cambodia" },
    category: "Engineering",
    skills: ["Khmer", "English", "Communication"],
    type: "Full Time",
    deadline: "2026-05-10"
  },
  {
    id: "8",
    title: "Mobile App Dev",
    company: "Lotus Group 2",
    description: "Exciting opportunity for a Mobile App Dev in Phnom Penh. Join our growing team!",
    salary: "$1,500 - $3,000",
    location: { lat: 11.55, lng: 104.92, address: "Phnom Penh, Cambodia" },
    category: "Engineering",
    skills: ["Khmer", "English", "Teamwork"],
    type: "Full Time",
    deadline: "2026-05-25"
  },
  {
    id: "9",
    title: "Chef de Partie",
    company: "Mekong Star 3",
    description: "Exciting opportunity for a Chef de Partie in Siem Reap. Join our growing team!",
    salary: "$800 - $1,500",
    location: { lat: 13.37, lng: 103.87, address: "Siem Reap, Cambodia" },
    category: "Hospitality",
    skills: ["Khmer", "English"],
    type: "Full Time",
    deadline: "2026-04-15"
  },
  {
    id: "10",
    title: "Travel Consultant",
    company: "Angkor Horizon 4",
    description: "Exciting opportunity for a Travel Consultant in Siem Reap. Join our growing team!",
    salary: "$600 - $1,200",
    location: { lat: 13.35, lng: 103.84, address: "Siem Reap, Cambodia" },
    category: "Tourism",
    skills: ["Khmer", "English", "Communication"],
    type: "Part Time",
    deadline: "2026-05-05"
  },
  {
    id: "11",
    title: "English Teacher",
    company: "Khmer Innovation 5",
    description: "Exciting opportunity for a English Teacher in Phnom Penh. Join our growing team!",
    salary: "$1,200 - $2,500",
    location: { lat: 11.56, lng: 104.91, address: "Phnom Penh, Cambodia" },
    category: "Education",
    skills: ["Khmer", "English"],
    type: "Full Time",
    deadline: "2026-05-12"
  },
  {
    id: "12",
    title: "Staff Nurse",
    company: "Phnom Penh Hub 6",
    description: "Exciting opportunity for a Staff Nurse in Phnom Penh. Join our growing team!",
    salary: "$700 - $1,400",
    location: { lat: 11.54, lng: 104.93, address: "Phnom Penh, Cambodia" },
    category: "Healthcare",
    skills: ["Khmer", "English", "Teamwork"],
    type: "Full Time",
    deadline: "2026-05-18"
  },
  {
    id: "13",
    title: "Account Executive",
    company: "Cambodia Growth 7",
    description: "Exciting opportunity for a Account Executive in Siem Reap. Join our growing team!",
    salary: "$900 - $1,800",
    location: { lat: 13.36, lng: 103.86, address: "Siem Reap, Cambodia" },
    category: "Sales",
    skills: ["Khmer", "English"],
    type: "Full Time",
    deadline: "2026-05-22"
  },
  {
    id: "14",
    title: "QA Engineer",
    company: "Lotus Group 8",
    description: "Exciting opportunity for a QA Engineer in Phnom Penh. Join our growing team!",
    salary: "$1,100 - $2,200",
    location: { lat: 11.57, lng: 104.90, address: "Phnom Penh, Cambodia" },
    category: "Engineering",
    skills: ["Khmer", "English", "Communication"],
    type: "Full Time",
    deadline: "2026-05-28"
  },
  {
    id: "15",
    title: "Front Desk Agent",
    company: "Mekong Star 9",
    description: "Exciting opportunity for a Front Desk Agent in Siem Reap. Join our growing team!",
    salary: "$500 - $1,000",
    location: { lat: 13.38, lng: 103.85, address: "Siem Reap, Cambodia" },
    category: "Hospitality",
    skills: ["Khmer", "English"],
    type: "Part Time",
    deadline: "2026-05-18"
  },
  {
    id: "16",
    title: "Local Guide",
    company: "Angkor Horizon 10",
    description: "Exciting opportunity for a Local Guide in Siem Reap. Join our growing team!",
    salary: "$400 - $800",
    location: { lat: 13.34, lng: 103.88, address: "Siem Reap, Cambodia" },
    category: "Tourism",
    skills: ["Khmer", "English", "Communication"],
    type: "Part Time",
    deadline: "2026-04-25"
  },
  {
    id: "17",
    title: "Math Instructor",
    company: "Khmer Innovation 11",
    description: "Exciting opportunity for a Math Instructor in Phnom Penh. Join our growing team!",
    salary: "$1,000 - $2,000",
    location: { lat: 11.53, lng: 104.94, address: "Phnom Penh, Cambodia" },
    category: "Education",
    skills: ["Khmer", "English"],
    type: "Full Time",
    deadline: "2026-05-30"
  },
  {
    id: "18",
    title: "General Practitioner",
    company: "Phnom Penh Hub 12",
    description: "Exciting opportunity for a General Practitioner in Phnom Penh. Join our growing team!",
    salary: "$2,000 - $4,000",
    location: { lat: 11.58, lng: 104.91, address: "Phnom Penh, Cambodia" },
    category: "Healthcare",
    skills: ["Khmer", "English", "Teamwork"],
    type: "Full Time",
    deadline: "2026-06-10"
  },
  {
    id: "19",
    title: "Sales Representative",
    company: "Cambodia Growth 13",
    description: "Exciting opportunity for a Sales Representative in Siem Reap. Join our growing team!",
    salary: "$600 - $1,200",
    location: { lat: 13.36, lng: 103.86, address: "Siem Reap, Cambodia" },
    category: "Sales",
    skills: ["Khmer", "English"],
    type: "Full Time",
    deadline: "2026-05-15"
  },
  {
    id: "20",
    title: "DevOps Specialist",
    company: "Lotus Group 14",
    description: "Exciting opportunity for a DevOps Specialist in Phnom Penh. Join our growing team!",
    salary: "$1,800 - $3,500",
    location: { lat: 11.55, lng: 104.92, address: "Phnom Penh, Cambodia" },
    category: "Engineering",
    skills: ["Khmer", "English", "Communication"],
    type: "Full Time",
    deadline: "2026-06-20"
  },
  // ... (I'll add more in a similar fashion to reach 100)
  ...Array.from({ length: 80 }).map((_, i) => {
    const id = (i + 21).toString();
    const isSiemReap = Math.random() > 0.3;
    const lat = isSiemReap ? 13.36 + (Math.random() - 0.5) * 0.1 : 11.55 + (Math.random() - 0.5) * 0.1;
    const lng = isSiemReap ? 103.86 + (Math.random() - 0.5) * 0.1 : 104.92 + (Math.random() - 0.5) * 0.1;
    const city = isSiemReap ? "Siem Reap" : "Phnom Penh";
    const categories = ["Engineering", "Hospitality", "Tourism", "Education", "Healthcare", "Sales"];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const titles: Record<string, string[]> = {
      "Engineering": ["Full Stack Dev", "Mobile App Dev", "QA Engineer", "DevOps Specialist"],
      "Hospitality": ["Chef de Partie", "Front Desk Agent", "Housekeeping Supervisor", "Restaurant Manager"],
      "Tourism": ["Travel Consultant", "Local Guide", "Cultural Expert", "Ticketing Officer"],
      "Education": ["English Teacher", "Math Instructor", "School Administrator", "Curriculum Developer"],
      "Healthcare": ["Staff Nurse", "General Practitioner", "Pharmacist", "Lab Technician"],
      "Sales": ["Account Executive", "Sales Representative", "Business Development", "Real Estate Agent"]
    };
    const title = titles[category][Math.floor(Math.random() * titles[category].length)];
    const companies = ["Cambodia Growth", "Lotus Group", "Mekong Star", "Angkor Horizon", "Khmer Innovation", "Phnom Penh Hub"];
    const company = companies[Math.floor(Math.random() * companies.length)] + " " + (i + 21);
    const types: ('Full Time' | 'Part Time' | 'Contract')[] = ['Full Time', 'Part Time', 'Contract'];
    const type = types[Math.floor(Math.random() * types.length)];
    const skills = ["Khmer", "English", "Communication", "Teamwork"].slice(0, 2 + Math.floor(Math.random() * 3));
    
    return {
      id,
      title,
      company,
      companyOverview: `${company} is a leading organization in the ${category} sector, dedicated to excellence and innovation in ${city}. We offer a dynamic work environment and opportunities for professional growth.`,
      description: `Exciting opportunity for a ${title} in ${city}. Join our growing team! You will be responsible for key deliverables in your domain, collaborating with cross-functional teams to achieve our strategic goals.`,
      requirements: [
        `Proven experience in ${category} or a related field.`,
        `Strong proficiency in ${skills[0]} and ${skills[1] || 'relevant tools'}.`,
        `Excellent communication and teamwork abilities.`,
        `Ability to thrive in a fast-paced environment in ${city}.`
      ],
      salary: `$${500 + Math.floor(Math.random() * 2500)} - $${1000 + Math.floor(Math.random() * 3500)}`,
      location: { lat, lng, address: `${city}, Cambodia` },
      category,
      skills,
      type,
      deadline: `2026-0${4 + Math.floor(Math.random() * 5)}-${10 + Math.floor(Math.random() * 18)}`
    };
  })
];
