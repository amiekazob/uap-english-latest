export interface Achievement {
  id: string
  title: string
  shortDescription: string
  date?: string
  order: number
  images: string[]
  contentSections: {
    sectionTitle: string
    sectionDescription: string
  }[]
  highlights: string[]
  category: string
  type: 'award' | 'conference' | 'recognition' | 'competition' | 'research' | 'innovation'
  link: string
}

export const achievementsData: Achievement[] = [

  {
    id: "department-ieb-accreditation",
    title: "𝗨𝗔𝗣 𝗘𝗻𝗴𝗹𝗶𝘀𝗵 𝗟𝗮𝗻𝗴𝘂𝗮𝗴𝗲 𝗖𝗹𝘂𝗯 𝗦𝗵𝗶𝗻𝗲𝘀 𝗮𝘁 𝗗𝗨𝗘𝗧 𝗘𝗻𝗴𝗹𝗶𝘀𝗵 𝗟𝗮𝗻𝗴𝘂𝗮𝗴𝗲 𝗙𝗲𝘀𝘁𝗶𝘃𝗮𝗹 𝟮𝟬𝟮𝟱",
    shortDescription: "The English Language Club (ELC), under the Directorate of Students’ Welfare (DSW), was delighted to partner with the English Language Club of DUET for the DUET English Language Festival 2025, held on 15 November",
    date: "2025-11-15T00:00:00Z",
    order: 1,
    images: [
      "/images/our-achievements/department-ieb-accreditation/1.jpg",
      "/images/our-achievements/department-ieb-accreditation/2.jpg",
      "/images/our-achievements/department-ieb-accreditation/3.jpg",
      "/images/our-achievements/department-ieb-accreditation/4.jpg",
      "/images/our-achievements/department-ieb-accreditation/5.jpg",
      "/images/our-achievements/department-ieb-accreditation/6.jpg",
      "/images/our-achievements/department-ieb-accreditation/7.jpg",
      "/images/our-achievements/department-ieb-accreditation/8.jpg"
   
    ],
    contentSections: [
    {
   sectionTitle: "UAP English Language Club Shines at DUET English Language Festival 2025",
   sectionDescription: "The English Language Club (ELC), under the Directorate of Students’ Welfare (DSW), was delighted to partner with the English Language Club of DUET for the DUET English Language Festival 2025, held on 15 November. Students from UAP represented the university with great enthusiasm, and ELC UAP was honored with the Best Club Partner Award for its active involvement in the festival.\n\nIn the competitions, Sadia Tasnim Shailey and Jannatul Juhi (from the Department of English) jointly achieved 3rd place in the Poster Presentation segment, while Sadia Tasnim Shailey also secured 4th place in the English Olympiad. Congratulations to the achievers!\n\nWe gratefully acknowledge the support of Mr. Nurul Ahad, Club Advisor, and the guidance of DSW, whose contributions were instrumental to the club’s successful participation. This collaboration with DUET provided an excellent platform for learning, exchange, and enthusiastic participation."
   }
    ],
    highlights: [
      "ELC UAP received the Best Club Partner Award at DUET English Language Festival 2025",
      "Department of English students secured 3rd place in Poster Presentation",
      "Sadia Tasnim Shailey achieved 4th place in the English Olympiad",
      "Strong inter-university collaboration through English language activities",
      "Recognition of student participation, communication, and creative expression"
    ],
    category: "Accreditation",
    type: "recognition",
    link: "/our-achievements/department-ieb-accreditation"
  },
  
{
  id: "negative-pressure-canopy-covid19",
  title: "𝗘𝗱𝗶𝘁𝗲𝗱 𝗕𝗼𝗼𝗸 (𝗡𝗼𝘃𝗲𝗹) 𝗯𝘆 𝗗𝗿. 𝗔𝗯𝘂 𝗦𝘂𝗳𝗶𝗮𝗻 𝗣𝘂𝗯𝗹𝗶𝘀𝗵𝗲𝗱 𝗯𝘆 𝗣𝗮𝗿𝘁𝗿𝗶𝗱𝗴𝗲 𝗦𝗶𝗻𝗴𝗮𝗽𝗼𝗿𝗲",
  shortDescription: "A novel titled *Mount The Everrest* (2025) by Robab Rosan, edited by Dr. Abu Sufian, has been published by Partridge Publishing, Singapore (an imprint of Penguin).",
  date: "2020-06-01T00:00:00Z",
  order: 3,
  images: [
    "/images/our-achievements/negative-pressure-canopy-covid19/1.jpg"
    
  ],
  contentSections: [
  {
  sectionTitle: "Edited Book (Novel) by Dr. Abu Sufian Published by Partridge Singapore",
  sectionDescription: "A novel titled *Mount The Everrest* (2025) by Robab Rosan, edited by Dr. Abu Sufian, has been published by Partridge Publishing, Singapore (an imprint of Penguin). Along with overseeing the full editing process, he also authored the Foreword for the book. Dr. Sufian is an Assistant Professor in the Department of English at the University of Asia Pacific (UAP).\n\nRecently, the publisher offered the book to be displayed at the LA Times Festival of Books, scheduled for April 18–19, 2026, at the University of Southern California, Los Angeles. The Amazon link for the book is: https://www.amazon.com/Mount-Everrest.../dp/B0F5W8DMCV\n\nBeyond his academic publications in international peer-reviewed journals, Dr. Sufian actively engages in creative writing and editorial projects. He has contributed over 50 poems to six international anthologies, including *Voice of Monarch Butterflies* (Amazon USA, 2016), *Apple Fruits of an Old Oak* (Kew Gardens Press, USA, 2016), *Where Are You From?* (Amazon USA, 2017), *Dandelion in a Vase of Roses* (Johnson Publication, USA, 2017), *Persian Sugar in English Tea* (Amazon USA, 2018), and *Unmasked* (Heliconia Press, Singapore, 2020). He has also edited an autobiography titled *The Next Page*, published by Aidesh, Dhaka, in 2024.\n\nCreative works of this kind are highly valued within literature studies. This achievement underscores the Department of English and the University of Asia Pacific’s encouragement of scholarly and creative contributions. The UAP community congratulates Dr. Abu Sufian on this accomplishment and wishes him continued success."
}
   
  ],
  highlights: [
    "Edited novel published internationally by Partridge Publishing, Singapore",
    "Foreword authored by Dr. Abu Sufian",
    "Book invited for display at the LA Times Festival of Books 2026",
    "Reflects active contribution to creative writing and literary scholarship",
    "Highlights the Department of English's global academic and creative presence"
  ],
  category: "Research & Innovation",
  type: "innovation",
  link: "/achievements/negative-pressure-canopy-covid19"
},
{
  id: "mujib-borsho-it-carnival-2020",
  title: "𝗠𝗿. 𝗧𝗮𝗸𝗮𝗱 𝗔𝗵𝗺𝗲𝗱 𝗖𝗵𝗼𝘄𝗱𝗵𝘂𝗿𝘆, 𝗛𝗲𝗮𝗱, 𝗘𝗻𝗴𝗹𝗶𝘀𝗵, 𝗘𝗹𝗲𝗰𝘁𝗲𝗱 𝗩𝗶𝗰𝗲 𝗣𝗿𝗲𝘀𝗶𝗱𝗲𝗻𝘁 (𝟭) 𝗼𝗳 𝗕𝗘𝗟𝗧𝗔",
  shortDescription: "We are delighted to share that Mr. Takad Ahmed Chowdhury, Associate Professor and Head of the Department of English, University of Asia Pacific (UAP), has been elected Vice President (1) of the Bangladesh English Language Teachers Association (BELTA) for the 2025–2027 term. The election took place during the Annual General Meeting (AGM) held at the RC Majumder Auditorium, University of Dhaka, on Friday, July 18, 2025.",
  date: "2025-07-18T00:00:00Z",
  order: 4,
  images: [
    "/images/our-achievements/mujib-borsho-it-carnival-2020/1.jpg",
    "/images/our-achievements/mujib-borsho-it-carnival-2020/2.jpg"
  ],
  contentSections: [
 
{
  sectionTitle: "𝗠𝗿. 𝗧𝗮𝗸𝗮𝗱 𝗔𝗵𝗺𝗲𝗱 𝗖𝗵𝗼𝘄𝗱𝗵𝘂𝗿𝘆, 𝗛𝗲𝗮𝗱, 𝗘𝗻𝗴𝗹𝗶𝘀𝗵, 𝗘𝗹𝗲𝗰𝘁𝗲𝗱 𝗩𝗶𝗰𝗲 𝗣𝗿𝗲𝘀𝗶𝗱𝗲𝗻𝘁 (𝟭) 𝗼𝗳 𝗕𝗘𝗟𝗧𝗔",
  sectionDescription: "We are delighted to share that Mr. Takad Ahmed Chowdhury, Associate Professor and Head of the Department of English at the University of Asia Pacific (UAP), has been elected Vice President (1) of the Bangladesh English Language Teachers Association (BELTA) for the 2025–2027 term. The election took place during the Annual General Meeting (AGM) held at the RC Majumder Auditorium, University of Dhaka, on Friday, July 18, 2025.\n\nBELTA is the leading professional platform for English language teachers in Bangladesh. It is a vibrant, non-profit organization committed to enhancing the quality of English language teaching across the country through national and international conferences, teacher development workshops, monthly webinars, and the publication of academic journals and newsletters. The organization fosters professional growth, collaboration, and the integration of innovative research-based teaching practices. To learn more about BELTA and its initiatives, please visit: https://www.belta-bd.org\n\nThe Executive Committee of BELTA comprises 24 members, elected biennially by the organization’s life members. Mr. Chowdhury brings over 25 years of experience in university teaching, research, academic administration, and a longstanding commitment to advancing English language education. A life member of BELTA since its early days, he has been actively engaged in its activities and leadership. Most recently, he served on the Executive Committee for the 2023–2025 term alongside distinguished colleagues from the Department of English at UAP, including Professor Dr. Zakia Ahmad and Associate Professors Dr. Mehnaz Tazeen Choudhury and Dr. Afroza Aziz Suchana.\n\nThis prestigious achievement is a moment of pride not only for the Department of English but also for the entire UAP community."
}
  ],
  highlights: [
    "Mr. Takad Ahmed Chowdhury elected Vice President (1) of BELTA (2025-2027)",
    "National-level recognition of academic leadership in English language education",
    "Strengthens UAP English representation in a major professional teachers' network",
    "Supports future teacher development, research exchange, and policy dialogue"
  ],
  category: "Competition",
  type: "competition",
  link: "/achievements/mujib-borsho-it-carnival-2020"
}




]

export const achievements = achievementsData
export type AchievementType = typeof achievementsData[0]

export const formatDate = (date: string | Date): { day: string; month: string; year: string } => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return {
    day: d.toLocaleDateString('en-US', { day: '2-digit' }),
    month: d.toLocaleDateString('en-US', { month: 'short' }),
    year: d.toLocaleDateString('en-US', { year: 'numeric' }),
  };
};
