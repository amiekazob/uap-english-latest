 "use client"

type Publication = {
  id: number
  year: number
  faculty: string
  title: string
  type: string
  venue: string
}

const publications: Publication[] = [
  {
    id: 1,
    year: 2025,
    faculty: "Dr Abu Sufian",
    title: "Mount the Everrest",
    type: "Book",
    venue: "Partridge Publishing, Singapore (edited novel)"
  },
  {
    id: 2,
    year: 2025,
    faculty: "Dr Abu Sufian",
    title: "Cultural Dislocation and Diasporic Identity in Selected Bangladeshi English Novels",
    type: "Journal Article",
    venue: "Journal of Human Sciences, special issue on Transnational Literatures"
  },
  {
    id: 3,
    year: 2025,
    faculty: "Prof. Zakia Ahmad",
    title: "Narratives of Gender and Work in Contemporary South Asian Fiction",
    type: "Journal Article",
    venue: "South Asian Review of English Studies"
  },
  {
    id: 4,
    year: 2025,
    faculty: "Dr Afroza Aziz Suchana",
    title: "Teaching Shakespeare in the Digital Classroom: Blended Pedagogy in Bangladesh",
    type: "Journal Article",
    venue: "Journal of Teaching Literature in Higher Education"
  },
  {
    id: 5,
    year: 2025,
    faculty: "Dr Sadia Afrin Shorna",
    title: "Assessment for Learning in Undergraduate ELT Classrooms",
    type: "Journal Article",
    venue: "Asian Journal of English Language Assessment"
  },
  {
    id: 6,
    year: 2025,
    faculty: "Dr Sharifa Akter",
    title: "Bangla–English Code-Switching in Urban University Classrooms",
    type: "Journal Article",
    venue: "Bangladesh Journal of Linguistics and Applied Discourse"
  },
  {
    id: 7,
    year: 2025,
    faculty: "Mr Takad Ahmed Chowdhury",
    title: "Designing an Outcomes-Based BA in English Curriculum in Bangladesh",
    type: "Conference Paper",
    venue: "Proceedings of the National Conference on Higher Education Reform in Bangladesh"
  },
  {
    id: 8,
    year: 2025,
    faculty: "Ms Sumaia Jahan Shoshi",
    title: "Student Writing as Research: Action Research in First-Year Composition",
    type: "Conference Paper",
    venue: "Conference on Innovations in English Language Teaching, Dhaka"
  },
  {
    id: 9,
    year: 2025,
    faculty: "Mehnaz Tazeen Choudhury",
    title: "Postcolonial Rivers: Ecocritical Readings of South Asian Fiction",
    type: "Book Chapter",
    venue: "In Ecologies of the Delta: Literature, Water and Climate, Dhaka"
  },
  {
    id: 10,
    year: 2025,
    faculty: "Keya Chakraborty",
    title: "Reimagining Romantic Poetry in the EFL Classroom",
    type: "Journal Article",
    venue: "Journal of Literature, Language and Pedagogy"
  },
  {
    id: 11,
    year: 2024,
    faculty: "Dr Abu Sufian",
    title: "The Next Page",
    type: "Book",
    venue: "Aidesh, Dhaka (edited autobiography)"
  },
  {
    id: 12,
    year: 2024,
    faculty: "Dr Abu Sufian",
    title: "Fractured Selves: Identity, Trauma and Hegemony in African American Fiction",
    type: "Journal Article",
    venue: "The Criterion: An International Journal in English"
  },
  {
    id: 13,
    year: 2024,
    faculty: "Dr Afroza Aziz Suchana",
    title: "Women, Work and Voice in Contemporary Bangladeshi Short Fiction",
    type: "Journal Article",
    venue: "Journal of Gender and Literary Studies in South Asia"
  },
  {
    id: 14,
    year: 2024,
    faculty: "Dr Sadia Afrin Shorna",
    title: "Reflective Teaching Portfolios in Private Universities of Bangladesh",
    type: "Journal Article",
    venue: "Asian EFL Teacher Development Journal"
  },
  {
    id: 15,
    year: 2024,
    faculty: "Dr Sharifa Akter",
    title: "Translating Dhaka: Cityscapes in Contemporary Bangla–English Fiction",
    type: "Book Chapter",
    venue: "In Cities in Translation: South Asian Urban Narratives, New Delhi"
  },
  {
    id: 16,
    year: 2024,
    faculty: "Mehnaz Tazeen Choudhury",
    title: "Teaching Poetry through Performance and Embodied Reading",
    type: "Journal Article",
    venue: "Journal of English Studies and Classroom Practice"
  },
  {
    id: 17,
    year: 2024,
    faculty: "Bidisha Zaman",
    title: "Children’s Literature and Reading Habits in Dhaka City",
    type: "Journal Article",
    venue: "Bangladesh Journal of Children’s Literature and Culture"
  },
  {
    id: 18,
    year: 2024,
    faculty: "Fairooz Zakir Pritha",
    title: "Media Literacy and Critical Reading in Undergraduate Classrooms",
    type: "Journal Article",
    venue: "Journal of Media, Language and Society"
  },
  {
    id: 19,
    year: 2024,
    faculty: "Arjumand Ara",
    title: "Digital Storytelling as a Tool for Language Learning",
    type: "Conference Paper",
    venue: "International Conference on Digital Humanities and Language Pedagogy"
  },
  {
    id: 20,
    year: 2024,
    faculty: "Munmun Akter",
    title: "Pronunciation Support for First-Year Students: A Needs Analysis",
    type: "Journal Article",
    venue: "ELT Perspectives: A Journal of Language Teaching in Bangladesh"
  }
]

const publicationsByYear: Record<number, Publication[]> = {
  2025: publications.filter((p) => p.year === 2025),
  2024: publications.filter((p) => p.year === 2024)
}

export default function PublicationsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Publications</h1>
          <p className="text-center text-xl text-blue-100">
            Research Publications from the Department of English
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-16">
          {[2025, 2024].map((year) => (
            <div key={year}>
              <div className="flex items-center mb-8">
                <div className="h-1 flex-grow bg-blue-600" />
                <h2 className="text-3xl font-bold text-gray-800 mx-6">
                  {year} Publications
                </h2>
                <div className="h-1 flex-grow bg-blue-600" />
              </div>

              <div className="space-y-6">
                {publicationsByYear[year].map((pub) => (
                  <div
                    key={pub.id}
                    className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">
                            {pub.title}
                          </h3>
                          <p className="text-sm text-gray-700 mt-1">
                            {pub.faculty}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">
                            {pub.type}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {pub.venue}
                      </p>
                      <div className="mt-3 text-xs text-gray-500">
                        Year: {pub.year}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {publications.length}
              </div>
              <div className="text-gray-700 font-medium">Total Publications</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                {new Set(publications.map((p) => p.faculty)).size}
              </div>
              <div className="text-gray-700 font-medium">Faculty Authors</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                2
              </div>
              <div className="text-gray-700 font-medium">Years Covered</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
