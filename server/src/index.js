import express from 'express'
import cors from 'cors'
import db from './db.js'

const app = express()
const port = Number(process.env.PORT || 4000)

app.use(cors())
app.use(express.json())

const getProgress = (userId, courseId) => {
  const totalLessons = db
    .prepare(
      `SELECT COUNT(l.id) AS count
       FROM lessons l
       JOIN sections s ON s.id = l.section_id
       WHERE s.course_id = ?`,
    )
    .get(courseId).count

  const completedLessons = db
    .prepare(
      `SELECT COUNT(DISTINCT p.lesson_id) AS count
       FROM progress p
       WHERE p.user_id = ? AND p.course_id = ? AND p.status = 'completed'`,
    )
    .get(userId, courseId).count

  const progressPercentage =
    totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)

  return { totalLessons, completedLessons, progressPercentage }
}

app.get('/api/course-content', (req, res) => {
  const courseId = Number(req.query.courseId || 1)
  const userId = Number(req.query.userId || 2)

  const course = db
    .prepare(
      `SELECT id, title, description, thumbnail, category, instructor_id AS instructorId
       FROM courses
       WHERE id = ?`,
    )
    .get(courseId)

  if (!course) {
    return res.status(404).json({ error: 'Course not found' })
  }

  const rows = db
    .prepare(
      `SELECT
         s.id AS sectionId,
         s.title AS sectionTitle,
         s.order_number AS sectionOrder,
         l.id AS lessonId,
         l.title AS lessonTitle,
         l.order_number AS lessonOrder,
         l.youtube_url AS youtubeUrl,
         CASE WHEN p.id IS NULL THEN 0 ELSE 1 END AS isCompleted
       FROM sections s
       JOIN lessons l ON l.section_id = s.id
       LEFT JOIN progress p
         ON p.lesson_id = l.id
         AND p.user_id = ?
         AND p.course_id = ?
         AND p.status = 'completed'
       WHERE s.course_id = ?
       ORDER BY s.order_number ASC, l.order_number ASC`,
    )
    .all(userId, courseId, courseId)

  const sectionsMap = new Map()
  const orderedLessons = []

  for (const row of rows) {
    if (!sectionsMap.has(row.sectionId)) {
      sectionsMap.set(row.sectionId, {
        id: row.sectionId,
        title: row.sectionTitle,
        orderNumber: row.sectionOrder,
        lessons: [],
      })
    }

    const lesson = {
      id: row.lessonId,
      title: row.lessonTitle,
      orderNumber: row.lessonOrder,
      youtubeUrl: row.youtubeUrl,
      isCompleted: Boolean(row.isCompleted),
      sectionId: row.sectionId,
    }

    sectionsMap.get(row.sectionId).lessons.push(lesson)
    orderedLessons.push(lesson)
  }

  const firstLesson =
    orderedLessons.find((lesson) => !lesson.isCompleted) || orderedLessons[0] || null

  const progress = getProgress(userId, courseId)

  return res.json({
    course,
    sections: [...sectionsMap.values()],
    firstLesson,
    ...progress,
  })
})

app.post('/api/update-progress', (req, res) => {
  const { userId, courseId, lessonId, status } = req.body

  if (!userId || !courseId || !lessonId) {
    return res.status(400).json({ error: 'userId, courseId and lessonId are required' })
  }

  if (status && status !== 'completed') {
    return res.status(400).json({ error: "status must be 'completed'" })
  }

  const lessonExists = db
    .prepare(
      `SELECT l.id
       FROM lessons l
       JOIN sections s ON s.id = l.section_id
       WHERE l.id = ? AND s.course_id = ?`,
    )
    .get(lessonId, courseId)

  if (!lessonExists) {
    return res.status(404).json({ error: 'Lesson not found for this course' })
  }

  db.prepare(
    `INSERT OR IGNORE INTO progress (user_id, course_id, lesson_id, status)
     VALUES (?, ?, ?, 'completed')`,
  ).run(userId, courseId, lessonId)

  const progress = getProgress(Number(userId), Number(courseId))

  return res.json({
    lessonId: Number(lessonId),
    status: 'completed',
    ...progress,
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.listen(port, () => {
  console.log(`LMS API running on http://localhost:${port}`)
})
