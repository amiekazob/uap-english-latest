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
};


export const facultyData: FacultyMember = {
  id: "nurul-ahad",
  name: "Nurul Ahad",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/nurul-ahad.jpg",
  bio: "Nurul Ahad finds joy in the beauty of language and participates in what David Whyte calls \"the conversational nature of reality,\" constantly seeking a language large enough to live and exist more fully. His academic interests include Romantic and Modern poetry and Shakespearean studies. Generally, he is drawn to the philosophical and aesthetic questions that literature raises about human experience, nature and artistic expression. He takes delight in teaching, thinking and chatting about how poetic and dramatic forms engage with imagination, perception and the Eliotic \"still point \" of where word turns the world.",
  email: "nurulahad@uap-bd.edu",
  phone: "Office Ext: 312",
  room: "",
  education: [
    {
      degree: "Masters in English Literature",
      institution: "Clark University, Massachusetts, USA"
    },
    {
      degree: "BA (Honors) in English Literature",
      institution: "North South University, Dhaka"
    }
  ],
  researchInterests: [
    "Modern and Romantic poetry",
    "Shakespearean studies",
    "Aesthetic philosophy"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/scholar?q=Nurul%20Ahad%20University%20of%20Asia%20Pacific"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/search?q=Nurul%20Ahad"
    },
    {
      platform: "ORCID",
      url: "https://orcid.org/orcid-search/search?searchQuery=Nurul%20Ahad"
    }
  ],
  presentations: [
    {
      title:
        "Inflections of Slave Narrative in Mansfield Park and Frankenstein: An Intertextual Inquiry",
      event:
        "17th Higgins School of Humanities Conference, USA",
      year: "2019"
    },
    {
      title:
        "Mirroring Lamp: Poetics of the Transactions between nature and the mind",
      event:
        "Colloquium organized by the Department of English, Clark University, USA",
      year: "2019"
    }
  ]
};

export default facultyData;
