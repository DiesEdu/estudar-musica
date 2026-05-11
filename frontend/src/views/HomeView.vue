<template>
  <div class="container">
    <div class="hero-section">
      <h1>Welcome to MelodyMaster</h1>
      <p class="lead mb-4">
        Learn music with a cleaner, brighter experience designed to keep every lesson feeling easy
        to follow.
      </p>
      <router-link to="/courses" class="btn btn-custom btn-lg">Start Learning Now</router-link>
    </div>

    <div class="welcome-card animate-rise animate-delay-1">
      <div class="row align-items-center">
        <div class="col-md-8">
          <h3>Why Learn Music?</h3>
          <p class="mb-0">
            Music enhances creativity, reduces stress, and improves cognitive abilities. Whether
            you're a complete beginner or looking to advance your skills, we have the perfect course
            for you.
          </p>
        </div>
        <div class="col-md-4 text-center">
          <div class="feature-icon mx-auto">&#9835;</div>
        </div>
      </div>
    </div>

    <div class="row mt-5 stagger-grid">
      <div class="col-md-4 mb-4">
        <div class="card course-card h-100">
          <div class="card-body text-center">
            <div class="feature-icon">&#9719;</div>
            <h5 class="card-title">Self-Paced Learning</h5>
            <p class="card-text text-soft">
              Learn at your own pace with a flexible course structure that fits your routine.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card course-card h-100">
          <div class="card-body text-center">
            <div class="feature-icon">&#10070;</div>
            <h5 class="card-title">Interactive Lessons</h5>
            <p class="card-text text-soft">
              Build confidence through guided exercises and responsive progress feedback.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card course-card h-100">
          <div class="card-body text-center">
            <div class="feature-icon">&#10022;</div>
            <h5 class="card-title">Earn Certificates</h5>
            <p class="card-text text-soft">
              Celebrate milestones as you complete courses and grow your musical skills.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5 mb-5" v-if="musicStore.enrolledCourses.length > 0">
      <h3 class="page-title mb-4">Your Active Courses</h3>
      <div class="row stagger-grid">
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
