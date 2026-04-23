export interface AcademicProfile {
  platform:
    | "Google Scholar"
    | "ResearchGate"
    | "ORCID"
    | "Academia.edu"
    | "LinkedIn"
    | "IEEE Xplore";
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

  awardsHonours?: string[];

  creativeWritings?: string[];

  coursesTaught?: string[];

  academicProfiles?: AcademicProfile[];
};


export const facultyData: FacultyMember = {
  id: "keya-chakraborty",
  name: "Keya Chakraborty",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/keya-chakraborty.jpg",
  bio: "Keya Chakraborty did her B.A. (Honours) and M.A. in English Literature from the Department of English, University of Dhaka. She is currently pursuing her Ph.D. at the University of Dhaka. She has been teaching at the University of Asia Pacific for many years – initially as a Lecturer and later as an Assistant Professor in the Department of English, specializing in Postcolonial Literature and Theory. Her research interests include Literary Criticism and Theory, South Asian Literature, Feminist Literature and Gender Studies, and Eco-critical Studies. Prior to joining UAP, she taught at two other private universities, Sylhet International University and Millennium University, for nearly two years. Keya Chakraborty is highly committed to fostering critical thinking and cultural appreciation in the classroom, mentoring students from varied backgrounds, and contributing actively to the academic community through scholarly publications and reviews of scholarly articles. Her research articles have appeared in several peer-reviewed journals, including Scopus and Web of Science indexed journals. She is an active member of the review committees of a number of well-known publishing houses, such as Elsevier. In addition, she has contributed to a project of the Higher Education Quality Enhancement Project (HEQEP), led by the University Grants Commission (UGC) in collaboration with the World Bank, as an SA committee member designated by the Department of English, and has been involved in several curriculum review projects.",
  email: "keya@uap-bd.edu",
  phone: "Ext: 303",
  room: "",
  education: [
    {
      degree: "M.A. in English Literature",
      institution: "Department of English, University of Dhaka",
      year: "2004 (held in 2007)"
    },
    {
      degree: "B.A. (Honours) in English",
      institution: "Department of English, University of Dhaka",
      year: "2003 (held in 2006)"
    },
    {
      degree: "HSC",
      institution: "Sylhet Govt. Women’s College, Comilla Board",
      year: "1999"
    },
    {
      degree: "SSC",
      institution: "B.K.G.C. Govt. Girls’ High School, Habiganj, Comilla Board",
      year: "1997"
    }
  ],
  researchInterests: [
    "Postcolonial Literature and Theory",
    "South Asian Literature and Theory",
    "Feminist Literature and Gender Studies",
    "Literary Criticism and Theory",
    "Eco-critical Studies"
  ],
  academicExperience: [
    {
      position: "Assistant Professor",
      institute: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      position: "Lecturer",
      institute: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      position: "Lecturer",
      institute: "Sylhet International University",
      period: ""
    },
    {
      position: "Lecturer",
      institute: "Millennium University",
      period: ""
    }
  ],
  professionalMemberships: [
    "Member and Reviewer, Women’s Studies International Forum, Elsevier",
    "Member, Editorial/Review Committee, Ecology and Society",
    "Member, Editorial/Review Committee, Shanlax International Journals"
  ],
  recentPublications: [
    {
      type: "Journal",
      title:
        "Language and Identity: English as a Marker of Social Class in Bangladesh",
      authors: "Chakraborty, Keya; Shajadul Alam Sweet; Md Nurul Kabir Emon",
      venue: "WYYW, 9(5)",
      year: 2025,
      url: "https://ssrn.com/abstract=5440456"
    },
    {
      type: "Journal",
      title:
        "Do Metaphors and Similes of Heart of Darkness by Joseph Conrad Reflect Colonial Mindset?",
      authors: "Keya Chakraborty et al.",
      venue:
        "Nanotechnology Perceptions, 20(S15), 656–663. ISSN 1660-6795. www.nano-ntp.com",
      year: 2024
    },
    {
      type: "Journal",
      title: "Gender Performance: Reframing Velutha's Experiences",
      authors: "Chakraborty, Keya; Fairooz Zakir Pritha",
      venue:
        "Literary Voice: A Peer Reviewed Journal of English Studies, 23(1), 299–306",
      year: 2024
    },
    {
      type: "Journal",
      title:
        "Ecocriticism in Bangladesh: Reading Environmental Concerns in Selina Hossain’s Short Stories",
      authors: "Chakraborty, Keya",
      venue: "Law and Humanities Quarterly Reviews",
      year: 2023,
      doi: "10.31014/aior.1996.02.04.82",
      url: "https://doi.org/10.31014/aior.1996.02.04.82"
    },
    {
      type: "Journal",
      title:
        "Beyond Margin: Reviewing Tony Morrison's Sula as a 'New Woman'",
      authors: "Chakraborty, Keya",
      venue: "SSRN preprint 5500980",
      year: 2022,
      url: "https://ssrn.com/abstract=5500980"
    },
    {
      type: "Journal",
      title:
        "Decoding Human Behaviour in Relation to Capital: An Analysis of Maugham’s The Ant and The Grasshopper in Light of Huxley’s ‘Selected Snobberies’",
      authors: "Chakraborty, Keya; Subrina Islam",
      venue: "Shanlax International Journal of English, 9(3)",
      year: 2021
    },
    {
      type: "Journal",
      title:
        "William Somerset Maugham’s The Ant and the Grasshopper: The Literary Implication of Unmasking George’s True Nature",
      authors: "Chakraborty, Keya",
      venue:
        "Shanlax International Journal of Arts, Science and Humanities, 7(4), 8–12",
      year: 2020
    },
    {
      type: "Journal",
      title:
        "Transience in Shelley’s Ozymandias: A Poetic Appeal to Human’s Finer Instincts",
      authors: "Zaman, Bidisha; Chakraborty, Keya",
      venue: "IOSR Journals, 65–69. www.iosrjournals.org",
      year: 2019
    },
    {
      type: "Journal",
      title:
        "Bertha’s Intuitive Quest: Recognizing the Feminine Self",
      authors: "Chakraborty, Keya; Nellufar Yeasmin",
      venue:
        "Crossings: A Journal of English Studies, 9, 26–32",
      year: 2018
    },
    {
      type: "Journal",
      title:
        "Reconsidering the Mechanics Creating \"Boredom\" in Waiting for Godot",
      authors: "Yeasmin, Nellufar; Chakraborty, Keya",
      venue: "ASA University Review, 10(2)",
      year: 2016
    },
    {
      type: "Journal",
      title:
        "Women in Western Influenced Theatrical Performances in Dhaka City",
      authors: "Chakraborty, K.",
      venue:
        "Global Journal of Arts, Humanities and Social Sciences, 2(8), 80–91",
      year: 2014
    }
  ],
  administrativeRoles: [
    {
      title: "Self-Assessment Committee Member",
      organization: "Higher Education Quality Enhancement Project (HEQEP), UGC–World Bank collaboration",
      period: "",
      description:
        "Served as SA committee member designated by the Department of English for HEQEP activities."
    },
    {
      title: "Curriculum Review Committee Member",
      organization: "Department of English, University of Asia Pacific",
      period: "",
      description: "Contributed to several curriculum review projects."
    },
    {
      title: "Convener, Admission Committee",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      title: "Adviser, Batch Spring 22",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      title: "Member, Planning and Development (PND) Committee",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      title: "Member, Alumni Association",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      title: "Member, Moderation of Question Papers Committee",
      organization: "University of Asia Pacific",
      period: ""
    },
    {
      title: "Member, Self-Assessment Committee (SAC)",
      organization: "HEQEP, University of Asia Pacific",
      period: ""
    },
    {
      title: "Member, Souvenir Sub-Committee",
      organization: "UAP Convocation",
      period: ""
    },
    {
      title: "Member, Certificate Sub-Committee",
      organization: "UAP Convocation",
      period: ""
    },
    {
      title: "Coordinator, Examination Committee",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      title: "Coordinator, Class Routine",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    },
    {
      title: "Convener, Cultural Club",
      organization: "Department of English, University of Asia Pacific",
      period: ""
    }
  ],
  awardsHonours: [
    "2007 – Secured a top position on the merit list for the M.A. in English Literature at the University of Dhaka.",
    "2006 – Champion in Nazrul Sangeet in Habiganj district.",
    "1997 – Obtained a high position on the merit list in the SSC Examination under Comilla Board.",
    "1995 – Received a Talent Pool Scholarship in Class VIII.",
    "1992 – Earned a Talent Pool Scholarship in Class V, achieving the first position in Habiganj district."
  ],
  creativeWritings: [
    "Published poetry in different online platforms."
  ],
  coursesTaught: [
    "ENG 105: Introduction to Prose (Fiction & Non-Fiction)",
    "ENG 206: 18th Century Literature",
    "ENG 210: 16th to 18th Century Prose",
    "ENG 302: Literary Theory and Criticism",
    "ENG 304: Elizabethan to Neo-Classical Tragedy",
    "ENG 306: Modern Poetry",
    "ENG 307: Romantic Poetry",
    "ENG 309: Victorian Poetry",
    "ENG 402: Continental Literature in Translation",
    "ENG 404: Introduction to 20th Century Critical Theories",
    "ENG 409: 20th Century Poetry and Drama",
    "ENG 410: Intensive Reading of Shakespeare’s Plays"
  ],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0001-7936-0372",
      profileId: "0000-0001-7936-0372"
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?user=YJimEdYAAAAJ&hl=en",
      profileId: "YJimEdYAAAAJ"
    },
    {
      platform: "Academia.edu",
      url: "https://uap-bd.academia.edu/keyachakraborty"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Keya-Chakraborty-2?ev=hdr_xprf"
    }
  ]
};

export default facultyData;
