'use client'

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { FacultyMember } from '@/lib/faculty-data';
import { facultyMembers } from '@/lib/faculty-data';

const FacultyCard = ({ member }: { member: FacultyMember }) => {
  const photo = `/images/faculties/${member.id}.jpg`;
  const profileLink = `/faculty/${member.id}`;

  return (
    <Card className="flex flex-col h-full overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
      <div className="relative w-full h-56 bg-gray-100">
        <Image
          src={photo}
          alt={member.name}
          fill
          className="object-cover object-top"
        />
      </div>

      <CardContent className="p-6 flex flex-col gap-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
          <p className="text-sm text-indigo-700 font-semibold mt-1">
            {member.designation}
          </p>
          <p className="text-sm text-gray-700 mt-1">{member.department}</p>
          <p className="text-xs text-gray-500">{member.school}</p>
        </div>

        <Button asChild className="mt-2">
          <Link href={profileLink}>
            View Full Profile
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

const HodCard = ({ member }: { member: FacultyMember }) => {
  const photo = `/images/faculties/${member.id}.jpg`;
  const profileLink = `/faculty/${member.id}`;

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 rounded-3xl shadow-2xl overflow-hidden border border-indigo-100">
      <div className="p-8 lg:p-10 flex flex-col lg:flex-row items-center gap-10">
        <div className="relative w-56 h-64 sm:w-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-indigo-100 to-purple-100">
          <Image
            src={photo}
            alt={member.name}
            fill
            className="object-cover object-top"
          />
        </div>

        <div className="max-w-3xl mx-auto text-center lg:text-left space-y-4">
          <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900">
            {member.name}
          </h2>

          <p className="text-lg text-indigo-700 font-semibold">
            {member.designation}
          </p>

          <p className="text-gray-700">{member.department}</p>
          <p className="text-sm text-gray-500">{member.school}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button asChild variant="outline" className="px-8 py-3 rounded-xl">
              <a href="/message-from-head">
                Department Message
              </a>
            </Button>

            <Button asChild className="px-8 py-3 rounded-xl">
              <Link href={profileLink}>
                View Full Profile
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function FacultyPage() {
  const hod = facultyMembers.find(m => m.role === 'HOD');

  const professors = facultyMembers.filter(m => m.role === 'Professor');
  const associateProfessors = facultyMembers.filter(m => m.role === 'Associate Professor');
  const assistantProfessors = facultyMembers.filter(m => m.role === 'Assistant Professor');
  const lecturers = facultyMembers.filter(m => m.role === 'Lecturer');

  const FacultySection = ({
    members,
    bgColor = "bg-gray-50"
  }: {
    members: FacultyMember[];
    bgColor?: string;
  }) => {
    if (members.length === 0) return null;

    return (
      <div className={`${bgColor} py-12 rounded-2xl mb-12`}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {members.map(member => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">

        {hod && (
          <div className="mb-20">
            <HodCard member={hod} />

            <div className="mt-20 mb-12">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-6 text-lg font-semibold text-gray-500">
                    Faculty Members
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <FacultySection members={professors} bgColor="bg-blue-50" />
        <FacultySection members={associateProfessors} bgColor="bg-indigo-50" />
        <FacultySection members={assistantProfessors} bgColor="bg-purple-50" />
        <FacultySection members={lecturers} bgColor="bg-gray-50" />
      </div>
    </div>
  );
}
