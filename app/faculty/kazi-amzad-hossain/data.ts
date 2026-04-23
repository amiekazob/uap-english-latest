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
  id: "kazi-amzad-hossain",
  name: "Kazi Amzad Hossain",
  title: "Lecturer",
  role: "Lecturer",
  image: "/images/faculties/kazi-amzad-hossain.jpg",
  bio: "Kazi Amzad Hossain is a Lecturer in the Department of English at the University of Asia Pacific (UAP), Dhaka, where he has been teaching since 2014. He holds an MA in Applied Linguistics and ELT from the University of Dhaka. He later earned a Joint Master’s degree in English and American Studies, specializing in Linguistics, from the University of Bamberg, Germany, which included an Erasmus semester at the University of Graz, Austria. Drawing on several years of teaching experience in higher education, he is fascinated by language, linguistics, cultural studies and literature, and how they shape our understanding of the world. He strives to create a supportive and intellectually inspiring classroom environment where students are encouraged to think critically, explore new ideas, and connect linguistic theories to real-life contexts. His research has appeared in several international journals and covers topics such as language variation, corpus studies, sociolinguistics, and cultural representations in media. Beyond teaching and research, he is actively involved in departmental activities, mentoring students, and contributing to various academic and extracurricular initiatives.",
  email: "amzad26@uap-bd.edu",
  phone: "",
  room: "",
  education: [
    {
      degree: "Joint Master of Arts in English and American Studies",
      institution: "University of Bamberg, Germany (with an Erasmus semester at the University of Graz, Austria)",
      year: "2024/25"
    },
    {
      degree: "Master of Arts in Applied Linguistics and ELT",
      institution: "University of Dhaka, Bangladesh",
      year: "2008/09"
    },
    {
      degree: "Bachelor of Arts in English",
      institution: "University of Dhaka, Bangladesh",
      year: "2005–2008"
    }
  ],
  researchInterests: [
    "English linguistics",
    "Corpus linguistics",
    "Sociolinguistics",
    "Space and cultural studies",
    "Artificial intelligence (AI)",
    "Large language models (LLMs)",
    "Language pedagogy"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [
    {
      type: "Journal",
      title: "Examining the effectiveness of the LEAD dictionary in presenting and explaining the top AVL words",
      authors: "Kazi Amzad Hossain",
      venue: "International Journal of Research and Innovation in Social Science (IJRISS), Vol. 8/IIIS, 3639–3652",
      year: 2024
    },
    {
      type: "Journal",
      title: "The role of prescriptivism in the development of English irregular verbs",
      authors: "Kazi Amzad Hossain",
      venue: "British Journal of Multidisciplinary and Advanced Studies, Vol. 8, Issue 4, 27–38",
      year: 2024
    },
    {
      type: "Journal",
      title: "Space and dystopian imagery in Batman Begins (2005)",
      authors: "Kazi Amzad Hossain",
      venue: "European Journal of English Language and Literature Studies, Vol. 12, Issue 4, 1–12",
      year: 2024
    },
    {
      type: "Journal",
      title: "The variations in verb-preposition combinations in the GloWbE Corpus and its usage in informal Englishes",
      authors: "Kazi Amzad Hossain",
      venue: "ReiLA: Journal of Research and Innovation in Language, Vol. 3, Issue 1, 26–41",
      year: 2021
    },
    {
      type: "Journal",
      title: "Meeting the challenges of teaching large classes in context of Bangladesh",
      authors: "Kazi Amzad Hossain (coauthored)",
      venue: "Research Journal of English Language and Literature, Vol. 4, Issue 4, 294–301",
      year: 2016
    },
    {
      type: "Journal",
      title: "Teaching listening to Bangladeshi students at tertiary level",
      authors: "Kazi Amzad Hossain",
      venue: "IOSR Journal of Humanities and Social Science (IOSR-JHSS), Vol. 20, Issue 5, 38–41",
      year: 2015
    }
  ],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0001-5515-0901",
      profileId: "0000-0001-5515-0901"
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?user=Yj8aN10AAAAJ",
      profileId: "Yj8aN10AAAAJ"
    }
  ],
  presentations: [
    {
      title:
        "Bias by Design: The Role of Digital Tools in Undermining Local Languages",
      event:
        "1st International Research Conference on Decolonizing English (IRCDE 2025), University of Jaffna, Sri Lanka",
      year: "2025"
    },
    {
      title: "Bullying: A Study of Tertiary Level Students",
      event:
        "8th BELTA International Conference 2018, Independent University, Bangladesh",
      year: "2018"
    },
    {
      title:
        "The Effects of Social Networking Sites on the Academic Language Usage of the Tertiary Level Students of Bangladesh",
      event:
        "National Conference on New Media and Identity Formation, East West University, Dhaka",
      year: "2017"
    },
    {
      title: "Participation in the 9th International Writers’ Festival 2013",
      event:
        "9th International Writers’ Festival, Nellore, Chennai, India",
      year: "2013"
    }
  ],
  coursesTaught: [
    "HSS 101/107 (Pharmacy): English: Reading and Writing Strategies",
    "HSS 102 (EEE): English Language Laboratory",
    "ENG 110: Introduction to Linguistics",
    "ENG 201 (old syllabus): Introduction to Morphology and Syntax",
    "ENG 208: English Drama from Marlowe to Congreve",
    "ENG 405 (old syllabus): American Literature – II",
    "ENG 406 (old syllabus): Introduction to Semantics and Pragmatics"
  ]
};

export default facultyData;
