export type CourseDomain =
  | 'Programming and Software Development'
  | 'Core Computer Science'
  | 'Artificial Intelligence and Machine Learning'
  | 'Data Science and Analytics'
  | 'Databases and Data Management'
  | 'Networking and Distributed Computing'
  | 'Mathematics and Statistics'
  | 'Project Management and Professional Development'
  | 'Research and Academic Projects'
  | 'Engineering Foundations'
  | 'Languages and Communication';

export type CourseFilterDomain = 'All Courses' | CourseDomain;

export type SemesterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface CourseRecord {
  id: string;
  code: string;
  title: string;
  semester: SemesterNumber;
  semesterLabel: string;
  categories: CourseDomain[];
  primaryCategory: CourseDomain;
}

export const SEMESTER_LIST: readonly { number: SemesterNumber; label: string; shortLabel: string }[] = [
  { number: 1, label: 'Semester I', shortLabel: 'Sem I' },
  { number: 2, label: 'Semester II', shortLabel: 'Sem II' },
  { number: 3, label: 'Semester III', shortLabel: 'Sem III' },
  { number: 4, label: 'Semester IV', shortLabel: 'Sem IV' },
  { number: 5, label: 'Semester V', shortLabel: 'Sem V' },
  { number: 6, label: 'Semester VI', shortLabel: 'Sem VI' },
  { number: 7, label: 'Semester VII', shortLabel: 'Sem VII' },
  { number: 8, label: 'Semester VIII', shortLabel: 'Sem VIII' },
] as const;

export const COURSE_DOMAINS: readonly CourseDomain[] = [
  'Programming and Software Development',
  'Core Computer Science',
  'Artificial Intelligence and Machine Learning',
  'Data Science and Analytics',
  'Databases and Data Management',
  'Networking and Distributed Computing',
  'Mathematics and Statistics',
  'Project Management and Professional Development',
  'Research and Academic Projects',
  'Engineering Foundations',
  'Languages and Communication',
] as const;

const c = (
  semester: SemesterNumber,
  code: string,
  title: string,
  categories: CourseDomain[],
): CourseRecord => ({
  id: `${code.toLowerCase()}-s${semester}`,
  code,
  title,
  semester,
  semesterLabel: SEMESTER_LIST[semester - 1].label,
  categories,
  primaryCategory: categories[0],
});

/**
 * Complete B.Tech Computer Science and Engineering academic coursework (53 courses, 8 semesters)
 * at Lovely Professional University (2022 - 2026). Strictly excludes semester-wise grades.
 */
export const coursework: CourseRecord[] = [
  // Semester I (8 courses)
  c(1, 'CHE110', 'Environmental Studies', ['Engineering Foundations']),
  c(1, 'CSE111', 'Orientation to Computing-I', ['Engineering Foundations']),
  c(1, 'CSE326', 'Internet Programming Laboratory', ['Programming and Software Development']),
  c(1, 'ECE249', 'Basic Electrical and Electronics Engineering', ['Engineering Foundations']),
  c(1, 'ECE279', 'Basic Electrical and Electronics Engineering Laboratory', ['Engineering Foundations']),
  c(1, 'INT108', 'Python Programming', [
    'Programming and Software Development',
    'Artificial Intelligence and Machine Learning',
    'Data Science and Analytics',
  ]),
  c(1, 'MTH174', 'Engineering Mathematics', ['Mathematics and Statistics']),
  c(1, 'PES318', 'Soft Skills-I', ['Project Management and Professional Development']),

  // Semester II (8 courses)
  c(2, 'CSE101', 'Computer Programming', ['Programming and Software Development']),
  c(2, 'CSE121', 'Orientation to Computing-II', ['Engineering Foundations']),
  c(2, 'CSE320', 'Software Engineering', [
    'Programming and Software Development',
    'Core Computer Science',
    'Project Management and Professional Development',
  ]),
  c(2, 'INT306', 'Database Management Systems', [
    'Databases and Data Management',
    'Core Computer Science',
  ]),
  c(2, 'MEC135', 'Basics of Mechanical Engineering', ['Engineering Foundations']),
  c(2, 'MTH401', 'Discrete Mathematics', ['Mathematics and Statistics', 'Core Computer Science']),
  c(2, 'PEL130', 'Advanced Communication Skills-I', ['Languages and Communication']),
  c(2, 'PHY110', 'Engineering Physics', ['Engineering Foundations']),

  // Semester III (8 courses)
  c(3, 'CSE202', 'Object Oriented Programming', [
    'Programming and Software Development',
    'Core Computer Science',
  ]),
  c(3, 'CSE205', 'Data Structures and Algorithms', [
    'Core Computer Science',
    'Programming and Software Development',
  ]),
  c(3, 'CSE211', 'Computer Organization and Design', ['Core Computer Science']),
  c(3, 'CSE306', 'Computer Networks', [
    'Networking and Distributed Computing',
    'Core Computer Science',
  ]),
  c(3, 'CSE307', 'Internetworking Essentials', ['Networking and Distributed Computing']),
  c(3, 'GEN231', 'Community Development Project', [
    'Project Management and Professional Development',
    'Research and Academic Projects',
  ]),
  c(3, 'MTH302', 'Probability and Statistics', [
    'Mathematics and Statistics',
    'Artificial Intelligence and Machine Learning',
    'Data Science and Analytics',
  ]),
  c(3, 'PEL134', 'Upper Intermediate Communication Skills-II', ['Languages and Communication']),

  // Semester IV (8 courses)
  c(4, 'CSE310', 'Programming in Java', ['Programming and Software Development']),
  c(4, 'CSE316', 'Operating Systems', [
    'Core Computer Science',
    'Networking and Distributed Computing',
  ]),
  c(4, 'CSE325', 'Operating Systems Laboratory', ['Core Computer Science']),
  c(4, 'CSE408', 'Design and Analysis of Algorithms', [
    'Core Computer Science',
    'Programming and Software Development',
  ]),
  c(4, 'INT217', 'Introduction to Data Management', [
    'Databases and Data Management',
    'Data Science and Analytics',
  ]),
  c(4, 'INT232', 'Data Science Toolbox: R Programming', [
    'Data Science and Analytics',
    'Artificial Intelligence and Machine Learning',
  ]),
  c(4, 'INT426', 'Generative Artificial Intelligence', ['Artificial Intelligence and Machine Learning']),
  c(4, 'PEA305', 'Analytical Skills-I', ['Mathematics and Statistics', 'Data Science and Analytics']),

  // Semester V (7 courses)
  c(5, 'CSE322', 'Formal Languages and Automation Theory', ['Core Computer Science']),
  c(5, 'CSE443', 'Seminar on Summer Training', [
    'Research and Academic Projects',
    'Project Management and Professional Development',
  ]),
  c(5, 'INT233', 'Data Visualization', ['Data Science and Analytics']),
  c(5, 'INT234', 'Predictive Analytics', [
    'Data Science and Analytics',
    'Artificial Intelligence and Machine Learning',
  ]),
  c(5, 'PEA306', 'Analytical Skills-II', ['Mathematics and Statistics', 'Data Science and Analytics']),
  c(5, 'PEV112', 'Verbal Ability', ['Languages and Communication']),
  c(5, 'SPA107', 'Elementary Spanish I', ['Languages and Communication']),

  // Semester VI (6 courses)
  c(6, 'CSE332', 'Industry Ethics and Legal Issues', ['Project Management and Professional Development']),
  c(6, 'CSE382', 'Combinatorial Studies', ['Mathematics and Statistics']),
  c(6, 'CSE393', 'Online Academic Course', ['Research and Academic Projects']),
  c(6, 'INT312', 'Big Data Fundamentals', [
    'Databases and Data Management',
    'Data Science and Analytics',
    'Artificial Intelligence and Machine Learning',
    'Networking and Distributed Computing',
  ]),
  c(6, 'PES319', 'Soft Skills-II', ['Project Management and Professional Development']),
  c(6, 'SPA108', 'Elementary Spanish II', ['Languages and Communication']),

  // Semester VII (4 courses)
  c(7, 'CSE339', 'Capstone Project-I', ['Research and Academic Projects']),
  c(7, 'CSEB408', 'Full Stack Web Development', ['Programming and Software Development']),
  c(7, 'INT315', 'Cluster Computing', [
    'Networking and Distributed Computing',
    'Data Science and Analytics',
  ]),
  c(7, 'SPA109', 'Elementary Spanish III', ['Languages and Communication']),

  // Semester VIII (4 courses)
  c(8, 'CSE435', 'Comprehensive Seminar', [
    'Research and Academic Projects',
    'Project Management and Professional Development',
  ]),
  c(8, 'CSE439', 'Capstone Project-II', ['Research and Academic Projects']),
  c(8, 'CSEB422', 'Project Management', ['Project Management and Professional Development']),
  c(8, 'SPA110', 'Elementary Spanish IV', ['Languages and Communication']),
];

export const academicOverviewStats = {
  university: 'Lovely Professional University (LPU)',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: '2022 - 2026',
  cgpa: '7.39/10',
  durationYears: 4,
  totalSemesters: SEMESTER_LIST.length,
  totalCourses: coursework.length,
} as const;

export function getCoursesBySemester(semester: SemesterNumber): CourseRecord[] {
  return coursework.filter((item) => item.semester === semester);
}

export function getCoursesByDomain(domain: CourseFilterDomain): CourseRecord[] {
  if (domain === 'All Courses') return coursework;
  return coursework.filter((item) => item.categories.includes(domain));
}

export function getCourseTitlesByCodes(codes: readonly string[]): string[] {
  const byCode = new Map(coursework.map((item) => [item.code, item.title]));
  return codes.map((code) => {
    const title = byCode.get(code);
    if (!title) throw new Error(`Unknown coursework code: ${code}`);
    return title;
  });
}
