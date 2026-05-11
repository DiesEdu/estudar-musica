import { computed, ref } from "vue";
import { defineStore } from "pinia";

export const useMusicStore = defineStore("music", () => {
  const courses = ref([]);
  const userProgress = ref({});
  const enrolledCourses = ref([]);

  const completedLessons = computed(() => {
    return Object.values(userProgress.value).filter((lesson) => lesson.completed).length;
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
        icon: "\u266B",
        gradient: "linear-gradient(135deg, #18d2ff 0%, #1f78ff 55%, #0a4aa4 100%)",
        lessons: [
          { id: 101, title: "Getting Started with Guitar", duration: "15 min", type: "video" },
          { id: 102, title: "Basic Chord Progressions", duration: "20 min", type: "interactive" },
          { id: 103, title: "Strumming Patterns", duration: "25 min", type: "video" },
          { id: 104, title: "Your First Song: Happy Birthday", duration: "30 min", type: "practice" },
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
        icon: "\u266A",
        gradient: "linear-gradient(135deg, #7cefff 0%, #2eb4ff 45%, #1158d8 100%)",
        lessons: [
          { id: 201, title: "Piano Basics and Posture", duration: "20 min", type: "video" },
          { id: 202, title: "Reading Sheet Music", duration: "30 min", type: "interactive" },
          { id: 203, title: "Scales and Arpeggios", duration: "25 min", type: "practice" },
          { id: 204, title: "Classical Piece: F\u00FCr Elise", duration: "40 min", type: "video" },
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
        icon: "\u266C",
        gradient: "linear-gradient(135deg, #c7fbff 0%, #56dfff 42%, #1a7cff 100%)",
        lessons: [
          { id: 301, title: "Notes and Rhythms", duration: "15 min", type: "video" },
          { id: 302, title: "Scales and Keys", duration: "20 min", type: "interactive" },
          { id: 303, title: "Chord Construction", duration: "25 min", type: "video" },
          { id: 304, title: "Harmony and Progressions", duration: "30 min", type: "practice" },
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
        icon: "\u2669",
        gradient: "linear-gradient(135deg, #eaffff 0%, #7ae8ff 40%, #0f65dc 100%)",
        lessons: [
          { id: 401, title: "Breathing Techniques", duration: "15 min", type: "video" },
          { id: 402, title: "Vocal Warm-ups", duration: "20 min", type: "practice" },
          { id: 403, title: "Pitch Control", duration: "20 min", type: "interactive" },
          { id: 404, title: "Song Interpretation", duration: "30 min", type: "video" },
        ],
      },
    ];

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
    return course.lessons.find((currentLesson) => currentLesson.id === parseInt(lessonId));
  }

  function completeLesson(lessonId, score = 100) {
    userProgress.value[lessonId] = {
      completed: true,
      score,
      completedAt: new Date().toISOString(),
    };
  }

  function getCourseProgress(courseId) {
    const course = getCourseById(courseId);
    if (!course) return 0;
    const courseLessonCount = course.lessons.length;
    const completedCount = course.lessons.filter(
      (lesson) => userProgress.value[lesson.id]?.completed,
    ).length;
    return Math.round((completedCount / courseLessonCount) * 100);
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
