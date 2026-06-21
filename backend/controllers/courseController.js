import { pool } from '../config/db.js';

/**
 * Fetch all publicly flagged course modules for the catalog board
 */
export const getAllCourses = async (req, res) => {
  try {
    const courseQuery = `
      SELECT course_id, title, slug, short_description, price, detailed_syllabus 
      FROM courses 
      WHERE is_published = true 
      ORDER BY created_at DESC
    `;
    const result = await pool.query(courseQuery);
    
    return res.status(200).json(result.rows);
  } catch (err) {
    console.error('Failure fetching education master catalog:', err);
    return res.status(500).json({ error: 'Internal runtime failure reading course assets.' });
  }
};

/**
 * Fetch singular course details along with its chronological sequence of lessons
 */
export const getCourseBySlug = async (req, res) => {
  const { slug } = req.params;

  try {
    // 1. Fetch core course record parameters
    const courseQuery = 'SELECT * FROM courses WHERE slug = $1 AND is_published = true';
    const courseResult = await pool.query(courseQuery, [slug]);

    if (courseResult.rows.length === 0) {
      return res.status(404).json({ error: 'Target educational syllabus structure not found.' });
    }

    const courseData = courseResult.rows[0];

    // 2. Fetch all paired structural lesson modules arranged by sort index
    const lessonsQuery = `
      SELECT lesson_id, title, sort_order, video_storage_key, markdown_content 
      FROM lessons 
      WHERE course_id = $1 
      ORDER BY sort_order ASC
    `;
    const lessonsResult = await pool.query(lessonsQuery, [courseData.course_id]);

    return res.status(200).json({
      ...courseData,
      lessons: lessonsResult.rows
    });
    
  } catch (err) {
    console.error('Failure processing detailed course payload mapping:', err);
    return res.status(500).json({ error: 'Internal runtime failure reading comprehensive syllabus map.' });
  }
};