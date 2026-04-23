export interface StudentLifeType {
  id: string
  title: string
  subtitle: string
  description: string
  publishedDate: string
  priority: number
  coverImage: string
  gallery?: {
    url: string
  }[]
  images: string[]
  content: {
    section: string
    details: string
    images?: string[]
    keyPoints?: string[]
  }[]
  achievements: string[]
  tags: string[]
  category: 'student-stories' | 'academic-milestones' | 'campus-culture' | 'innovation-projects' | 'community-impact'
  experienceType: 'freshman-year' | 'sophomore-year' | 'junior-year' | 'senior-year' | 'graduate-level' | 'alumni-journey' | 'academic-journey' | 'cultural-engagement' | 'first-semester'
  slug: string
  // Simplified metadata - only essential info
  metadata: {
    duration?: string
    participants?: number
    academicYear?: string
    location?: string
    externalLink?: string
  }
  // Simplified engagement - just difficulty level
  engagement: {
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'moderate' | 'challenging'
  }
  // Single impact summary instead of multiple detailed impacts
  impact: string
}

export const studentLifeData: StudentLifeType[] = [
 
  {
  id: 'every-kilometer-counts',
  title: 'Beyond Limits: A Journey of Words, Leadership, and Ambition',
  subtitle: 'Where Passion for Language Meets Technology and Leadership',
  description: 'Meet Youshra Noor — a determined and visionary student of the Department of English at the University of Asia Pacific (UAP), currently in her 1st Year, 2nd Semester. Her journey is a beautiful blend of academic excellence, leadership, creativity, and the courage to step beyond boundaries.',
  publishedDate: '2025-11-25',
  priority: 8,
  coverImage:  '/images/student-life-in-eee/every-kilometer-counts/cover.jpg',
  images: [
    '/images/student-life-in-eee/every-kilometer-counts/1.jpg',
  ],
  content: [
    {
      section: 'Where Passion for Language Meets Technology and Leadership',
      details: 'Meet Youshra Noor — a determined and visionary student of the Department of English at the University of Asia Pacific (UAP), currently in her 1st Year, 2nd Semester. Her journey is a beautiful blend of academic excellence, leadership, creativity, and the courage to step beyond boundaries.',
        //images: ['/images/student-life-in-eee/every-kilometer-counts/1.jpg',],
    },
    
    {
      section: 'Strong Academic Foundations',
      details: 'Youshra completed her Higher Secondary Certificate (HSC) from the prestigious Holy Cross College, achieving an outstanding GPA 5.00. Her academic journey there was not limited to textbooks — it was a period of exploration, confidence-building, and active participation.She engaged herself in numerous extracurricular activities that shaped her personality and strengthened her communication, organizational, and leadership skills.',
      images: ['/images/student-life-in-eee/every-kilometer-counts/2.jpg',]
    },
    {
      section: 'Leadership in Language & Communication',
      details: 'During her time at Holy Cross College, Youshra served as the Acknowledgement Officer of the English Language Club. In this role, she contributed to organizing events, promoting language-based activities, and fostering a community where students could express themselves confidently.Her involvement reflected her deep love for language, literature, and communication — qualities that naturally led her to pursue English as her major',
      images: ['/images/student-life-in-eee/every-kilometer-counts/3.jpg',]
    },
    {
      section: 'Expanding Horizons at UAP',
      details: 'After joining the University of Asia Pacific, Youshra continued to push her limits. Currently studying in the Department of English, she is not only focused on academic growth but also on interdisciplinary exposure.She is serving as an Executive Member of the Programming and Ai club of EEE- A remarkable example of her willingness to explore beyond her department. Being part of a technology-oriented club as an English major highlights her adaptability, curiosity, and progressive mindset.',
      images: ['/images/student-life-in-eee/every-kilometer-counts/3.jpg']
    },
    {
      section: 'A Vision for the Future',
      details: 'With strong academic roots, club leadership experience, and a mindset that embraces both creativity and innovation, she is steadily building a future where communication meets intelligence and ambition meets achievement.',
      images: ['/images/student-life-in-eee/every-kilometer-counts/4.jpg',]
    }
  ],
  achievements: [
    'GPA 5.00 in SSC and HSC with a strong academic foundation',
    'Vice Chancellor’s Award in 1st and 2nd semesters at UAP',
    'Current CGPA: 3.99 out of 4.00 in undergraduate studies',
    'Active leadership role in language-focused club activities',
    'Recognized for communication and event coordination skills',
    'Maintains consistent academic performance despite long daily commute',
    'Represents an interdisciplinary mindset as an English major'
  ],
  tags: [
    'academic-excellence',
    'vc-award',
    'long-distance-travel',
    'student-leader',
    'programming',
    'grit',
    'discipline',
    'uap-eee',
    'motivation'
  ],
  category: 'student-stories',
  experienceType: 'academic-journey',
  slug: 'every-kilometer-counts',
  metadata: {
    //duration: '2022–2025',
    academicYear: '2024'
  },
  engagement: {
    difficulty: 'challenging'
  },
  impact: 'This story reflects how sheer determination, time management, and self-belief can lead to excellence—no matter the obstacles. Saleh Abid’s journey inspires students from all backgrounds to aim high and keep moving forward, one kilometer at a time.'
},

{
  id: 'beyond-books-growth-through-participation',
  title: 'Full Bloom After Trials: A Story of Passion and Perseverance',
  subtitle: 'How standing firm on your strengths unlocks your full potential — a journey of building and rebuilding confidence.',
  description: 'I am Subaita Tasnim, a 1st-year 2nd-semester student of the Department of English at the University of Asia Pacific (UAP). My classmates may call me a "nerd," but my academic journey has been full of ups and downs. This story is about resilience, passion, and learning to rise stronger after every challenge.',
  publishedDate: '2025-07-15',
  priority: 2,
  coverImage: '/images/student-life-in-eee/beyond-books-growth-through-participation/1.jpg',
  images: ['/images/student-life-in-eee/beyond-books-growth-through-participation/1.jpg'],

  content: [
    {
      section: 'Full Bloom After Trials: A Story of Passion and Perseverance',
      details: 'I am Subaita Tasnim, a student of the Department of English at UAP, currently in my 1st year 2nd semester. While classmates may often refer to me as a "nerd," I have faced my fair share of academic setbacks. My journey is one of resilience — getting back up and not letting obstacles stop my passion. It might sound a little intense, but I promise I am harmless!'
    },
    {
      section: 'The Very Start of a Dream',
      details: 'From as young as five, I was a competitive and adaptive child, fascinated by learning languages. I could easily pick up Bangla, English, Hindi, and Arabic. I refused to follow stereotypes, always pursuing what I loved. When asked whether I wanted to be a doctor or engineer, I always answered "artist." My early school years reflected this drive: I scored top grades, participated actively, and earned recognition from my teachers. This was where my ambitions truly began to grow.',
      images: ['/images/student-life-in-eee/beyond-books-growth-through-participation/2.jpg'],

    },
    {
      section: 'The Conflict of Using Potential',
      details: 'Being consistently among the top five students, my parents and others expected me to pursue a conventional path, like becoming a doctor. I had a deep passion for literature and decided in 7th grade that I wanted to study English. This led to several disagreements and challenges throughout my academic journey. I passed my SSC and HSC with GPA-5.00s while actively participating in Debate, Quranic recitation, poetry, and singing.\n\nI spent a year convincing my parents that studying English was the right path, and finally, I was accepted into the Department of English at UAP. My persistence taught me the value of standing firm for one’s dreams.',
       images: ['/images/student-life-in-eee/beyond-books-growth-through-participation/3.jpg'],

    },
    {
      section: 'A Message to Juniors',
      details: 'To all juniors: Don’t limit yourself to just classes and exams. Participate in competitions, attend seminars, volunteer, and work on projects. These experiences build confidence, leadership, and communication skills — and help you make lifelong friends. Winning a quiz is not just about coming first; it is about daring to try and building the habit of active participation.'
    }
  ],

  achievements: [
    '1st Place in International Mother Language Day Quiz Competition (Notre Dame College, Mymensingh)',
    'Active participant in debate, recitation, poetry, and language events',
    'Consistent involvement in workshops, clubs, and student activities',
    'Built strong public speaking and communication confidence through co-curricular engagement'
  ],

  tags: [
    'quiz-competition',
    'co-curricular',
    'student-growth',
    'uap-english',
    'motivation',
    'language-day',
    'participation',
    'notre-dame-college-mymensingh'
  ],

  category: 'student-stories',
  experienceType: 'cultural-engagement',
  slug: 'beyond-books-growth-through-participation',

  metadata: {
    academicYear: '2024'
  },

  engagement: {
    difficulty: 'moderate'
  },

  impact: 'This story demonstrates how early participation in competitions and co-curricular activities can spark lifelong motivation and confidence, inspiring students to grow beyond academics.'
},

{
  id: "the-three-of-us-uap-journey",
  title: "Rising with Responsibility: A Story of Growth, Leadership, and New Beginnings",
  subtitle: "Turning Opportunities into Experience, and Experience into Strength",
  description: "Meet Sairindhree Barai Rimi, a passionate student of the Department of English at the University of Asia Pacific (UAP), currently pursuing her 1st Year, 2nd Semester. Her journey reflects curiosity, adaptability, and a growing sense of leadership.",
  publishedDate: "2025-07-15",
  priority: 3,
  coverImage: "/images/student-life-in-eee/the-three-of-us-uap-journey/1.jpg",
  images: [
    "/images/student-life-in-eee/the-three-of-us-uap-journey/1.jpg"
  ],
  content: [
    {
      section: "Embracing Growth at UAP",
      details: "After beginning her journey at the University of Asia Pacific, Sairindhree immersed herself in campus life with enthusiasm. She engaged in various activities, explored new opportunities, and continuously challenged herself to learn beyond the classroom. University life became a space for discovery — learning new skills, building connections, and understanding responsibility at a deeper level."
    },
    {
      section: "Looking Ahead",
      details: "Sairindhree Barai Rimi believes that growth is a continuous process. Through academic dedication, active participation, and leadership responsibilities, she is steadily shaping herself into a confident and capable individual ready to embrace future challenges. Her journey is just beginning — and every step forward adds to her strength and vision."
    },
    {
      section: "Academic Roots and Early Development",
      details: "Sairindhree completed her Higher Secondary Certificate (HSC) from Dhaka City College, one of the well-known institutions in the country. During her college years, she actively participated in various extracurricular activities that helped her build confidence, communication skills, and teamwork abilities.",
      images: ["/images/student-life-in-eee/the-three-of-us-uap-journey/2.jpg" ]
    },
    {
      section: "Finding Our Place Beyond the Classroom",
      details: "In mid-February, we ran a stall at the 'Pitha Utsab 1431' with friends and participated in the 'Codex 1.0' programming contest. Then came Techtron 2025, a national tech fest that truly inspired us. Our photos were even displayed in a photo exhibition organized by LenScape. Throughout this time, we managed CTs, assignments, quizzes, and midterms — before we knew it, our first semester was over! Her involvement beyond academics shaped her into a dynamic and socially active individual."
    },
    {
      section: "Leadership with Trust",
      details: "One of her significant achievements at UAP is being selected as the Class Representative (CR) of her section. This role reflects the trust and confidence her classmates have in her leadership. As a CR, she takes responsibility for coordination, communication, and representing her peers — strengthening her organizational and leadership capabilities every day.",
      images: ["/images/student-life-in-eee/the-three-of-us-uap-journey/3.jpg" ]
    }
  ],
  achievements: [
    "Selected as Class Representative (CR), reflecting peer trust and leadership",
    "Active participation in cultural and campus engagement programs",
    "Strengthened teamwork, coordination, and event-management skills",
    "Balanced coursework, assignments, and co-curricular involvement successfully"
  ],
  tags: [
    "friendship",
    "uap-english",
    "student-life",
    "cultural-events",
    "tech-events",
    "photo-exhibition",
    "admission-journey",
    "teamwork"
  ],
  category: "student-stories",
  experienceType: "first-semester",
  slug: "the-three-of-us-uap-journey",
  metadata: {
    academicYear: "2024"
  },
  engagement: {
    difficulty: "moderate"
  },
  impact: "This story captures the essence of transitioning from school friends to university teammates, highlighting how students can thrive together in academics and extracurriculars despite coming from different backgrounds and facing admission challenges."
},


 
  {
    id: 'freshman-survival-story',
    title: 'From Lost to Leader: A Freshman Survival Story',
    subtitle: 'How I Found My Way in University Life',
    description: 'A candid account of navigating the overwhelming first year - from getting lost on campus to finding lifelong friends and discovering my passion for electrical engineering.',
    publishedDate: '2024-06-15',
    priority: 1,
    coverImage: '/images/campus life/freshman-journey.jpg',
    images: [
      '/images/campus life/first-day-campus.jpg',
      '/images/campus life/study-group-formation.jpg',
      '/images/campus life/lab-first-time.jpg'
    ],
    content: [
      {
        section: 'The Overwhelming Beginning',
        details: 'My first day at UAP was terrifying. I got lost trying to find the EEE building, missed my first class, and felt completely out of place among all these confident-looking students.',
        images: ['/images/campus life/first-day-campus.jpg']
      },
      {
        section: 'Finding My Tribe',
        details: 'Everything changed when I joined a study group for Circuit Analysis. These strangers became my closest friends, helping me through late-night problem sets and exam stress.',
        images: ['/images/campus life/study-group-formation.jpg']
      },
      {
        section: 'The Breakthrough Moment',
        details: 'During my first lab session, when I successfully built my first working circuit, I knew I had found my calling. That spark of electricity wasn\'t just in the circuit - it was in me.',
        images: ['/images/campus life/lab-first-time.jpg']
      }
    ],
    achievements: [
      'Successfully adapted to university life in the first semester',
      'Built a dependable study circle and peer support network',
      'Improved academic confidence through regular class participation',
      'Developed stronger reading, writing, and presentation habits',
      'Found clear motivation for pursuing English studies',
      'Became an active and supportive member of the classroom community'
    ],
    tags: ['freshman-year', 'survival', 'friendship', 'discovery', 'personal-growth', 'belonging'],
    category: 'student-stories',
    experienceType: 'freshman-year',
    slug: 'freshman-survival-story',
    metadata: {
      duration: '4 years (ongoing)',
      academicYear: '2021-2025'
    },
    engagement: {
      difficulty: 'advanced'
    },
    impact: 'Transformed from a lost freshman to a confident engineering student, proving that with persistence and the right support system, anyone can find their place and passion in university life.'
  },

  /*
  {
    id: 'graduation-day-emotions',
    title: 'The Day I Finally Made It: Graduation Reflections',
    subtitle: 'Four Years of Struggle, Growth, and Triumph',
    description: 'The emotional journey of graduation day - reflecting on sleepless nights, failed exams, comeback stories, and the incredible feeling of finally holding that degree.',
    publishedDate: '2024-04-10',
    priority: 2,
    coverImage: '/images/campus life/graduation-ceremony.jpg',
    images: [
      '/images/campus life/cap-and-gown.jpg',
      '/images/campus life/family-celebration.jpg',
      '/images/campus life/friends-graduation.jpg'
    ],
    content: [
      {
        section: 'The Struggle Was Real',
        details: 'I almost gave up in third year when I failed Microprocessors twice. Sitting in that retake exam, I questioned everything. But my friends and family never stopped believing in me.'
      },
      {
        section: 'The Final Push',
        details: 'Senior year was intense - thesis deadlines, job interviews, and the constant fear of not graduating on time. Those final months tested everything I had learned about perseverance.'
      },
      {
        section: 'Walking Across That Stage',
        details: 'When they called my name and I walked across that stage, four years of struggle flashed before my eyes. My parents crying in the audience made it all worth it.'
      }
    ],
    achievements: [
      'Passed Microprocessors on the third try',
      'Completed thesis despite multiple setbacks',
      'Landed first job before graduation',
      'Made parents proud at graduation ceremony',
      'Proved doubters wrong',
      'Became first in family to earn engineering degree'
    ],
    tags: ['graduation', 'perseverance', 'family-pride', 'struggle', 'triumph', 'achievement'],
    category: 'student-stories',
    experienceType: 'senior-year',
    slug: 'graduation-day-emotions',
    metadata: {
      duration: '8 months',
      academicYear: '2024'
    },
    engagement: {
      difficulty: 'advanced'
    },
    impact: 'Demonstrated that perseverance through academic struggles leads to personal triumph, inspiring other students that failure is not final and graduation dreams are achievable with determination.'
  },
  {
    id: 'midway-crisis-comeback',
    title: 'Rock Bottom to Rising Up: My Midway Crisis',
    subtitle: 'When Everything Fell Apart in Third Year',
    description: 'The honest story of hitting rock bottom in third year - failing courses, losing motivation, and questioning my choice - and how I found the strength to climb back up.',
    publishedDate: '2024-01-15',
    priority: 3,
    coverImage: '/images/campus life/student-struggle.jpg',
    images: [
      '/images/campus life/late-night-study.jpg',
      '/images/campus life/counseling-session.jpg',
      '/images/campus life/comeback-celebration.jpg'
    ],
    content: [
      {
        section: 'The Breaking Point',
        details: 'Third year hit me like a truck. Failed three courses in one semester, lost my scholarship, and started doubting if I was cut out for engineering. I felt like a complete failure.'
      },
      {
        section: 'Finding Help',
        details: 'My advisor noticed my struggle and connected me with counseling services. Talking to someone who understood academic pressure was the first step toward healing and rebuilding my confidence.'
      },
      {
        section: 'The Slow Climb Back',
        details: 'Recovery wasn\'t instant. It took two semesters of retakes, study groups, and small victories to rebuild my GPA and my self-worth. Each passed exam felt like climbing a mountain.'
      }
    ],
    achievements: [
      'Sought help when needed most',
      'Retook and passed all failed courses',
      'Rebuilt GPA from 2.1 to 3.2',
      'Became mental health advocate on campus',
      'Learned that failure isn\'t final',
      'Developed resilience and grit'
    ],
    tags: ['crisis', 'mental-health', 'comeback', 'resilience', 'support', 'recovery'],
    category: 'student-stories',
    experienceType: 'junior-year',
    slug: 'midway-crisis-comeback',
    metadata: {
      duration: '1 semester',
      academicYear: '2024'
    },
    engagement: {
      difficulty: 'beginner'
    },
    impact: 'Showed that mental health struggles and academic failure don\'t define your future, becoming a campus advocate for student wellness and proving that comeback stories are possible.'
  },
  {
    id: 'internship-reality-check',
    title: 'Internship Reality Check: From Theory to Practice',
    subtitle: 'When Real Work Humbled My Classroom Confidence',
    description: 'My first internship was a wake-up call. Everything I thought I knew from textbooks crumbled on day one, but it became the most valuable learning experience of my university life.',
    publishedDate: '2024-05-20',
    priority: 4,
    coverImage: '/images/campus life/internship-experience.jpg',
    images: [
      '/images/campus life/first-day-office.jpg',
      '/images/campus life/mentor-guidance.jpg',
      '/images/campus life/project-completion.jpg'
    ],
    content: [
      {
        section: 'The Humbling First Day',
        details: 'I walked into the office thinking I knew everything about circuits and programming. Within hours, I realized university had only taught me the basics. Real industry problems were completely different.'
      },
      {
        section: 'Learning from Failure',
        details: 'My first project was a disaster. I spent weeks on the wrong approach before my mentor gently showed me industry best practices. It was embarrassing but incredibly educational.'
      },
      {
        section: 'Finding My Professional Voice',
        details: 'By the end of the internship, I had learned more about practical engineering than in three years of university. I also discovered what kind of engineer I wanted to become.'
      }
    ],
    achievements: [
      'Survived the reality check of first day',
      'Learned industry-standard practices',
      'Built first real-world application',
      'Received job offer from internship company',
      'Gained practical problem-solving skills',
      'Discovered career direction'
    ],
    tags: ['internship', 'reality-check', 'learning', 'humility', 'growth', 'career'],
    category: 'student-stories',
    experienceType: 'senior-year',
    slug: 'internship-reality-check',
    metadata: {
      duration: '3 days',
      academicYear: '2024'
    },
    engagement: {
      difficulty: 'advanced'
    },
    impact: 'Bridged the gap between academic theory and industry practice, helping future students understand the importance of real-world experience and professional skill development.'
  },
  {
    id: 'friendship-through-crisis',
    title: 'Friends Who Became Family: Getting Through Together',
    subtitle: 'How My Classmates Saved My University Experience',
    description: 'University isn\'t just about grades and degrees. It\'s about the people who become your chosen family, who celebrate your wins and carry you through your lowest moments.',
    publishedDate: '2024-03-10',
    priority: 5,
    coverImage: '/images/campus life/friendship-bonds.jpg',
    images: [
      '/images/campus life/study-group-fun.jpg',
      '/images/campus life/supporting-friend.jpg',
      '/images/campus life/celebration-together.jpg'
    ],
    content: [
      {
        section: 'The Group That Stuck',
        details: 'We met in first year during a particularly brutal Physics lab. What started as a study group became a support system that carried us through every semester, every Crisis, every celebration.'
      },
      {
        section: 'Through Thick and Thin',
        details: 'When Rafi\'s father got sick, we took turns bringing him notes. When Sarah failed her first exam, we studied with her until 3 AM. When I got my first job offer, they celebrated like it was their own.'
      },
      {
        section: 'More Than Classmates',
        details: 'Four years later, we\'re not just engineering graduates - we\'re family. These friendships will outlast any job, any achievement. They\'re the real treasure of university life.'
      }
    ],
    achievements: [
      'Built lifelong friendships',
      'Created unbreakable support system',
      'Learned to be there for others',
      'Experienced unconditional friendship',
      'Made university feel like home',
      'Found my chosen family'
    ],
    tags: ['friendship', 'support-system', 'chosen-family', 'loyalty', 'bonds', 'university-life'],
    category: 'student-stories',
    experienceType: 'all-years',
    slug: 'friendship-through-crisis',
    metadata: {
      academicYear: '2024'
    },
    engagement: {
      difficulty: 'beginner'
    },
    impact: 'Highlighted the importance of genuine friendships and support systems in university success, showing that academic achievement is enhanced by strong personal relationships and mutual support.'
  }
*/


]

// Utility functions for data manipulation
export const getStudentLifeByCategory = (category: StudentLifeType['category']): StudentLifeType[] => {
  return studentLifeData.filter(item => item.category === category)
}

export const getStudentLifeByExperienceType = (type: StudentLifeType['experienceType']): StudentLifeType[] => {
  return studentLifeData.filter(item => item.experienceType === type)
}

export const getStudentLifeByTag = (tag: string): StudentLifeType[] => {
  return studentLifeData.filter(item => item.tags.includes(tag))
}

export const formatPublishedDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const getSortedStudentLife = (): StudentLifeType[] => {
  return [...studentLifeData].sort((a, b) => a.priority - b.priority)
}

export const getRecentStudentLife = (limit: number = 3): StudentLifeType[] => {
  return [...studentLifeData]
    .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
    .slice(0, limit)
}
