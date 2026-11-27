import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCourse, totalLessons, flatLessons } from '@/data/courses'

export interface Enrollment {
  courseSlug: string
  enrolledAt: string
  /** ids of completed lessons */
  completedLessons: string[]
  /** id of the last viewed lesson, to "continue where you left off" */
  lastLessonId?: string
  /** quizId -> score (0..100) */
  quizScores: Record<string, number>
}

export const useEnrollmentStore = defineStore(
  'lms-enrollment',
  () => {
    const enrollments = ref<Enrollment[]>([])

    function isEnrolled(courseSlug: string): boolean {
      return enrollments.value.some((e) => e.courseSlug === courseSlug)
    }

    function getEnrollment(courseSlug: string): Enrollment | undefined {
      return enrollments.value.find((e) => e.courseSlug === courseSlug)
    }

    function enroll(courseSlug: string) {
      if (isEnrolled(courseSlug)) return
      const course = getCourse(courseSlug)
      const first = course ? flatLessons(course)[0]?.id : undefined
      enrollments.value.push({
        courseSlug,
        enrolledAt: new Date().toISOString(),
        completedLessons: [],
        lastLessonId: first,
        quizScores: {},
      })
    }

    function unenroll(courseSlug: string) {
      enrollments.value = enrollments.value.filter((e) => e.courseSlug !== courseSlug)
    }

    function isLessonComplete(courseSlug: string, lessonId: string): boolean {
      return getEnrollment(courseSlug)?.completedLessons.includes(lessonId) ?? false
    }

    function markLessonComplete(courseSlug: string, lessonId: string, complete = true) {
      const e = getEnrollment(courseSlug)
      if (!e) return
      const has = e.completedLessons.includes(lessonId)
      if (complete) {
        if (!has) e.completedLessons.push(lessonId)
      } else {
        e.completedLessons = e.completedLessons.filter((id) => id !== lessonId)
      }
    }

    function setLastLesson(courseSlug: string, lessonId: string) {
      const e = getEnrollment(courseSlug)
      if (e) e.lastLessonId = lessonId
    }

    function setQuizScore(courseSlug: string, quizId: string, score: number) {
      const e = getEnrollment(courseSlug)
      if (e) e.quizScores[quizId] = Math.max(e.quizScores[quizId] ?? 0, score)
    }

    /** number of completed lessons for a course */
    function completedCount(courseSlug: string): number {
      return getEnrollment(courseSlug)?.completedLessons.length ?? 0
    }

    /** progress percentage 0..100 for a course */
    function courseProgress(courseSlug: string): number {
      const course = getCourse(courseSlug)
      if (!course) return 0
      const total = totalLessons(course)
      if (!total) return 0
      const done = completedCount(courseSlug)
      return Math.round((done / total) * 100)
    }

    function isCourseComplete(courseSlug: string): boolean {
      return courseProgress(courseSlug) === 100
    }

    return {
      enrollments,
      isEnrolled,
      getEnrollment,
      enroll,
      unenroll,
      isLessonComplete,
      markLessonComplete,
      setLastLesson,
      setQuizScore,
      completedCount,
      courseProgress,
      isCourseComplete,
    }
  },
  {
    persist: {
      key: 'lms-enrollment',
      pick: ['enrollments'],
    },
  }
)
