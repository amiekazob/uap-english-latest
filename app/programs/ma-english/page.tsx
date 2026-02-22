'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AnimatedSection } from '@/components/ui/animated-section'
import { StaggeredGrid, StaggeredItem } from '@/components/ui/staggered-container'
import { 
  GraduationCap, 
  Clock, 
  Users, 
  BookOpen, 
  Lightbulb, 
  Target, 
  TrendingUp,
  CheckCircle,
  Star,
  MapPin,
  Phone,
  Mail,
  Globe,
  Zap,
  Cpu,
  Radio,
  Settings,
  BarChart3,
  Briefcase,
  DollarSign,
  CreditCard,
  PiggyBank,
  Calculator
} from 'lucide-react'

interface CareerPath {
  id: string
  title: string
  description: string
  averageSalary: string
  growthRate: string
  icon: React.ReactNode
}

interface Facility {
  id: string
  name: string
  description: string
  icon: React.ReactNode
}

interface FeeStructure {
  id: string
  category: string
  amount: string
  description: string
  frequency: string
}



interface GraduateCourse {
  code: string
  title: string
  credits: string
}

interface GraduateSemester {
  id: string
  name: string
  totalCredits: string
  courses: GraduateCourse[]
}

const graduateSemesters: GraduateSemester[] = [
  {
    id: 'y1s1',
    name: 'First Year First Semester',
    totalCredits: '18.00',
    courses: [
      { code: 'ELT 601', title: 'Second Language Acquisition', credits: '3.00' },
      { code: 'ELT 602', title: 'Teaching the Language Skills', credits: '3.00' },
      { code: 'ELT 603', title: 'Teaching Language through Literature', credits: '3.00' },
      { code: 'ELT 604', title: 'The Psychology of Language Learning', credits: '3.00' },
      { code: 'ELT 605', title: 'Research Methodology', credits: '3.00' },
      { code: 'ELT 606', title: 'Testing and Assessment', credits: '3.00' }
    ]
  },
  {
    id: 'y1s2',
    name: 'First Year Second Semester',
    totalCredits: '27.00',
    courses: [
      { code: 'ELT 607', title: 'Syllabus Design and Materials Development for ELT', credits: '3.00' },
      { code: 'ELT 608', title: 'Training to Teach (teacher development)', credits: '3.00' },
      { code: 'ELT 609', title: 'Teaching Practicum', credits: '3.00' },
      { code: 'ELT 610', title: 'Language, Society and Culture', credits: '3.00' },
      { code: 'ELT 611', title: 'Technology in the Language Classroom', credits: '3.00' },
      { code: 'ELT 612', title: 'ELT Management', credits: '3.00' },
      { code: 'ELT 613', title: 'World Englishes', credits: '3.00' },
      { code: 'ELT 625', title: 'Dissertation', credits: '6.00' }
    ]
  }
]

const careerPaths: CareerPath[] = [
  {
    id: '1',
    title: 'Research Scientist',
    description: 'Lead cutting-edge research in electrical and electronic engineering',
    averageSalary: '৳8,00,000 - ৳15,00,000',
    growthRate: '12%',
    icon: <Lightbulb className="w-6 h-6" />
  }
]

const facilities: Facility[] = [
  {
    id: '1',
    name: 'Advanced Research Labs',
    description: 'State-of-the-art research facilities with latest equipment',
    icon: <Cpu className="w-6 h-6" />
  }
 
]

const feeStructure: FeeStructure[] = [
  {
    id: '1',
    category: 'Application Fee',
    amount: 'Tk. 1,200/-',
    description: 'Non-refundable',
    frequency: 'One Time'
  },
  {
    id: '2',
    category: 'Tuition Fee',
    amount: 'Tk. 54,000/-',
    description: 'Per semester',
    frequency: 'Per semester'
  },
  {
    id: '3',
    category: 'Admission Fee',
    amount: 'Tk. 18,500/-',
    description: 'One-time admission processing fee',
    frequency: 'One Time'
  },

 {
    id: '4',
    category: 'Convocation Registration  Fee',
    amount: 'Tk. 10,000/-',
    description: 'One-time Registration Fee',
    frequency: 'One Time'
  },


]



const programHighlights = [
  'Advanced Research Opportunities',
  'Industry-Academia Collaboration',
  'International Faculty',
  'Thesis-based Program',
  'Flexible Course Selection'
]

const admissionRequirements = [
  'Must not have 3rd division/class or below GPA/CGPA of 2.50 out of CGPA 4.0 in any public examination',
]

export default function MScEEEPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <AnimatedSection animation="fadeIn" className="text-center mb-16">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2">
              Graduate Program
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Master of Arts in
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                Applied Linguistics and ELT
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Advance your career with cutting-edge research and specialized knowledge in Applied Linguistics and ELT. Join our graduate program designed for innovation and excellence.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {programHighlights.map((highlight, index) => (
                <Badge key={index} variant="outline" className="px-3 py-1 text-sm">
                  {highlight}
                </Badge>
              ))}
            </div>
            

          </div>
        </AnimatedSection>



        <AnimatedSection animation="slideUp" delay={0.15} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Vision <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">&amp; Mission</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Department of English, M.A. in Applied Linguistics and ELT, University of Asia Pacific.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lightbulb className="w-6 h-6 mr-3 text-yellow-500" />
                Vision of the Programme
              </h3>
              <p className="text-gray-700 leading-relaxed text-base">
                Grounded in pedagogical methodologies attuned to evolving academic paradigms and guided by a firm commitment to excellence, the Department of English aspires to distinguish itself nationally through advanced classroom pedagogy, rigorous scholarship in literary and linguistic studies, and meaningful contributions to the profession and the wider community.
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
                    Enable students to explore the intersections between linguistic structures and the role of language in both social and literary discourse.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Inculcate moral, intellectual and ethical values essential for their social and professional lives.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Develop innovative approaches to pedagogy that will enable students to become confident and efficient educators.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Cultivate technological literacy, with particular emphasis on information retrieval, research practices and scholarly communication.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span>
                    Develop leadership skills that enable students to contribute to the advancement of education and research.
                  </span>
                </li>
              </ul>
            </Card>
          </div>
        </AnimatedSection>

        {/* Program Overview */}
        <AnimatedSection animation="slideUp" delay={0.2} className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Duration</h3>
              <p className="text-gray-600 mb-2">1.5 - 2 Years</p>
              <p className="text-sm text-gray-500">Full-time Program</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Credits</h3>
              <p className="text-gray-600 mb-2">36 Credit Hours</p>
              <p className="text-sm text-gray-500">Including Thesis</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Class Size</h3>
              <p className="text-gray-600 mb-2">50-70 Students</p>
              <p className="text-sm text-gray-500">Medium Cohorts</p>
            </Card>
          </div>
        </AnimatedSection>

        {/* Admission Requirements */}
        <AnimatedSection animation="slideUp" delay={0.3} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Admission <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Requirements</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our selective graduate program designed for ambitious engineers ready to push the boundaries of technology.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {admissionRequirements.map((requirement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </AnimatedSection>

     

        <AnimatedSection animation="slideUp" delay={0.5} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Course <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">Summary</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Graduate courses for the M.A. in Applied Linguistics and ELT (M.A. in English), each typically comprising 3 credits unless otherwise specified.
            </p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {graduateSemesters.map((semester) => (
              <Card key={semester.id} className="p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{semester.name}</h3>
                  </div>
                  <Badge className="bg-blue-50 text-blue-800 border border-blue-200">
                    Total: {semester.totalCredits} Credits
                  </Badge>
                </div>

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
                      {semester.courses.map((course) => (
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
              </Card>
            ))}
          </div>
        </AnimatedSection>

        {/* Tuition Fees */}
        <AnimatedSection animation="slideUp" delay={0.6} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tuition <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Fees</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Competitive graduate program fees with transparent pricing structure.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12">
            {/* Fee Structure */}
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calculator className="w-6 h-6 mr-3 text-green-600" />
                Fee Structure
              </h3>
              <div className="space-y-4">
                {feeStructure.map((fee) => (
                  <div key={fee.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{fee.category}</h4>
                      <p className="text-sm text-gray-600">{fee.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-green-600">{fee.amount}</div>
                      <div className="text-xs text-gray-500">{fee.frequency}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Total Program Cost (36 Credits):</span>
                    <span className="text-2xl font-bold text-green-600">Tk. 1,37,700/-</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">36 Credits, Two Semesters + Admission Fee</p>
                </div>
              </div>
            </Card>
          </div>
        </AnimatedSection>

        {/* Research Facilities */}
        <AnimatedSection animation="slideUp" delay={0.7} className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Research <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Facilities</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access world-class research facilities and collaborate with leading faculty on cutting-edge projects.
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
        <AnimatedSection animation="fadeIn" delay={0.8}>
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white rounded-3xl p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Advance Your Career?
              </h2>
              <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
                Join our prestigious MA in Applied Linguistics and ELT  program and become a leader in Applied Linguistics and ELT expert.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                  Apply for Admission
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
                  Schedule Campus Visit
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
