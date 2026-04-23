export interface AcademicProfile {
  platform: 'Google Scholar' | 'ResearchGate' | 'ORCID' | 'Academia.edu' | 'LinkedIn' | 'IEEE Xplore';
  url: string;
  profileId?: string;
}

export type FacultyMember = {
  id: string;
  name: string;
  title: string;
  role:
    | "HOD"
    | "Professor"
    | "Associate Professor"
    | "Assistant Professor"
    | "Lecturer"
    | "On Leave";
  points?: number;
  image: string;
  bio: string;
  email: string;
  phone: string;
  room?: string | number;
  education: {
    degree: string;
    institution: string;
    year?: string;
  }[];
  researchInterests: string[];

  academicExperience?: {
    position: string;
    institute: string;
    period: string;
    description?: string;
  }[];

  professionalMemberships?: string[];

  recentPublications?: {
    type: "Journal" | "Conference" | "Book";
    title: string;
    authors: string;
    venue: string;
    year: number;
    impactFactor?: number;
    doi?: string;
    url?: string;
  }[];

  administrativeRoles?: {
    title: string;
    organization: string;
    period: string;
    description?: string;
  }[];

  academicProfiles?: AcademicProfile[];

  presentations?: {
    title: string;
    event: string;
    year?: string;
    link?: string;
  }[];

  coursesTaught?: string[];
};


export const facultyData: FacultyMember = {
  id: "marzia-hossain-chaity",
  name: "Marzia Hossain Chaity",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/marzia-hossain-chaity.jpg",
  bio: "Marzia Hossain Chaity has completed her M.A. in Applied Linguistics and ELT and B.A. in English from the Department of English, University of Dhaka. Before joining the University of Asia Pacific, she worked as a Lecturer at Shanto-Mariam University of Creative Technology, where she was involved in teaching and outcome-based education, as well as various cultural activities. Her research interests include English in diverse contexts, translingualism, critical pedagogy, discourse analysis, and language and media.",
  email: "marzia@uap-bd.edu",
  phone: "",
  room: "",
  education: [
    {
      degree: "M.A. in Applied Linguistics and ELT",
      institution: "Department of English, University of Dhaka"
    },
    {
      degree: "B.A. (Honours) in English",
      institution: "Department of English, University of Dhaka"
    }
  ],
  researchInterests: [
    "TESOL",
    "English in diverse contexts",
    "Translingualism",
    "Critical pedagogy",
    "Discourse analysis",
    "Language and media"
  ],
  academicExperience: [],
  professionalMemberships: [
    "BELTA lifetime member"
  ],
  recentPublications: [],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Marzia-Chaity"
    }
  ],
  presentations: [
    {
      title:
        "Media Manipulation in Language Education: A Comparative Study on South Asian Context",
      event:
        "22nd AsiaTEFL International Conference, “Equity, Diversity and Inclusivity in ELT”, Chiang Rai Rajabhat University, Chiang Rai, Thailand",
      year: "2024"
    }
  ],
  coursesTaught: [
    "ENG 102: Learning the Four Language Skills",
    "ENG 209: History of the English Language",
    "ENG 402: Continental Literature in Translation"
  ]
};

export default facultyData;
