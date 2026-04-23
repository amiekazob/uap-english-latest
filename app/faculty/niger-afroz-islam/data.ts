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
};


export const facultyData: FacultyMember = {
  id: "niger-afroz-islam",
  name: "Ms. Niger Afroz Islam",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/niger-afroz-islam.jpg",
  bio: "Faculty member in the Department of English at the University of Asia Pacific (UAP).",
  email: "",
  phone: "",
  room: "",
  education: [
    {
      degree: "Degree information to be updated",
      institution: "Institution to be updated",
      year: ""
    }
  ],
  researchInterests: [
    "Research interests to be updated"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/scholar?q=Niger%20Afroz%20Islam%20University%20of%20Asia%20Pacific"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/search?q=Niger%20Afroz%20Islam"
    },
    {
      platform: "ORCID",
      url: "https://orcid.org/orcid-search/search?searchQuery=Niger%20Afroz%20Islam"
    }
  ]
};

export default facultyData;
