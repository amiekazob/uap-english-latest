"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"
import { StaggeredGrid, StaggeredItem } from "@/components/ui/staggered-container"
import { 
  GraduationCap, 
  Clock, 
  Users, 
  Award, 
  BookOpen, 
  Lightbulb, 
  Target, 
  TrendingUp,
  CheckCircle,
  Star,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Globe,
  Zap,
  Cpu,
  Radio,
  Settings,

  Briefcase,
  CreditCard,
  Calculator,
  AlertTriangle,
  X,
  Trophy
} from 'lucide-react'

interface CareerPath {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  growth: string
}

interface Facility {
  id: string
  name: string
  description: string
  icon: React.ReactNode
}

interface GradeRow {
  id: string
  numericalRange: string
  letterGrade: string
  gradePoint: string
  description?: string
}

interface CourseInfo {
  code: string
  title: string
  credits: string
}

interface SemesterInfo {
  id: string
  yearLabel: string
  name: string
  totalCredits: string
  courses: CourseInfo[]
}

interface FeeStructure {
  id: string
  category: string
  amount: string
  description: string
  frequency: string
}

interface ScholarshipOption {
  id: string
  name: string
  description: string
  coverage: string
  eligibility: string
}

const careerPaths: CareerPath[] = [
  {
    id: '1',
    title: 'Power Systems Engineer',
    description: 'Design and maintain electrical power generation, transmission, and distribution systems.',
    icon: <Zap className="w-8 h-8" />,
    growth: '15% annually'
  }
 
]

const facilities: Facility[] = [
  {
    id: '1',
    name: 'Advanced Electronics Lab',
    description: 'State-of-the-art equipment for circuit design and testing',
    icon: <Cpu className="w-6 h-6" />
  }
]

const feeStructure: FeeStructure[] = [


  {
    id: '1',
    category: 'Registration Fee',
    amount: '৳30,000',
    description: 'Per semester registration fee for regular courses',
    frequency: 'Per Semester'
  },

  {
    id: '2',
    category: 'Tuition Fee',
    amount: '৳40,000',
    description: 'Per semester tuition fee for regular courses',
    frequency: 'Per Semester'
  },
  {
    id: '3',
    category: 'Admission Fee',
    amount: '৳21,500',
    description: 'One-time admission fee',
    frequency: 'One Time'
  },

 {
    id: '4',
    category: 'Application Processing Fee',
    amount: '৳1,200/- (Non-refundable)',
    description: 'One-time admission and registration fee',
    frequency: 'One Time'
  },



{
    id: '5',
    category: 'Convocation Registration Fee',
    amount: '৳10,000/-',
    description: 'One-time Convocation registration fee',
    frequency: 'One Time'
  },


  {
    id: '6',
    category: 'Laboratory Fee',
    amount: 'FREE',
    description: 'Laboratory equipment and maintenance fee',
    frequency: 'Included'
  },
  {
    id: '7',
    category: 'Library Fee',
    amount: 'FREE',
    description: 'Access to library resources and digital databases',
    frequency: 'Included'
  },
  {
    id: '8',
    category: 'Student Activity Fee',
    amount: 'FREE',
    description: 'Clubs, events, and extracurricular activities',
    frequency: 'Included'
  },
  {
    id: '9',
    category: 'Technology Fee',
    amount: 'FREE',
    description: 'IT infrastructure and software licenses',
    frequency: 'Included'
  }
]

const scholarshipOptions: ScholarshipOption[] = [
  {
    id: '1',
    name: 'Entry Level Merit Waiver',
    description: 'Based on SSC and HSC academic excellence (1st semester only)',
    coverage: '50% - 100%',
    eligibility: 'GPA 5.00 in SSC & HSC, or all A+ grades for 100% waiver'
  },
  {
    id: '2',
    name: 'Continuing Merit Waiver',
    description: 'Performance-based waiver from 2nd semester onward',
    coverage: '25% - 100%',
    eligibility: 'Top 3% (100%), Next 6% (50%), Next 10% (25%) based on CGPA'
  },
  {
    id: '3',
    name: 'Freedom Fighter Children',
    description: 'Full free studentship for children of freedom fighters',
    coverage: '100%',
    eligibility: '3% of total students as per Private University Act 2010'
  },
  {
    id: '4',
    name: 'Meritorious Students from Remote Areas',
    description: 'Full scholarship for students from underdeveloped areas',
    coverage: '100%',
    eligibility: '3% of students from remote and underdeveloped areas'
  },
  {
    id: '5',
    name: 'Sibling Discount',
    description: 'Tuition fee waiver for 2nd sibling',
    coverage: '60%',
    eligibility: 'Second sibling studying at UAP'
  },
  {
    id: '6',
    name: 'Need-Based Scholarship',
    description: 'Special tuition fee waiver for poor but meritorious students',
    coverage: '10% - 100%',
    eligibility: 'Based on performance at UAP and financial need'
  }
]

const programHighlights = [
  '4-Year Bachelor\'s Degree Program',
  '123 Credit Hours Total',
  'Industry-Focused Curriculum',
  'Experienced Faculty Members',
  'Internship & Co-op Opportunities',
  'Strong Industry Partnerships',
  'Modern Campus in Dhaka',
  'Active Student Organizations'
]

const admissionRequirements = [
  'GPA of below 3.00 in SSC and HSC are not acceptable.',
  'A Level and O Level Candidates must fulfill the criteria of having GPA 3.00 in both O level and A Level examinations. Candidates should pass minimum 5 subjects in O level and minimum 2 Subjects in A Level. However, department wise admission criteria should also be fulfilled.',
  'Diploma students: CGPA 3.00 in relevant engineering fields with science background in SSC',
  'HSC passed candidates of 2022, 2023, and 2024 are eligible for Spring 2025',
  'Pass UAP Admission Test',
  'All exempted candidates will have to face an interview to determine verbal proficiency in English.'
  
]

const undergraduateSemesters: SemesterInfo[] = [
  {
    id: 'y1s1',
    yearLabel: 'First Year',
    name: 'First Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 101', title: 'Basics of English Language', credits: '3.00' },
      { code: 'ENG 102', title: 'Learning the Four Language Skills', credits: '3.00' },
      { code: 'ENG 103', title: 'Public Speaking and Presentation Skills', credits: '3.00' },
      { code: 'ENG 104', title: 'Introduction to Poetry and Prose', credits: '3.00' },
      { code: 'ENG 105', title: 'Bangla Language and Literature', credits: '3.00' },
      { code: 'CST 100', title: 'Computer Skills (Non-Credit)', credits: '3.00' }
    ]
  },
  {
    id: 'y1s2',
    yearLabel: 'First Year',
    name: 'Second Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 106', title: 'Bangladesh Studies', credits: '3.00' },
      { code: 'ENG 107', title: 'Academic Writing', credits: '3.00' },
      { code: 'ENG 108', title: 'Introduction to Drama', credits: '3.00' },
      { code: 'ENG 109', title: 'English for Business Communication', credits: '3.00' },
      { code: 'ENG 110', title: 'Introduction to Linguistics', credits: '3.00' }
    ]
  },
  {
    id: 'y2s1',
    yearLabel: 'Second Year',
    name: 'First Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 201', title: 'Introduction to the History of England', credits: '3.00' },
      { code: 'ENG 202', title: 'Old and Middle English Poetry in Translation', credits: '3.00' },
      { code: 'ENG 203', title: 'Environment and Society', credits: '3.00' },
      { code: 'ENG 204', title: '16th and 17th Century Poetry and Prose', credits: '3.00' },
      { code: 'ENG 205', title: 'Greek and Roman Classics in Translation', credits: '3.00' }
    ]
  },
  {
    id: 'y2s2',
    yearLabel: 'Second Year',
    name: 'Second Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 206', title: 'Learning Language through Literature', credits: '3.00' },
      { code: 'ENG 207', title: '18th Century Literature', credits: '3.00' },
      { code: 'ENG 208', title: 'English Drama from Marlowe to Congreve', credits: '3.00' },
      { code: 'ENG 209', title: 'History of the English Language', credits: '3.00' },
      { code: 'ENG 210', title: 'Victorian Poetry and Drama', credits: '3.00' }
    ]
  },
  {
    id: 'y3s1',
    yearLabel: 'Third Year',
    name: 'First Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 301', title: 'Romantic Poetry', credits: '3.00' },
      { code: 'ENG 302', title: 'Introduction to English Language Teaching', credits: '3.00' },
      { code: 'ENG 303', title: 'Literary Theory and Criticism', credits: '3.00' },
      { code: 'ENG 304', title: 'Fundamentals of Western and Eastern Thoughts', credits: '3.00' },
      { code: 'ENG 305', title: '19th Century Novels', credits: '3.00' }
    ]
  },
  {
    id: 'y3s2',
    yearLabel: 'Third Year',
    name: 'Second Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 306', title: 'Modern Poetry', credits: '3.00' },
      { code: 'ENG 307', title: 'Theatre and Performance: An Introduction', credits: '3.00' },
      { code: 'ENG 308', title: 'American Literature I', credits: '3.00' },
      { code: 'ENG 309', title: 'Pragmatics and Discourse Analysis', credits: '3.00' },
      { code: 'ENG 310', title: '20th Century Drama', credits: '3.00' }
    ]
  },
  {
    id: 'y4s1',
    yearLabel: 'Fourth Year',
    name: 'First Semester',
    totalCredits: '15.00',
    courses: [
      { code: 'ENG 401', title: 'Introduction to Sociolinguistics', credits: '3.00' },
      { code: 'ENG 402', title: 'Continental Literature in Translation', credits: '3.00' },
      { code: 'ENG 403', title: 'Philosophy of Education', credits: '3.00' },
      { code: 'ENG 404', title: 'American Literature II', credits: '3.00' },
      { code: 'ENG 405', title: 'Modern Novels', credits: '3.00' }
    ]
  },
  {
    id: 'y4s2',
    yearLabel: 'Fourth Year',
    name: 'Second Semester',
    totalCredits: '18.00',
    courses: [
      { code: 'ENG 406', title: 'Introduction to Psycholinguistics', credits: '3.00' },
      { code: 'ENG 407', title: 'Language and Media', credits: '3.00' },
      { code: 'ENG 408', title: 'Intensive Reading of Shakespeare’s Plays', credits: '3.00' },
      { code: 'ENG 409', title: 'Contemporary English Literature', credits: '3.00' },
      { code: 'ENG 410', title: 'Introduction to 20th Century Critical Theory', credits: '3.00' },
      { code: 'ENG 411', title: 'Research Methodology', credits: '3.00' }
    ]
  }
]

const gradingScale: GradeRow[] = [
  {
    id: '1',
    numericalRange: '80% and above',
    letterGrade: 'A+',
    gradePoint: '4.00',
    description: 'A Plus'
  },
  {
    id: '2',
    numericalRange: '75% to less than 80%',
    letterGrade: 'A',
    gradePoint: '3.75',
    description: 'A Regular'
  },
  {
    id: '3',
    numericalRange: '70% to less than 75%',
    letterGrade: 'A-',
    gradePoint: '3.50',
    description: 'A Minus'
  },
  {
    id: '4',
    numericalRange: '65% to less than 70%',
    letterGrade: 'B+',
    gradePoint: '3.25',
    description: 'B Plus'
  },
  {
    id: '5',
    numericalRange: '60% to less than 65%',
    letterGrade: 'B',
    gradePoint: '3.00',
    description: 'B Regular'
  },
  {
    id: '6',
    numericalRange: '55% to less than 60%',
    letterGrade: 'B-',
    gradePoint: '2.75',
    description: 'B Minus'
  },
  {
    id: '7',
    numericalRange: '50% to less than 55%',
    letterGrade: 'C+',
    gradePoint: '2.50',
    description: 'C Plus'
  },
  {
    id: '8',
    numericalRange: '45% to less than 50%',
    letterGrade: 'C',
    gradePoint: '2.25',
    description: 'C Regular'
  },
  {
    id: '9',
    numericalRange: '40% to less than 45%',
    letterGrade: 'D',
    gradePoint: '2.00'
  },
  {
    id: '10',
    numericalRange: 'Less than 40%',
    letterGrade: 'F',
    gradePoint: '0.00'
  },
  {
    id: '11',
    numericalRange: 'Exemption',
    letterGrade: 'E',
    gradePoint: '--',
    description: 'Exemption (credit transfer from other institution)'
  },
  {
    id: '12',
    numericalRange: 'Incomplete',
    letterGrade: 'I',
    gradePoint: '--',
    description: 'Incomplete work due to reasons beyond student control'
  }
]

export default function BSCEEEPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 py-24 relative">
          <AnimatedSection animation="fadeIn" className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Bachelor of Arts in
              <span className="block text-yellow-300">English</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed opacity-90">
              Committed to Excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold">
                <Award className="w-5 h-5 mr-2" />
                Apply Now
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 font-semibold">
                <BookOpen className="w-5 h-5 mr-2" />
                Download Brochure
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Program Overview */}
        <AnimatedSection animation="slideUp" delay={0.1} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Program <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Overview</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our BA in English program combines theoretical knowledge with practical skills to prepare you for the rapidly evolving field of English language and Literature.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">4 Years</div>
              <div className="text-gray-600">Duration</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">123</div>
              <div className="text-gray-600">Credit Hours</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">30:1</div>
              <div className="text-gray-600">Student-Faculty Ratio</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <Award className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">BELTA</div>
              <div className="text-gray-600">Accredited(Applied for renewal in 2025)</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-6 h-6 mr-3 text-blue-600" />
                Program Highlights
              </h3>
              <div className="space-y-3">
                {programHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <GraduationCap className="w-6 h-6 mr-3 text-green-600" />
                Admission Requirements
              </h3>
              <div className="space-y-3">
                {admissionRequirements.map((requirement, index) => (
                  <div key={index} className="flex items-start">
                    <Star className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slideUp" delay={0.15} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Vision <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">&amp; Mission</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Department of English, B.A. (Hons.) in English Language and Literature, University of Asia Pacific.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lightbulb className="w-6 h-6 mr-3 text-yellow-500" />
                Vision of the Programme
              </h3>
              <p className="text-gray-700 leading-relaxed text-base">
                The Department of English is committed to excellence, and aims to become a leader in classroom pedagogy, and research both in the fields of literature and language, and service to the community. The aim of the programme is to create morally and ethically responsible professionals who can serve competently, and proficiently in multifarious academic and non-academic sectors.
              </p>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-6 h-6 mr-3 text-blue-600" />
                Mission of the Programme
              </h3>
              <ul className="space-y-3 text-gray-700 text-base">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Enable the students to explore the relationship between linguistic structure and its literary heritage and how language operates in both society and literature.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Inculcate moral, intellectual and ethical values much needed for both their social and professional lives.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Develop the theoretical tools that will enable students to analyze and interpret a wide range of texts.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Foster technological literacy such as information retrieval, research and communication.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Instill leadership skills for promoting service to the field of education and research.
                  </span>
                </li>
              </ul>
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slideUp" delay={0.2} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Undergraduate <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Courses</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Semester-wise course structure for the B.A. (Hons.) in English Language and Literature programme.
            </p>
          </div>

          <StaggeredGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {undergraduateSemesters.map((sem) => (
              <StaggeredItem key={sem.id}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-500">{sem.yearLabel}</p>
                        <CardTitle className="text-xl font-bold text-gray-900">
                          {sem.name}
                        </CardTitle>
                      </div>
                      <Badge className="bg-blue-50 text-blue-800">
                        Total: {sem.totalCredits} Cr
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border border-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 border-b border-gray-200 text-left text-gray-700">
                              Course Code
                            </th>
                            <th className="px-3 py-2 border-b border-gray-200 text-left text-gray-700">
                              Course Title
                            </th>
                            <th className="px-3 py-2 border-b border-gray-200 text-right text-gray-700">
                              Credits
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {sem.courses.map((course) => (
                            <tr key={course.code} className="border-t border-gray-200">
                              <td className="px-3 py-2 text-gray-900 whitespace-nowrap">
                                {course.code}
                              </td>
                              <td className="px-3 py-2 text-gray-700">
                                {course.title}
                              </td>
                              <td className="px-3 py-2 text-gray-900 text-right">
                                {course.credits}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </StaggeredItem>
            ))}
          </StaggeredGrid>
        </AnimatedSection>

        {/* Career Opportunities */}
        <AnimatedSection animation="slideUp" delay={0.3} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Opportunities</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our graduates are highly sought after by leading companies in Bangladesh and internationally. Explore the diverse career paths available to English graduates.
            </p>
          </div>
          
          <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careerPaths.map((career) => (
              <StaggeredItem key={career.id}>
                <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    {career.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{career.title}</h3>
                  <p className="text-gray-600 mb-4">{career.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-blue-500 mr-2" />
                      <span className="text-sm font-medium text-gray-700"></span>
                    </div>
                  </div>
                </Card>
              </StaggeredItem>
            ))}
          </StaggeredGrid>
        </AnimatedSection>

        {/* Tuition Fees */}
        <AnimatedSection animation="slideUp" delay={0.4} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tuition <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Fees</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent and competitive fee structure with flexible payment options and generous scholarship opportunities to make quality education accessible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Fee Structure */}
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calculator className="w-6 h-6 mr-3 text-green-600" />
                Fee Structure
              </h3>
              <div className="space-y-4">
                {feeStructure.map((fee) => (
                  <div key={fee.id} className={`flex items-center justify-between p-4 rounded-lg ${
                    fee.amount === 'FREE' ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                  }`}>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{fee.category}</h4>
                      <p className="text-sm text-gray-600">{fee.description}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-xl font-bold ${
                        fee.amount === 'FREE' ? 'text-green-600' : 'text-blue-600'
                      }`}>{fee.amount}</div>
                      <div className={`text-xs ${
                        fee.amount === 'FREE' ? 'text-green-500' : 'text-gray-500'
                      }`}>{fee.frequency}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">Total Per Semester:</span>
                  <span className="text-2xl font-bold text-blue-600">৳ 70,000</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-semibold text-gray-900">Total Program Cost:</span>
                  <span className="text-2xl font-bold text-blue-600">৳ 5,92,700</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">*Excluding admission fee. Fees may be subject to annual revision.</p>
              </div>
              
              {/* Included Services */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Included at No Additional Cost
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-green-700">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span>Laboratory Equipment & Maintenance</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span>Library Resources & Digital Databases</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span>Student Clubs & Activities</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span>IT Infrastructure & Software Licenses</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Payment Options */}
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <CreditCard className="w-6 h-6 mr-3 text-blue-600" />
                Payment Options
              </h3>
              
              <div className="space-y-6">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-blue-500" />
                    Installment Plan
                  </h4>
                  <p className="text-gray-600 text-sm mb-2">Pay tuition fees in 4 convenient installments</p>
                  <div className="text-sm text-gray-700 space-y-1">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      <span><strong>1st Installment:</strong> Registration fees</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      <span><strong>2nd Installment:</strong> 30% of the Tuition fees</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      <span><strong>3rd Installment:</strong> 30% of the Tuition fees</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      <span><strong>4th Installment:</strong> 40% of the Tuition fees</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Scholarships */}
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Scholarship <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">Opportunities</span>
            </h3>
            
            <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scholarshipOptions.map((scholarship) => (
                <StaggeredItem key={scholarship.id}>
                  <Card className="p-6 hover:shadow-lg transition-shadow duration-300 h-full">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-xl font-bold text-gray-900">{scholarship.name}</h4>
                      <Badge className="bg-yellow-100 text-yellow-800">{scholarship.coverage}</Badge>
                    </div>
                    <p className="text-gray-600 mb-4">{scholarship.description}</p>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span><strong>Eligibility:</strong> {scholarship.eligibility}</span>
                    </div>
                  </Card>
                </StaggeredItem>
              ))}
            </StaggeredGrid>
            
            {/* Scholarship Disqualification */}
            <Card className="mt-8 p-6 bg-red-50 border-red-200">
              <h4 className="text-xl font-bold text-red-800 mb-4 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Scholarship Disqualification Criteria
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-red-700">
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>CGPA below 3.5 for Merit Waiver</span>
                </div>
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>Any "F" grade in courses</span>
                </div>
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>Not taking full credit load</span>
                </div>
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>Disciplinary action/misconduct</span>
                </div>
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>Discontinuation of semester</span>
                </div>
              </div>
            </Card>
            
            {/* Special Scholarships */}
            <Card className="mt-6 p-6 bg-blue-50 border-blue-200">
              <h4 className="text-xl font-bold text-blue-800 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Special Scholarships
              </h4>
              <div className="space-y-3">
                <div className="flex items-start">
                  <Trophy className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-blue-900">ICPC – Jamilur Reza Chowdhury Scholarship</h5>
                    <p className="text-blue-700 text-sm">For students excelling in competitive programming</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </AnimatedSection>
        
        <AnimatedSection animation="slideUp" delay={0.4} className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Evaluation</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The total performance of a student in a course is based on a scheme of continuous assessments.
            </p>
          </div>

          <Card className="p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
              Total Mark Distribution (Per Course)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-gray-200 bg-gray-50 text-center">
                <p className="text-sm font-semibold text-gray-600 mb-1">Assessment</p>
                <p className="text-2xl font-bold text-blue-700">30%</p>
              </div>
              <div className="p-4 rounded-lg border border-gray-200 bg-gray-50 text-center">
                <p className="text-sm font-semibold text-gray-600 mb-1">Mid Semester Examination</p>
                <p className="text-2xl font-bold text-blue-700">20%</p>
              </div>
              <div className="p-4 rounded-lg border border-gray-200 bg-gray-50 text-center">
                <p className="text-sm font-semibold text-gray-600 mb-1">Semester Final Examination</p>
                <p className="text-2xl font-bold text-blue-700">50%</p>
              </div>
            </div>
            <div className="mt-4 text-center text-sm text-gray-700">
              Total: <span className="font-semibold">100%</span>
            </div>
          </Card>

          <Card className="p-8">
            <div className="space-y-4 text-sm text-gray-700">
              <div>
                <p className="font-semibold mb-1">(a) Assessment</p>
                <p>
                  Marks for assessment are given by the course teacher through class tests, quizzes, assignments, presentations, class performance, class attendance, etc. There should be at least (n+1) assessments, where &apos;n&apos; is the number of class tests for a course. The course teacher must submit a copy of assessment marks (mentioning the fractions in class tests, quizzes etc.) of the course to the Head of the department.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">(b) Mid Semester Examination</p>
                <p>
                  The mid semester examination is held according to the academic calendar published by the university at the beginning of a semester. Classes remain suspended during the mid semester examination, which is to be completed within one week.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">(c) Semester Final Examination</p>
                <p>
                  The semester final examination starts after one week&apos;s recess as preparatory leave at the end of regular classes for a semester. The duration of each examination is three hours for a three-credit course. A student is required to attend at least 75% of the classes held for every course in order to sit for the semester final examination as well as repeat examinations.
                </p>
              </div>
            </div>
          </Card>
        </AnimatedSection>
        
        <AnimatedSection animation="slideUp" delay={0.45} className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Grading <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">System</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Students are given letter grades in each course equivalent to a certain number of grade points. The University of Asia Pacific (UAP) follows the uniform grading system recommended by the University Grants Commission (UGC) of Bangladesh.
            </p>
          </div>

          <Card className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Calculator className="w-6 h-6 mr-3 text-purple-600" />
              Letter Grades and Corresponding Grade Points
            </h3>

            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-200 px-4 py-2 text-left text-gray-700">
                      Numerical Grade
                    </th>
                    <th className="border border-gray-200 px-4 py-2 text-left text-gray-700">
                      Letter Grade
                    </th>
                    <th className="border border-gray-200 px-4 py-2 text-left text-gray-700">
                      Grade Point
                    </th>
                    <th className="border border-gray-200 px-4 py-2 text-left text-gray-700">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {gradingScale.map((row) => (
                    <tr key={row.id} className="border-t border-gray-200">
                      <td className="px-4 py-2 text-gray-800">
                        {row.numericalRange}
                      </td>
                      <td className="px-4 py-2 font-semibold text-gray-900">
                        {row.letterGrade}
                      </td>
                      <td className="px-4 py-2 text-gray-800">
                        {row.gradePoint}
                      </td>
                      <td className="px-4 py-2 text-gray-600">
                        {row.description || ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-3 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Grade &apos;E&apos; (Exemption):</span>{' '}
                Grade E means Exemption. It is awarded to a student admitted to UAP with credits earned at another university or academic institution, for which the student is exempted at UAP.
              </p>
              <p>
                <span className="font-semibold">Grade &apos;I&apos; (Incomplete):</span>{' '}
                Grade I may be given when a student fails to appear at the semester final examinations only for reasons beyond their control. Grade I shall be converted to the actual grade obtained when available by the following semester; otherwise it will be converted to an F grade and the student must register for the course again with payment of usual fees.
              </p>
            </div>
          </Card>
        </AnimatedSection>

        {/* Facilities */}
        <AnimatedSection animation="slideUp" delay={0.5} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              First-Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Facilities</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our state-of-the-art laboratories and facilities provide hands-on learning experiences that prepare you for real-world engineering challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility) => (
              <Card key={facility.id} className="p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-blue-600">{facility.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{facility.name}</h3>
                    <p className="text-gray-600">{facility.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </AnimatedSection>

        {/* Call to Action */}
        <AnimatedSection animation="fadeIn" delay={0.6}>
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white rounded-3xl p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your  Journey?
              </h2>
              <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
                Join the next generation of  ELT and Linguistics. Apply now and transform your passion into a rewarding career.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button size="lg" className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold">
                  <Calendar className="w-5 h-5 mr-2" />
                  Apply for Admission
                </Button>
                <Link href="/contact-us">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 font-semibold">
                    <Phone className="w-5 h-5 mr-2" />
                    Contact Admissions
                  </Button>
                </Link>
              </div>
              
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>74/A Green Road, Dhaka</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>+880-2-8157091-4</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Mail className="w-5 h-5" />
                  <span>admission@uap-bd.edu</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
