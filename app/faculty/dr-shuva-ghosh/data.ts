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
  "id": "dr-shuva-ghosh",
  "name": "Dr Shuva Ghosh",
  "title": "Associate Professor(Part Time Faculty)",
  "role": "Associate Professor",
  "note": "Part Time Faculty",
  "points": 85,
  "image": "/images/faculties/dr-shuva-ghosh.jpg",
  "bio": "Faculty member in the Department of Electrical and Electronic Engineering at the University of Asia Pacific.",
  "email": "dr.shuva.ghosh@uap-bd.edu",
  "phone": "",
  "room": "",
  "education": [
    {
      "degree": "Degree information to be updated",
      "institution": "Institution to be updated",
      "year": ""
    }
  ],
  "researchInterests": [
    "Research interests to be updated"
  ],
  "academicExperience": [],
  "professionalMemberships": [],
  "recentPublications": [],
  "administrativeRoles": [],
  "academicProfiles": [
    {
      "platform": "Google Scholar",
      "url": "https://scholar.google.com/scholar?q=Dr%20Shuva%20Ghosh%20University%20of%20Asia%20Pacific"
    },
    {
      "platform": "ResearchGate",
      "url": "https://www.researchgate.net/search?q=Dr%20Shuva%20Ghosh"
    },
    {
      "platform": "ORCID",
      "url": "https://orcid.org/orcid-search/search?searchQuery=Dr%20Shuva%20Ghosh"
    }
  ]
};

export default facultyData;
