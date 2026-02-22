export type FacultyRole =
  | "HOD"
  | "Professor"
  | "Associate Professor"
  | "Assistant Professor"
  | "Lecturer";

export type FacultyMember = {
  id: string;
  name: string;
  designation: string;
  role: FacultyRole;
};

export const facultyMembers: FacultyMember[] = [
  {
    id: "takad-ahmed-chowdhury",
    name: "Mr. Takad Ahmed Chowdhury",
    designation: "Associate Professor & Head",
    role: "HOD",
  },
  {
    id: "zakia-ahmad",
    name: "Prof. Zakia Ahmad, PhD",
    designation: "Professor",
    role: "Professor",
  },
  {
    id: "mehnaz-tazeen-choudhury",
    name: "Dr. Mehnaz Tazeen Choudhury",
    designation: "Associate Professor",
    role: "Associate Professor",
  },
  {
    id: "afroza-aziz-suchana",
    name: "Dr. Afroza Aziz Suchana",
    designation: "Associate Professor",
    role: "Associate Professor",
  },
  {
    id: "arjumand-ara",
    name: "Ms. Arjumand Ara",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "keya-chakraborty",
    name: "Keya Chakraborty",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "sharifa-akter",
    name: "Dr. Sharifa Akter",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "bidisha-zaman",
    name: "Ms. Bidisha Zaman",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "niger-afroz-islam",
    name: "Ms. Niger Afroz Islam",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "ismat-zarin",
    name: "Ms. Ismat Zarin",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "sadia-afrin-shorna",
    name: "Dr. Sadia Afrin Shorna",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "mohammed-farman-ullah-bhuiyan",
    name: "Mohammed Farman Ullah Bhuiyan",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "subrina-islam",
    name: "Ms. Subrina Islam",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "abu-sufian",
    name: "Dr. Abu Sufian",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "saimum-rahman-prattay",
    name: "Mr. Saimum Rahman Prattay",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "nurul-ahad",
    name: "Nurul Ahad",
    designation: "Assistant Professor",
    role: "Assistant Professor",
  },
  {
    id: "kazi-amzad-hossain",
    name: "Mr. Kazi Amzad Hossain",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "iffat-jahan-suchona",
    name: "Ms. Iffat Jahan Suchona",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "fariha-rubaiyat-khan",
    name: "Ms. Fariha Rubaiyat Khan",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "tasmiah-aktar",
    name: "Ms. Tasmiah Aktar",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "sifatur-rahim",
    name: "Mr. Sifatur Rahim",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "nusrat-hossain",
    name: "Ms. Nusrat Hossain",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "fairooz-zakir-pritha",
    name: "Ms. Fairooz Zakir Pritha",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "sumaia-jahan-shoshi",
    name: "Ms. Sumaia Jahan Shoshi",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "mumyaja-mohammad",
    name: "Ms. Mumyaja Mohammad",
    designation: "Lecturer",
    role: "Lecturer",
  },
  {
    id: "marzia-hossain-chaity",
    name: "Ms. Marzia Hossain Chaity",
    designation: "Lecturer",
    role: "Lecturer",
  },
];
