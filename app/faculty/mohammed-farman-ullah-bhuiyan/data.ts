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
  id: "mohammed-farman-ullah-bhuiyan",
  name: "Mohammed Farman Ullah Bhuiyan",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/mohammed-farman-ullah-bhuiyan.jpg",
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
      url: "https://scholar.google.com/scholar?q=Mohammed%20Farman%20Ullah%20Bhuiyan%20University%20of%20Asia%20Pacific"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/search?q=Mohammed%20Farman%20Ullah%20Bhuiyan"
    },
    {
      platform: "ORCID",
      url: "https://orcid.org/orcid-search/search?searchQuery=Mohammed%20Farman%20Ullah%20Bhuiyan"
    }
  ]
};

export default facultyData;

