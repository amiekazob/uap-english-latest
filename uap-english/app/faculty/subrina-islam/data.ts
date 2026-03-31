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
    type: "Journal" | "Conference";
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
  id: "subrina-islam",
  name: "Ms. Subrina Islam",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/subrina-islam.jpg",
  bio: "Subrina Islam is an Assistant Professor in the Department of English at the University of Asia Pacific (UAP), Dhaka. She completed her M.A. in English Literature from the University of Dhaka. Her research interests include South Asian Literature, Postcolonial literature, Psychoanalysis, Gender studies, and Translation studies. She has published literary research articles in national and international journals and has presented papers at a number of international conferences hosted by universities in Bangladesh and abroad. Alongside academic writing, she has a keen interest in creative writing, translation, poetry, and music.",
  email: "subrina@uap-bd.edu",
  phone: "",
  room: "",
  education: [
    {
      degree: "M.A. in English Literature (CGPA 3.65/4.00)",
      institution: "Department of English, University of Dhaka, Dhaka, Bangladesh",
      year: "2016"
    },
    {
      degree: "B.A. (Honours) in English (CGPA 3.39/4.00)",
      institution: "Department of English, University of Dhaka, Dhaka, Bangladesh",
      year: "2015"
    },
    {
      degree: "Higher Secondary School Certificate (HSC), GPA 5.00/5.00",
      institution: "Holy Cross College, Dhaka Board, Dhaka, Bangladesh",
      year: "2011"
    },
    {
      degree: "Secondary School Certificate (SSC), GPA 5.00/5.00",
      institution: "National Bangla High School, Dhaka Board, Dhaka, Bangladesh",
      year: "2009"
    }
  ],
  researchInterests: [
    "Psychoanalysis",
    "Gender Studies",
    "Research Methodology",
    "Marxism",
    "Contemporary Literary Theories",
    "South Asian Literature"
  ],
  academicExperience: [],
  professionalMemberships: [
    "General life member, BELTA"
  ],
  recentPublications: [
    {
      type: "Journal",
      title: "Wrong Identities Trapped in a Wrong World: Critiquing the Process of Othering and disabling in Arundhati Roy’s The Ministry of Utmost Happiness",
      authors: "Akter, Sharifa, and Subrina Islam",
      venue: "International Journal of Research and Innovation in Social Science, VII, 185–194",
      year: 2023
    },
    {
      type: "Journal",
      title: "Decoding Human Behaviour in Relation to Capital: An Analysis of Maugham’s ‘The Ant and The Grasshopper’ in Light of Huxley’s ‘Selected Snobberies’",
      authors: "Chakraborty, Keya, and Subrina Islam",
      venue: "Shanlax International Journal of English, 9(3), 21–27",
      year: 2021,
      doi: "10.34293/english.v9i3.3844",
      url: "http://doi.org/10.34293/English.v9i3.3844"
    },
    {
      type: "Journal",
      title: "Reshaping and Relocating “Prufrock” through Translation: Challenges and Outcomes",
      authors: "Islam, Subrina, and Fiza Jefreen",
      venue: "International Journal of English Language, Literature and Translation Studies (IJELR), 7(1)",
      year: 2020,
      doi: "10.33329/ijelr.7.1.142"
    },
    {
      type: "Journal",
      title: "Diverse Gender Roles and Individual Strife in A.S. Byatt’s Possession",
      authors: "Islam, Subrina",
      venue: "Spectrum, 13, 77–84",
      year: 2017
    }
  ],
  administrativeRoles: [],
  presentations: [
    {
      title: "Integration of AI tools in EFL speaking classrooms in BD: A Teacher-Student perspective",
      event: "International Conference on Decolonizing English, Department of English Language Teaching, University of Jaffna, Sri Lanka, 11 August 2025",
      year: "2025"
    },
    {
      title: "Pedagogical Crisis in Assessing Students’ Assignments: Dilemmas of English Literature Teachers in Bangladesh in the Era of Generative AI",
      event: "International Conference on Language, Literature, Culture, and Crises, Department of English and Modern Languages, SLASS, IUB, 27 June 2025",
      year: "2025"
    },
    {
      title: "Displacement and Dehumanization: A study of short stories compiled in Manzoor’s Our Many Longings: Contemporary Short Fiction from Bangladesh",
      event: "International Conference on Refugee, Resistance, and Recognition: Global Literary Representations in [Post]post-colonial Perspectives, Department of English, Shahjalal University of Science & Technology, Sylhet, Bangladesh, 24 February 2023",
      year: "2023"
    },
    {
      title: "Relying on YouTube Videos for Understanding English Literature: A Study on Students’ Perspectives in Bangladeshi Context",
      event: "International Conference on Teaching English Literature and Interdisciplinarity, jointly organized by ATLEB and East West University, 28–29 July 2023",
      year: "2023"
    },
    {
      title: "Reshaping and Relocating “Prufrock” through Translation: Challenges and Outcomes",
      event: "International conference on Transgressing/Transcending Borders through Translation, Department of English, East West University, December 2018",
      year: "2018"
    },
    {
      title: "Diverse Gender Roles and Individual Strife in A.S. Byatt’s Possession",
      event: "International conference on Redrawing Gender Boundaries in Literary Terrains, BRAC University, 2017",
      year: "2017"
    },
    {
      title: "Wingerdium Leviousa: Levitation of the Perception and presentation of Witchcraft in Literature from Macbeth to Harry Potter",
      event: "International conference on Magic and Literature, University of Liberal Arts Bangladesh (ULAB), 2016",
      year: "2016"
    }
  ],
  coursesTaught: [
    "ENG 404: Introduction to 20th Century Critical Theories",
    "ENG 305: 19th Century English Novels",
    "ENG 303: Elizabethan to Neo Classical Comedy",
    "ENG 204: 16th and 17th Century Poetry and Prose",
    "ENG 108: Introduction to Drama",
    "HSS 101: English I: Oral and Written Communication Skills"
  ],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0002-8989-4017",
      profileId: "0000-0002-8989-4017"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Subrina-Islam-2?ev=hdr_xprf"
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/subrina-islam-189792164/"
    }
  ]
};

export default facultyData;
