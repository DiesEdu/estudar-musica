<template>
  <div class="container">
    <div class="hero-section">
      <h1>🎵 Welcome to MelodyMaster</h1>
      <p class="lead mb-4">Your journey to musical excellence starts here!</p>
      <router-link to="/courses" class="btn btn-custom btn-lg"> Start Learning Now 🚀 </router-link>
    </div>

    <div class="welcome-card">
      <div class="row align-items-center">
        <div class="col-md-8">
          <h3>Why Learn Music?</h3>
          <p class="mb-0">
            Music enhances creativity, reduces stress, and improves cognitive abilities. Whether
            you're a complete beginner or looking to advance your skills, we have the perfect course
            for you!
          </p>
        </div>
        <div class="col-md-4 text-center">
          <div style="font-size: 5rem">🎶</div>
        </div>
      </div>
    </div>

    <div class="row mt-5">
      <div class="col-md-4 mb-4">
        <div class="card course-card h-100">
          <div class="card-body text-center">
            <div class="feature-icon">🎓</div>
            <h5 class="card-title">Self-Paced Learning</h5>
            <p class="card-text">Learn at your own pace with our flexible course structure</p>
          </div>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card course-card h-100">
          <div class="card-body text-center">
            <div class="feature-icon">🎯</div>
            <h5 class="card-title">Interactive Lessons</h5>
            <p class="card-text">Practice with interactive exercises and real-time feedback</p>
          </div>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card course-card h-100">
          <div class="card-body text-center">
            <div class="feature-icon">🏆</div>
            <h5 class="card-title">Earn Certificates</h5>
            <p class="card-text">Get certified upon completing each course</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5 mb-5" v-if="musicStore.enrolledCourses.length > 0">
      <h3 class="text-white mb-4">Your Active Courses</h3>
      <div class="row">
        <div
          class="col-md-4 mb-4"
          v-for="courseId in musicStore.enrolledCourses.slice(0, 3)"
          :key="courseId"
        >
          <div class="card course-card h-100">
            <div
              class="card-header"
              :style="{ background: musicStore.getCourseById(courseId)?.gradient }"
            >
              {{ musicStore.getCourseById(courseId)?.icon }}
            </div>
            <div class="card-body">
              <h5 class="card-title">{{ musicStore.getCourseById(courseId)?.title }}</h5>
              <div class="progress mb-2">
                <div
                  class="progress-bar"
                  :style="{ width: musicStore.getCourseProgress(courseId) + '%' }"
                >
                  {{ musicStore.getCourseProgress(courseId) }}%
                </div>
              </div>
              <router-link :to="'/course/' + courseId" class="btn btn-custom btn-sm">
                Continue Learning
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMusicStore } from "../stores/music";

const musicStore = useMusicStore();
</script>
