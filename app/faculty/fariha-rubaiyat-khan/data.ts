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
  id: "fariha-rubaiyat-khan",
  name: "Ms. Fariha Rubaiyat Khan",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/fariha-rubaiyat-khan.jpg",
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
      url: "https://scholar.google.com/scholar?q=Ms.%20Fariha%20Rubaiyat%20Khan%20University%20of%20Asia%20Pacific"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/search?q=Ms.%20Fariha%20Rubaiyat%20Khan"
    },
    {
      platform: "ORCID",
      url: "https://orcid.org/orcid-search/search?searchQuery=Ms.%20Fariha%20Rubaiyat%20Khan"
    }
  ]
};

export default facultyData;

