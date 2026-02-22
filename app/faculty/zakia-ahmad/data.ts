export interface AcademicProfile {
  platform:
    | "Google Scholar"
    | "ResearchGate"
    | "ORCID"
    | "Academia.edu"
    | "LinkedIn"
    | "IEEE Xplore"
    | "Scopus"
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

  awardsHonours?: string[];

  translations?: {
    title: string;
    details: string;
  }[];

  newspaperArticles?: {
    title: string;
    outlet: string;
    date?: string;
  }[];

  presentations?: {
    title: string;
    event: string;
    location?: string;
    year?: string;
    link?: string;
  }[];

  trainingsWorkshops?: string[];

  keynoteInvitedRoles?: string[];

  sessionChairRoles?: string[];

  coursesTaught?: string[];
};


export const facultyData: FacultyMember = {
  id: "zakia-ahmad",
  name: "Prof. Zakia Ahmad, PhD",
  title: "Professor",
  role: "Professor",
  image: "/images/faculties/zakia-ahmad.jpg",
  bio: "Professor Zakia Ahmad, Ph.D. is a career educationist with extensive experience in teaching English language and literature at the tertiary level. She is a dedicated professional with a strong understanding of teaching methods and techniques, developed over many years of working with students from non-English backgrounds. Her long teaching experience and research in English language education in Bangladesh, together with her research at the University of Cambridge, have helped her develop solid academic and research expertise. She has contributed to teacher development programmes at the secondary and higher secondary levels and is deeply engaged with ESL research and teacher development. Her interest lies in supporting the professional growth of English teachers, and she is committed to bringing positive change to the education landscape of Bangladesh.",
  email: "zahmad@uap-bd.edu",
  phone: "+88 02-41010626-9 ext. 313",
  room: "",
  education: [
    {
      degree: "Ph.D. in English Language",
      institution: "University of Dhaka"
    },
    {
      degree: "M.Phil. in Education",
      institution: "University of Cambridge, United Kingdom"
    },
    {
      degree: "M.A. in English Language Teaching",
      institution: "University of Dhaka"
    },
    {
      degree: "M.A. in English Literature",
      institution: "University of Dhaka"
    },
    {
      degree: "B.A. (Honours) in English Literature",
      institution: "University of Dhaka"
    }
  ],
  researchInterests: [
    "Research in Second Language Education",
    "English Language Teacher Development"
  ],
  academicExperience: [],
  professionalMemberships: [
    "Member, Executive Committee, Bangladesh English Language Teachers Association (BELTA), 2021–2025",
    "Vice President, Bangladesh English Language Teachers Association (BELTA), 2025–2027",
    "Life Member, Bangladesh English Language Teachers’ Association (BELTA)",
    "Member, International Association of Teachers of English as a Foreign Language (IATEFL), United Kingdom",
    "Life Member, Asian Association of Teachers of English as a Foreign Language (AsiaTEFL)",
    "Life Member, Association of Teachers of Literatures in English, Bangladesh (ATLEB)",
    "Executive Committee Member, English Department Alumni Society, University of Dhaka",
    "Member, Governing Body, Central Women’s College, Tikatuli, Dhaka (2016–2020)",
    "External Member, Curriculum Committee, Department of English, Notre Dame University Bangladesh (NDUB)",
    "Editorial Board Member, Proceedings of the 29th MELTA International Conference, organized by MELTA, July 2021",
    "English Language Editor, UUM Press, publisher of Scopus-indexed international journals from Malaysia",
    "Editor, Convocation Souvenir of the University of Asia Pacific (UAP), Dhaka (9th, 10th, and 11th Convocation)",
    "Peer Reviewer for international journals including Language Testing in Asia, Discover Education, International Journal of Information and Education Technology, Humanities & Social Sciences Communications, Journal of Adolescent Research, Asian Journal of Education and Social Studies, Asia Pacific Journal of Educators and Education, SAGE Open, and others"
  ],
  recentPublications: [
    {
      type: "Journal",
      title: "Role of AI on Creativity of Aspiring Writers in Bangladesh",
      authors: "Ahmad, Z., Prattay, S. R., Rahim, S., Kaiser, W., & Shoshi, S. J.",
      venue: "Rupkatha Journal on Interdisciplinary Studies in Humanities, 16(3)",
      year: 2024
    },
    {
      type: "Journal",
      title: "Understanding Challenges Faced by EFL Students for Sustainable Online Education",
      authors: "Ahmad, Z.",
      venue: "Mother Language, 7(2)",
      year: 2024
    },
    {
      type: "Journal",
      title: "Anxiety Level of Students Pursuing Tertiary Level Studies in a Compulsory Second Language",
      authors: "Ahmad, Z., Ehsan, T., Kaiser, W., & Rahim, S.",
      venue: "International Journal of Research and Innovation in Social Sciences (IJRISS), 11(3)",
      year: 2024
    },
    {
      type: "Journal",
      title: "Hallucinations in ChatGPT: An Unreliable Tool for Learning",
      authors: "Ahmad, Z., Kaiser, W., & Rahim, S.",
      venue: "Rupkatha Journal on Interdisciplinary Studies in Humanities, 15(4)",
      year: 2023,
      doi: "10.21659/rupkatha.v15n4.17",
      url: "https://doi.org/10.21659/rupkatha.v15n4.17"
    },
    {
      type: "Journal",
      title: "Teachers’ beliefs regarding FL grammar instruction at the tertiary level in Bangladesh",
      authors: "Ahmad, Z., & Aktar, T.",
      venue: "International Journal of Research and Innovation in Social Sciences (IJRISS), 7(10)",
      year: 2023,
      doi: "10.47772/IJRISS.2023.701108",
      url: "https://dx.doi.org/10.47772/IJRISS.2023.701108"
    },
    {
      type: "Journal",
      title: "Exploring Beliefs of L2 Teachers at the Higher Secondary Level in Bangladesh",
      authors: "Ahmad, Z.",
      venue: "BELTA Journal, 6(1)",
      year: 2022,
      url: "https://journal.belta-bd.org/volume/6"
    },
    {
      type: "Journal",
      title: "A Study of Teachers’ Beliefs about ELT at Public and Private Colleges in Dhaka, Bangladesh",
      authors: "Ahmad, Z.",
      venue: "Journal of the Centre for English Teaching and Research, University of Dhaka, 1",
      year: 2021
    },
    {
      type: "Journal",
      title: "The Effect of Teacher Attitudes on Students’ English Reading Proficiency",
      authors: "Ahmad, Z.",
      venue: "Shanlax International Journal of English, 8(4), 25–34",
      year: 2020,
      doi: "10.34293/english.v8i4.3387",
      url: "https://doi.org/10.34293/english.v8i4.3387"
    },
    {
      type: "Journal",
      title: "A Case Study of the Influence of Prior Learning Experiences on English Language Teachers’ Beliefs",
      authors: "Ahmad, Z.",
      venue: "BELTA Journal, 3(1)",
      year: 2019
    },
    {
      type: "Journal",
      title: "The Sociocultural Model: Using Mediation for Teaching English at the Tertiary Level",
      authors: "Ahmad, Z.",
      venue: "Crossings: A Journal of English Studies, 2(1), 143–154",
      year: 2009,
      doi: "10.59817/cjes.v2i1.405",
      url: "https://doi.org/10.59817/cjes.v2i1.405"
    },
    {
      type: "Journal",
      title: "Imperialism and English Education Policies in the Sub-Continent",
      authors: "Ahmad, Z.",
      venue: "Crossings: A Journal of English Studies, 1(1), 117–124",
      year: 2008,
      doi: "10.59817/cjes.v1i1.428",
      url: "https://doi.org/10.59817/cjes.v1i1.428"
    },
    {
      type: "Journal",
      title: "Reflection and the Teaching of Reading",
      authors: "Ahmad, Z.",
      venue: "Journal of NELTA, 11(1–2)",
      year: 2006
    }
  ],
  administrativeRoles: [],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0002-3387-5706",
      profileId: "0000-0002-3387-5706"
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?view_op=list_works&hl=en&user=BFRsCXIAAAAJ"
    },
    {
      platform: "Academia.edu",
      url: "https://independent.academia.edu/zakiaAhmad3"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Zakia-Ahmad-3?ev=hdr_xprf"
    }
  ],
  awardsHonours: [
    "Chevening Scholarship, 2008, for M.Phil at the University of Cambridge, United Kingdom",
    "Prof. A.G. Stock Award for proficiency in English, Central Women’s College, Dhaka, 1979",
    "Merit Scholarship, 1977, awarded on the basis of SSC results",
    "Merit Scholarship, 1979, awarded on the basis of HSC results"
  ],
  translations: [
    {
      title: "In the Urban Jungle",
      details: "English translation of a Bengali short story by Makbula Manzoor, in The Vultures Are Everywhere and Other Stories, Mouli Prokashoni, Dhaka, 2005, pp. 125–137."
    },
    {
      title: "Finance and Banking",
      details: "English version textbook for Classes IX–X, National Curriculum and Textbook Board (NCTB), Bangladesh."
    },
    {
      title: "Teachers’ Guide (Christianity Studies)",
      details: "English version guide for Class VII, National Curriculum and Textbook Board (NCTB), Bangladesh."
    }
  ],
  newspaperArticles: [
    {
      title: "Why Bangladeshi private academia lags behind in research",
      outlet: "The Business Standard",
      date: "26 December 2024"
    },
    {
      title: "Puthi comes to town: Reviving the rich medium of folk fables",
      outlet: "The Daily Star",
      date: "25 July 2004"
    },
    {
      title: "Musical presentation of Coleridge’s “The Rime of the Ancient Mariner”",
      outlet: "The Daily Star",
      date: "29 January 2004"
    }
  ],
  presentations: [
    {
      title: "Poster presentation showcasing UAP support and participation at the BELTA-THT Conference 2023",
      event: "IATEFL International Conference 2024",
      location: "Brighton, United Kingdom",
      year: "2024"
    },
    {
      title: "Engaging Students in Online Classes During Covid-19 Pandemic",
      event: "10th International Conference of BELTA",
      year: "2022"
    },
    {
      title: "A Study of Teachers’ Beliefs as Reflected in English Language Classroom Practices at the Higher Secondary Level",
      event: "17th AsiaTEFL International Conference, Bangkok, Thailand",
      year: "2019"
    },
    {
      title: "Influence of Prior Learning Experiences on EFL Teachers’ Beliefs",
      event: "6th International Conference of BELTA",
      year: "2013"
    },
    {
      title: "Using the Sounds of the English Phonemes",
      event: "5th International Conference of BELTA",
      year: "2011"
    },
    {
      title: "Teacher Training: A Bangladeshi Perspective",
      event: "5th AsiaTEFL International Conference, Kuala Lumpur, Malaysia",
      year: "2007"
    },
    {
      title: "Reflection and the Teaching of Reading",
      event: "11th International Conference of NELTA",
      year: "2006"
    },
    {
      title: "Is Reading Being Taught in the English Class",
      event: "3rd International Conference of BELTA",
      year: "2005"
    }
  ],
  trainingsWorkshops: [
    "Resource Person for the U.S. Embassy–LPC–BELTA Secondary School English Teacher Training 2025; conducted a two-day teacher training for secondary school teachers from Bandarban and nearby districts at Bandarban University, Bandarban (31 October–1 November 2025).",
    "Trainer for ICPC student volunteers of the 45th International Collegiate Programming Contest (ICPC) World Finals Dhaka 2022; conducted a specialized training session titled “How to Make Effective Cross-Cultural Communication,” focusing on intercultural awareness, professional communication, and teamwork in an international setting.",
    "Executive Committee Member (Academic Affairs) of the Universiti Sains Malaysia (USM) International Students’ Body; compiled, analyzed, and presented consolidated academic and administrative issues of international students at a high-level meeting with the Vice-Chancellor, Deputy Vice-Chancellor, and senior administrators (18 November 2020).",
    "Member of an official institutional delegation representing the University of Asia Pacific; co-conducted a seminar titled “A Presentation on the University of Asia Pacific (UAP)” jointly organized by UAP and the Chittagong Institute of Management Studies (CIMS) at Hotel Agrabad, Chittagong (8 April 2006).",
    "Regularly conducts faculty-oriented training sessions, research methodology workshops, and academic writing support sessions for undergraduate and postgraduate students, contributing to capacity building in English language teaching, research skills, and professional communication.",
    "Conducted a workshop titled “Developing Reading Skills in English” at the British Council (January 2007).",
    "Conducted a workshop titled “English Phonology” at the University of Liberal Arts Bangladesh as part of a seminar series (August 2007)."
  ],
  keynoteInvitedRoles: [
    "Featured Speaker, 30th NELTA International Conference 2026, Kathmandu, Nepal (30–31 January 2026), representing the Bangladesh English Language Teachers Association (BELTA).",
    "Keynote Speaker, 2nd International Conference on Aligning Global English with Local Cultures (ICAGELC) 2025, organized by the Department of English Linguistics, The Islamia University of Bahawalpur, Pakistan; presentation titled “Aligning Global English with Local Cultures: The Dynamics of Culturally Responsive ELT Materials.”",
    "Invited Speaker, International Virtual Colloquium on Cultural Compatibility of ELT Materials Used in Islamic Countries 2022, organized by the Department of English Linguistics, Islamia University of Bahawalpur (IUB), Pakistan; presentation titled “The Guiding Principles to Analyze and Evaluate Culturally Compatible ELT Materials.”",
    "Invited seminar on “English for Academic Writing” at the Academy of Language Studies, Universiti Teknologi MARA (UiTM), Perlis Branch, Malaysia (16 April 2021); presentation titled “Recognizing Author's Tone in Various Genres of Writing.”",
    "Invited Speaker, International Webinar on the World Day Against Trafficking in Persons, organized by Women University, Multan, Pakistan (30 July 2020); presentation focused on the role of technology in preventing human trafficking."
  ],
  sessionChairRoles: [
    "Session Chair, 11th BELTA-NSU International Conference 2024, jointly organized by BELTA and North South University (7–8 December 2024).",
    "Session Chair, 3rd International Conference on Innovation and Transformation for Development, Faculty of Arts and Social Sciences, Green University of Bangladesh (9–10 November 2024).",
    "Session Chair, International Conference on Teaching English Literature and Interdisciplinarity, jointly organized by East West University and ATLEB (28–29 July 2023).",
    "Session Chair, International Conference on Mapping Gendered Spaces in Language, Literature and Culture, University of Dhaka (4–5 May 2023)."
  ],
  coursesTaught: [
    "ENG 302: Introduction to English Language Teaching",
    "ELT 605: Research Methodology",
    "ELT 607: Syllabus Design and Materials Development",
    "ELT 608: Training to Teach",
    "ELT 611: Technology in the Language Classroom",
    "Semantics and Pragmatics",
    "Discourse Analysis",
    "History of the English Language",
    "Teaching the Language Skills",
    "Teaching Practicum"
  ]
};

export default facultyData;
