import React from 'react';

const fullMessage = [
  "Welcome to the Department of English at the University of Asia Pacific (UAP). Since its establishment in 2010, the department has grown into a vibrant academic community committed to excellence in teaching, research, and creative engagement. Today, the department serves more than 850 students and is supported by a dedicated team of 30 accomplished faculty members who strive to nurture intellectual curiosity, critical thinking, and effective communication skills among our students.",

  "At UAP, the study of English goes far beyond the classroom. Our programs are designed to develop students’ analytical, creative, and research abilities while preparing them for meaningful professional and academic pursuits. The department regularly organizes academic seminars, workshops, and co-curricular activities to enrich students’ learning experiences. Distinguished scholars from leading universities around the world frequently share their expertise with our students and faculty through lectures and training sessions on contemporary issues in literature, linguistics, and English language teaching. These initiatives help strengthen both our research culture and our teaching practices.",

  "We also take pride in creating platforms where students can express their creativity and develop essential skills. Events such as writing and speech competitions, research symposiums, and literary activities encourage students to think critically and communicate effectively. Our students actively participate in national and international conferences, presenting research alongside scholars from universities around the world. The department’s student magazine, Reflections, provides another important platform for creative and critical expression by both students and faculty.",

  "The achievements of our students and alumni reflect the strength of our academic environment. Our graduates have earned prestigious recognitions, including Chancellor’s and Vice-Chancellor’s Gold Medals, and many have gone on to successful careers in fields such as education, public service, including the Bangladesh Civil Service (BCS) and academia. Several of our alumni are currently serving as faculty members at different universities, while many others are pursuing higher studies abroad.",

  "Beyond academic pursuits, the department encourages artistic and cultural engagement as well. The English Department Drama Club has achieved notable success in both inter-university and inter-departmental competitions, demonstrating the creativity and collaborative spirit of our students.",

  "Our faculty members remain actively involved in national and international academic communities, contributing through research publications, professional engagements, and conference presentations. Through these efforts, the Department of English at UAP continues to strengthen its reputation as a dynamic center for learning, scholarship, and creative exploration.",

  "I invite you to explore our programs, achievements, and activities through these pages. We look forward to welcoming you to a department where learning, creativity, and research thrive together."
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
