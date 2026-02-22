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
  id: "sharifa-akter",
  name: "Dr. Sharifa Akter",
  title: "Assistant Professor",
  role: "Assistant Professor",
  image: "/images/faculties/sharifa-akter.jpg",
  bio: "Dr. Sharifa Akter is an Assistant Professor in the Department of English at the University of Asia Pacific (UAP), Dhaka. She earned her PhD in English Literature from Jahangirnagar University in 2024, with a dissertation focusing on disability studies, posthumanism, and the representation of embodiment in contemporary literature and film. Dr. Akter has been serving at UAP since 2012, first as a Lecturer and later as an Assistant Professor. She has published extensively in Scopus-indexed and Web of Science–indexed journals, addressing themes such as cultural hybridity, postcolonial embodiment, and the intersections of technology, literature, and subjectivity. She has presented her research at national and international conferences, contributing to cross-disciplinary discussions on literature and cultural studies. At UAP, Dr. Akter plays an active role in academic development, serving as a member of the Seminar Committee and as Course Coordinator, in addition to contributing to various departmental initiatives. She is also an active member of ATLEB (Association of Teachers of Literature in English, Bangladesh) since 2022 and a member of TAS-LLC (Teachers’ Association for Studies in Language, Literature, and Culture). Through her teaching, research, and academic service, she remains committed to fostering critical inquiry, advancing scholarship, and promoting student engagement in English studies.",
  email: "",
  phone: "",
  room: "",
  education: [
    {
      degree: "PhD in English Literature",
      institution: "Department of English, Jahangirnagar University",
      year: "2024"
    },
    {
      degree: "Master's in English Literature and Cultural Studies",
      institution: "Jahangirnagar University",
      year: "2010"
    },
    {
      degree: "Bachelor of Arts in English Literature",
      institution: "Jahangirnagar University",
      year: "2009"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Gazipur Cantonment Board College, Dhaka Board",
      year: "2005"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "B. M. T. F. High School, Dhaka Board",
      year: "2003"
    }
  ],
  researchInterests: [
    "Disability studies",
    "Posthumanism",
    "Psychoanalysis",
    "Critical theory",
    "Politics of identity",
    "Politics of the body"
  ],
  academicExperience: [
    {
      position: "Assistant Professor",
      institute: "Department of English, University of Asia Pacific",
      period: "2018 – Present"
    },
    {
      position: "Lecturer",
      institute: "Department of English, University of Asia Pacific",
      period: "2012 – 2018"
    }
  ],
  professionalMemberships: [
    "Member, ATLEB (Association of Teachers of Literature in English, Bangladesh)",
    "Member, TAS-LLC (Teachers’ Association for Studies in Language, Literature, and Culture)"
  ],
  recentPublications: [
    {
      type: "Journal",
      title:
        "A comparative study: Meursault and Holden Caulfield in Bhabha’s third space",
      authors: "Sharifa Akter, Mohammad M.",
      venue:
        "Jordan Journal of Languages and Literatures, 17(3), Scopus Indexed (Q1), revision in progress",
      year: 2025
    },
    {
      type: "Journal",
      title:
        "K-pop as cultural hybrid: Mimicry, identity, and global power in Gangnam Style and APT",
      authors: "Sharifa Akter, Sadia Afrin",
      venue:
        "Waiguo Yuyan yu Wenhua, 9(4), Scopus Indexed (Q1)",
      year: 2024,
      url: "https://www.waiguoyuyanyuwenhua.com/article/k-pop-as-cultural-hybrid-mimicry-identity-and-global-power-in-gangnam-style-and-apt"
    },
    {
      type: "Journal",
      title:
        "Do Metaphors and Similes of Heart of Darkness by Joseph Conrad Reflect Colonial Mindset?",
      authors:
        "Takad Ahmed Chowdhury, Sharifa Akter, Keya Chakraborty, Sanad Singha Goswami, Shah Md. Muntasim Billah",
      venue:
        "Nanotechnology Perceptions, Vol. 20, S15, 656–663",
      year: 2024,
      doi: "10.62441/nano-ntp.vi.3559",
      url: "https://doi.org/10.62441/nano-ntp.vi.3559"
    },
    {
      type: "Journal",
      title:
        "Artificial Intelligence (AF) in Human Fantasy: The Birth of a New Subject in Kazuo Ishiguro’s Klara and the Sun",
      authors: "Sharifa Akter, Niger Afroz Islam",
      venue:
        "Rupkatha Journal on Interdisciplinary Studies in Humanities, 15(4), Web of Science (Q2)",
      year: 2023,
      doi: "10.21659/rupkatha.v15n4.14",
      url: "https://doi.org/10.21659/rupkatha.v15n4.14"
    },
    {
      type: "Journal",
      title:
        "Wrong Identities Trapped in a Wrong World: Critiquing the Process of Othering and Disabling in Arundhati Roy’s The Ministry of Utmost Happiness",
      authors: "Sharifa Akter, Subrina Islam",
      venue:
        "International Journal of Research and Innovation in Social Science (IJRISS), Volume VII, Issue IX, pp. 185–194",
      year: 2023,
      doi: "10.47772/IJRISS.2023.70917",
      url: "https://dx.doi.org/10.47772/IJRISS.2023.70917"
    },
    {
      type: "Journal",
      title:
        "Consolation in Darkness: ‘Objet Petit a’ in Jhumpa Lahiri’s A Temporary Matter",
      authors: "Sharifa Akter, T. S. Kabir",
      venue:
        "BUP Journal, Volume 9, Issue 1, pp. 121–138",
      year: 2022,
      url: "https://bup.edu.bd/system/uploads/journal/file/34/V-9_I-2-June_2022.pdf"
    },
    {
      type: "Journal",
      title:
        "A Study of Abject Masculinity in Toni Morrison’s The Bluest Eye",
      authors: "Sharifa Akter",
      venue:
        "Trauma, Memory, and Identity Crisis, ed. A. S. Abdullah, Cambridge Scholars Publishing, pp. 92–104 (book chapter)",
      year: 2022
    },
    {
      type: "Journal",
      title: "Normalizing J. Alfred Prufrock",
      authors: "Sharifa Akter",
      venue:
        "Research Journal of English (RJOE), Vol. 6, Issue 2, pp. 87–94",
      year: 2021
    },
    {
      type: "Journal",
      title:
        "Primary Tracheal Papilloma: A Case Report",
      authors:
        "Md Hasanul Haque, Belayat Hossain Siddique, Abirvab Naha, Abdus Sattar, Nigar Sultana, H. M. Mustafizur Rahman, Habibur Rahman Palash, M. S. Akter",
      venue:
        "Bangladesh Medical Journal, 49(2), pp. 44–47, Scopus Indexed",
      year: 2020,
      doi: "10.3329/bmj.v49i2.55820",
      url: "https://doi.org/10.3329/bmj.v49i2.55820"
    },
    {
      type: "Journal",
      title:
        "Critiquing the empowerment of dis/able prophet Tiresias in T. S. Eliot’s The Waste Land",
      authors: "Sharifa Akter",
      venue:
        "Research Journal of English (RJOE), Vol. 4, Issue 4",
      year: 2019
    },
    {
      type: "Journal",
      title:
        "Female embodiment and existential transformation of Sally Hyde in Coming Home (1978) by Hal Ashby",
      authors: "Sharifa Akter, Bidisha Zaman",
      venue:
        "The International Journal of Humanities & Social Studies (IJHSS), Vol. 6, Issue 4",
      year: 2018
    },
    {
      type: "Journal",
      title:
        "Fantasy as screen memory: Mise-en-scène of desire in Alice Munro’s Runaway",
      authors: "Sharifa Akter, Niger Afroz Islam",
      venue:
        "European Journal of English Language and Literature Studies (EJELLS), Vol. 6, Issue 3",
      year: 2018
    },
    {
      type: "Journal",
      title:
        "Kristevan exploration of abjection in Doris Lessing’s The Grass is Singing",
      authors: "Niger Afroz Islam, Sharifa Akter",
      venue:
        "ASA University Review, Vol. 11, No. 1",
      year: 2017
    },
    {
      type: "Journal",
      title:
        "The Self, the Real and the Reality: A Study of Lacanian Subjectivity in R. K. Narayan’s The Guide",
      authors: "Niger Afroz Islam, Sharifa Akter",
      venue:
        "Prime University Journal, Volume 10, Number 1",
      year: 2016
    },
    {
      type: "Journal",
      title:
        "Strategic Madness: Critiquing Toni Morrison’s The Bluest Eye from the perspectives of Sandra M. Gilbert and Susan Gubar’s The Madwoman in the Attic",
      authors: "Sharifa Akter",
      venue:
        "Crossings: ULAB Journal of English Studies, Volume 6, No. 1",
      year: 2015
    },
    {
      type: "Journal",
      title:
        "Behind the surprised endings of O. Henry's short fiction: Fantasy (Psychology) and O. Henry's material reality",
      authors: "Sharifa Akter",
      venue:
        "International Journal of English Language, Literature and Humanities (IJELLH), Volume II, Issue V",
      year: 2014
    },
    {
      type: "Journal",
      title:
        "Postmodern spirit in Ngugi Wa Thiong’o’s Petals of Blood based on the concepts of Homi K. Bhabha",
      authors: "Sharifa Akter",
      venue:
        "American International Journal of Research in Humanities, Arts and Social Sciences (AIJRHASS), Issue 7",
      year: 2014
    }
  ],
  administrativeRoles: [
    {
      title: "Course Coordinator",
      organization: "Department of English, University of Asia Pacific",
      period: "Ongoing"
    },
    {
      title: "Member, Seminar Committee",
      organization: "Department of English, University of Asia Pacific",
      period: "Ongoing"
    },
    {
      title: "Peer Reviewer, Cogent Arts & Humanities",
      organization: "Taylor & Francis / Routledge",
      period: "Ongoing",
      description:
        "Reviewer for a leading multidisciplinary, peer-reviewed, open-access journal publishing research across the arts and humanities."
    }
  ],
  academicProfiles: [
    {
      platform: "ResearchGate",
      url: "https://www.researchgate.net/profile/Sharifa-Akter/research"
    },
    {
      platform: "Academia.edu",
      url: "https://asiapacificuniversity.academia.edu/sharifaakter"
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?hl=en&user=8hmbi8IAAAAJ",
      profileId: "8hmbi8IAAAAJ"
    },
    {
      platform: "ORCID",
      url: "https://orcid.org/0000-0003-1933-5364",
      profileId: "0000-0003-1933-5364"
    },
    {
      platform: "Web of Science",
      url: "",
      profileId: "HTP-9518-2023"
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/sharifa-akter-90903786/"
    }
  ],
  presentations: [
    {
      title:
        "Paper presentation at the International Conference on Teaching English Literature and Interdisciplinarity",
      event:
        "International Conference on Teaching English Literature and Interdisciplinarity, East West University and ATLEB",
      year: "2023"
    },
    {
      title:
        "Participation in national conference on Critical-Affective Pedagogy for Bangladesh",
      event:
        "National conference on Critical-Affective Pedagogy for Bangladesh (Teaching Language, Literature, Cultural Studies, and Communication in English Studies), Jahangirnagar University",
      year: "2024"
    },
    {
      title:
        "ATLEB workshop on Writing and Publishing in Literary Studies",
      event:
        "ATLEB’s first in-person workshop on Writing and Publishing in Literary Studies, Dhaka University Club",
      year: "2022"
    },
    {
      title:
        "Seminar attendance: Literature in Today's Social Context",
      event:
        "BUP English Department seminar 'Literature in Today's Social Context', Department of English, Bangladesh University of Professionals",
      year: "2017"
    },
    {
      title:
        "Redrawing Gender Boundaries in Literary Terrains",
      event:
        "International Conference on Redrawing Gender Boundaries in Literary Terrains, Department of English and Humanities, BRAC University",
      year: "2017"
    },
    {
      title:
        "Strategic Madness: Critiquing Toni Morrison’s The Bluest Eye from the perspectives of Sandra M. Gilbert and Susan Gubar’s The Madwoman in the Attic",
      event:
        "International Postgraduate Conference on Language, Literature and Cultural Studies in the 21st Century: Translocating/Transgressing Boundaries, Department of English, Jahangirnagar University",
      year: "2012"
    }
  ],
  coursesTaught: [
    "HSS 101: English Language I",
    "HSS 102: English Language (Sessional)",
    "HSS 103: English Language II",
    "ENG 104: Introduction to Poetry (old syllabus)",
    "ENG 105: Introduction to Prose (old syllabus)",
    "ENG 110: Old English Poetry in Translation (old syllabus)",
    "ENG 204: Greek and Roman Mythology (old syllabus)",
    "ENG 210: 16th to 18th Century Prose (old syllabus)",
    "ENG 404: 20th Century Critical Theories (old syllabus)",
    "ENG 405: American Literature II (old syllabus)",
    "ENG 409: 20th Century Poetry and Drama (old syllabus)",
    "ENG 204: 16th and 17th Century Poetry & Prose (new syllabus)",
    "ENG 303: Literary Theory and Criticism (new syllabus)"
  ]
};

export default facultyData;
