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
  id: "mumyaja-mohammad",
  name: "Mumyaja Mohammad",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/mumyaja-mohammad.jpg",
  bio: "Mumyaja Mohammad serves as a Lecturer in the Department of English at the University of Asia Pacific. She completed her B.A. (Honours) in English and M.A. in English Literature from the University of Dhaka, securing top merit positions in both programmes. Before joining UAP, she taught at Northern University Bangladesh, where she was actively involved in teaching, cultural activities and outcome-based education initiatives. She is an active member of the Departmental Cultural Club and the Central Literary Club, playing a key role in organizing literary programmes, workshops and the UAP Lit Fest. Her academic interests lie in postcolonial and diaspora studies, media and cultural studies, human psychology and gender studies, and she is engaged in research and conference presentations in these areas.",
  email: "mumyaja@uap-bd.edu",
  phone: "",
  room: "",
  education: [
    {
      degree: "M.A. in English Literature",
      institution: "University of Dhaka"
    },
    {
      degree: "B.A. (Honours) in English",
      institution: "University of Dhaka"
    }
  ],
  researchInterests: [
    "Human psychology",
    "Media and cultural studies",
    "Diaspora studies",
    "Postcolonial studies",
    "Gender studies"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0009-0004-9036-6512",
      profileId: "0009-0004-9036-6512"
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/mumyaja-mohammad?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    }
  ],
  presentations: [
    {
      title:
        "The Dilemma of Gender Identity in the Recent Disney Movies Through the Lens of Diaspora",
      event:
        "International Conference on The Trans-Phenomenon in Language, Literature, and Culture",
      year: "2024"
    },
    {
      title:
        "Voices in Silence: Female Experience in Robert Frost’s Selected Poems",
      event:
        "International Conference on Revisiting the Canon: Reading British and American Literatures from Contemporary Perspectives",
      year: "2024"
    }
  ],
  coursesTaught: [
    "ENG 305: 19th Century Novels",
    "ENG 310: 20th Century Drama",
    "ENG 208: English Drama from Marlowe to Congreve",
    "ENG 409: 20th Century Drama and Poetry",
    "ENG 204: 16th to 17th Century Poetry and Prose",
    "ENG 109: English for Business Communication"
  ]
};

export default facultyData;
