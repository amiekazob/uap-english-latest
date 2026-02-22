"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedSection } from "@/components/ui/animated-section"
import { BookOpen, Users, GraduationCap } from "lucide-react"

interface MagazineArticle {
  id: string
  title: string
  author: string
  role: "Faculty" | "Student"
  audience: "Teachers" | "Students"
  category: string
  date: string
  summary: string
}

const facultyArticles: MagazineArticle[] = [
  {
    id: "f1",
    title: "Reimagining the Classroom: Literature, Language and Critical Thinking",
    author: "Dr Abu Sufian",
    role: "Faculty",
    audience: "Teachers",
    category: "Pedagogy",
    date: "June 2025",
    summary:
      "An exploration of how close reading, classroom dialogue and task-based activities can help students connect literary texts with contemporary social realities."
  },
  {
    id: "f2",
    title: "English Studies in Bangladesh: Challenges and New Directions",
    author: "Dr Sadia Afrin Shorna",
    role: "Faculty",
    audience: "Teachers",
    category: "Higher Education",
    date: "June 2025",
    summary:
      "A reflective piece on teaching English language and literature in private universities, with a focus on ethical practice, assessment, and student support."
  },
  {
    id: "f3",
    title: "Storytelling in the Language Classroom",
    author: "Dr Afroza Aziz Suchana",
    role: "Faculty",
    audience: "Teachers",
    category: "ELT",
    date: "May 2025",
    summary:
      "Suggestions for using short stories, memoir fragments and creative writing exercises to build learners’ confidence in speaking and writing."
  },
  {
    id: "f4",
    title: "Reading Cities: Urban Spaces in Contemporary Fiction",
    author: "Dr Sharifa Akter",
    role: "Faculty",
    audience: "Teachers",
    category: "Literature",
    date: "May 2025",
    summary:
      "A short critical essay tracing how recent novels represent Dhaka and other South Asian cities as spaces of memory, migration and negotiation."
  }
]

const studentArticles: MagazineArticle[] = [
  {
    id: "s1",
    title: "Between Two Languages: A Student’s Journey",
    author: "Mahin Rahman",
    role: "Student",
    audience: "Students",
    category: "Reflections",
    date: "June 2025",
    summary:
      "A personal reflection on learning to think, write and dream in English while remaining rooted in Bangla language and culture."
  },
  {
    id: "s2",
    title: "The Quiet Corners of the Campus Library",
    author: "Nazia Hasan",
    role: "Student",
    audience: "Students",
    category: "Campus Life",
    date: "June 2025",
    summary:
      "A creative nonfiction piece that captures the sounds, silences and people that make the library a second home for many English majors."
  },
  {
    id: "s3",
    title: "Why Theatre Matters to Literature Students",
    author: "Farhan Ahmed",
    role: "Student",
    audience: "Students",
    category: "Drama and Performance",
    date: "May 2025",
    summary:
      "An account of rehearsals, late-night script readings and the thrill of performing plays studied in class on the department stage."
  },
  {
    id: "s4",
    title: "Letters to a Future Teacher",
    author: "Sumaia Jahan Shoshi",
    role: "Student",
    audience: "Students",
    category: "ELT",
    date: "May 2025",
    summary:
      "A series of short reflections on what it means to prepare for a career in teaching English in Bangladesh today."
  }
]

export default function MagazinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center mb-4 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
              <BookOpen className="w-4 h-4 mr-2" />
              Department of English Magazine
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Magazine for Teachers and Students
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              A shared space where faculty and students publish reflective essays, creative writing and
              classroom-inspired pieces from the Department of English.
            </p>
            <p className="text-sm text-gray-500">
              This page currently showcases sample entries. It can later be expanded into a full online
              magazine with regular issues and submissions.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-12" delay={0.1}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Teachers&apos; Corner</h2>
                <p className="text-gray-600">
                  Feature essays and reflective pieces written by our faculty members.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facultyArticles.map((article) => (
              <Card key={article.id} className="h-full flex flex-col shadow-lg border border-indigo-100">
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl text-gray-900 mb-2">
                    {article.title}
                  </CardTitle>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-indigo-600" />
                      <span>{article.author}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                        {article.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-500">{article.date}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-gray-700 mb-4">
                    {article.summary}
                  </p>
                  <div className="mt-auto text-sm text-indigo-600 font-semibold">
                    Sample feature article for the Magazine portal.
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-12" delay={0.2}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-pink-600" />
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Students&apos; Corner</h2>
                <p className="text-gray-600">
                  Creative and reflective writing contributed by students of the Department of English.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {studentArticles.map((article) => (
              <Card key={article.id} className="h-full flex flex-col shadow-lg border border-pink-100">
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl text-gray-900 mb-2">
                    {article.title}
                  </CardTitle>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-pink-600" />
                      <span>{article.author}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-pink-100 text-pink-700">
                        {article.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-500">{article.date}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-gray-700 mb-4">
                    {article.summary}
                  </p>
                  <div className="mt-auto text-sm text-pink-600 font-semibold">
                    Sample magazine entry showcasing student writing.
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
