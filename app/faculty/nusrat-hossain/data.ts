export interface AcademicProfile {
  platform: "Google Scholar" | "ResearchGate" | "ORCID" | "Academia.edu" | "LinkedIn" | "IEEE Xplore";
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
  }[];

  coursesTaught?: string[];
};


export const facultyData: FacultyMember = {
  id: "nusrat-hossain",
  name: "Nusrat Hossain",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/nusrat-hossain.jpg",
  bio: "Ms. Nusrat Hossain has completed her M.A. in Applied Linguistics and ELT and B.A. in English from the Department of English, University of Dhaka. Before joining the University of Asia Pacific as a Lecturer, she worked at the University of Information Technology and Sciences (UITS) and the Canadian University of Bangladesh. Her research interests include decolonisation, feminism and English literature, postcolonial literature, translanguaging, and second language acquisition.",
  email: "nusrat@uap-bd.edu",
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
    "Decolonisation",
    "Feminism and English literature",
    "Postcolonial literature",
    "Translanguaging",
    "Second language acquisition"
  ],
  academicExperience: [
    {
      position: "Lecturer",
      institute: "University of Asia Pacific",
      period: ""
    },
    {
      position: "Lecturer",
      institute: "University of Information Technology and Sciences (UITS)",
      period: ""
    },
    {
      position: "Lecturer",
      institute: "Canadian University of Bangladesh",
      period: ""
    }
  ],
  professionalMemberships: [
    "Life Member, Bangladesh English Language Teachers’ Association (BELTA)"
  ],
  recentPublications: [],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0009-0005-8262-3336",
      profileId: "0009-0005-8262-3336"
    }
  ],
  presentations: [
    {
      title:
        "Relying on YouTube Videos for Understanding English Literature: A Study on Students’ Perspectives in Bangladeshi Context",
      event:
        "International conference “Teaching English Literature and Interdisciplinarity”, East West University in collaboration with ATLEB",
      year: "2023"
    },
    {
      title:
        "Fictional Feminist Utopia: Subversion at work in Gerwig’s Barbie and Rokeya’s “Sultana’s Dream”",
      event: "3rd International Conference ICEHG 2024",
      year: "2024"
    },
    {
      title:
        "Accent, Status, and Decolonization: Perspectives of Bangladeshi Tertiary Students",
      event:
        "First International Research Conference on Decolonizing English, Department of English Language Teaching, University of Jaffna, Sri Lanka",
      year: "2025"
    }
  ],
  coursesTaught: [
    "ENG 102: Learning the Four Language Skills",
    "ENG 101: Basics of English Language",
    "ENG 205: Greek and Roman Classics in Translation",
    "HSS 103: English Composition and Communication"
  ]
};

export default facultyData;
