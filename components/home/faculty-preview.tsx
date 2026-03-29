"use client"

import React from "react"
import Link from "next/link"
import { facultyMembers, FacultyMember } from "@/lib/faculty-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, Users } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { StaggeredGrid, StaggeredItem } from "@/components/ui/staggered-container"

export function FacultyPreview() {
  const professors: FacultyMember[] = facultyMembers
    .filter(m => m.role === "Professor")
    .slice(0, 3)
  const previewFaculty = professors

  return (
    <section className="mb-10 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237E1891' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
          backgroundRepeat: 'repeat'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection animation="slideUp" className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
            <Users className="w-8 h-8 text-purple-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Meet Our
            <span className="block text-purple-700">Distinguished Faculty</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Our department is proud to have a team of highly qualified and dedicated educators, researchers, and innovators shaping the future of engineering.
          </p>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full" />
        </AnimatedSection>

        <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {previewFaculty.map((member) => (
            <StaggeredItem key={member.id}>
              <Card className="overflow-hidden h-full flex flex-col group bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 rounded-2xl">
                <CardContent className="p-6 flex-grow flex flex-col justify-between">
                  <div className="mb-4">
                    <Badge className="bg-purple-500 text-white border-0 shadow-lg mb-3">
                      Professor
                    </Badge>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">
                      {member.name}
                    </h3>
                    <p className="text-sm text-purple-700 font-semibold">
                      {member.designation}
                    </p>
                    <p className="text-sm text-gray-700 mt-1">{member.department}</p>
                    <p className="text-xs text-gray-500">{member.school}</p>
                  </div>
                  <Button
                    asChild
                    className="mt-auto w-full bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
                  >
                    <Link href="/faculty">
                      <span className="flex items-center justify-center">
                        View All Faculty
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </StaggeredItem>
          ))}
        </StaggeredGrid>
        
        {/* Call to Action */}
        <AnimatedSection animation="fadeIn" delay={0.4} className="text-center">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 mb-5 pt-5 shadow-lg border border-white/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Discover Our Complete Faculty Team
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Explore detailed profiles, research interests, publications, and contact information for all our distinguished faculty members.
            </p>
            <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl px-8 py-3">
              <Link href="/faculty">
                <Users className="w-5 h-5 mr-2" />
                View All Faculty Members
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </AnimatedSection>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-20 blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-violet-200 rounded-full opacity-20 blur-xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-5 w-16 h-16 bg-indigo-200 rounded-full opacity-10 animate-bounce" />
      </div>
    </section>
  )
}
