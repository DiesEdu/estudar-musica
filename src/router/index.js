import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import CoursesView from "../views/CoursesView.vue";
import CourseDetailView from "../views/CourseDetailView.vue";
import DashboardView from "../views/DashboardView.vue";
import LessonView from "../views/LessonView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/courses",
      name: "courses",
      component: CoursesView,
    },
    {
      path: "/course/:id",
      name: "course-detail",
      component: CourseDetailView,
      props: true,
    },
    {
      path: "/course/:courseId/lesson/:lessonId",
      name: "lesson",
      component: LessonView,
      props: true,
    },
    {
      path: "/dashboard",
      name: "dashboard",
      component: DashboardView,
    },
  ],
});

export default router;
