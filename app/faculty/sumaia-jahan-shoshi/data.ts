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

  presentations?: {
    title: string;
    event: string;
    year?: string;
    link?: string;
  }[];

  coursesTaught?: string[];

  academicProfiles?: AcademicProfile[];
};


export const facultyData: FacultyMember = {
  id: "sumaia-jahan-shoshi",
  name: "Ms. Sumaia Jahan Shoshi",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/sumaia-jahan-shoshi.jpg",
  bio: "Sumaia Jahan Shoshi is a Lecturer in the Department of English at the University of Asia Pacific (UAP), Dhaka, where she joined in January 2024. She previously worked as an Adjunct Faculty at Dhaka University of Engineering and Technology (DUET) and East West University (EWU). Alongside her teaching, she has been actively involved in student development and cultural activities, serving as Adviser of the Drama Club under DSW and as a member of the Cultural Committee, helping to organize fresher’s receptions, farewell programs, and other departmental events. She has also contributed to the editorial board of the departmental magazine Reflections. Her research interests span Generative Artificial Intelligence in Language Education, Second Language Acquisition, and Popular Culture and Media Studies, with a focus on how cultural and technological shifts shape learning practices and inform innovative approaches to teaching English.",
  email: "sumaia@uap-bd.edu",
  phone: "",
  room: "",
  education: [
    {
      degree: "M.A. in Applied Linguistics and ELT",
      institution: "Jahangirnagar University"
    },
    {
      degree: "B.A. in English",
      institution: "Jahangirnagar University"
    }
  ],
  researchInterests: [
    "Implications of Generative Artificial Intelligence in Language Education",
    "Postcolonial studies",
    "Popular culture and Media studies",
    "Second language education"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [
    {
      type: "Journal",
      title: "Role of AI on Creativity of Aspiring Writers in Bangladesh",
      authors: "Ahmad, Z., Prattay, S. R., Kaiser, W., Rahim, S., & Shoshi, S. J.",
      venue: "Rupkatha Journal, 16(3)",
      year: 2024,
      doi: "10.21659/rupkatha.v16n3.03",
      url: "https://doi.org/10.21659/rupkatha.v16n3.03"
    }
  ],
  administrativeRoles: [],
  presentations: [
    {
      title: "The Dilemma of Gender Identity in the Recent Disney Movies Through the Lens of Diaspora",
      event: "International Conference on The Trans-Phenomenon in Language, Literature, and Culture, University of Liberal Arts Bangladesh, November 15–16, 2024",
      year: "2024"
    }
  ],
  coursesTaught: [
    "ENG 109: English for Business Communication",
    "ENG 209: History of English Language",
    "ENG 210: Victorian Poetry and Drama",
    "ENG 304: Fundamentals of Western and Eastern Thoughts",
    "ENG 310: 20th Century Drama",
    "ENG (CSE) 101: English"
  ],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0009-0005-2175-8042",
      profileId: "0009-0005-2175-8042"
    }
  ]
};

export default facultyData;
