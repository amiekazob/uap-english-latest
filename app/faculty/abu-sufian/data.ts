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

  creativeWritings?: string[];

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
  id: "abu-sufian",
  name: "Dr. Abu Sufian",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/abu-sufian.jpg",
  bio: "Dr. Abu Sufian earned both his PhD and MA in English Literature (with distinction) from the International Islamic University Malaysia (IIUM). He received a Commonwealth Scholarship from the Malaysian Ministry of Education to pursue his MA and was a Commonwealth Fellow from 2014 to 2016. After completing his PhD, he received the 2023 AbuSulayman Award (Fund) from the Prime Minister of Malaysia, YAB Datuk Seri Anwar Ibrahim. His doctoral research examined trans/nationalism in diasporic Bangladeshi literature, while his master’s thesis applied postcolonial theory to British writers of Asian origin. His literary criticism has appeared in peer-reviewed journals including Asiatic (Malaysia), Journal of Human Sciences (Turkey), Journal of Islamic Law and Culture (USA), and Criterion (India). He has contributed more than fifty poems to several international poetry anthologies and has edited books such as The Next Page (autobiography, Aidesh, Dhaka, 2024) and Mount the Everrest (novel, Partridge, Singapore, 2025). Before joining the University of Asia Pacific, he taught at the International Islamic University Malaysia (IIUM) in Kuala Lumpur and at Chittagong Independent University (CIU) in Bangladesh. His research interests include Bangladeshi English literature, transnational writings, creative writing, trans/nationalism, and cultural studies.",
  email: "sufian@uap-bd.edu; sufian.author@gmail.com",
  phone: "Office Ext: 316",
  room: "",
  education: [
    {
      degree: "PhD in English Literary Studies",
      institution: "International Islamic University Malaysia (IIUM), Kuala Lumpur",
      year: ""
    },
    {
      degree: "MA in English Literary Studies (with Distinction)",
      institution: "International Islamic University Malaysia (IIUM), Kuala Lumpur",
      year: ""
    },
    {
      degree: "B.A. (Honours) in English Language & Literature",
      institution: "International Islamic University Chittagong, Bangladesh",
      year: ""
    }
  ],
  researchInterests: [
    "Bangladeshi English literature",
    "Transnational writings",
    "Creative writings",
    "Nationalism",
    "Cultural studies",
    "Life writings"
  ],
  academicExperience: [
    {
      position: "Assistant Professor",
      institute: "Department of English, University of Asia Pacific, Dhaka, Bangladesh",
      period: "",
      description: ""
    },
    {
      position: "Academic staff",
      institute: "International Islamic University Malaysia (IIUM), Kuala Lumpur, Malaysia",
      period: "",
      description: ""
    },
    {
      position: "Faculty member",
      institute: "Chittagong Independent University (CIU), Bangladesh",
      period: "",
      description: ""
    }
  ],
  professionalMemberships: [],
  recentPublications: [
    {
      type: "Journal",
      title:
        "Cultural dislocation and diasporic identity in Amitav Ghosh’s The Shadow Lines, The Glass Palace and The Hungry Tide",
      authors: "Hasan, M. M., Islam, S., & Sufian, A.",
      venue:
        "Journal of Human Sciences, 22(1), 32–43",
      year: 2025,
      doi: "10.14687/jhs.v22i1.6523",
      url: "https://doi.org/10.14687/jhs.v22i1.6523"
    },
    {
      type: "Journal",
      title:
        "Fractured Selves: A Psychoanalytic Study of Identity, Trauma, and Hegemony in Native Son and The Bluest Eye",
      authors: "Enam, T. B., & Sufian, A.",
      venue: "The Criterion, 15(6), 408–425",
      year: 2024,
      doi: "10.5281/zenodo.10448030",
      url: "https://doi.org/10.5281/zenodo.10448030"
    },
    {
      type: "Journal",
      title:
        "Review of Bangladeshi Novels in English: Cultural Contact and Migrant Subjectivity by Umme Salma",
      authors: "Sufian, A.",
      venue:
        "Asiatic: IIUM Journal of English Language and Literature, 18(2), 202–206",
      year: 2024,
      doi: "10.31436/asiatic.v18i2.3432",
      url: "https://doi.org/10.31436/asiatic.v18i2.3432"
    },
    {
      type: "Journal",
      title:
        "Art on the Move: Exploring the Timeless Resonance of Rickshaw Painting in Chattogram, Bangladesh",
      authors: "Sufian, A., & Ahmed, S.",
      venue: "CIU Journal, 6(1), 44–58",
      year: 2023,
      doi: "10.13140/RG.2.2.20781.19684",
      url: "https://doi.org/10.13140/RG.2.2.20781.19684"
    },
    {
      type: "Journal",
      title:
        "Transnational Locality and Subjectivity in Zia Haider Rahman’s In the Light of What We Know",
      authors: "Sufian, A.",
      venue: "Asiatic, 17(1), 72–87",
      year: 2023,
      doi: "10.31436/asiatic.v17i1.2795",
      url: "https://doi.org/10.31436/asiatic.v17i1.2795"
    },
    {
      type: "Journal",
      title:
        "O’Neill’s Long Day’s Journey into Night: A Bleak Journey to the Author’s Life",
      authors: "Sufian, A.",
      venue: "The Criterion, 5(2), 692–695",
      year: 2014,
      doi: "10.13140/RG.2.2.12098.04804",
      url: "https://doi.org/10.13140/RG.2.2.12098.04804"
    },
    {
      type: "Journal",
      title:
        "Aboulela’s Minaret: A New Understanding of Diasporic Muslim Women in the West",
      authors: "Sufian, A.",
      venue: "The Criterion, 5(3), 399–401",
      year: 2014,
      doi: "10.13140/RG.2.2.13015.55204",
      url: "https://doi.org/10.13140/RG.2.2.13015.55204"
    },
    {
      type: "Journal",
      title:
        "Review of Shelina Zahra Janmohamed’s Love in a Headscarf",
      authors: "Sufian, A.",
      venue: "Journal of Islamic Law and Culture, 15(1)",
      year: 2014,
      doi: "10.13140/RG.2.2.25045.50401/1",
      url: "https://doi.org/10.13140/RG.2.2.25045.50401/1"
    },
    {
      type: "Journal",
      title:
        "Tales of Mothers: Eight Captivating Stories and Celebration of Motherhood",
      authors: "Sufian, A.",
      venue: "Scarlet Leaf Review, July issue",
      year: 2016,
      doi: "10.13140/RG.2.2.21047.80806",
      url: "https://doi.org/10.13140/RG.2.2.21047.80806"
    },
    {
      type: "Book",
      title:
        "Mount the Everrest",
      authors: "Rosan, R. (Author); Sufian, A. (Ed.)",
      venue: "Partridge Publishing, Singapore",
      year: 2025
    },
    {
      type: "Book",
      title:
        "The Next Page",
      authors: "Helal, S. A. (Author); Sufian, A. (Lead Ed.)",
      venue: "Aidesh, Dhaka",
      year: 2024
    }
  ],
  creativeWritings: [
    "Contributed 50+ poems to international poetry anthologies:<br /><em>Voice of Monarch Butterflies</em> (Amazon USA, 2016);<br /><em>Apple Fruits of an Old Oak</em> (Kew Gardens Press, USA, 2016);<br /><em>Where Are You From?</em> (Amazon USA, 2017);<br /><em>Dandelion in a Vase of Roses</em> (Johnson Publication, USA, 2017);<br /><em>Persian Sugar in English Tea</em> (Volume III, Amazon USA, 2018);<br /><em>UNMASKED: Reflection on Virus-time</em> (Heliconia Press, Singapore, 2020)."
  ],
  administrativeRoles: [
    {
      title: "Research Assistant, Type-B research project: Contemporary British Writings",
      organization:
        "Research Management Centre (RMC), International Islamic University Malaysia",
      period: "July 2013 – July 2015",
      description:
        "Worked on a funded Type-B research project (grant value RM 20,000) led by Prof. Dr. Md. Mahmudul Hasan as Principal Investigator."
    },
    {
      title:
        "Supervisor, MA Dissertation: Subalternizing Prostitutes in Selected Bengali Literary and Visual Arts",
      organization:
        "Department of English, Chittagong Independent University (CIU)",
      period: "May 2024",
      description: "MA dissertation by Prothoma Purohit."
    },
    {
      title:
        "Supervisor, MA Thesis: Disappointment, Distance and Despair in Selected Poems of Seamus Heaney: A Postmodern Study",
      organization:
        "Department of English, Chittagong Independent University (CIU)",
      period: "May 2024",
      description: "MA thesis by Afrin Ertiza Kamal."
    }
  ],
  presentations: [
    {
      title:
        "World Englishes, linguistic liberalism and the limits of Indian English [Moderator]",
      event:
        "Seminar featuring keynote speaker Dr. M. Obaidul Hamid (University of Queensland, Australia), University of Asia Pacific, Dhaka, Bangladesh, 10 September 2025",
      year: "2025"
    },
    {
      title:
        "From submission to rejection/acceptance: Publishing in indexed journals [Moderator]",
      event:
        "Seminar featuring keynote speaker Prof. Dr. Md Mahmudul Hasan (International Islamic University Malaysia), University of Asia Pacific, Dhaka, Bangladesh, 25 June 2025",
      year: "2025"
    },
    {
      title:
        "Motivating learners & sustaining interest [Moderator]",
      event:
        "Seminar featuring keynote speaker Prof. A. M. M. Hamidur Rahman (Daffodil International University), University of Asia Pacific, Dhaka, Bangladesh, 25 June 2025",
      year: "2025"
    },
    {
      title:
        "Current trends in applied linguistics and ELT research [Moderator]",
      event:
        "Research symposium featuring keynote speaker Prof. Dr. Shaila Sultana (BRAC University), University of Asia Pacific, Dhaka, Bangladesh, 23 February 2025",
      year: "2025"
    },
    {
      title:
        "Collaboration discussion between Curtin Malaysia and Chittagong Independent University [Moderator]",
      event:
        "Online academic meeting conducted via virtual platform, 1 August 2024",
      year: "2024"
    },
    {
      title:
        "AI and higher education [Moderator]",
      event:
        "Academic webinar featuring keynote speaker Dr. Ridoan Karim (Monash University), organized by the Institute of Governance, Development and International Studies (IGDIS), Chittagong Independent University, 16 July 2024",
      year: "2024"
    },
    {
      title:
        "SLASS Research Symposium [Moderator]",
      event:
        "Symposium session featuring presentation by Prothoma Purohit, “Subalterning Prostitutes in Bengali Literary and Visual Arts”, Department of English, Chittagong Independent University, 21 March 2024",
      year: "2024"
    },
    {
      title:
        "Model United Nations (MUN) conference [Chair]",
      event:
        "Conference conducted at Chittagong Independent University, Chittagong, Bangladesh, 7 March 2024",
      year: "2024"
    },
    {
      title:
        "Model United Nations workshop [Trainer]",
      event:
        "Workshop organized by SLASS Debating Society, Dhaka, Bangladesh, 23 February 2024",
      year: "2024"
    },
    {
      title:
        "The art and business of creative writing [Speaker]",
      event:
        "Talk organized by the Creative Writers’ Club, Department of English, Chittagong Independent University, Chittagong, Bangladesh, 19 October 2023",
      year: "2023"
    },
    {
      title:
        "Nation, identity and class in Shirley Lim’s Among the White Moon Faces: A critical analysis of her autobiographical narrative",
      event:
        "2nd International Postgraduate Colloquium (InPaC 2014), Universiti Sains Malaysia, Penang, Malaysia, 30 October 2014",
      year: "2014"
    },
    {
      title:
        "“Misery genre” and representation of Muslim women and Islam in Monica Ali’s Brick Lane: A postcolonial study",
      event:
        "DELL Postgraduate Research Symposium 2015, Department of English, International Islamic University Malaysia, Kuala Lumpur, Malaysia, December 2015",
      year: "2015"
    }
  ],
  coursesTaught: [
    "ENG 308: American Literature I",
    "ENG 0232566: Bangladeshi Literature in English",
    "ENG 0232307: American Literature: Bradford to Dickenson",
    "ENG 0232567: Media Writing",
    "ENG 0232563: Cultural Studies",
    "ENG 104: Introduction to Poetry and Prose",
    "ENG 213: Restoration and 18th Century Literature",
    "ENG 0232108: English Socio-Political History",
    "EUH 0222002: European History from the French Revolution to WWII"
  ],
  academicProfiles: [
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0002-7805-3247",
      profileId: "0000-0002-7805-3247"
    },
    {
      platform: "Academia.edu",
      url: "https://uap-edu.academia.edu/AbuSufian"
    },
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Abu-Sufian-16"
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/sufianimon/"
    }
  ]
};

export default facultyData;
