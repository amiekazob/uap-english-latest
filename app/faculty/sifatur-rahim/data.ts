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
  id: "sifatur-rahim",
  name: "Mr. Sifatur Rahim",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/sifatur-rahim.jpg",
  bio: "Sifatur Rahim is a Lecturer of English at the University of Asia Pacific, where he has been teaching since 2022. Prior to joining UAP, he taught at the International University of Business Agriculture and Technology (IUBAT) in 2021. He completed both his BA and MA in English Literature from the Department of English, University of Dhaka. His academic interests include world literature, psychoanalysis, folklore, and mythology.",
  email: "s.rahim@uap-bd.edu",
  phone: "01715767258",
  room: "",
  education: [
    {
      degree: "M.A. in English Literature",
      institution: "Department of English, University of Dhaka",
      year: ""
    },
    {
      degree: "B.A. in English",
      institution: "Department of English, University of Dhaka",
      year: ""
    }
  ],
  researchInterests: [
    "psychoanalysis",
    "world literature",
    "folklore",
    "mythology",
    "philosophy"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [
    {
      type: "Journal",
      title: "Magical Realism and Paranoia in Syed Manzoorul Islam’s “The Ground Beneath Paritosh’s Feet” and “The Merman’s Prayer”",
      authors: "Hasan, S., & Rahim, S.",
      venue: "Spectrum, 16(100), 82–92",
      year: 2022,
      doi: "10.3329/spectrum.v16i100.61067",
      url: "https://doi.org/10.3329/spectrum.v16i100.61067"
    },
    {
      type: "Journal",
      title: "Absurd (anti)Heroes’ Journey toward Happiness: A Psychoanalytic Comparison between Arthur Fleck and Meursault",
      authors: "Rahim, S.",
      venue: "Spectrum, 17(1), 101–113",
      year: 2023,
      doi: "10.3329/spectrum.v17i1.69005",
      url: "https://doi.org/10.3329/spectrum.v17i1.69005"
    },
    {
      type: "Journal",
      title: "Hallucinations in ChatGPT: An Unreliable Tool for Learning",
      authors: "Ahmad, Z., Kaiser, W., & Rahim, S.",
      venue: "Rupkatha Journal, 15(4)",
      year: 2023,
      doi: "10.21659/rupkatha.v15n4.17",
      url: "https://doi.org/10.21659/rupkatha.v15n4.17"
    },
    {
      type: "Journal",
      title: "Anxiety level of students pursuing tertiary level studies in a compulsory second language",
      authors: "Ahmad, Z., Ehsan, T., Kaiser, W., & Rahim, S.",
      venue: "International Journal of Research and Innovation in Social Science, 8(5), 9–22",
      year: 2024,
      doi: "10.47772/ijriss.2024.805002",
      url: "https://doi.org/10.47772/ijriss.2024.805002"
    },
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
  presentations: [],
  coursesTaught: [
    "ENG 108: Introduction to Drama",
    "ENG 202: Old and Middle English Poetry in Translation",
    "ENG 303: Literary Theory and Criticism",
    "ENG 308: 19th Century Novels and Prose Writings",
    "ENG 205: 16th to 17th Century Poetry",
    "HSS 101: English I",
    "HSS 102: English II",
    "HSS 301: Advanced English"
  ],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0009-0003-6651-782X",
      profileId: "0009-0003-6651-782X"
    }
  ]
};

export default facultyData;
