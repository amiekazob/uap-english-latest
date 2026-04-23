export interface AcademicProfile {
  platform:
    | "Google Scholar"
    | "ResearchGate"
    | "ORCID"
    | "Academia.edu"
    | "LinkedIn"
    | "IEEE Xplore"
    | "Web of Science"
    | "Scopus";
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
    location?: string;
    year?: string;
    link?: string;
  }[];

  trainingsWorkshops?: string[];

  creativeWritings?: string[];

  coursesTaught?: string[];

  academicProfiles?: AcademicProfile[];
};

export const facultyData: FacultyMember = {
  id: "afroza-aziz-suchana",
  name: "Dr. Afroza Aziz Suchana",
  title: "Associate Professor",
  role: "Associate Professor",
  image: "/images/faculties/afroza-aziz-suchana.jpg",
  bio: "Dr. Afroza Aziz Suchana is an Associate Professor in the Department of English at the University of Asia Pacific (UAP). She also serves as the Additional Director of the Institutional Quality Assurance Cell (IQAC) of the university. In addition, she has contributed to co-curricular activities as the adviser to the Central English Language Club of UAP for five years. Dr. Suchana actively participates in academic and administrative development as a member of the Planning and Development Committee, Curriculum Committee, and Question Paper Moderation Committee of the department. She also served as the Convener of the Examination Committee for two consecutive semesters. She earned her PhD from the Institute of Modern Languages, University of Dhaka, where she also completed her B.A. (Hons) and M.A. in English. Dr. Suchana has published numerous research articles and presented her work at national and international conferences.",
  email: "afrozaaziz@uap-bd.edu",
  phone: "+880-2-58157091/Ext: 314",
  room: "",
  education: [
    {
      degree: "PhD in English Language",
      institution:
        "Department of English Language, Institute of Modern Languages, University of Dhaka",
      year: "2023"
    },
    {
      degree: "MA in Applied Linguistics and ELT",
      institution: "Department of English, University of Dhaka",
      year: "2005 (held in 2007)"
    },
    {
      degree: "BA (Honours) in English",
      institution: "Department of English, University of Dhaka",
      year: "2004 (held in 2006)"
    }
  ],
  researchInterests: [
    "Gender in textbooks",
    "Materials evaluation",
    "Technology in education"
  ],
  academicExperience: [
    {
      position: "Associate Professor",
      institute: "Department of English, University of Asia Pacific",
      period: ""
    }
  ],
  professionalMemberships: [
    "Recipient of the Best Teacher Award 2012 from the State University of Bangladesh",
    "Life Member, Bangladesh English Language Teachers Association (BELTA)",
    "Executive Committee Member, Bangladesh English Language Teachers Association (BELTA), 2021–2023",
    "Executive Committee Member, Bangladesh English Language Teachers Association (BELTA), 2023–2025"
  ],
  recentPublications: [
    {
      type: "Journal",
      title:
        "Visual Representation of Gender in English Language Textbooks of Bangladesh and Teachers’ Voices",
      authors: "Suchana, A.A.",
      venue: "Asian Women, 41(1), 167-197",
      year: 2025,
      doi: "10.14431/aw.2025.3.41.1.167"
    },
    {
      type: "Journal",
      title:
        "Discourse of patriarchy through gendered language: A study of EFL textbooks in Bangladesh",
      authors: "Suchana, A.A.",
      venue: "Heliyon, 10(20), 1-12",
      year: 2024,
      doi: "10.1016/j.heliyon.2024.e39362",
      url: "https://doi.org/10.1016/j.heliyon.2024.e39362"
    },
    {
      type: "Journal",
      title:
        "The efficacy of visuals in elementary English language textbooks: Teachers’ perceptions",
      authors: "Suchana, A.A.",
      venue:
        "International Journal of Research and Innovation in Social Science, 7(8), 1849-1857",
      year: 2023,
      doi: "10.47772/IJRISS.2023.7940",
      url: "https://dx.doi.org/10.47772/IJRISS.2023.7940"
    },
    {
      type: "Conference",
      title:
        "The effectiveness of Google Classroom in the learning process: Learners’ Perceptions",
      authors: "Suchana, A.A.",
      venue:
        "In S. Udhaykumar & K. Vellaichamy (Eds.), English Language Teaching: Issues and Challenges (pp. 49-59). Shanlax Publications",
      year: 2023
    },
    {
      type: "Journal",
      title:
        "Hybrid Classroom in the new normal life: Learners’ perceptions and learning experiences",
      authors: "Suchana, A.A.",
      venue: "Current Research Journal of Philological Sciences, 3(8), 5-11",
      year: 2022
    },
    {
      type: "Journal",
      title:
        "Investigating gender equity in a primary level of English language textbook in Bangladesh",
      authors: "Suchana, A. A.",
      venue:
        "In S. Sultana, M. M. Roshid, M. Z. Haider, M. M. N. Kabir & M. H. Khan (Eds.), The Routledge handbook of English language education in Bangladesh (pp. 298-311). Routledge",
      year: 2021,
      doi: "10.4324/9780429356803",
      url: "https://doi.org/10.4324/9780429356803"
    },
    {
      type: "Journal",
      title:
        "Representation of Women in Occupational and Domestic Roles in EFL Textbooks",
      authors: "Suchana, A.A.",
      venue: "Shanlax International Journal of English, 8(4), 43-48",
      year: 2020
    },
    {
      type: "Journal",
      title:
        "Mentoring at Tertiary Level Education: A Tool to Exceed Students’ Problems",
      authors: "Suchana, A.A.",
      venue: "Shanlax International Journal of English, 7(4), 11-17",
      year: 2019
    },
    {
      type: "Journal",
      title:
        "Code Switching of Bilinguals in Content Area Classrooms at Tertiary Level",
      authors: "Suchana, A.A.",
      venue: "Journal of SUB, 5(1), 77-89",
      year: 2014
    },
    {
      type: "Journal",
      title:
        "Alienation and Colonial Identity in Shooting an Elephant by George Orwell",
      authors: "Karim, S. & Suchana, A.A.",
      venue: "Journal of SUB, 4(1), 7-13",
      year: 2013
    },
    {
      type: "Journal",
      title:
        "An overview of difficulties faced by teachers and learners in dealing with Listening Skills at Tertiary Level",
      authors: "Suchana, A.A. & Sharifunnesa",
      venue: "Journal of SUB, 3(2), 96-110",
      year: 2012
    },
    {
      type: "Journal",
      title:
        "Communicative Language Teaching as a method of English Learning: An Evaluation of Post-HSC Students in Bangladesh",
      authors: "Suchana, A.A.",
      venue: "Teacher’s World, 35-36, 237-246",
      year: 2010
    }
  ],
  administrativeRoles: [
    {
      title: "Additional Director",
      organization: "Institutional Quality Assurance Cell (IQAC), University of Asia Pacific",
      period: ""
    },
    {
      title: "Adviser",
      organization: "Central English Language Club, University of Asia Pacific",
      period: "5 years"
    },
    {
      title: "Member",
      organization: "Planning and Development Committee, Department of English, UAP",
      period: ""
    },
    {
      title: "Member",
      organization: "Curriculum Committee, Department of English, UAP",
      period: ""
    },
    {
      title: "Member",
      organization: "Question Paper Moderation Committee, Department of English, UAP",
      period: ""
    },
    {
      title: "Convener",
      organization: "Examination Committee, Department of English, UAP",
      period: "Two consecutive semesters"
    }
  ],
  presentations: [
    {
      title:
        "Examining Patriarchal Narratives through Gendered Language in EFL Textbooks in Bangladesh",
      event:
        "International Conference on Language Metamorphosis: Implications for Language Education in Decolonial Contexts (LMLEDC), BRAC University",
      location: "Dhaka, Bangladesh",
      year: "2024"
    },
    {
      title:
        "Assessing the Impact of Google Classroom on the Learning Experience: Perspectives from Students",
      event:
        "National Conference on Foreign Language and Culture, Institute of Modern Languages, University of Dhaka",
      location: "Dhaka, Bangladesh",
      year: "2023"
    },
    {
      title:
        "Marginalization of Women in EFL Textbooks: Linguistic and Semiotic Analysis",
      event:
        "International Conference on Mapping Gendered Spaces in Language, Literature and Culture, Department of English, University of Dhaka",
      location: "Dhaka, Bangladesh",
      year: "2023"
    }
  ],
  trainingsWorkshops: [
    "Conducted a webinar on “More than words: The power of visuals in constructing gender in ELT materials” on April 19, 2025, organized by the Bangladesh English Language Teachers Association (BELTA).",
    "Gave a talk as an invited speaker in the Department of English at Jahangirnagar University on October 29, 2024, titled “Gender Equity in Textbooks: Linguistic and Multi-modal analysis”.",
    "Organized a workshop on Mastering the Art of Public Speaking titled “Break the Barriers 2.0: Communicate with Confidence” on April 30, 2023, at the University of Asia Pacific."
  ],
  creativeWritings: [
    "Suchana, Afroza, A. (2020). ‘Saheer’s Dream’. Stories About Ourselves, Dhaka, Bangladesh and Akita, Japan: A collaborative BELTA/THT materials development project (https://www.stories.belta-bd.org/index.php?action=product&product_id=20)."
  ],
  coursesTaught: [
    "ELT 606: Language Testing & Evaluation",
    "ELT 607: Syllabus Design and Materials Development",
    "ENG 309: Pragmatics & Discourse Analysis",
    "ENG 401: 19th Century Novels",
    "ENG 406: Introduction to Semantics & Pragmatics"
  ],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0003-3910-4547",
      profileId: "0000-0003-3910-4547"
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?user=2Mf3XY4AAAAJ&hl=en",
      profileId: "2Mf3XY4AAAAJ"
    },
    {
      platform: "Scopus",
      url: "https://www.scopus.com/authid/detail.uri?authorId=59365232000",
      profileId: "59365232000"
    },
    {
      platform: "Academia.edu",
      url: "https://independent.academia.edu/AfrozaAzizSuchana"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Afroza-Suchana-2"
    }
  ]
};
