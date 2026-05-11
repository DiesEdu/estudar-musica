<template>
  <div class="container" v-if="course">
    <div class="row stagger-grid">
      <div class="col-md-8">
        <div class="card surface-card mb-4" style="overflow: hidden">
          <div
            :style="{
              background: course.gradient,
              padding: '3rem',
              textAlign: 'center',
              color: 'white',
            }"
          >
            <span style="font-size: 5rem">{{ course.icon }}</span>
          </div>
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <h2 class="card-title mb-0">{{ course.title }}</h2>
              <span class="badge badge-music">{{ course.difficulty }}</span>
            </div>
            <p class="lead text-soft">{{ course.description }}</p>
            <div class="row mb-4">
              <div class="col-sm-4">
                <small class="text-soft">Instructor</small><br />
                <strong>{{ course.instructor }}</strong>
              </div>
              <div class="col-sm-4">
                <small class="text-soft">Duration</small><br />
                <strong>{{ course.duration }}</strong>
              </div>
              <div class="col-sm-4">
                <small class="text-soft">Students</small><br />
                <strong>{{ course.enrolled.toLocaleString() }}</strong>
              </div>
            </div>

            <div v-if="musicStore.enrolledCourses.includes(course.id)">
              <h5>Your Progress</h5>
              <div class="progress mb-3" style="height: 20px">
                <div
                  class="progress-bar"
                  :style="{ width: musicStore.getCourseProgress(course.id) + '%' }"
                >
                  {{ musicStore.getCourseProgress(course.id) }}% Complete
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card surface-card mb-4">
          <div class="card-header">
            <h5 class="mb-0">Lessons</h5>
          </div>
          <div class="card-body p-0">
            <div class="list-group list-group-flush glass-list">
              <router-link
                v-for="lesson in course.lessons"
                :key="lesson.id"
                :to="'/course/' + course.id + '/lesson/' + lesson.id"
                class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
              >
                <div>
                  <div class="d-flex align-items-center">
                    <span v-if="musicStore.userProgress[lesson.id]?.completed" class="me-2">
                      &#10003;
                    </span>
                    <span v-else class="me-2">&#9675;</span>
                    {{ lesson.title }}
                  </div>
                  <small class="text-soft ms-4">{{ lesson.duration }}</small>
                </div>
                <span class="badge rounded-pill" :class="getLessonTypeBadge(lesson.type)">
                  {{ lesson.type }}
                </span>
              </router-link>
            </div>
          </div>
        </div>

        <button
          v-if="!musicStore.enrolledCourses.includes(course.id)"
          class="btn btn-custom btn-lg w-100"
          @click="enrollCourse(course.id)"
        >
          Enroll in This Course
        </button>
        <button v-else class="btn btn-success btn-lg w-100 disabled">Enrolled</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useMusicStore } from "../stores/music";

const props = defineProps({
  id: String,
});

const musicStore = useMusicStore();

const course = computed(() => {
  return musicStore.getCourseById(props.id);
});

function enrollCourse(courseId) {
  if (!musicStore.enrolledCourses.includes(courseId)) {
    musicStore.enrolledCourses.push(courseId);
  }
}

function getLessonTypeBadge(type) {
  const badges = {
    video: "bg-primary",
    interactive: "bg-warning text-dark",
    practice: "bg-success",
  };
  return badges[type] || "bg-secondary";
}
</script>
