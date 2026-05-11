<template>
  <div class="container">
    <h2 class="text-white mb-4">📊 Your Learning Dashboard</h2>

    <!-- Stats Overview -->
    <div class="row mb-4">
      <div class="col-md-3 mb-3">
        <div class="welcome-card text-center">
          <div style="font-size: 3rem">📚</div>
          <h3>{{ musicStore.enrolledCourses.length }}</h3>
          <p class="mb-0">Enrolled Courses</p>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="welcome-card text-center">
          <div style="font-size: 3rem">✅</div>
          <h3>{{ musicStore.completedLessons }}</h3>
          <p class="mb-0">Completed Lessons</p>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="welcome-card text-center">
          <div style="font-size: 3rem">🎯</div>
          <h3>{{ musicStore.overallProgress }}%</h3>
          <p class="mb-0">Overall Progress</p>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="welcome-card text-center">
          <div style="font-size: 3rem">🏆</div>
          <h3>0</h3>
          <p class="mb-0">Certificates</p>
        </div>
      </div>
    </div>

    <!-- Enrolled Courses Progress -->
    <div class="row">
      <div class="col-12">
        <div class="welcome-card">
          <h4>Your Course Progress</h4>
          <div v-for="courseId in musicStore.enrolledCourses" :key="courseId" class="mb-3">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <div>
                <span style="font-size: 1.5rem">{{
                  musicStore.getCourseById(courseId)?.icon
                }}</span>
                <strong class="ms-2">{{ musicStore.getCourseById(courseId)?.title }}</strong>
              </div>
              <span class="badge bg-light text-dark">
                {{ musicStore.getCourseProgress(courseId) }}%
              </span>
            </div>
            <div class="progress" style="height: 15px">
              <div
                class="progress-bar progress-bar-striped progress-bar-animated"
                :style="{ width: musicStore.getCourseProgress(courseId) + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Achievements -->
    <div class="row mt-4">
      <div class="col-md-6 mb-3">
        <div class="welcome-card">
          <h4>🏅 Recent Achievements</h4>
          <ul class="list-unstyled">
            <li v-for="(lessonId, progress) in completedLessonsList" :key="lessonId" class="mb-2">
              ✅ Completed Lesson - Score: {{ progress.score }}%
            </li>
            <li v-if="completedLessonsList.length === 0">
              Start completing lessons to see your achievements!
            </li>
          </ul>
        </div>
      </div>
      <div class="col-md-6 mb-3">
        <div class="welcome-card">
          <h4>📈 Learning Streak</h4>
          <div class="text-center">
            <div style="font-size: 4rem">🔥</div>
            <h5>0 Day Streak</h5>
            <p>Complete a lesson to start your streak!</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useMusicStore } from "../stores/music";

const musicStore = useMusicStore();

const completedLessonsList = computed(() => {
  return Object.entries(musicStore.userProgress)
    .filter(([_, value]) => value.completed)
    .map(([key, value]) => ({ lessonId: key, ...value }));
});
</script>
