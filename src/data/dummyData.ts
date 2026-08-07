import { User, Module, Lecture, Material, Quiz, MockTest, DailyScheduleItem } from '../types';

// Course configuration - NOT hardcoded, would be database-driven in production
export const COURSE_CONFIG = {
  title: 'Complete Web Development Bootcamp',
  description: 'Master modern web development from fundamentals to advanced concepts',
  totalDays: 30, // This is dummy data - in production this comes from database
};

// Dummy Users
export const dummyUsers: User[] = [
  {
    id: 'user-1',
    email: 'student@example.com',
    name: 'Ahmed Khan',
    role: 'student',
    status: 'approved',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'user-2',
    email: 'pending@example.com',
    name: 'Fatima Ali',
    role: 'student',
    status: 'pending',
    createdAt: '2024-01-20T14:30:00Z',
  },
  {
    id: 'user-3',
    email: 'rejected@example.com',
    name: 'Hassan Raza',
    role: 'student',
    status: 'rejected',
    createdAt: '2024-01-18T09:15:00Z',
  },
  {
    id: 'admin-1',
    email: 'admin@platform.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

// Dummy Modules
export const dummyModules: Module[] = [
  {
    id: 'module-1',
    title: 'Introduction to Web Development',
    description: 'Learn the basics of HTML, CSS, and JavaScript',
    order: 1,
    status: 'active',
  },
  {
    id: 'module-2',
    title: 'Frontend Development with React',
    description: 'Build modern user interfaces with React',
    order: 2,
    status: 'active',
  },
  {
    id: 'module-3',
    title: 'Backend Development with Node.js',
    description: 'Create server-side applications and APIs',
    order: 3,
    status: 'active',
  },
  {
    id: 'module-4',
    title: 'Database Management',
    description: 'Work with SQL and NoSQL databases',
    order: 4,
    status: 'active',
  },
];

// Dummy Materials
export const dummyMaterials: Material[] = [
  {
    id: 'material-1',
    lectureId: 'lecture-1',
    title: 'HTML Cheat Sheet',
    type: 'pdf',
    url: 'https://example.com/html-cheatsheet.pdf',
    status: 'active',
  },
  {
    id: 'material-2',
    lectureId: 'lecture-1',
    title: 'Course Notes - Chapter 1',
    type: 'notes',
    url: 'https://example.com/notes/chapter1',
    status: 'active',
  },
  {
    id: 'material-3',
    lectureId: 'lecture-2',
    title: 'CSS Flexbox Guide',
    type: 'external',
    url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
    status: 'active',
  },
  {
    id: 'material-4',
    lectureId: 'lecture-3',
    title: 'JavaScript Basics PDF',
    type: 'pdf',
    url: 'https://example.com/js-basics.pdf',
    status: 'active',
  },
];

// Dummy Lectures
export const dummyLectures: Lecture[] = [
  {
    id: 'lecture-1',
    moduleId: 'module-1',
    title: 'Introduction to HTML',
    description: 'Learn the structure of web pages using HTML5',
    youtubeUrl: 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
    day: 1,
    order: 1,
    isRequired: true,
    status: 'published',
    materials: [dummyMaterials[0], dummyMaterials[1]],
  },
  {
    id: 'lecture-2',
    moduleId: 'module-1',
    title: 'CSS Fundamentals',
    description: 'Style your web pages with CSS',
    youtubeUrl: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc',
    day: 1,
    order: 2,
    isRequired: true,
    status: 'published',
    materials: [dummyMaterials[2]],
  },
  {
    id: 'lecture-3',
    moduleId: 'module-1',
    title: 'JavaScript Basics',
    description: 'Add interactivity to your websites',
    youtubeUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
    day: 2,
    order: 1,
    isRequired: true,
    status: 'published',
    materials: [dummyMaterials[3]],
  },
  {
    id: 'lecture-4',
    moduleId: 'module-1',
    title: 'DOM Manipulation',
    description: 'Interact with HTML elements using JavaScript',
    youtubeUrl: 'https://www.youtube.com/watch?v=y17RuWkWdn8',
    day: 2,
    order: 2,
    isRequired: false,
    status: 'published',
  },
  {
    id: 'lecture-5',
    moduleId: 'module-2',
    title: 'React Introduction',
    description: 'Understanding components and JSX',
    youtubeUrl: 'https://www.youtube.com/watch?v=Tn6-PIqc4UM',
    day: 3,
    order: 1,
    isRequired: true,
    status: 'published',
  },
  {
    id: 'lecture-6',
    moduleId: 'module-2',
    title: 'React State and Props',
    description: 'Managing data in React components',
    youtubeUrl: 'https://www.youtube.com/watch?v=9yEGKZ_s8vI',
    day: 3,
    order: 2,
    isRequired: true,
    status: 'published',
  },
  {
    id: 'lecture-7',
    moduleId: 'module-2',
    title: 'React Hooks',
    description: 'useState, useEffect and custom hooks',
    youtubeUrl: 'https://www.youtube.com/watch?v=O6P86uwfdR0',
    day: 4,
    order: 1,
    isRequired: true,
    status: 'published',
  },
  {
    id: 'lecture-8',
    moduleId: 'module-3',
    title: 'Node.js Fundamentals',
    description: 'Server-side JavaScript runtime',
    youtubeUrl: 'https://www.youtube.com/watch?v=TlB_eWDSMt4',
    day: 5,
    order: 1,
    isRequired: true,
    status: 'published',
  },
];

// Dummy Quizzes
export const dummyQuizzes: Quiz[] = [
  {
    id: 'quiz-1',
    title: 'HTML Basics Quiz',
    description: 'Test your understanding of HTML fundamentals',
    day: 1,
    isRequired: false,
    status: 'published',
    questions: [
      {
        id: 'q1-1',
        quizId: 'quiz-1',
        question: 'What does HTML stand for?',
        options: [
          'Hyper Text Markup Language',
          'High Tech Modern Language',
          'Hyperlink Text Markup Language',
          'Home Tool Markup Language',
        ],
        correctAnswer: 0,
        topic: 'HTML Basics',
        marks: 1,
      },
      {
        id: 'q1-2',
        quizId: 'quiz-1',
        question: 'Which HTML tag is used for the largest heading?',
        options: ['<h6>', '<heading>', '<h1>', '<head>'],
        correctAnswer: 2,
        topic: 'HTML Basics',
        marks: 1,
      },
      {
        id: 'q1-3',
        quizId: 'quiz-1',
        question: 'What is the correct HTML element for inserting a line break?',
        options: ['<lb>', '<break>', '<br>', '<newline>'],
        correctAnswer: 2,
        topic: 'HTML Basics',
        marks: 1,
      },
    ],
  },
  {
    id: 'quiz-2',
    title: 'CSS Fundamentals Quiz',
    description: 'Test your CSS knowledge',
    day: 2,
    isRequired: false,
    status: 'published',
    questions: [
      {
        id: 'q2-1',
        quizId: 'quiz-2',
        question: 'What does CSS stand for?',
        options: [
          'Computer Style Sheets',
          'Creative Style Sheets',
          'Cascading Style Sheets',
          'Colorful Style Sheets',
        ],
        correctAnswer: 2,
        topic: 'CSS Basics',
        marks: 1,
      },
      {
        id: 'q2-2',
        quizId: 'quiz-2',
        question: 'Which property is used to change the background color?',
        options: ['color', 'bgcolor', 'background-color', 'background'],
        correctAnswer: 2,
        topic: 'CSS Basics',
        marks: 1,
      },
    ],
  },
];

// Dummy Mock Tests
export const dummyMockTests: MockTest[] = [
  {
    id: 'mock-1',
    title: 'Web Development Fundamentals - Mock Test 1',
    description: 'Comprehensive test covering HTML, CSS, and JavaScript basics',
    day: 5,
    isRequired: true,
    status: 'published',
    questions: [
      {
        id: 'mq1-1',
        quizId: 'mock-1',
        question: 'Which of the following is NOT a valid HTML5 element?',
        options: ['<article>', '<section>', '<navigation>', '<aside>'],
        correctAnswer: 2,
        topic: 'HTML5',
        marks: 2,
      },
      {
        id: 'mq1-2',
        quizId: 'mock-1',
        question: 'In CSS, what is the default value of the position property?',
        options: ['relative', 'absolute', 'static', 'fixed'],
        correctAnswer: 2,
        topic: 'CSS Layout',
        marks: 2,
      },
      {
        id: 'mq1-3',
        quizId: 'mock-1',
        question: 'Which JavaScript method is used to select an element by its ID?',
        options: [
          'querySelector()',
          'getElementById()',
          'getElementByClass()',
          'selectElement()',
        ],
        correctAnswer: 1,
        topic: 'JavaScript DOM',
        marks: 2,
      },
      {
        id: 'mq1-4',
        quizId: 'mock-1',
        question: 'What is the time complexity of accessing an array element by index?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
        correctAnswer: 2,
        topic: 'Data Structures',
        marks: 2,
      },
      {
        id: 'mq1-5',
        quizId: 'mock-1',
        question: 'Which HTTP method is typically used to update a resource?',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        correctAnswer: 2,
        topic: 'HTTP Protocol',
        marks: 2,
      },
    ],
  },
  {
    id: 'mock-2',
    title: 'React Fundamentals - Mock Test 2',
    description: 'Test your React knowledge',
    day: 10,
    isRequired: true,
    status: 'published',
    questions: [
      {
        id: 'mq2-1',
        quizId: 'mock-2',
        question: 'What is JSX?',
        options: [
          'A JavaScript library',
          'A syntax extension for JavaScript',
          'A CSS framework',
          'A database query language',
        ],
        correctAnswer: 1,
        topic: 'React Basics',
        marks: 2,
      },
      {
        id: 'mq2-2',
        quizId: 'mock-2',
        question: 'Which hook is used for side effects in React?',
        options: ['useState', 'useEffect', 'useContext', 'useReducer'],
        correctAnswer: 1,
        topic: 'React Hooks',
        marks: 2,
      },
    ],
  },
];

// Dummy Daily Schedule
export const dummyDailySchedule: DailyScheduleItem[] = [
  { id: 'schedule-1', day: 1, contentType: 'lecture', contentId: 'lecture-1', isRequired: true, status: 'published', order: 1 },
  { id: 'schedule-2', day: 1, contentType: 'lecture', contentId: 'lecture-2', isRequired: true, status: 'published', order: 2 },
  { id: 'schedule-3', day: 1, contentType: 'quiz', contentId: 'quiz-1', isRequired: false, status: 'published', order: 3 },
  { id: 'schedule-4', day: 2, contentType: 'lecture', contentId: 'lecture-3', isRequired: true, status: 'published', order: 1 },
  { id: 'schedule-5', day: 2, contentType: 'lecture', contentId: 'lecture-4', isRequired: false, status: 'published', order: 2 },
  { id: 'schedule-6', day: 2, contentType: 'quiz', contentId: 'quiz-2', isRequired: false, status: 'published', order: 3 },
  { id: 'schedule-7', day: 3, contentType: 'lecture', contentId: 'lecture-5', isRequired: true, status: 'published', order: 1 },
  { id: 'schedule-8', day: 3, contentType: 'lecture', contentId: 'lecture-6', isRequired: true, status: 'published', order: 2 },
  { id: 'schedule-9', day: 4, contentType: 'lecture', contentId: 'lecture-7', isRequired: true, status: 'published', order: 1 },
  { id: 'schedule-10', day: 5, contentType: 'lecture', contentId: 'lecture-8', isRequired: true, status: 'published', order: 1 },
  { id: 'schedule-11', day: 5, contentType: 'mock_test', contentId: 'mock-1', isRequired: true, status: 'published', order: 2 },
];

// Helper function to get lecture by ID
export const getLectureById = (id: string): Lecture | undefined => {
  return dummyLectures.find(l => l.id === id);
};

// Helper function to get quiz by ID
export const getQuizById = (id: string): Quiz | undefined => {
  return dummyQuizzes.find(q => q.id === id);
};

// Helper function to get mock test by ID
export const getMockTestById = (id: string): MockTest | undefined => {
  return dummyMockTests.find(m => m.id === id);
};

// Helper function to get materials for a lecture
export const getMaterialsForLecture = (lectureId: string): Material[] => {
  return dummyMaterials.filter(m => m.lectureId === lectureId);
};
