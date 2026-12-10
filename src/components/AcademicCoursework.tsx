import { useMemo, useState } from 'react';
import {
  COURSE_DOMAINS,
  SEMESTER_LIST,
  academicOverviewStats,
  coursework,
  getCoursesByDomain,
  getCoursesBySemester,
  type CourseDomain,
  type CourseFilterDomain,
  type SemesterNumber,
} from '../data/portfolio';
import { SectionHeading } from './fx';

type ViewMode = 'semester' | 'domain';

const DOMAIN_GLYPHS: Record<CourseDomain, string> = {
  'Programming and Software Development': '</>',
  'Core Computer Science': 'CS',
  'Artificial Intelligence and Machine Learning': 'AI',
  'Data Science and Analytics': 'DA',
  'Databases and Data Management': 'DB',
  'Networking and Distributed Computing': 'NET',
  'Mathematics and Statistics': 'Σ',
  'Project Management and Professional Development': 'PM',
  'Research and Academic Projects': 'RES',
  'Engineering Foundations': 'ENG',
  'Languages and Communication': 'COM',
};

/**
 * Interactive dark Academic Coursework explorer showcasing all 53 verified
 * B.Tech CSE courses across 8 semesters or 12 domain views without semester grades.
 */
export default function AcademicCoursework() {
  const [mode, setMode] = useState<ViewMode>('semester');
  const [activeSemester, setActiveSemester] = useState<SemesterNumber>(1);
  const [activeDomain, setActiveDomain] = useState<CourseFilterDomain>('All Courses');

  const semesterCounts = useMemo(() => {
    const map = new Map<SemesterNumber, number>();
    for (const s of SEMESTER_LIST) {
      map.set(s.number, getCoursesBySemester(s.number).length);
    }
    return map;
  }, []);

  const domainCounts = useMemo(() => {
    const map = new Map<CourseFilterDomain, number>();
    map.set('All Courses', coursework.length);
    for (const d of COURSE_DOMAINS) {
      map.set(d, getCoursesByDomain(d).length);
    }
    return map;
  }, []);

  const visibleCourses = useMemo(
    () =>
      mode === 'semester' ? getCoursesBySemester(activeSemester) : getCoursesByDomain(activeDomain),
    [mode, activeSemester, activeDomain],
  );

  const tabClass = (active: boolean) =>
    active
      ? 'border border-crimson-2/85 bg-crimson/20 text-bone shadow-[0_0_20px_rgba(229,19,43,0.18)]'
      : 'border border-white/10 bg-ink-2 text-mist hover:border-white/25 hover:text-bone';

  return (
    <div id="coursework" className="mt-20 border-t border-white/10 pt-16">
      <SectionHeading
        kicker="THE ACADEMIC JOURNEY"
        title="ACADEMIC COURSEWORK"
        aside={
          <p className="max-w-sm text-sm text-mist">
            A four-year academic foundation spanning computer science, software engineering, artificial intelligence, data science, mathematics, project management, and professional development.
          </p>
        }
      />

      <div className="gutter space-y-6">
        {/* University identity + 3 dynamic academic statistics */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-ink-2 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">
              {academicOverviewStats.university}
            </p>
            <h3 className="mt-1 text-base font-semibold text-bone sm:text-lg">
              {academicOverviewStats.degree}
            </h3>
            <p className="mt-1 text-xs text-mist">
              Academic Period: {academicOverviewStats.period} · Overall CGPA: {academicOverviewStats.cgpa}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { value: String(academicOverviewStats.durationYears), label: 'Years' },
              { value: String(academicOverviewStats.totalSemesters), label: 'Semesters' },
              { value: String(academicOverviewStats.totalCourses), label: 'Courses' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 text-center"
              >
                <dd className="font-display text-2xl leading-none text-bone sm:text-3xl">{stat.value}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-smoke">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Discovery mode switch: Semester-wise vs Domain-wise */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Coursework discovery mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'semester'}
              onClick={() => setMode('semester')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${tabClass(mode === 'semester')}`}
            >
              Semester-wise ({SEMESTER_LIST.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'domain'}
              onClick={() => setMode('domain')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${tabClass(mode === 'domain')}`}
            >
              Domain-wise ({COURSE_DOMAINS.length + 1})
            </button>
          </div>

          <p className="text-xs text-smoke">
            Showing <span className="font-semibold text-bone">{visibleCourses.length}</span>{' '}
            {visibleCourses.length === 1 ? 'course' : 'courses'}
            {mode === 'semester' ? ` · ${SEMESTER_LIST[activeSemester - 1].label}` : ` · ${activeDomain}`}
          </p>
        </div>

        {/* Filter bar */}
        {mode === 'semester' ? (
          <div className="rail flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Academic semesters">
            {SEMESTER_LIST.map((sem) => {
              const active = activeSemester === sem.number;
              const count = semesterCounts.get(sem.number) ?? 0;
              return (
                <button
                  key={sem.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSemester(sem.number)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition ${tabClass(active)}`}
                >
                  {sem.label} <span className="ml-1 opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rail flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Coursework domains">
            {(['All Courses', ...COURSE_DOMAINS] as CourseFilterDomain[]).map((dom) => {
              const active = activeDomain === dom;
              const count = domainCounts.get(dom) ?? 0;
              return (
                <button
                  key={dom}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDomain(dom)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${tabClass(active)}`}
                >
                  {dom} <span className="ml-1 opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Course cards grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-ink-2 p-4 transition duration-300 hover:border-crimson-2/45 hover:bg-ink-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tracking-[0.16em] text-crimson-2">
                    {course.code}
                  </span>
                  <span
                    aria-hidden
                    className="rounded border border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-mist"
                  >
                    {DOMAIN_GLYPHS[course.primaryCategory]}
                  </span>
                </div>

                <h4 className="mt-2.5 text-sm font-semibold leading-snug text-bone">{course.title}</h4>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-white/5 pt-2.5 text-[11px] text-mist">
                <span>{course.primaryCategory}</span>
                {mode === 'domain' && (
                  <span className="font-mono text-[10px] text-smoke">{course.semesterLabel}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
