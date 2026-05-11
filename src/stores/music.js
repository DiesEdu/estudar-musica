import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useMusicStore = defineStore("music", () => {
  const courses = ref([]);
  const userProgress = ref({});
  const enrolledCourses = ref([]);

  const completedLessons = computed(() => {
    return Object.values(userProgress.value).filter((l) => l.completed).length;
  });

  const totalLessons = computed(() => {
    return Object.values(userProgress.value).length;
  });

  const overallProgress = computed(() => {
    if (totalLessons.value === 0) return 0;
    return Math.round((completedLessons.value / totalLessons.value) * 100);
  });

  function loadSampleData() {
    courses.value = [
      {
        id: 1,
        title: "Guitar Fundamentals",
        description: "Learn guitar from scratch to playing your favorite songs",
        instructor: "Prof. Melody Smith",
        difficulty: "Beginner",
        duration: "12 weeks",
        enrolled: 1234,
        icon: "🎸",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        lessons: [
          {
            id: 101,
            title: "Getting Started with Guitar",
            duration: "15 min",
            type: "video",
            completed: false,
          },
          {
            id: 102,
            title: "Basic Chord Progressions",
            duration: "20 min",
            type: "interactive",
            completed: false,
          },
          {
            id: 103,
            title: "Strumming Patterns",
            duration: "25 min",
            type: "video",
            completed: false,
          },
          {
            id: 104,
            title: "Your First Song: Happy Birthday",
            duration: "30 min",
            type: "practice",
            completed: false,
          },
        ],
      },
      {
        id: 2,
        title: "Piano Mastery",
        description: "Master the piano with comprehensive lessons for all levels",
        instructor: "Dr. Johann Keys",
        difficulty: "Intermediate",
        duration: "16 weeks",
        enrolled: 987,
        icon: "🎹",
        gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
        lessons: [
          {
            id: 201,
            title: "Piano Basics & Posture",
            duration: "20 min",
            type: "video",
            completed: false,
          },
          {
            id: 202,
            title: "Reading Sheet Music",
            duration: "30 min",
            type: "interactive",
            completed: false,
          },
          {
            id: 203,
            title: "Scales and Arpeggios",
            duration: "25 min",
            type: "practice",
            completed: false,
          },
          {
            id: 204,
            title: "Classical Piece: Für Elise",
            duration: "40 min",
            type: "video",
            completed: false,
          },
        ],
      },
      {
        id: 3,
        title: "Music Theory Essentials",
        description: "Understand the building blocks of music composition",
        instructor: "Prof. Harmony Notes",
        difficulty: "All Levels",
        duration: "8 weeks",
        enrolled: 2156,
        icon: "🎼",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        lessons: [
          {
            id: 301,
            title: "Notes and Rhythms",
            duration: "15 min",
            type: "video",
            completed: false,
          },
          {
            id: 302,
            title: "Scales and Keys",
            duration: "20 min",
            type: "interactive",
            completed: false,
          },
          {
            id: 303,
            title: "Chord Construction",
            duration: "25 min",
            type: "video",
            completed: false,
          },
          {
            id: 304,
            title: "Harmony and Progressions",
            duration: "30 min",
            type: "practice",
            completed: false,
          },
        ],
      },
      {
        id: 4,
        title: "Vocal Training",
        description: "Develop your singing voice with professional techniques",
        instructor: "Ms. Aria Soprano",
        difficulty: "Beginner",
        duration: "10 weeks",
        enrolled: 1567,
        icon: "🎤",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        lessons: [
          {
            id: 401,
            title: "Breathing Techniques",
            duration: "15 min",
            type: "video",
            completed: false,
          },
          {
            id: 402,
            title: "Vocal Warm-ups",
            duration: "20 min",
            type: "practice",
            completed: false,
          },
          {
            id: 403,
            title: "Pitch Control",
            duration: "20 min",
            type: "interactive",
            completed: false,
          },
          {
            id: 404,
            title: "Song Interpretation",
            duration: "30 min",
            type: "video",
            completed: false,
          },
        ],
      },
    ];

    // Initialize some sample progress
    userProgress.value = {
      101: { completed: true, score: 95 },
      102: { completed: true, score: 88 },
      103: { completed: false, score: 0 },
      201: { completed: true, score: 92 },
      301: { completed: true, score: 100 },
    };

    enrolledCourses.value = [1, 2, 3];
  }

  function getCourseById(id) {
    return courses.value.find((course) => course.id === parseInt(id));
  }

  function getLesson(courseId, lessonId) {
    const course = getCourseById(courseId);
    if (!course) return null;
    return course.lessons.find((lesson) => lesson.id === parseInt(lessonId));
  }

  function completeLesson(lessonId, score = 100) {
    userProgress.value[lessonId] = {
      completed: true,
      score: score,
      completedAt: new Date().toISOString(),
    };
  }

  function getCourseProgress(courseId) {
    const course = getCourseById(courseId);
    if (!course) return 0;
    const totalLessons = course.lessons.length;
    const completed = course.lessons.filter((l) => userProgress.value[l.id]?.completed).length;
    return Math.round((completed / totalLessons) * 100);
  }

  return {
    courses,
    userProgress,
    enrolledCourses,
    completedLessons,
    totalLessons,
    overallProgress,
    loadSampleData,
    getCourseById,
    getLesson,
    completeLesson,
    getCourseProgress,
  };
});
