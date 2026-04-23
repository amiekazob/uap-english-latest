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
  id: "fairooz-zakir-pritha",
  name: "Fairooz Zakir Pritha",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/fairooz-zakir-pritha.jpg",
  bio: "Fairooz Zakir Pritha is a Lecturer in English at the University of Asia Pacific. She completed her schooling at S.F.X Greenherald International School before earning her B.A. (Honours) and M.A. in English from the University of Dhaka, specialising in English Literature. In addition to her academic career, she is a published poet. Her debut poetry collection, Butterflies Feed on Blood (2024), explores themes of identity and personal struggles, blending intimate experiences with universal concerns. Her teaching interests include poetry, feminist literature and Shakespearean drama, where she encourages her students to reflect on how literature shapes our views and identities. Her current research focuses on gender, examining various feminist texts, and she is passionate about contributing to the literary traditions of Bangladesh and beyond.",
  email: "fairoozzakir@uap-bd.edu",
  phone: "",
  room: "",
  education: [
    {
      degree: "B.A. (Honours) in English",
      institution: "University of Dhaka"
    },
    {
      degree: "M.A. in English",
      institution: "University of Dhaka"
    }
  ],
  researchInterests: [
    "Creative Writing",
    "Modern Poetry",
    "Feminist Literature",
    "Shakespeare",
    "Victorian Poetry",
    "Gender and literature"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [
    {
      type: "Journal",
      title: "Gender Performance: Reframing Velutha’s Experiences",
      authors: "Fairooz Zakir Pritha",
      venue: "Literary Voice",
      year: 2024
    },
    {
      type: "Journal",
      title: "Butterflies Feed on Blood",
      authors: "Fairooz Zakir Pritha",
      venue: "Poetry collection",
      year: 2024
    }
  ],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "LinkedIn",
      url: "https://bd.linkedin.com/in/fairooz-zakir-pritha-1a1470387"
    }
  ],
  presentations: [],
  coursesTaught: [
    "ENG 202: Old & Middle English Poetry in Translation",
    "ENG 206: 18th Century Literature",
    "ENG 208: English Drama from Marlowe to Congreve",
    "ENG 210: 16th to 18th Century Prose",
    "ENG 301: Romantic Poetry",
    "ENG 306: Modern Poetry",
    "ENG 307: Romantic Poetry",
    "ENG 308: 19th Century Novels and Prose Writings",
    "ENG 309: Victorian Poetry",
    "ENG 410: Intensive Reading of Shakespeare’s Plays"
  ]
};

export default facultyData;
