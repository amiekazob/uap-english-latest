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

  academicScholarships?: string[];

  translations?: {
    title: string;
    details: string;
  }[];

  newspaperArticles?: {
    citation: string;
  }[];

  presentations?: {
    title: string;
    event: string;
    year?: string;
    link?: string;
  }[];

  trainings?: {
    description: string;
  }[];

  keynotes?: {
    description: string;
  }[];

  researcherIds?: {
    label: string;
    id: string;
    url?: string;
  }[];

  coursesTaught?: string[];

  academicProfiles?: AcademicProfile[];
};


export const facultyData: FacultyMember = {
  id: "takad-ahmed-chowdhury",
  name: "Mr. Takad Ahmed Chowdhury",
  title: "Associate Professor and Head, Department of English, UAP",
  role: "HOD",
  image: "/images/faculties/takad-ahmed-chowdhury.jpg",
  bio: "Mr. Takad Ahmed Chowdhury is an Associate Professor and Head of the Department of English at the University of Asia Pacific (UAP), Bangladesh, with over two decades of experience in English language education, teacher development, and academic leadership. He is academically grounded in English Language Teaching and English Literature, having earned advanced degrees from the University of Dhaka and a CELTA qualification from Cambridge English. His research interests span English literature, academic writing, English for Academic Purposes (EAP), second language education, EFL/ESL pedagogy, curriculum development, and technology-enhanced language learning. He has published widely in reputable national and international peer-reviewed journals, contributing influential research on EFL writing challenges, learner autonomy, motivation, assessment practices, and culturally responsive pedagogy. Mr. Chowdhury has delivered keynote addresses, featured talks, and research paper presentations at major international and national conferences. He currently serves as the Vice President of the Bangladesh English Language Teachers Association (BELTA) and maintains professional affiliations with IATEFL, AsiaTEFL, and ATLEB. In addition to teaching and research, he contributes to the profession as an editor, peer reviewer for leading international journals, curriculum expert, and teacher trainer, reflecting a sustained commitment to advancing English language education in Bangladesh and beyond.",
  email: "takad@uap-bd.edu",
  phone: "+88 02-41010626",
  room: "",
  education: [
    {
      degree: "Ph.D. candidate in English Language Education",
      institution: "Bangladesh University of Professionals",
      year: ""
    },
    {
      degree: "CELTA",
      institution: "Cambridge English",
      year: "2016"
    },
    {
      degree: "M.A. in English Language Teaching",
      institution: "Department of English Language, Institute of Modern Languages, University of Dhaka",
      year: "2003"
    },
    {
      degree: "M.A. in English Literature",
      institution: "Department of English, University of Dhaka",
      year: "1997"
    },
    {
      degree: "B.A. (Honours) in English",
      institution: "Department of English, University of Dhaka",
      year: "1996"
    },
    {
      degree: "HSC in Humanities",
      institution: "Notre Dame College, Dhaka Board",
      year: "1991"
    },
    {
      degree: "SSC in Humanities",
      institution: "Kulaura NC High School, Comilla Board",
      year: "1989"
    }
  ],
  researchInterests: [
    "Research in Academic Writing",
    "English for Academic Purposes (EAP)",
    "Second Language Education",
    "English Language Teacher Development",
    "EFL/ESL Teaching Methodology",
    "Curriculum Development"
  ],
  academicExperience: [],
  professionalMemberships: [
    "Vice President, Bangladesh English Language Teachers Association (BELTA), 2025–2027",
    "Executive Committee Member, English Department Alumni Society, University of Dhaka",
    "Member, International Association of Teaching English as a Foreign Language (IATEFL)",
    "Member, Asian Association of Teaching English as a Foreign Language, South Asian Region (AsiaTEFL)",
    "Life Member, Bangladesh English Language Teachers’ Association (BELTA)",
    "Life Member, Association of Teachers of Literatures in English, Bangladesh (ATLEB)",
    "External Member, Curriculum Committee, Department of English, Notre Dame University Bangladesh (NDUB)",
    "Editorial Board Member, Proceedings of the 29th MELTA International Conference, organised by the Malaysian English Language Teachers’ Association (MELTA), July 2021",
    "English Language Editor, UUM Press, publisher of four Scopus-indexed international journals from Malaysia",
    "Editor, Convocation Souvenir of the University of Asia Pacific (UAP), Dhaka (9th, 10th and 11th Convocation)",
    "Peer Reviewer of numerous top tier international journals including Language Testing in Asia, Discover Education, International Journal of Information and Education Technology, Humanities & Social Sciences Communications, Journal of Adolescent Research, Asian Journal of Education and Social Studies, Asia Pacific Journal of Educators and Education, SAGE Open and others"
  ],
  recentPublications: [
    {
      type: "Journal",
      title:
        "Correlation between Displacement and Dehumanization in Contemporary Bangladeshi Short Stories from Our Many Longings",
      authors: "Islam, S., Mohammad, M., & Chowdhury, T. A.",
      venue:
        "Crossings: A Journal of English Studies, 16(1), 103–117",
      year: 2025,
      doi: "10.59817/cjes.v16i1.661",
      url: "https://doi.org/10.59817/cjes.v16i1.661"
    },
    {
      type: "Journal",
      title:
        "Challenges of Effective English Writing for Bangladeshi Tertiary-level Students",
      authors: "Chowdhury, T. A., Hossain, M. S., & Rahman, S.",
      venue:
        "TESOL Bangladesh Journal (TBJ), 125–147",
      year: 2025,
      doi: "10.10.69907/tbj.v2i1.89",
      url: "https://doi.org/10.10.69907/tbj.v2i1.89"
    },
    {
      type: "Journal",
      title:
        "Do metaphors and similes of Heart of Darkness by Joseph Conrad reflect colonial mindset?",
      authors:
        "Chowdhury, T. A., Akter, S., Chakraborty, K., Goswami, S. S., & Billah, S. M. M.",
      venue:
        "Nanotechnology Perceptions, 20(15), 656–663",
      year: 2024,
      doi: "10.62441/nano-ntp.vi.3559",
      url: "https://doi.org/10.62441/nano-ntp.vi.3559"
    },
    {
      type: "Conference",
      title:
        "Digital literacy boost: Integrating online magazines for senior high school in Indonesia",
      authors: "Oktaviani, S. Y., Dwiniasih, Maisa, & Chowdhury, T. A.",
      venue:
        "Ciberon International Conference on Education and Economics (CICEE), 580–586",
      year: 2024,
      url: "http://ejournalugj.com/index.php/cicee/view/9437"
    },
    {
      type: "Journal",
      title:
        "Use of mother language in English literature classroom: Insights from students of a Bangladeshi university",
      authors: "Chowdhury, T. A., Dibbo, S. A., & Pal, A. K.",
      venue:
        "Mother Language: A Bi-Annual Research Journal on Language and Related Issues, 7(1), 35–56",
      year: 2023
    },
    {
      type: "Journal",
      title:
        "Dynamic and causal factors of team satisfaction in an open and distance learning collaborative writing class",
      authors: "Kaur, N., & Chowdhury, T. A.",
      venue:
        "Malaysian Journal of Learning and Instruction, 19(2), 123–152",
      year: 2022,
      doi: "10.32890/mjli2022.19.2.5",
      url: "https://doi.org/10.32890/mjli2022.19.2.5"
    },
    {
      type: "Journal",
      title:
        "Pre-teaching Vocabulary in Teaching Reading Skill: A Hindrance to Learner Autonomy?",
      authors: "Chowdhury, T. A., & Ara, A.",
      venue:
        "Indonesian TESOL Journal, 3(2), 123–132",
      year: 2021,
      doi: "10.24256/itj.v3i2.1818",
      url: "https://doi.org/10.24256/itj.v3i2.1818"
    },
    {
      type: "Journal",
      title:
        "Fostering Learner Autonomy through Cooperative and Collaborative Learning",
      authors: "Chowdhury, T. A.",
      venue:
        "Shanlax International Journal of Education, 10(1), 89–95",
      year: 2021,
      doi: "10.34293/education.v10i1.4347",
      url: "https://doi.org/10.34293/education.v10i1.4347"
    },
    {
      type: "Journal",
      title:
        "Teachers’ Reflection on their Preparedness for Teaching English to Young Learners Using Online Method",
      authors:
        "Maulidyawati, W., Dwiniasih, Jaufillaili, & Chowdhury, T. A.",
      venue:
        "Academic Journal Perspective: Education, Language, and Literature, 9(2), 135–146",
      year: 2021,
      doi: "10.33603/perspective.v9i2.6274",
      url: "http://dx.doi.org/10.33603/perspective.v9i2.6274"
    },
    {
      type: "Journal",
      title:
        "Learner motivation in the EFL classrooms: Voices from a Bangladeshi university",
      authors: "Chowdhury, T. A., Roy, S., & Abdullah, M. K. K.",
      venue:
        "Indonesian Journal of Applied Linguistics, 11(1), 221–232",
      year: 2021,
      doi: "10.17509/ijal.v11i1.34618",
      url: "https://doi.org/10.17509/ijal.v11i1.34618"
    },
    {
      type: "Journal",
      title:
        "Book review: Integrated language skills: Writing",
      authors: "Chowdhury, T. A.",
      venue:
        "BELTA Journal, 5(1), 43–45",
      year: 2021,
      doi: "10.36832/beltaj.2021.0501.04",
      url: "https://doi.org/10.36832/beltaj.2021.0501.04"
    },
    {
      type: "Journal",
      title:
        "Treatment of fate in Shakespearean and classical Greek tragedies: A comparison",
      authors: "Chowdhury, T. A.",
      venue:
        "Academic Journal Perspective: Education, Language, and Literature, 8(1), 29–38",
      year: 2020,
      doi: "10.33603/perspective.v8i1.3378",
      url: "http://dx.doi.org/10.33603/perspective.v8i1.3378"
    },
    {
      type: "Journal",
      title:
        "Towards consistent and fair assessment practice of students’ subjective writing",
      authors: "Chowdhury, T. A.",
      venue:
        "International Journal of Linguistics and Translation Studies, 1(1), 32–41",
      year: 2020,
      doi: "10.36892/ijlts.v1i1.14",
      url: "https://doi.org/10.36892/ijlts.v1i1.14"
    },
    {
      type: "Journal",
      title:
        "English Language Teaching in Bangladesh Today: Issues and Implications",
      authors:
        "Rahman, M. M., Islam, M. S., Karim, A., Chowdhury, T. A., Rahman, M. M., Seraj, P. M. I., & Singh, M. K. M.",
      venue:
        "Language Testing in Asia, 9(1), 9",
      year: 2019,
      doi: "10.1186/s40468-019-0085-8",
      url: "https://doi.org/10.1186/s40468-019-0085-8"
    },
    {
      type: "Conference",
      title:
        "Ensuring fairness in marking students’ writing: The question of inter-marker reliability",
      authors: "Haider, M. Z., & Chowdhury, T. A.",
      venue:
        "Proceedings of 17th NELTA International Conference, Kathmandu, Nepal",
      year: 2012,
      url: "http://nelta.org.np/conferences/17th_international_conerence.html"
    },
    {
      type: "Journal",
      title:
        "A need-based evaluation of the EAP courses for the pharmacy students at the University of Asia Pacific, Bangladesh",
      authors: "Chowdhury, T. A., & Haider, M. Z.",
      venue:
        "Asian Social Science, 8(15), 93–107",
      year: 2012,
      doi: "10.5539/ass.v8n15p93",
      url: "http://dx.doi.org/10.5539/ass.v8n15p93"
    },
    {
      type: "Journal",
      title:
        "Promoting CLT within a computer-assisted learning environment: A survey of the communicative English course of FLTC",
      authors: "Haider, M. Z., & Chowdhury, T. A.",
      venue:
        "English Language Teaching, 5(8), 91–102",
      year: 2012,
      doi: "10.5539/elt.v5n8p91",
      url: "http://dx.doi.org/10.5539/elt.v5n8p91"
    },
    {
      type: "Journal",
      title:
        "Repositioning of CLT from curriculum to classroom: A review of the English language instructions at Bangladeshi secondary schools",
      authors: "Haider, M. Z., & Chowdhury, T. A.",
      venue:
        "International Journal of English Linguistics, 2(4), 12–22",
      year: 2012,
      doi: "10.5539/ijel.v2n4p12",
      url: "http://dx.doi.org/10.5539/ijel.v2n4p12"
    },
    {
      type: "Journal",
      title:
        "Structuralism: Through literature to Anthropology",
      authors: "Rahman, K. F., & Chowdhury, T. A.",
      venue:
        "The Journal of Social Studies, 132, 56–60",
      year: 2011
    },
    {
      type: "Journal",
      title:
        "Using the newspaper as an authentic material in EFL/ESL",
      authors: "Akter, S., Ara, A., & Chowdhury, T. A.",
      venue:
        "Spectrum: Journal of the Department of English, University of Dhaka, 6(7), 85–95",
      year: 2010
    },
    {
      type: "Journal",
      title:
        "Error identification and error correction in the EFL classroom",
      authors: "Chowdhury, T. A.",
      venue:
        "Journal of Science and Arts, I(I), 103–118",
      year: 2004
    }
  ],
  administrativeRoles: [],
  academicScholarships: [
    "Jalalabad Association Scholarship based on B.A. (Honours) result",
    "Merit Scholarships based on SSC and HSC results",
    "Talent Pool Scholarship in class five and Second Grade Scholarship in class eight"
  ],
  translations: [
    {
      title: "In the Urban Jungle",
      details:
        "English translation of a Bengali short story by Makbula Manzoor, in The Vultures Are Everywhere and Other Stories, Mouli Prokashoni, Dhaka, 2005, pp. 125–137."
    },
    {
      title: "Finance and Banking",
      details:
        "English version textbook for Classes IX–X, National Curriculum and Textbook Board (NCTB), Bangladesh."
    },
    {
      title: "Teachers’ Guide (Christianity Studies)",
      details:
        "English version teachers’ guide for Class VII, National Curriculum and Textbook Board (NCTB), Bangladesh."
    }
  ],
  newspaperArticles: [
    {
      citation:
        "Chowdhury, T. A. (2024, December 26). Why Bangladeshi private academia lags behind in research. The Business Standard."
    },
    {
      citation:
        "Chowdhury, T. A. (2004, July 25). Puthi comes to town: Reviving the rich medium of folk fables. The Daily Star."
    },
    {
      citation:
        "Chowdhury, T. A. (2004, January 29). Musical presentation of Coleridge’s “The Rime of the Ancient Mariner”. The Daily Star."
    }
  ],
  presentations: [
    {
      title:
        "From Perception to Practice: EFL Writing Instruction Challenges in the Context of Internationalization at a Bangladeshi Private University",
      event:
        "International Conference on Higher Education (IHECON) 2024, Ondokuz Mayıs University, Türkiye.",
      year: "2024"
    },
    {
      title:
        "Impact of Blended Learning Environment on Learner Autonomy at Tertiary-Level EFL Writing: Voices from a Bangladeshi University",
      event:
        "11th BELTA-NSU International Conference 2024.",
      year: "2024"
    },
    {
      title:
        "Exploring the Challenges of Effective English Writing for Bangladeshi Tertiary-level Students",
      event:
        "2nd TESOL BD International Conference 2024.",
      year: "2024"
    },
    {
      title:
        "Teaching English Literature at Bangladeshi Private Universities: Challenges and Opportunities",
      event:
        "ATLEB-EWU International Conference on Teaching English Literature and Interdisciplinarity 2023.",
      year: "2023"
    },
    {
      title:
        "Use of L1 in English Literature Classroom: Insights from Students of a Bangladeshi University",
      event:
        "10th BELTA-ULAB International Conference 2022.",
      year: "2022"
    },
    {
      title:
        "Learner Motivation in the EFL Classrooms: Voices from a Bangladeshi University",
      event:
        "TESL/TESOL International Virtual Colloquium, School of Educational Studies, Universiti Sains Malaysia.",
      year: "2021"
    },
    {
      title:
        "Exploring English Needs of Pharmacy Students at a Bangladeshi University",
      event:
        "3rd International Conference on English Across the Curriculum (EAC) 2021.",
      year: "2021",
      link: "https://fypapp.edc.polyu.edu.hk/conference/EAC2021/abstract-book.html"
    },
    {
      title:
        "Determining Bangla Medium Students EAP Needs at University Level",
      event:
        "SLCP Postgraduate Seminar for PhD and Master’s Students 2018, Universiti Utara Malaysia (UUM).",
      year: "2018"
    },
    {
      title:
        "Problems of Motivations and Self-investment in Classroom",
      event:
        "1st IML International Conference on Language and Teaching, 2017.",
      year: "2017"
    },
    {
      title:
        "A Survey of the Assessment Requirements of MA in ELT in Bangladesh",
      event:
        "10th Asia TEFL International Conference 2012.",
      year: "2012"
    }
  ],
  trainings: [
    {
      description:
        "Resource Person for the U.S. Embassy–LPC–BELTA Secondary School English Teacher Training 2025; conducted a two-day teacher training for secondary school teachers from Bandarban and nearby districts (October 31 – November 1, 2025, at Bandarban University, Bandarban)."
    },
    {
      description:
        "Trainer for ICPC student volunteers of the 45th International Collegiate Programming Contest (ICPC) World Finals Dhaka 2022; conducted a session titled “How to Make Effective Cross-Cultural Communication.”"
    },
    {
      description:
        "As Executive Committee Member (Academic Affairs) of the Universiti Sains Malaysia (USM) International Students’ Body, compiled, analyzed, and presented consolidated academic and administrative issues of international students at a high-level meeting with the Vice-Chancellor, Deputy Vice-Chancellor, and senior administrators (November 18, 2020)."
    },
    {
      description:
        "Represented the University of Asia Pacific as part of an official institutional delegation and co-conducted a seminar titled “A Presentation on the University of Asia Pacific (UAP)” jointly organized by UAP and the Chittagong Institute of Management Studies (CIMS) at Hotel Agrabad, Chittagong (April 8, 2006)."
    },
    {
      description:
        "Regularly conducts faculty-oriented training sessions, research methodology workshops, and academic writing support sessions for undergraduate and postgraduate students, contributing to capacity building in English language teaching, research skills, and professional communication."
    }
  ],
  keynotes: [
    {
      description:
        "Featured Speaker, 30th NELTA International Conference 2026, Kathmandu, Nepal, representing the Bangladesh English Language Teachers Association (BELTA)."
    },
    {
      description:
        "Keynote Speaker, 2nd International Conference on Aligning Global English with Local Cultures (ICAGELC) 2025, Department of English Linguistics, The Islamia University of Bahawalpur, Pakistan. Presentation titled “Aligning Global English with Local Cultures: The Dynamics of Culturally Responsive ELT Materials.”"
    },
    {
      description:
        "Invited Speaker, International Virtual Colloquium on Cultural Compatibility of ELT Materials Used in Islamic Countries 2022, Department of English Linguistics, Islamia University of Bahawalpur (IUB), Pakistan. Presentation titled “The Guiding Principles to Analyze and Evaluate Culturally Compatible ELT Materials.”"
    },
    {
      description:
        "Invited seminar on “English for Academic Writing” at the Academy of Language Studies, Universiti Teknologi MARA (UiTM), Perlis Branch, Malaysia (April 16, 2021). Presentation titled “Recognizing Author's Tone in Various Genres of Writing.”"
    },
    {
      description:
        "Invited Speaker, International Webinar on the World Day Against Trafficking in Persons, Women University, Multan, Pakistan (July 30, 2020). Presentation focused on the role of technology in preventing human trafficking."
    },
    {
      description:
        "Session Chair for multiple sessions at major international conferences, including the 11th BELTA-NSU International Conference 2024; 3rd International Conference on Innovation and Transformation for Development, Green University of Bangladesh (2024); International Conference on Teaching English Literature and Interdisciplinarity, East West University and ATLEB (2023); and International Conference on Mapping Gendered Spaces in Language, Literature and Culture, University of Dhaka (2023)."
    }
  ],
  coursesTaught: [
    "ENG 302: Introduction to English Language Teaching",
    "ELT 605: Research Methodology",
    "ELT 607: Syllabus Design and Materials Development",
    "ELT 608: Training to Teach",
    "ELT 611: Technology in the Language Classroom"
  ],
  researcherIds: [
    {
      label: "Scopus Author ID",
      id: "57205193042",
      url: "https://www.scopus.com/authid/detail.uri?authorId=57205193042"
    },
    {
      label: "Web of Science Researcher ID",
      id: "Z-3675-2019",
      url: "https://www.webofscience.com/wos/author/record/Z-3675-2019"
    },
    {
      label: "Web of Science Peer Review Summary",
      id: "",
      url: "https://www.webofscience.com/wos/op/peer-reviews/summary"
    }
  ],
  academicProfiles: [
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?user=S9ksk-YAAAAJ&hl=en&oi=ao",
      profileId: "S9ksk-YAAAAJ"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Takad-Chowdhury"
    },
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0002-7200-0785",
      profileId: "0000-0002-7200-0785"
    }
  ]
};

export default facultyData;
