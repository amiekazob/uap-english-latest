import { facultyData } from "./data";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  Users,
  GraduationCap,
  Star,
  Award,
  FileText,
  BookOpen,
  Newspaper,
  Calendar,
  Briefcase,
  Mic,
  Mail,
  Phone,
  IdCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { facultyMembers } from "@/lib/faculty-data";
export const metadata: Metadata = {
  title: "Mr. Takad Ahmed Chowdhury - Department of English, UAP",
  description:
    "Profile of Mr. Takad Ahmed Chowdhury, Associate Professor and Head of the Department of English at the University of Asia Pacific (UAP).",
};

export default function TakadAhmedChowdhuryProfilePage() {
  const member = facultyData;

  const facultyMeta = facultyMembers.find((f) => f.id === member.id);
  const department = facultyMeta?.department ?? "Department of English";
  const school = facultyMeta?.school ?? "School of Humanities and Social Science";
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4 py-6">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/faculty">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Faculty
          </Link>
        </Button>
      </div>

      <div className="container mx-auto px-4 pb-16 space-y-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 flex flex-col lg:flex-row gap-10 items-center lg:items-start">
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="relative w-56 h-64 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-indigo-100 to-purple-100">
              <Image
                src={member.image || "/placeholder-user.jpg"}
                alt={member.name}
                fill
                className="object-cover object-top"
              />
            </div>
            <Badge className="mt-4 bg-indigo-600 text-white px-4 py-1 text-sm">
              Associate Professor and Head
            </Badge>
          </div>

          <div className="flex-1 space-y-4">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              {member.name}
            </h1>
            <p className="text-lg md:text-xl text-indigo-700 font-semibold">
              {member.title}
            </p>
            <p className="text-sm text-gray-700 mt-2">{department}</p>
            <p className="text-xs text-gray-500">{school}</p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-700">
              {member.email && (
                <div className="flex items-center">
                  <Mail className="w-4 h-4 text-indigo-600 mr-2" />
                  <a
                    href={`mailto:${member.email}`}
                    className="hover:text-indigo-700 hover:underline"
                  >
                    {member.email}
                  </a>
                </div>
              )}
              {member.phone && (
                <div className="flex items-center">
                  <Phone className="w-4 h-4 text-indigo-600 mr-2" />
                  <span>{member.phone}</span>
                </div>
              )}
            </div>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              {member.bio}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <GraduationCap className="w-6 h-6 text-indigo-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">
                Academic Qualifications
              </h2>
            </div>
            <div className="space-y-4">
              {member.education.map((edu, index) => (
                <div
                  key={index}
                  className="border-l-4 border-indigo-200 pl-4 py-2"
                >
                  <p className="font-semibold text-gray-900">{edu.degree}</p>
                  <p className="text-indigo-700 text-sm">{edu.institution}</p>
                  {edu.year && (
                    <p className="text-gray-500 text-sm">{edu.year}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
            <div>
              <div className="flex items-center mb-4">
                <Star className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Areas of Interest
                </h2>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                {member.researchInterests.map((area, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-indigo-600 mr-2">â€¢</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {member.academicScholarships && member.academicScholarships.length > 0 && (
              <div>
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-indigo-600 mr-3" />
                  <h2 className="text-xl font-bold text-gray-900">
                    Awards and Honors
                  </h2>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  {member.academicScholarships.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-indigo-600 mr-2">â€¢</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>

        <section className="container mx-auto px-0">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-4">
              <Users className="w-6 h-6 text-indigo-600 mr-3" />
              <h2 className="text-xl font-bold text-gray-900">
                Professional Memberships and Service
              </h2>
            </div>
            <ul className="space-y-2 text-gray-700 text-sm">
              {member.professionalMemberships?.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-indigo-600 mr-2">â€¢</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {member.keynotes && member.keynotes.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <Mic className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Keynote, Featured and Invited Talks / Session Chair (Selected)
                </h2>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                {member.keynotes.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-indigo-600 mr-2">â€¢</span>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {member.presentations && member.presentations.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <Calendar className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  International Conference Presentations
                </h2>
              </div>
              <div className="space-y-3 text-sm text-gray-800">
                {member.presentations.map((p, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-indigo-200 pl-4"
                  >
                    <p className="font-semibold text-gray-900">{p.title}</p>
                    <p className="text-indigo-700">{p.event}</p>
                    {p.year && (
                      <p className="text-gray-500 text-xs">Year: {p.year}</p>
                    )}
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:text-indigo-800 hover:underline text-xs"
                      >
                        View abstract / details
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {member.trainings && member.trainings.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <Briefcase className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Training, Workshops and Special Programs Conducted
                </h2>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                {member.trainings.map((t, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-indigo-600 mr-2">â€¢</span>
                    <span>{t.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {member.coursesTaught && member.coursesTaught.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <GraduationCap className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Courses Taught (Selected)
                </h2>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                {member.coursesTaught.map((course, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-indigo-600 mr-2">â€¢</span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {member.recentPublications && member.recentPublications.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <FileText className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Peer-reviewed Research
                </h2>
              </div>
              <div className="space-y-4 text-sm text-gray-800">
                {member.recentPublications.map((pub, index) => (
                  <div key={index} className="border-l-4 border-indigo-200 pl-4">
                    <p className="font-semibold text-gray-900">
                      {pub.title}
                    </p>
                    <p className="text-gray-700">
                      {pub.authors}
                    </p>
                    <p className="text-indigo-700">
                      {pub.venue} ({pub.year})
                    </p>
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:text-indigo-800 hover:underline text-xs"
                      >
                        View publication
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {member.translations && member.translations.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <BookOpen className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Literary and Textbook Translations
                </h2>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                {member.translations.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-indigo-600 mr-2">â€¢</span>
                    <span>{item.details}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {member.newspaperArticles && member.newspaperArticles.length > 0 && (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <Newspaper className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Newspaper Articles
                </h2>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                {member.newspaperArticles.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-indigo-600 mr-2">â€¢</span>
                    <span>{item.citation}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {(member.researcherIds && member.researcherIds.length > 0) ||
        (member.academicProfiles && member.academicProfiles.length > 0) ? (
          <section className="container mx-auto px-0">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <IdCard className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">
                  Researcher Identification Links
                </h2>
              </div>
              <div className="space-y-2 text-gray-700 text-sm">
                {member.researcherIds?.map((item, index) => (
                  <div key={index} className="flex flex-col">
                    <span className="font-semibold">{item.label}</span>
                    {item.id && (
                      <span className="text-xs text-gray-600">
                        ID: {item.id}
                      </span>
                    )}
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:text-indigo-800 hover:underline text-xs"
                      >
                        {item.url}
                      </a>
                    )}
                  </div>
                ))}
                {member.academicProfiles?.map((profile, index) => (
                  <div key={index} className="flex flex-col">
                    <span className="font-semibold">{profile.platform}</span>
                    {profile.profileId && (
                      <span className="text-xs text-gray-600">
                        ID: {profile.profileId}
                      </span>
                    )}
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 hover:underline text-xs"
                    >
                      {profile.url}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
