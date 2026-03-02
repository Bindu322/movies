INSERT INTO users (username, password, role) VALUES
  ('instructor_demo', 'hashed_password_1', 'Instructor'),
  ('student_demo', 'hashed_password_2', 'Student'),
  ('admin_demo', 'hashed_password_3', 'Admin');

INSERT INTO courses (title, description, thumbnail, category, instructor_id) VALUES
  (
    'React + Node LMS Fundamentals',
    'Learn how to build a YouTube-powered learning platform end-to-end.',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    'Web Development',
    1
  );

INSERT INTO sections (course_id, title, order_number) VALUES
  (1, 'Getting Started', 1),
  (1, 'Core Concepts', 2),
  (1, 'Project Build', 3);

INSERT INTO lessons (section_id, title, order_number, youtube_url) VALUES
  (1, 'Course Introduction', 1, 'https://www.youtube.com/watch?v=Ke90Tje7VS0'),
  (1, 'How The LMS Is Structured', 2, 'https://www.youtube.com/watch?v=j942wKiXFu8'),
  (2, 'Designing Course Data Models', 1, 'https://www.youtube.com/watch?v=HXV3zeQKqGY'),
  (2, 'Building REST APIs with Express', 2, 'https://www.youtube.com/watch?v=L72fhGm1tfE'),
  (3, 'Frontend Lesson Player + Sidebar', 1, 'https://www.youtube.com/watch?v=bMknfKXIFA8'),
  (3, 'Tracking Learning Progress', 2, 'https://www.youtube.com/watch?v=SqcY0GlETPk');
