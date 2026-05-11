<template>
  <div class="container">
    <h2 class="page-title">All Music Courses</h2>

    <div class="row mb-4 stagger-grid">
      <div class="col-md-3 mb-3" v-for="filter in filters" :key="filter">
        <button
          class="btn w-100"
          :class="activeFilter === filter ? 'btn-custom' : 'btn-outline-light'"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>
    </div>

    <div class="row stagger-grid">
      <div class="col-md-6 mb-4" v-for="course in filteredCourses" :key="course.id">
        <div class="card course-card h-100">
          <div class="card-header" :style="{ background: course.gradient }">
            <span style="font-size: 3rem">{{ course.icon }}</span>
          </div>
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge badge-music">{{ course.difficulty }}</span>
              <small class="text-soft">{{ course.duration }}</small>
            </div>
            <h5 class="card-title">{{ course.title }}</h5>
            <p class="card-text text-soft">{{ course.description }}</p>
            <p class="text-soft">
              <small>Instructor: {{ course.instructor }}</small><br />
              <small>{{ course.enrolled.toLocaleString() }} students enrolled</small>
            </p>

            <div v-if="musicStore.enrolledCourses.includes(course.id)" class="mb-3">
              <div class="progress">
                <div
                  class="progress-bar"
                  :style="{ width: musicStore.getCourseProgress(course.id) + '%' }"
                >
                  {{ musicStore.getCourseProgress(course.id) }}%
                </div>
              </div>
            </div>

            <div class="d-flex gap-2 flex-wrap">
              <router-link :to="'/course/' + course.id" class="btn btn-custom">
                View Course Details
              </router-link>
              <button
                v-if="!musicStore.enrolledCourses.includes(course.id)"
                class="btn btn-outline-primary"
                @click="enrollCourse(course.id)"
              >
                Enroll Now
              </button>
              <span v-else class="badge bg-success align-self-center">Enrolled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useMusicStore } from "../stores/music";

const musicStore = useMusicStore();
const activeFilter = ref("All");
const filters = ["All", "Beginner", "Intermediate", "Advanced"];

const filteredCourses = computed(() => {
  if (activeFilter.value === "All") return musicStore.courses;
  return musicStore.courses.filter((course) => course.difficulty.includes(activeFilter.value));
});

function enrollCourse(courseId) {
  if (!musicStore.enrolledCourses.includes(courseId)) {
    musicStore.enrolledCourses.push(courseId);
  }
}
</script>
