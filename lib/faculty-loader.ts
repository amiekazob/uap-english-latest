import { FacultyMember, facultyMembers } from '@/lib/faculty-data';

// Client-side function to load faculty data
export async function loadFacultyDataClient(): Promise<FacultyMember[]> {
  return sortFacultyByRole(facultyMembers);
}

// Server-side function to load all faculty data dynamically
export async function loadAllFacultyData(): Promise<FacultyMember[]> {
  return loadFacultyDataClient();
}

// Sort faculty members with Head of Department first, then by role groups
function sortFacultyByRole(facultyData: FacultyMember[]): FacultyMember[] {
  // Separate Head of Department (HOD role)
  const headOfDepartment = facultyData.find(faculty => faculty.role === 'HOD');
  const otherFaculty = facultyData.filter(faculty => faculty.role !== 'HOD');
  
  // Group faculty by role
  const professors = otherFaculty.filter(faculty => faculty.role === 'Professor');
  const associateProfessors = otherFaculty.filter(faculty => faculty.role === 'Associate Professor');
  const assistantProfessors = otherFaculty.filter(faculty => faculty.role === 'Assistant Professor');
  const lecturers = otherFaculty.filter(faculty => faculty.role === 'Lecturer');
  
  // Combine all faculty with Head of Department first
  const sortedFaculty = [];
  
  if (headOfDepartment) {
    sortedFaculty.push(headOfDepartment);
  }
  
  sortedFaculty.push(...professors);
  sortedFaculty.push(...associateProfessors);
  sortedFaculty.push(...assistantProfessors);
  sortedFaculty.push(...lecturers);
  
  return sortedFaculty;
}
