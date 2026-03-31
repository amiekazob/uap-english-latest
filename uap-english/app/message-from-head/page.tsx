import React from 'react';

const fullMessage = [
  "The Department of English offers undergraduate and Master's programs in English with a vision to develop competent graduates equipped with strong analytical ability, linguistic proficiency, creativity, and critical thinking skills. At present, the department enrolls students in two semesters each year. Since its inception, a significant number of students have graduated and are contributing successfully in diverse professional fields at home and abroad.",

  "The department is enriched with highly qualified and experienced faculty members, including professors, associate professors, assistant professors, and lecturers. Most faculty members hold Master's or higher degrees, including Ph.Ds, from well-reputed local and international universities across the USA, Europe, Australia, and Asia. The areas of specialization include English Literature, Linguistics, Applied Linguistics, ELT (English Language Teaching), Cultural Studies, and Postcolonial Studies. The department maintains a balanced teacher–student ratio to ensure quality education and personalized academic support.",

  "The infrastructural strength of the department is reflected in its modern classrooms, seminar rooms, language labs, and digital learning facilities. These resources are utilized to conduct undergraduate and graduate classes as well as research activities. The department follows a continuous development process by upgrading academic resources, digital tools, and research support facilities.",

  "Besides academic activities, the Department has several co-curricular and extracurricular clubs such as the Literary Club, Debate Club, Cultural Club, Drama Club, and Language Club. These clubs organize various activities throughout the year to enhance students’ communication skills, creativity, leadership qualities, and overall personality development. Students frequently achieve distinction in debating competitions, writing contests, cultural programs, and academic events.",

  "The department values industry-academia linkage and maintains active collaboration with educational institutions, publishing houses, media organizations, corporate sectors, and NGOs. An advisory panel comprising representatives from relevant sectors provides guidance to align academic activities with professional demands. The department regularly organizes seminars, workshops, and collaborative programs to bridge academic learning with practical experience.",

  "Graduates of the department demonstrate excellence in government and private organizations, educational institutions, media, corporate sectors, and international agencies. Many alumni hold leadership positions, while others pursue higher studies in reputed universities at home and abroad. The department maintains an active alumni association and regularly invites distinguished alumni to conduct seminars and workshops to guide current students in their career paths.",

  "As a recognition of academic quality and continuous development, the department strives to maintain high standards of teaching, research, and community engagement through regular curriculum review and quality assurance initiatives.",

  "On behalf of the Department of English, we invite you to explore our academic programs through the departmental website and visit the campus to experience a dynamic, intellectually stimulating, and culturally vibrant learning environment."
];

export default function MessageFromHeadPage() {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Message from Head of the Department</h1>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-8">Associate Professor Mr. Takad Ahmed Chowdhury</h2>
          <div className="space-y-6 text-gray-600 text-justify">
            {fullMessage.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 