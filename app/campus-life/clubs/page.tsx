"use client"

import React from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Code, 
  Calculator, 
  MessageSquare, 
  Trophy, 
  Camera, 
  Music, 
  Wrench
} from 'lucide-react'

interface Club {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  category: string
  image: string
}

const clubs: Club[] = [
  {
    id: 'language-club',
    name: 'Language Club',
    description: 'Building innovative solutions and fostering entrepreneurial mindset among students.',
    icon: <Wrench className="w-5 h-5" />,
    category: 'Technical',
    image: '/images/campus%20life/clubs/language-club.jpg'
  },
  {
    id: 'debating-club',
    name: 'Debating Club',
    description: 'Exploring the frontiers of artificial intelligence and competitive programming.',
    icon: <Code className="w-5 h-5" />,
    category: 'Technical',
    image: '/images/campus%20life/clubs/debating-club.jpg'
  },
 
  {
  id: 'cultural-club',
  name: 'Cultural Club',
  description: 'Supporting students with career development, guidance, and counseling for future success.',
  icon: <Code className="w-5 h-5" />,
  category: 'Non-Technical',
  image: '/images/campus life/clubs/cultural-club.jpg'
},
 
  {
    id: 'sports-club',
    name: 'Sports Club',
    description: 'Promoting physical fitness and sportsmanship through various athletic activities.',
    icon: <Trophy className="w-5 h-5" />,
    category: 'Sports',
    image: '/images/campus%20life/clubs/sports-club.jpg'
  },
  {
    id: 'photography-club',
    name: 'Photography and Film Club',
    description: 'Capturing moments and expressing creativity through the art of photography.',
    icon: <Camera className="w-5 h-5" />,
    category: 'Creative',
    image: '/images/campus%20life/clubs/photography-club.jpg'
  },
  {
    id: 'drama-club',
    name: 'Drama Club',
    description: 'Celebrating diversity and promoting cultural exchange through arts and performances.',
    icon: <Music className="w-5 h-5" />,
    category: 'Cultural',
    image: '/images/campus%20life/clubs/drama-club.jpg'
  }



]

function ClubCard({ club }: { club: Club }) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <Image
              src={club.image}
              alt={club.name}
              width={80}
              height={80}
              className="rounded-lg object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">
                {club.name}
              </h3>
              <Badge variant="secondary" className="text-xs">
                {club.category}
              </Badge>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {club.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ClubsPage() {
  const categories = Array.from(new Set(clubs.map(club => club.category)))
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            List of UAP English Club/Society/Forum
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The heart of co-curricular activities in the Department of English at UAP lies in its vibrant clubs and societies, which help students build communication skills, creativity, leadership, and a strong academic culture beyond the classroom.
          </p>
        </div>

        {/* Academic Clubs Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 border-b-2 border-blue-600 pb-2">
            Academic Club (Co-Curricular)
          </h2>
          <div className="space-y-4">
            {clubs.filter(club => club.category === 'Academic' || club.category === 'Technical').map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        </div>

        {/* Non-Academic Clubs Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 border-b-2 border-blue-600 pb-2">
            Non-Academic Club (Extra-Curricular)
          </h2>
          <div className="space-y-4">
            {clubs.filter(club => !['Academic', 'Technical'].includes(club.category)).map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
