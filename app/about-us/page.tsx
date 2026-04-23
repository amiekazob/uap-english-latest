"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"
import { 
  Calendar, 
  Users, 
  BookOpen, 
  Globe,
  GraduationCap
} from "lucide-react"

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <AnimatedSection className="relative py-20 bg-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-indigo-500/20" />
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-400/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-28 -right-28 w-96 h-96 bg-indigo-400/25 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About the Department of English
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              University of Asia Pacific (UAP)
            </p>
            <div className="inline-flex flex-wrap justify-center gap-6 text-sm bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Established 2010</span>
              </div>
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5" />
                <span>850+ Students</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5" />
                <span>Global Engagement</span>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Department Overview */}
      <AnimatedSection className="py-16" delay={0.2}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Who We Are
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
                The Department of English at UAP is a vibrant academic community committed to excellence in teaching,
                research, and creative engagement. Our programs develop critical thinking, effective communication,
                and strong analytical skills through literature, linguistics, and English language teaching.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-gray-900">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                    Teaching & Learning
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 leading-relaxed">
                  Student-centered classes, seminars, and skill-focused coursework that support reading, writing,
                  research, and professional communication.
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-gray-900">
                    <Users className="w-6 h-6 text-indigo-600" />
                    Faculty Support
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 leading-relaxed">
                  A dedicated team of faculty members who mentor students through coursework, research projects,
                  and co-curricular activities.
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-gray-900">
                    <Globe className="w-6 h-6 text-indigo-600" />
                    Engagement
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 leading-relaxed">
                  Workshops, talks, competitions, and publication opportunities that help students build confidence,
                  creativity, and leadership.
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Programs */}
      <AnimatedSection className="py-16" delay={0.35}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Academic Programs
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Explore our undergraduate and graduate programs designed for strong foundations in literature,
                linguistics, ELT, and research.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">BA in English</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-600">
                  <p>
                    Build essential skills in critical reading, academic writing, and literary and linguistic studies.
                  </p>
                  <Button asChild className="w-fit">
                    <Link href="/programs/ba-english">View Program</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">MA in English</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-600">
                  <p>
                    Advance your knowledge in applied linguistics, ELT, and research-driven academic practice.
                  </p>
                  <Button asChild className="w-fit">
                    <Link href="/programs/ma-english">View Program</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Call to Action */}
      <AnimatedSection className="relative py-16 bg-indigo-700 text-white overflow-hidden" delay={0.5}>
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-indigo-500/20" />
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-300/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-300/25 rounded-full blur-3xl" />
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Explore the Department
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Meet our faculty and discover opportunities in learning, research, and creative engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-indigo-700 hover:bg-gray-100">
                <Link href="/faculty">Our Faculty</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-blue-600 hover:bg-white hover:text-indigo-700">
                <Link href="/contact-us">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
