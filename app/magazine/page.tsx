"use client"

import React from "react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { BookOpen } from "lucide-react"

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
              The magazine section will be updated soon.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
