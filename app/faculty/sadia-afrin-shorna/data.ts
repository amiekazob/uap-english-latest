export interface AcademicProfile {
  platform:
    | "Google Scholar"
    | "ResearchGate"
    | "ORCID"
    | "Academia.edu"
    | "LinkedIn"
    | "IEEE Xplore"
    | "Web of Science";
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
  id: "sadia-afrin-shorna",
  name: "Dr. Sadia Afrin Shorna",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/sadia-afrin-shorna.jpg",
  bio: "Dr. Sadia Afrin Shorna is an Assistant Professor and researcher with over ten years of experience in English Language Teaching (ELT), curriculum design, and academic research. She is dedicated to creating inclusive, student-centred learning environments that nurture both intellectual growth and emotional well-being. With a strong focus on emotional intelligence, she supports learner engagement through empathy-driven teaching practices and reflective pedagogy. Her professional expertise spans curriculum design, materials development, and the integration of technology-enhanced pedagogies in higher education. She has successfully collaborated on different research projects that promote innovation in teaching and learning. Dr. Sadia has published extensively in peer-reviewed journals, contributing to the fields of English language education, assessment, and teacher development. As a committed academic mentor, she provides responsive guidance to students and colleagues, fostering critical thinking, creativity, and research skills. Her teaching philosophy emphasizes inclusivity, cultural awareness, and lifelong learning, ensuring that learners are equipped for both academic and professional success. Through her scholarly and pedagogical pursuits, Dr. Sadia continues to advance the dialogue on equitable and transformative education in the 21st century.",
  email: "sadia@uap-bd.edu",
  phone: "02-41010626-29, Ext: 305",
  room: "",
  education: [
    {
      degree: "Doctor of Philosophy in English",
      institution: "The English and Foreign Languages University, Hyderabad, India"
    },
    {
      degree: "Master of Arts in Applied Linguistics & ELT",
      institution: "University of Dhaka, Bangladesh"
    },
    {
      degree: "Bachelor of Arts (Hons.) in English",
      institution: "University of Dhaka, Bangladesh"
    }
  ],
  researchInterests: [
    "English Language Teaching",
    "Curriculum development and materials development",
    "Language policy and practice",
    "Language, culture and identity"
  ],
  academicExperience: [],
  professionalMemberships: [],
  recentPublications: [
    {
      type: "Journal",
      title:
        "K-Pop as cultural hybrid: Mimicry, identity, and global power in Gangnam Style and APT",
      authors: "Akter, S., & Shorna, S. A.",
      venue:
        "Waiguo Yuyan yu Wenhua, 9(4), 769–781",
      year: 2025,
      doi: "10.2184/Wyyw.29.07.2025.01",
      url: "https://www.waiguoyuyanyuwenhua.com/article/k-pop-as-cultural-hybrid-mimicry-identity-and-global-power-in-gangnam-style-and-apt"
    },
    {
      type: "Journal",
      title:
        "Blended learning at post-pandemic Bangladeshi private universities: challenges and suggestions",
      authors: "Suchona, I. J., & Shorna, S. A.",
      venue:
        "ROOTS: International Journal of Multidisciplinary Researches, 10(3), 1–10",
      year: 2024,
      url: "https://www.rootsjournal.com/brochurepdf/February-2024"
    },
    {
      type: "Journal",
      title:
        "Incorporating Drama in English Language Teaching: A Case Study at a Private University in Bangladesh",
      authors: "Shorna, S. A., & Suchona, I. J.",
      venue:
        "International Journal of Research and Innovation in Social Science, 7(9), 1284–1290",
      year: 2023,
      doi: "10.47772/IJRISS.2023.71008",
      url: "https://dx.doi.org/10.47772/IJRISS.2023.71008"
    },
    {
      type: "Journal",
      title:
        "Effectiveness of Online Mode of Teaching of English Language Courses in Tertiary Level Educational Sectors in Bangladesh",
      authors: "Shorna, S. A., & Suchona, I. J.",
      venue:
        "Shanlax International Journal of English, 9(4), 51–56",
      year: 2021,
      doi: "10.34293/english.v9i4.4268",
      url: "https://doi.org/10.34293/english.v9i4.4268"
    },
    {
      type: "Journal",
      title:
        "Bangladeshi Undergraduates’ Attitudes towards Teachers’ Feedback on Midterm Scripts",
      authors: "Shorna, S. A., & Suchona, I. J.",
      venue:
        "Crossings: A Journal of English Studies, 11, 261–271",
      year: 2020,
      doi: "10.59817/CJES.V11I.330",
      url: "https://doi.org/10.59817/CJES.V11I.330"
    },
    {
      type: "Journal",
      title:
        "Use of mobile apps to improve English language skills outside the Bangladeshi university classrooms",
      authors: "Shorna, S. A., & Suchona, I. J.",
      venue:
        "IOSR Journal of Humanities and Social Science, 24(12), 17–21",
      year: 2019,
      doi: "10.9790/0837-2412011721",
      url: "https://dx.doi.org/10.9790/0837-2412011721"
    },
    {
      type: "Journal",
      title:
        "Speaking problems in English and solutions: Scrutinizing students’ perspective",
      authors: "Suchona, I. J., & Shorna, S. A.",
      venue:
        "Shanlax International Journal of English, 8(1), 34–41",
      year: 2019,
      doi: "10.34293/english.v8i1.661",
      url: "https://doi.org/10.34293/english.v8i1.661"
    },
    {
      type: "Journal",
      title:
        "The role of instructional strategies in vocabulary teaching: A comparative study of three strategies",
      authors: "Ara, A., & Shorna, S. A.",
      venue:
        "Journal of Language and Communication, 6(1), 132–141",
      year: 2019
    },
    {
      type: "Journal",
      title:
        "English only classroom in EFL context: A necessity or a burden",
      authors: "Ara, A., & Shorna, S. A.",
      venue:
        "European American Journals, 6, 24–29",
      year: 2018
    },
    {
      type: "Journal",
      title:
        "Alternative ways to assess students: Opportunities and Obstacles",
      authors: "Shorna, S. A.",
      venue:
        "International Journal of English Language and Literature (IJELLH), V(IX), 844–860",
      year: 2017
    },
    {
      type: "Conference",
      title:
        "Providing effective feedback to ESL learners",
      authors: "Shorna, S. A.",
      venue:
        "In B. Luitel & others (Ed.), NELTA Conference Proceedings 2016 (pp. 161–164). Kathmandu, Nepal: NELTA",
      year: 2016
    }
  ],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0001-9278-5252",
      profileId: "0000-0001-9278-5252"
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?user=BHbszB8AAAAJ",
      profileId: "BHbszB8AAAAJ"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Sadia-Shorna?ev=hdr_xprf"
    }
  ],
  presentations: [
    {
      title:
        "Rethinking Higher Education in Post-Pandemic Situation in Bangladesh",
      event:
        "International Conference \"Communing – Towards a Pedagogy of Hope and Transformation\", Department of English, St. Joseph’s University, Bengaluru, India",
      year: "2023"
    },
    {
      title:
        "Utilizing Online Sources for Speaking and Listening Skills: Teachers’ Perspectives in the Bangladeshi Context",
      event:
        "17th International & 53rd Annual Conference of ELTAI – 2023, Uttaranchal University, Dehradun, India",
      year: "2023"
    },
    {
      title:
        "Using Zoom as a Teaching Tool to Enhance Students' Listening and Speaking Skills: Perceptions and Obstacles",
      event:
        "ELT Summit 2023 (virtual), jointly organized by the International Society for Educational Leadership and MIT Art, Design and Technology University, Pune, India",
      year: "2023"
    },
    {
      title:
        "Overcoming the Challenges of Foundation Courses in a Private University in Bangladesh",
      event:
        "Golden Jubilee and 14th International Annual Conference of ELT@I, Amity University, Noida, New Delhi, India",
      year: "2019"
    },
    {
      title:
        "A Case Study of Engineering Students' Motivation towards English Course in BD Context",
      event:
        "2nd International Conference on Language, Education and Culture (ICLEC 2019), İstanbul Medipol University, Turkey",
      year: "2019"
    },
    {
      title:
        "A Case Study of the Condition and Factors Influencing the Professional Development in Training of English Language Teachers",
      event:
        "International Conference on English Language and Literature, BRAC University, Bangladesh",
      year: "2018"
    },
    {
      title:
        "The Role of Instructional Strategies in Vocabulary Teaching: A Comparative Study of Visual and Cognitive Strategies",
      event:
        "10th Malaysia International Conference on Language, Literature and Cultures (MICOLLAC 2018)",
      year: "2018"
    },
    {
      title:
        "Teaching in a digital age: Facilitating Language Learning through Technology",
      event:
        "8th BELTA International Conference, Independent University, Bangladesh",
      year: "2018"
    },
    {
      title:
        "Alternative Ways to Assess Students: Opportunities and Obstacles",
      event:
        "Universal Academic Cluster (UAC) Conference, Bangkok, Thailand",
      year: "2017"
    },
    {
      title:
        "Providing Effective Feedback to ESL Learners",
      event:
        "NELTA Conference (Nepal English Language Teachers Association), Kathmandu, Nepal",
      year: "2016"
    }
  ],
  coursesTaught: [
    "ENG 102: Listening and Speaking Skills (old syllabus)",
    "ENG 107: Introduction to Phonetics & Phonology (old syllabus)",
    "ENG 207: English for Business Communication (old syllabus)",
    "ENG 401: Discourse Analysis (old syllabus)",
    "ENG 107: Academic Writing (new syllabus)",
    "ENG 207: 18th Century Literature (new syllabus)"
  ]
};
